// Builds the Open Graph image (1200 × 630) at build time: name, title and logo
// on the ink background. Text is converted to vector paths with the site's own
// fonts, so the result does not depend on fonts installed on the machine.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import opentype from 'opentype.js';
import sharp from 'sharp';
import { OG_HEIGHT, OG_WIDTH } from './og-size';
import { colors } from './tokens';

const root = process.cwd();

export async function loadFont(pkg: string, weight: number): Promise<opentype.Font> {
  const file = join(root, 'node_modules', '@fontsource', pkg, 'files', `${pkg}-latin-${weight}-normal.woff`);
  const buffer = await readFile(file);
  return opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
}

interface OgOptions {
  name: string;
  title: string;
  /** Small monospaced line above the name, e.g. the site address. */
  kicker: string;
}

export async function renderOgImage({ name, title, kicker }: OgOptions): Promise<Uint8Array> {
  const [sans, mono] = await Promise.all([loadFont('ibm-plex-sans', 600), loadFont('ibm-plex-mono', 400)]);

  const pad = 88;
  // Logo on the right, inside a thin ring with an accent dot (same motif as the hero).
  const logoSize = 360;
  const cx = OG_WIDTH - pad - logoSize / 2;
  const cy = OG_HEIGHT / 2;
  const ring = logoSize / 2 + 16;
  const dot = { x: cx + ring * Math.SQRT1_2, y: cy - ring * Math.SQRT1_2 };

  // Text column on the left. The name goes on two lines, sized to fit the column.
  const columnWidth = cx - ring - pad - 56;
  const [first, ...rest] = name.split(' ');
  const lines = rest.length ? [first, rest.join(' ')] : [first];
  const widest = Math.max(...lines.map((line) => sans.getAdvanceWidth(line, 100)));
  const nameSize = Math.min(112, Math.floor((columnWidth / widest) * 100));
  const lineHeight = nameSize * 1.02;
  const kickerSize = 24;
  const titleSize = 34;

  const blockHeight = kickerSize + 36 + lineHeight * lines.length + 30 + titleSize;
  let y = (OG_HEIGHT - blockHeight) / 2 + kickerSize;

  const paths: string[] = [];
  paths.push(`<path d="${mono.getPath(kicker, pad, y, kickerSize).toPathData(2)}" fill="${colors.accent}"/>`);
  y += 36;
  for (const line of lines) {
    y += lineHeight * 0.9;
    paths.push(`<path d="${sans.getPath(line, pad - 4, y, nameSize).toPathData(2)}" fill="${colors.cream}"/>`);
    y += lineHeight * 0.1;
  }
  y += 30 + titleSize;
  paths.push(`<path d="${mono.getPath(title, pad, y, titleSize).toPathData(2)}" fill="${colors.accent}"/>`);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">
  <rect width="100%" height="100%" fill="${colors.ink}"/>
  <circle cx="${cx}" cy="${cy}" r="${ring}" fill="none" stroke="${colors.cream}" stroke-opacity="0.15" stroke-width="2"/>
  <circle cx="${dot.x}" cy="${dot.y}" r="7" fill="${colors.accent}"/>
  ${paths.join('\n  ')}
</svg>`;

  const logo = await sharp(join(root, 'src/assets/brand/logo.png')).resize(logoSize, logoSize).png().toBuffer();

  const png = await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: Math.round(cx - logoSize / 2), top: Math.round(cy - logoSize / 2) }])
    .png({ compressionLevel: 9 })
    .toBuffer();
  return new Uint8Array(png);
}
