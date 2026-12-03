// Generates the site's logo and icon files from the original artwork in assets/.
// The source PNG has a white square background; this crops it to the circle
// and makes everything outside the circle transparent.
//
// Outputs:
//   src/assets/brand/logo.png   circle logo used on the page (1024 px)
//   public/favicon.ico          16, 32 and 48 px
//   public/apple-touch-icon.png 180 px on the ink background (iOS home screen)
//   public/icon-192.png         web app manifest icons
//   public/icon-512.png
//
// Usage: node scripts/build-logo.mjs
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const source = fileURLToPath(new URL('assets/Ducky.png', root));
const outDir = new URL('src/assets/brand/', root);
const publicDir = new URL('public/', root);
const INK = '#141414'; // keep in sync with src/lib/tokens.ts
const OUTPUT_SIZE = 1024;

const { data, info } = await sharp(source).removeAlpha().raw().toBuffer({ resolveWithObject: true });

// Bounding box of every pixel that is clearly not part of the white background.
let minX = info.width;
let minY = info.height;
let maxX = 0;
let maxY = 0;
for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const i = (y * info.width + x) * info.channels;
    if (data[i] < 200 || data[i + 1] < 200 || data[i + 2] < 200) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

const diameter = Math.max(maxX - minX, maxY - minY) + 1;
const cx = (minX + maxX) / 2;
const cy = (minY + maxY) / 2;
const left = Math.round(cx - diameter / 2);
const top = Math.round(cy - diameter / 2);

// Mask slightly inside the outer edge so no white anti-aliasing halo survives.
const r = diameter / 2 - 6;
const mask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${diameter}" height="${diameter}"><circle cx="${diameter / 2}" cy="${diameter / 2}" r="${r}" fill="#000"/></svg>`,
);

const circle = await sharp(source)
  .extract({ left, top, width: diameter, height: diameter })
  .ensureAlpha()
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();

await mkdir(outDir, { recursive: true });
await sharp(circle)
  .resize(OUTPUT_SIZE, OUTPUT_SIZE)
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(fileURLToPath(new URL('logo.png', outDir)));

console.log(`Circle: ${diameter}px at (${left}, ${top}) → src/assets/brand/logo.png (${OUTPUT_SIZE}px)`);

// Transparent circle at a given size.
const icon = (size) => sharp(circle).resize(size, size).png({ compressionLevel: 9, palette: size > 48 }).toBuffer();

// Circle centred on the ink background with some padding (no transparency).
const onInk = async (size, padding) => {
  const inner = Math.round(size * (1 - padding * 2));
  return sharp({ create: { width: size, height: size, channels: 4, background: INK } })
    .composite([{ input: await icon(inner), gravity: 'centre' }])
    .png({ compressionLevel: 9, palette: true })
    .toBuffer();
};

// ICO container holding PNG images (supported by every current browser).
function toIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(({ data }) => data)]);
}

await mkdir(publicDir, { recursive: true });
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(async (size) => ({ size, data: await icon(size) })));
await writeFile(fileURLToPath(new URL('favicon.ico', publicDir)), toIco(icoImages));
await writeFile(fileURLToPath(new URL('apple-touch-icon.png', publicDir)), await onInk(180, 0.08));
await writeFile(fileURLToPath(new URL('icon-192.png', publicDir)), await icon(192));
await writeFile(fileURLToPath(new URL('icon-512.png', publicDir)), await onInk(512, 0.1));
console.log('Icons → public/favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png');
