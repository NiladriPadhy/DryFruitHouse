/**
 * One-off: re-encode every downloaded photo in public/images to an optimized,
 * correctly-formatted JPEG with sane max dimensions (Constitution Principle III).
 * Fixes PNG-saved-as-.jpg files and shrinks the total payload.
 * Run: node scripts/reencode-images.mjs
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import sharp from 'sharp';

const IMG = path.join(process.cwd(), 'public', 'images');
const CREAM = { r: 250, g: 246, b: 239 };

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(full);
    else if (/\.jpe?g$/i.test(e.name)) yield full;
  }
}

function capFor(file) {
  if (file.includes('/hero/')) return 1600;
  if (file.includes('/og/')) return 1200;
  return 1100;
}

async function main() {
  let before = 0;
  let after = 0;
  for await (const file of walk(IMG)) {
    const stat = await fs.stat(file);
    before += stat.size;
    const cap = capFor(file);
    const out = await sharp(file)
      .rotate() // honor EXIF orientation
      .resize({ width: cap, withoutEnlargement: true })
      .flatten({ background: CREAM }) // drop alpha (PNGs) onto cream
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();
    await fs.writeFile(file, out);
    after += out.length;
    console.log(
      `${path.relative(IMG, file).padEnd(40)} ${(stat.size / 1024).toFixed(0)}KB → ${(out.length / 1024).toFixed(0)}KB`,
    );
  }
  console.log(
    `\nTotal: ${(before / 1024 / 1024).toFixed(1)}MB → ${(after / 1024 / 1024).toFixed(1)}MB`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
