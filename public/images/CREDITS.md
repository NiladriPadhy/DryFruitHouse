# Image Credits & Provenance

This file tracks the source, license, and attribution for every image asset used on
the Dry Fruit House website, in line with the project's image policy (Constitution
Principle II) and SEO/asset plan.

## Current status: REAL PHOTOS (Wikimedia Commons)

The content images in `public/images/` are **real photographs sourced from Wikimedia
Commons** under open licenses (CC0, CC BY, CC BY-SA, or public domain), downloaded via
`scripts/fetch-images.mjs`. The brand mark (`og/logo.svg`) and `favicon.svg` remain
original vector art.

Machine-readable provenance for every file is in
[`image-credits.json`](./image-credits.json) (title, author, license, source URL).

**Attribution note:** CC BY and CC BY-SA images legally require visible author + license
attribution. This page satisfies that requirement. If you replace any image with your own
licensed/original photography, update this table and `image-credits.json` accordingly, and
keep filenames stable so no code changes are needed.

## Attribution log

| File | Title (Wikimedia Commons) | Author | License |
|------|---------------------------|--------|---------|
| `hero/hero-main.jpg` | Dried Fruits and Traditional Festive Treats in Fes Medina | AdilElouarti | CC0 |
| `og/default.jpg` | Moroccan Dried Fruit and Nuts | Alex Proimos | CC BY 2.0 |
| `categories/almonds.jpg` | Almonds — in shell, cracked, shelled, blanched | Ivar Leidus | CC BY-SA 4.0 |
| `categories/cashews.jpg` | Cashew Nuts as Healthy Nutrition Packed Snack | Elmer Centeno Guevarra | CC BY-SA 4.0 |
| `categories/pistachios.jpg` | Pistachios in shells | Madmaxmarchhare | CC BY-SA 3.0 |
| `categories/walnuts.jpg` | White walnut kernels | Fumikas Sagisavas | CC0 |
| `categories/raisins.jpg` | Raisins 01 | Paweł Kuźniar | CC BY-SA 3.0 |
| `categories/dates.jpg` | Dates 10-8-09 | Loorie Cooper | Public domain |
| `categories/seeds.jpg` | Pumpkin Seeds macro 1 | Daniel Schwen | CC BY 3.0 |
| `categories/gift-packs.jpg` | Diwali special dry fruit box | Anushkaboyo | CC BY-SA 4.0 |
| `categories/healthy-snack-mixes.jpg` | Planters Trail Mix | Evan-Amos | CC0 |
| `collections/royal-selection.jpg` | Moroccan Dried Fruit and Nuts | Alex Proimos | CC BY 2.0 |
| `collections/festive-hampers.jpg` | Harvest of almonds | Davidbena | CC BY-SA 4.0 |
| `collections/daily-wellness.jpg` | Banana Mango Nut Bowl | HaJunkiyada | CC BY-SA 4.0 |
| `about/story.jpg` | Dried fruit stall in the open | E4024 | CC BY-SA 4.0 |
| `about/sourcing.jpg` | Almond Orchard Trees (GN05798) | Frank Hurley | CC0 |
| `about/hygiene.jpg` | Glass jars filled with various grains and pasta | Shixart1985 | CC BY 2.0 |
| `branches/downtown-flagship.jpg` | Dried fruit shop | Neslihan Turan | CC BY-SA 4.0 |
| `branches/riverside-gallery.jpg` | Dried fruit shop in Isfahan, Iran | Stefano Vigorelli | CC BY-SA 4.0 |
| `branches/garden-city-boutique.jpg` | Istanbul 028 (spice & nuts shop) | Steve Evans | CC BY 2.0 |
| `branches/harbour-emporium.jpg` | Dried fruit stall in the open | E4024 | CC BY-SA 4.0 |
| `gallery/gallery-1.jpg` | Harvest of almonds | Davidbena | CC BY-SA 4.0 |
| `gallery/gallery-2.jpg` | Roasted Cashew Nuts | Choo Yut Shing | CC BY 2.0 |
| `gallery/gallery-3.jpg` | Diwali special dry fruit box | Anushkaboyo | CC BY-SA 4.0 |
| `gallery/gallery-4.jpg` | Dried fruit shop in Isfahan, Iran | Stefano Vigorelli | CC BY-SA 4.0 |
| `gallery/gallery-5.jpg` | La Boqueria — sweets, nuts & dry fruits | Gveret Tered | CC BY-SA 3.0 |
| `gallery/gallery-6.jpg` | Dried Fruits and Festive Treats, Fes Medina | AdilElouarti | CC0 |
| `gallery/gallery-7.jpg` | Mixed nuts assortment | HaJunkiyada | CC BY-SA 4.0 |
| `gallery/gallery-8.jpg` | Dates fruit | Hajia Hijjah | CC BY-SA 4.0 |

Full source URLs (Wikimedia Commons `curid`s) and license URLs are recorded in
[`image-credits.json`](./image-credits.json).

## Re-fetching or replacing images

- Re-run all: `node scripts/fetch-images.mjs` (skips files already present).
- Re-fetch specific slots: `node scripts/fetch-images.mjs <slotId> ...`.
- Review relevance: `node scripts/montage.mjs` → open `/tmp/dfh-montage.jpg`.
- To use your own photography, drop files at the same paths (keep names) and run
  `npm run optimize:images` if you add high-resolution raster sources under
  `public/images/_raw/`.

> Filenames are stable contracts: `content/*.ts` and the page components reference these
> exact paths, so swapping an image needs no code changes.
