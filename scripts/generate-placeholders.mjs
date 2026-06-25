/**
 * Generates cohesive, premium-looking branded SVG placeholders for every image
 * slot the site references. These are lightweight, same-origin vector assets so
 * the site renders cleanly during development and build. They are REPLACED with
 * real licensed photography in task T059 (see public/images/CREDITS.md).
 *
 * Run with: `node scripts/generate-placeholders.mjs`
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const IMG = path.join(ROOT, 'public', 'images');

// Warm luxury palette pairs [from, to, accent-on-dark]
const palettes = {
  walnut: ['#4a3526', '#2a1c11', '#d8b877'],
  pistachio: ['#6e7f4e', '#3f4a2a', '#e7e0c4'],
  gold: ['#b88a2a', '#7c5a14', '#fff3d6'],
  espresso: ['#3a2718', '#1a110a', '#c9a86a'],
  sand: ['#e7d6bd', '#cbb48f', '#3a2718'],
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function svg({ w, h, label, sub, palette }) {
  const [from, to, accent] = palettes[palette] ?? palettes.walnut;
  const dark = palette !== 'sand';
  const textColor = dark ? '#faf6ef' : '#3a2718';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="r" cx="0.7" cy="0.25" r="0.9">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#r)"/>
  <g fill="${accent}" fill-opacity="0.10">
    <circle cx="${w * 0.18}" cy="${h * 0.78}" r="${Math.min(w, h) * 0.14}"/>
    <circle cx="${w * 0.82}" cy="${h * 0.7}" r="${Math.min(w, h) * 0.09}"/>
    <circle cx="${w * 0.5}" cy="${h * 0.9}" r="${Math.min(w, h) * 0.06}"/>
  </g>
  <text x="50%" y="${sub ? '46%' : '52%'}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="${Math.round(Math.min(w, h) * 0.11)}" font-weight="700" fill="${textColor}">${esc(label)}</text>
  ${sub ? `<text x="50%" y="58%" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="${Math.round(Math.min(w, h) * 0.045)}" letter-spacing="2" fill="${textColor}" fill-opacity="0.8">${esc(sub)}</text>` : ''}
  <text x="50%" y="94%" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="${Math.round(Math.min(w, h) * 0.032)}" letter-spacing="4" fill="${textColor}" fill-opacity="0.6">DRY FRUIT HOUSE</text>
</svg>
`;
}

const assets = [
  // OG + hero
  { file: 'og/default.svg', w: 1200, h: 630, label: 'Dry Fruit House', sub: 'Premium Dry Fruits & Gifting', palette: 'espresso' },
  { file: 'hero/hero-main.svg', w: 1600, h: 1000, label: 'Nature’s Finest', sub: 'Hand-selected since 1984', palette: 'walnut' },
  { file: 'hero/hero-secondary.svg', w: 1200, h: 1400, label: 'Curated Daily', sub: '', palette: 'espresso' },
  // Categories
  { file: 'categories/almonds.svg', w: 900, h: 700, label: 'Almonds', sub: 'California & Mamra', palette: 'walnut' },
  { file: 'categories/cashews.svg', w: 900, h: 700, label: 'Cashews', sub: 'Whole W-320', palette: 'sand' },
  { file: 'categories/pistachios.svg', w: 900, h: 700, label: 'Pistachios', sub: 'Roasted & Salted', palette: 'pistachio' },
  { file: 'categories/walnuts.svg', w: 900, h: 700, label: 'Walnuts', sub: 'Kashmiri Kernels', palette: 'walnut' },
  { file: 'categories/raisins.svg', w: 900, h: 700, label: 'Raisins', sub: 'Golden & Black', palette: 'gold' },
  { file: 'categories/dates.svg', w: 900, h: 700, label: 'Dates', sub: 'Medjool & Ajwa', palette: 'espresso' },
  { file: 'categories/seeds.svg', w: 900, h: 700, label: 'Seeds', sub: 'Pumpkin · Chia · Sunflower', palette: 'pistachio' },
  { file: 'categories/gift-packs.svg', w: 900, h: 700, label: 'Gift Packs', sub: 'Festive Hampers', palette: 'gold' },
  { file: 'categories/healthy-snack-mixes.svg', w: 900, h: 700, label: 'Snack Mixes', sub: 'Trail & Wellness', palette: 'sand' },
  // Collections
  { file: 'collections/royal-selection.svg', w: 1000, h: 1200, label: 'Royal Selection', sub: 'Signature Box', palette: 'espresso' },
  { file: 'collections/festive-hampers.svg', w: 1000, h: 1200, label: 'Festive Hampers', sub: 'Seasonal Gifting', palette: 'gold' },
  { file: 'collections/daily-wellness.svg', w: 1000, h: 1200, label: 'Daily Wellness', sub: 'Everyday Vitality', palette: 'pistachio' },
  // Branches
  { file: 'branches/downtown-flagship.svg', w: 900, h: 650, label: 'Downtown Flagship', sub: 'Pune', palette: 'walnut' },
  { file: 'branches/riverside-gallery.svg', w: 900, h: 650, label: 'Riverside Gallery', sub: 'Pune', palette: 'espresso' },
  { file: 'branches/garden-city-boutique.svg', w: 900, h: 650, label: 'Garden City', sub: 'Bengaluru', palette: 'pistachio' },
  { file: 'branches/harbour-emporium.svg', w: 900, h: 650, label: 'Harbour Emporium', sub: 'Mumbai', palette: 'gold' },
  // About
  { file: 'about/story.svg', w: 1000, h: 800, label: 'Our Story', sub: 'Four decades of trust', palette: 'walnut' },
  { file: 'about/sourcing.svg', w: 1000, h: 800, label: 'Sourcing', sub: 'From orchard to home', palette: 'pistachio' },
  { file: 'about/hygiene.svg', w: 1000, h: 800, label: 'Purity', sub: 'Hygiene-first handling', palette: 'sand' },
];

// Gallery 1..8
const galleryLabels = [
  ['Orchard Harvest', 'walnut'],
  ['Roasting Craft', 'espresso'],
  ['Gift Atelier', 'gold'],
  ['Boutique Interior', 'sand'],
  ['Tasting Counter', 'pistachio'],
  ['Festive Hampers', 'gold'],
  ['Premium Platter', 'walnut'],
  ['Signature Box', 'espresso'],
];
galleryLabels.forEach(([label, palette], i) => {
  assets.push({
    file: `gallery/gallery-${i + 1}.svg`,
    w: 800,
    h: i % 3 === 0 ? 1000 : 800,
    label,
    sub: '',
    palette,
  });
});

async function main() {
  let count = 0;
  for (const a of assets) {
    const out = path.join(IMG, a.file);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, svg(a), 'utf8');
    count += 1;
  }
  console.log(`[generate-placeholders] Wrote ${count} SVG placeholder(s).`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
