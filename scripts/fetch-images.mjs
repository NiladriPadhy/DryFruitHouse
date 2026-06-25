/**
 * Fetch real, legally-usable photos from Wikimedia Commons for the Dry Fruit House
 * site, replacing the branded SVG placeholders.
 *
 * - Uses the Commons API (generator=search, filetype:bitmap) with a descriptive
 *   User-Agent (required, else 403).
 * - Downloads the per-result `thumburl` directly (aligned to that exact image).
 * - Captures attribution (title, artist, license) into image-credits.json.
 *
 * Re-runnable. Run: `node scripts/fetch-images.mjs [slotId ...]`
 * If slot ids are passed, only those slots are (re)fetched.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const UA =
  'DryFruitHouseSite/1.0 (static marketing demo; non-commercial) Node fetch';
const IMG_DIR = path.join(process.cwd(), 'public', 'images');
const CREDITS_OUT = path.join(IMG_DIR, 'image-credits.json');

/** Each slot: output path, search term(s), target width, orientation preference. */
const slots = [
  { id: 'hero-main', out: 'hero/hero-main.jpg', terms: ['dried fruits nuts assortment', 'mixed nuts bowl'], width: 1600, orient: 'land' },
  { id: 'hero-secondary', out: 'hero/hero-secondary.jpg', terms: ['dried fruit assortment', 'nuts and dried fruit'], width: 1100, orient: 'any' },
  { id: 'og-default', out: 'og/default.jpg', terms: ['dried apricots and nuts', 'nuts in wooden bowl', 'almonds walnuts hazelnuts'], width: 1200, orient: 'land' },

  { id: 'almonds', out: 'categories/almonds.jpg', terms: ['almonds', 'almond nuts'], width: 1000, orient: 'any' },
  { id: 'cashews', out: 'categories/cashews.jpg', terms: ['cashew nuts snack', 'roasted cashew nuts', 'cashews bowl'], width: 1000, orient: 'any' },
  { id: 'pistachios', out: 'categories/pistachios.jpg', terms: ['shelled pistachios', 'pistachio nuts snack', 'pistachio kernels'], width: 1000, orient: 'any' },
  { id: 'walnuts', out: 'categories/walnuts.jpg', terms: ['walnut kernels', 'shelled walnuts', 'walnut halves food'], width: 1000, orient: 'any' },
  { id: 'raisins', out: 'categories/raisins.jpg', terms: ['raisins', 'sultana raisins'], width: 1000, orient: 'any' },
  { id: 'dates', out: 'categories/dates.jpg', terms: ['dried dates fruit', 'medjool dates bowl', 'dates food snack'], width: 1000, orient: 'any' },
  { id: 'seeds', out: 'categories/seeds.jpg', terms: ['pumpkin seeds', 'mixed seeds food'], width: 1000, orient: 'any' },
  { id: 'gift-packs', out: 'categories/gift-packs.jpg', terms: ['dry fruit gift box', 'diwali dry fruit gift', 'nuts gift pack'], width: 1000, orient: 'any' },
  { id: 'healthy-snack-mixes', out: 'categories/healthy-snack-mixes.jpg', terms: ['trail mix nuts dried fruit', 'mixed nuts raisins'], width: 1000, orient: 'any' },

  { id: 'royal-selection', out: 'collections/royal-selection.jpg', terms: ['dried apricots figs dates bowl', 'dry fruits in bowl', 'dried fruit selection plate'], width: 1100, orient: 'any' },
  { id: 'festive-hampers', out: 'collections/festive-hampers.jpg', terms: ['dried fruit gift basket', 'fruit gift basket', 'wicker basket dried fruit'], width: 1100, orient: 'any' },
  { id: 'daily-wellness', out: 'collections/daily-wellness.jpg', terms: ['mixed nuts and seeds bowl', 'nuts seeds healthy bowl', 'muesli nuts'], width: 1100, orient: 'any' },

  { id: 'about-story', out: 'about/story.jpg', terms: ['dried fruit market stall', 'nuts market bazaar'], width: 1100, orient: 'any' },
  { id: 'about-sourcing', out: 'about/sourcing.jpg', terms: ['almond orchard', 'walnut tree harvest'], width: 1100, orient: 'any' },
  { id: 'about-hygiene', out: 'about/hygiene.jpg', terms: ['nuts in glass jars', 'dried fruit storage jars'], width: 1100, orient: 'any' },

  { id: 'branch-1', out: 'branches/downtown-flagship.jpg', terms: ['dried fruit shop', 'nuts shop store'], width: 1000, orient: 'land' },
  { id: 'branch-2', out: 'branches/riverside-gallery.jpg', terms: ['dry fruit shop interior', 'nut shop bazaar', 'spice bazaar nuts'], width: 1000, orient: 'land' },
  { id: 'branch-3', out: 'branches/garden-city-boutique.jpg', terms: ['spice and nuts shop', 'grocery dried fruit'], width: 1000, orient: 'land' },
  { id: 'branch-4', out: 'branches/harbour-emporium.jpg', terms: ['dried fruit market stall', 'nuts grocery shop', 'spice shop interior'], width: 1000, orient: 'land' },

  { id: 'gallery-1', out: 'gallery/gallery-1.jpg', terms: ['almond harvest', 'almond tree nuts'], width: 900, orient: 'any' },
  { id: 'gallery-2', out: 'gallery/gallery-2.jpg', terms: ['roasted nuts', 'roasted almonds'], width: 900, orient: 'any' },
  { id: 'gallery-3', out: 'gallery/gallery-3.jpg', terms: ['nuts gift hamper', 'dried fruit gift box'], width: 900, orient: 'any' },
  { id: 'gallery-4', out: 'gallery/gallery-4.jpg', terms: ['dried fruit shop interior', 'nuts shop counter'], width: 900, orient: 'any' },
  { id: 'gallery-5', out: 'gallery/gallery-5.jpg', terms: ['nuts display market', 'dried fruits stall'], width: 900, orient: 'any' },
  { id: 'gallery-6', out: 'gallery/gallery-6.jpg', terms: ['dried fruits assortment', 'mixed dried fruit'], width: 900, orient: 'any' },
  { id: 'gallery-7', out: 'gallery/gallery-7.jpg', terms: ['mixed nuts plate', 'assorted nuts platter', 'nuts bowl'], width: 900, orient: 'any' },
  { id: 'gallery-8', out: 'gallery/gallery-8.jpg', terms: ['dates dried fruit bowl', 'dates fruit'], width: 900, orient: 'any' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** fetch with retry/backoff on HTTP 429 (Wikimedia thumb-render throttle). */
async function fetchRetry(urlStr, tries = 5) {
  let wait = 2000;
  for (let i = 0; i < tries; i++) {
    const res = await fetch(urlStr, { headers: { 'User-Agent': UA } });
    if (res.status !== 429) return res;
    await sleep(wait);
    wait = Math.min(wait * 2, 20000);
  }
  return fetch(urlStr, { headers: { 'User-Agent': UA } });
}

const BAD = /(logo|icon|map|diagram|chart|coat of arms|flag|seal|svg|drawing|label|sign|barcode|tree|orchard|plant|leaf|leaves|palm|botanical|illustration|advertisement|poster|packet|donut|do-nuts|breakfast|blossom|flower|pansy|pansies|gladiolus|engraving|lithograph|menu|magazine|advert|vintage|antique|catalog|cat|kitten|newspaper|book|cover|bill of fare|recipe|powdered)/i;

async function searchCommons(term, width) {
  const url =
    'https://commons.wikimedia.org/w/api.php' +
    '?action=query&format=json&generator=search&gsrnamespace=6' +
    `&gsrsearch=${encodeURIComponent('filetype:bitmap ' + term)}` +
    '&gsrlimit=12&prop=imageinfo&iiprop=url|size|mime|extmetadata' +
    `&iiurlwidth=${width}`;
  const res = await fetchRetry(url);
  if (!res.ok) throw new Error(`search ${res.status} for "${term}"`);
  const data = await res.json();
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
  return pages.sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
}

function pick(pages, orient) {
  const candidates = pages
    .map((p) => ({ title: p.title, info: p.imageinfo?.[0] }))
    .filter((c) => c.info?.thumburl && /image\/(jpeg|png)/.test(c.info.mime))
    .filter((c) => !BAD.test(c.title))
    .filter((c) => (c.info.width ?? 0) >= 600 && (c.info.height ?? 0) >= 400);

  const score = (c) => {
    const w = c.info.thumbwidth ?? c.info.width;
    const h = c.info.thumbheight ?? c.info.height;
    const ar = w / h;
    let s = 0;
    if (orient === 'land') s += ar >= 1.2 && ar <= 2.2 ? 3 : ar >= 1 ? 1 : -2;
    else if (orient === 'port') s += ar <= 0.9 ? 3 : ar <= 1.1 ? 1 : -1;
    else s += ar >= 0.6 && ar <= 1.8 ? 2 : 0;
    return s;
  };
  candidates.sort((a, b) => score(b) - score(a));
  return candidates[0];
}

function attribution(info) {
  const ex = info.extmetadata ?? {};
  const strip = (v) => (v?.value ? String(v.value).replace(/<[^>]*>/g, '').trim() : undefined);
  return {
    artist: strip(ex.Artist),
    license: strip(ex.LicenseShortName),
    licenseUrl: strip(ex.LicenseUrl),
    source: info.descriptionshorturl || info.descriptionurl,
  };
}

async function download(urlStr, outPath) {
  const res = await fetchRetry(urlStr);
  if (!res.ok) throw new Error(`download ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, buf);
  return buf.length;
}

async function main() {
  const only = process.argv.slice(2);
  const todo = only.length ? slots.filter((s) => only.includes(s.id)) : slots;

  let credits = {};
  try {
    credits = JSON.parse(await fs.readFile(CREDITS_OUT, 'utf8'));
  } catch {
    /* first run */
  }

  for (const slot of todo) {
    // Skip slots already downloaded (unless explicitly requested by id).
    if (!only.length) {
      try {
        await fs.access(path.join(IMG_DIR, slot.out));
        console.log(`= ${slot.id}: already have ${slot.out}, skipping`);
        continue;
      } catch {
        /* not downloaded yet */
      }
    }
    let done = false;
    for (const term of slot.terms) {
      try {
        const pages = await searchCommons(term, slot.width);
        const best = pick(pages, slot.orient);
        if (!best) {
          console.log(`· ${slot.id}: no candidate for "${term}", trying next term`);
          await sleep(400);
          continue;
        }
        const outPath = path.join(IMG_DIR, slot.out);
        const bytes = await download(best.info.thumburl, outPath);
        credits[slot.out] = {
          title: best.title,
          term,
          ...attribution(best.info),
          bytes,
        };
        console.log(
          `✓ ${slot.id.padEnd(20)} ${slot.out.padEnd(40)} ${(bytes / 1024).toFixed(0)}KB  ${best.title}`,
        );
        done = true;
        break;
      } catch (e) {
        console.log(`! ${slot.id} "${term}": ${e.message}`);
        await sleep(600);
      }
    }
    if (!done) console.log(`✗ ${slot.id}: FAILED all terms`);
    await sleep(1500);
  }

  await fs.writeFile(CREDITS_OUT, JSON.stringify(credits, null, 2));
  console.log(`\nWrote attribution to ${path.relative(process.cwd(), CREDITS_OUT)}`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
