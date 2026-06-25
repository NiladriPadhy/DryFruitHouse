/**
 * Build a single labeled montage grid of all downloaded slot images so they can
 * be eyeballed for relevance in one view. Output: /tmp/dfh-montage.jpg
 * Run: node scripts/montage.mjs
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import sharp from 'sharp';

const IMG = path.join(process.cwd(), 'public', 'images');

const slots = [
  'hero/hero-main', 'og/default',
  'categories/almonds', 'categories/cashews', 'categories/pistachios',
  'categories/walnuts', 'categories/raisins', 'categories/dates',
  'categories/seeds', 'categories/gift-packs', 'categories/healthy-snack-mixes',
  'collections/royal-selection', 'collections/festive-hampers', 'collections/daily-wellness',
  'about/story', 'about/sourcing', 'about/hygiene',
  'branches/downtown-flagship', 'branches/riverside-gallery',
  'branches/garden-city-boutique', 'branches/harbour-emporium',
  'gallery/gallery-1', 'gallery/gallery-2', 'gallery/gallery-3', 'gallery/gallery-4',
  'gallery/gallery-5', 'gallery/gallery-6', 'gallery/gallery-7', 'gallery/gallery-8',
];

const COLS = 5;
const CW = 360;
const IH = 240;
const LH = 26;
const CH = IH + LH;

function labelSvg(text) {
  const safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return Buffer.from(
    `<svg width="${CW}" height="${LH}"><rect width="${CW}" height="${LH}" fill="#241710"/><text x="6" y="18" font-family="monospace" font-size="14" fill="#f4d58d">${safe}</text></svg>`,
  );
}

async function cell(slot) {
  const file = path.join(IMG, slot + '.jpg');
  let img;
  try {
    img = await sharp(file).resize(CW, IH, { fit: 'cover' }).toBuffer();
  } catch {
    img = await sharp({
      create: { width: CW, height: IH, channels: 3, background: '#900' },
    })
      .jpeg()
      .toBuffer();
  }
  const canvas = sharp({
    create: { width: CW, height: CH, channels: 3, background: '#000' },
  });
  return canvas
    .composite([
      { input: img, top: 0, left: 0 },
      { input: labelSvg(slot), top: IH, left: 0 },
    ])
    .jpeg()
    .toBuffer();
}

async function main() {
  const rows = Math.ceil(slots.length / COLS);
  const W = COLS * CW;
  const H = rows * CH;
  const cells = await Promise.all(slots.map(cell));
  const composites = cells.map((buf, i) => ({
    input: buf,
    top: Math.floor(i / COLS) * CH,
    left: (i % COLS) * CW,
  }));
  await sharp({ create: { width: W, height: H, channels: 3, background: '#000' } })
    .composite(composites)
    .jpeg({ quality: 82 })
    .toFile('/tmp/dfh-montage.jpg');
  console.log(`Montage written: /tmp/dfh-montage.jpg (${W}x${H})`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
