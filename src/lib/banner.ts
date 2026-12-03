// Builds the cover image for the GitHub profile README at build time, in the
// style of the hero: the name in large type (first word filled, the rest
// outlined), a monospaced line with the role, and the logo inside its ring.
// Drawn at twice the size it is shown on GitHub, so it stays sharp on retina
// screens. Text is converted to vector paths with the site's own fonts.
import { join } from 'node:path';
import type opentype from 'opentype.js';
import sharp from 'sharp';
import { loadFont } from './og';
import { colors } from './tokens';

export const BANNER_WIDTH = 1760;
export const BANNER_HEIGHT = 480;

interface BannerOptions {
  name: string;
  /** Start of the monospaced line, e.g. "Data & Automation · Aurum Labs". */
  role: string;
  /** Dimmer end of the line, e.g. "Computer Science · UVA". */
  detail: string;
}

/** Horizontal offset that puts the first glyph's ink exactly at `x`. */
const inkStart = (font: opentype.Font, text: string, size: number) =>
  ((font.charToGlyph(text[0]).leftSideBearing ?? 0) * size) / font.unitsPerEm;

export async function renderBanner({ name, role, detail }: BannerOptions): Promise<Uint8Array> {
  const W = BANNER_WIDTH;
  const H = BANNER_HEIGHT;
  const [sans, mono] = await Promise.all([loadFont('ibm-plex-sans', 600), loadFont('ibm-plex-mono', 400)]);
  const pad = 104;

  // Logo on the right, inside a thin ring with an accent dot (same motif as the hero).
  const logoSize = 304;
  const ring = logoSize / 2 + 14;
  const cx = W - pad - ring;
  const cy = H / 2;
  const dot = { x: cx + ring * Math.SQRT1_2, y: cy - ring * Math.SQRT1_2 };

  // Name column. The first word carries a short accent bar, like a cursor.
  const columnEnd = cx - ring - 96;
  const columnWidth = columnEnd - pad;
  const [first, ...rest] = name.toUpperCase().split(' ');
  const second = rest.join(' ');
  const bar = { width: 112, height: 10, gap: 30 };
  const nameSize = Math.floor(
    Math.min(
      132,
      (columnWidth - bar.gap - bar.width) / sans.getAdvanceWidth(first, 1),
      second ? columnWidth / sans.getAdvanceWidth(second, 1) : Infinity,
    ),
  );
  const capHeight = ((sans.tables.os2?.sCapHeight ?? 700) / sans.unitsPerEm) * nameSize;
  const lineStep = nameSize * 0.98;

  // Monospaced line, shrunk only if it would not fit the column.
  const separator = '  /  ';
  const monoText = role + separator + detail;
  const dotGap = 34;
  const monoSize = Math.min(28, Math.floor((columnWidth - dotGap) / mono.getAdvanceWidth(monoText, 1)));
  const monoCap = monoSize * 0.7;

  const ruleGap = 46;
  const monoGap = 52 + monoCap;
  const blockHeight = capHeight + (second ? lineStep : 0) + ruleGap + monoGap;
  const y1 = (H - blockHeight) / 2 + capHeight;
  const y2 = y1 + (second ? lineStep : 0);
  const ruleY = y2 + ruleGap;
  const monoY = ruleY + monoGap;

  const firstX = pad - inkStart(sans, first, nameSize);
  const firstEnd = firstX + sans.getAdvanceWidth(first, nameSize);
  const parts: string[] = [
    `<path d="${sans.getPath(first, firstX, y1, nameSize).toPathData(2)}" fill="${colors.cream}"/>`,
    `<rect x="${firstEnd + bar.gap}" y="${y1 - bar.height}" width="${bar.width}" height="${bar.height}" fill="${colors.accent}"/>`,
  ];
  if (second) {
    const secondX = pad - inkStart(sans, second, nameSize);
    parts.push(
      `<path d="${sans.getPath(second, secondX, y2, nameSize).toPathData(2)}" fill="none" stroke="${colors.cream}" stroke-width="3" stroke-linejoin="round"/>`,
    );
  }
  parts.push(
    `<line x1="${pad}" y1="${ruleY}" x2="${columnEnd}" y2="${ruleY}" stroke="${colors.cream}" stroke-opacity="0.14" stroke-width="2"/>`,
    `<circle cx="${pad + 7}" cy="${monoY - monoCap / 2}" r="7" fill="${colors.accent}"/>`,
  );
  let x = pad + dotGap;
  for (const [text, opacity] of [
    [role, 0.92],
    [separator, 0.35],
    [detail, 0.6],
  ] as const) {
    parts.push(`<path d="${mono.getPath(text, x, monoY, monoSize).toPathData(2)}" fill="${colors.cream}" fill-opacity="${opacity}"/>`);
    x += mono.getAdvanceWidth(text, monoSize);
  }

  // Rounded card with transparent corners, so it sits well on GitHub's light and dark themes.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="32" fill="${colors.ink}" stroke="${colors.cream}" stroke-opacity="0.1" stroke-width="2"/>
  <circle cx="${cx}" cy="${cy}" r="${ring}" fill="none" stroke="${colors.cream}" stroke-opacity="0.15" stroke-width="2"/>
  <circle cx="${dot.x}" cy="${dot.y}" r="8" fill="${colors.accent}"/>
  ${parts.join('\n  ')}
</svg>`;

  const logo = await sharp(join(process.cwd(), 'src/assets/brand/logo.png')).resize(logoSize, logoSize).png().toBuffer();

  const png = await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: Math.round(cx - logoSize / 2), top: Math.round(cy - logoSize / 2) }])
    .png({ compressionLevel: 9 })
    .toBuffer();
  return new Uint8Array(png);
}
