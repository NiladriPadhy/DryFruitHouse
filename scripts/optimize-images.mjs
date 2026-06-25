/**
 * Build-time image optimization (Constitution Principle III).
 *
 * Converts source raster images placed in `public/images/_raw/<category>/`
 * into responsive, modern-format derivatives (AVIF + WebP) written next to
 * their category folder in `public/images/<category>/`.
 *
 * Safe to run anytime: if there is no `_raw` directory it exits cleanly, so it
 * never breaks installs or builds. Run manually with: `npm run optimize:images`.
 *
 * SVG placeholders are already optimal and are ignored by this script.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'public', 'images', '_raw');
const OUT_DIR = path.join(ROOT, 'public', 'images');
const WIDTHS = [640, 960, 1280, 1920];
const RASTER = new Set(['.jpg', '.jpeg', '.png']);

async function pathExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

async function main() {
  if (!(await pathExists(SRC_DIR))) {
    console.log(
      '[optimize-images] No public/images/_raw directory found — nothing to do.',
    );
    return;
  }

  let sharp;
  try {
    ({ default: sharp } = await import('sharp'));
  } catch {
    console.warn('[optimize-images] sharp is not installed — skipping.');
    return;
  }

  let count = 0;
  for await (const file of walk(SRC_DIR)) {
    const ext = path.extname(file).toLowerCase();
    if (!RASTER.has(ext)) continue;

    const rel = path.relative(SRC_DIR, file);
    const base = rel.slice(0, -ext.length);
    const outBase = path.join(OUT_DIR, base);
    await fs.mkdir(path.dirname(outBase), { recursive: true });

    const meta = await sharp(file).metadata();
    const widths = WIDTHS.filter((w) => w <= (meta.width ?? Infinity));
    if (widths.length === 0) widths.push(meta.width ?? 1280);

    for (const w of widths) {
      await sharp(file)
        .resize({ width: w, withoutEnlargement: true })
        .avif({ quality: 55 })
        .toFile(`${outBase}-${w}.avif`);
      await sharp(file)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(`${outBase}-${w}.webp`);
      count += 2;
    }
  }
  console.log(`[optimize-images] Generated ${count} optimized image(s).`);
}

main().catch((err) => {
  console.error('[optimize-images] Failed:', err);
  process.exitCode = 1;
});
