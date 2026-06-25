# Quickstart: Premium Dry Fruits Marketing Website

**Feature**: `001-premium-dryfruit-website` | **Date**: 2026-06-14 | **Plan**: [plan.md](./plan.md)

How to scaffold, run, and ship the static site. This is implementation guidance; the
ordered task list is produced by `/speckit.tasks`.

## Prerequisites

- Node.js 20 LTS and npm (or pnpm)
- A Vercel account (for deployment)
- A form-service account (e.g., Web3Forms) for the contact form access key

## 1. Scaffold

```bash
# From the repository root (DryFruitHouse/)
npx create-next-app@latest . \
  --typescript --tailwind --eslint --app --src-dir=false --import-alias "@/*"
```

Then add the project dependencies:

```bash
npm install motion react-hook-form zod lucide-react next-image-export-optimizer
# Optional accessible primitives (accordion / dialog / select):
npm install @radix-ui/react-accordion @radix-ui/react-dialog @radix-ui/react-select
```

## 2. Configure static export + build-time image optimization

`next.config.mjs`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    loader: 'custom',
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  env: {
    nextImageExportOptimizer_imageFolderPath: 'public/images',
    nextImageExportOptimizer_exportFolderPath: 'out',
    nextImageExportOptimizer_quality: '80',
    nextImageExportOptimizer_generateAndUseBlurImages: 'true',
  },
};
export default nextConfig;
```

Add to `package.json` scripts (per `next-image-export-optimizer` docs):

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build && next-image-export-optimizer",
    "postexport": "next-image-export-optimizer"
  }
}
```

> If `next-image-export-optimizer` lags the pinned Next/React versions, fall back to a
> `sharp` build script that emits WebP/AVIF + `srcset` (see research.md §3).

## 3. Environment variables

Create `.env.local` (never commit) and `.env.example` (commit, no values):

```bash
# .env.example
NEXT_PUBLIC_FORM_ACCESS_KEY=    # public form-service access key (non-secret)
NEXT_PUBLIC_SITE_URL=           # e.g. https://www.example.com
```

## 4. Establish the content surface

Create typed content under `content/` per [data-model.md](./data-model.md) and
[contracts/content-schema.ts](./contracts/content-schema.ts):

- `content/site.ts` — brand name, contact, nav, social, OG defaults
- `content/branches.ts` — 3–6 branches (name, phone, address, hours, map)
- `content/categories.ts` — the 9 baseline categories
- `content/collections.ts`, `content/gallery.ts`, `content/faqs.ts`

Put the shared types in `lib/types.ts` (re-export the contract interfaces).

## 5. Design tokens

In `app/globals.css`, define CSS variables for the warm luxury palette (espresso/walnut,
almond cream, pistachio/olive, gold accent), the serif+sans type scale, spacing, and radii.
Wire fonts via `next/font` in `app/layout.tsx`. Ensure all token color pairings meet
WCAG 2.1 AA contrast.

## 6. Build pages & components

Implement routes under `app/` and components under `components/` per the plan's structure.
Key rules:
- One `<h1>` per page; semantic landmarks; descriptive `alt` text.
- Use `ExportedImage` (from the optimizer) for all content imagery.
- Gate animations behind `prefers-reduced-motion` (Framer Motion `useReducedMotion`).
- Contact form: `react-hook-form` + `zod` (`lib/validation.ts`); POST to the form service;
  honeypot + idle/validating/submitting/success/error states.
- SEO: per-page `metadata`; JSON-LD via `lib/schema.ts`; `app/sitemap.ts` + `app/robots.ts`.

## 7. Run locally

```bash
npm run dev      # http://localhost:3000
```

## 8. Build & preview the static export

```bash
npm run build    # emits ./out (pure static)
npx serve out    # preview the exported site
```

## 9. Deploy to Vercel

```bash
# Connect the repo in the Vercel dashboard (framework auto-detected), or:
npx vercel        # preview deploy
npx vercel --prod # production deploy
```

Set `NEXT_PUBLIC_FORM_ACCESS_KEY` and `NEXT_PUBLIC_SITE_URL` in Vercel → Project →
Settings → Environment Variables.

## 10. Quality gates (no test suite)

Verify before merging/shipping (Constitution Principles III–V, Development Workflow):

- [ ] `npm run build` succeeds and emits `./out` static output
- [ ] Lighthouse **mobile ≥ 90** for Performance, Accessibility, Best Practices, SEO on all pages
- [ ] Core Web Vitals (p75 mobile): LCP < 2.5s, CLS < 0.1, INP < 200ms
- [ ] Every page has unique title + meta description + OG/Twitter; one `<h1>`
- [ ] `Organization` + per-branch `LocalBusiness` JSON-LD validate with no errors
- [ ] `sitemap.xml` and `robots.txt` are generated
- [ ] Keyboard-only navigation works; visible focus; AA contrast
- [ ] `prefers-reduced-motion` disables non-essential motion
- [ ] No horizontal scroll from 320px upward; layout stable while images load
- [ ] No cart/checkout/payment/login/admin surface anywhere
- [ ] Browser console is free of errors on all pages

## Reference

- Feature spec: [spec.md](./spec.md)
- Research & decisions: [research.md](./research.md)
- Data model: [data-model.md](./data-model.md)
- Contracts: [contracts/](./contracts/)
