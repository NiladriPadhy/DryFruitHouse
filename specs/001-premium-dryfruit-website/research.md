# Phase 0 Research: Premium Dry Fruits Marketing Website

**Feature**: `001-premium-dryfruit-website` | **Date**: 2026-06-14 | **Plan**: [plan.md](./plan.md)

This document resolves the technical unknowns and ratifies the stack choices recommended
in the specification, evaluated against the Dry Fruit House Constitution v1.0.0. Each
decision lists what was chosen, why, and the alternatives considered.

---

## 1. Framework

- **Decision**: **Next.js 15+ (App Router) with static export (`output: 'export'`)**.
- **Rationale**:
  - First-class Vercel support and zero-config deploys; static export emits pure
    HTML/CSS/JS satisfying constitution Principle I (static-first, no runtime app server).
  - File-based routing and React Server Components keep page JS minimal while allowing
    interactive client components only where needed (form, nav, gallery, animations).
  - Best-in-class metadata/SEO story (Metadata API, `sitemap.ts`, `robots.ts`) directly
    serving Principle IV.
  - Matches the user's stated preference for a React-based SSG framework and the
    constitution's explicit example ("Next.js with static export, or Astro").
- **Alternatives considered**:
  - **Astro**: Excellent for minimal-JS content sites with built-in image optimization;
    rejected only because the brief prefers a React-based stack and the team benefits
    from a single React component model. Astro remains a valid fallback.
  - **Gatsby**: Mature SSG but heavier, slower builds, declining momentum.
  - **Plain Vite + React**: No built-in routing/SEO/image conventions; more glue code.

## 2. Static Export vs. Vercel SSG + Image Optimization

- **Decision**: Use **true static export** (`output: 'export'`) so the only deploy
  artifacts are static files. Do **not** rely on Vercel's runtime Image Optimization API.
- **Rationale**: The constitution permits **at most one** stateless serverless function
  (reserved for the contact form, and even that is avoided by using a third-party form
  service). Vercel's runtime image optimization is an additional serverless touchpoint, so
  avoiding it keeps us strictly within Principle I. Build-time optimization (below) still
  satisfies Principle III.
- **Alternatives considered**: Standard Next.js on Vercel (SSG pages + runtime
  `next/image`). Rejected to honor the strict "static output / single function" rule and
  to keep hosting portable and cost-free.

## 3. Image Optimization (build-time)

- **Decision**: **`next-image-export-optimizer`** wrapping `next/image`, producing
  responsive **WebP/AVIF** variants at build time from source images in `public/images/`.
  Set `images.unoptimized` appropriately as required by the package/static export.
- **Rationale**: Static export disables the runtime image optimizer, but the constitution
  (Principle III + Technology Constraints) mandates **build-time** optimization with
  modern formats, responsive sizes, and explicit dimensions to protect Core Web Vitals.
  This package is purpose-built for static export and keeps the `next/image` ergonomics
  (placeholder, sizing, lazy-loading).
- **Alternatives considered**:
  - **Manual `sharp` build script + `<picture>`/`srcset`**: Works but more bespoke glue
    to maintain; kept as a fallback if the package lags Next/React versions.
  - **`images.unoptimized: true` with raw images**: Rejected \u2014 violates the build-time
    optimization requirement and risks poor LCP/CLS.
- **Note for setup**: Verify the optimizer's compatibility with the pinned Next.js/React
  versions during project initialization; fall back to the `sharp` script if incompatible.

## 4. Styling System

- **Decision**: **Tailwind CSS v4** with a centralized **design-token** layer (CSS
  variables for color, type scale, spacing, radii) defined in `globals.css`.
- **Rationale**: Utility-first Tailwind yields small production CSS, fast iteration, and
  easy mobile-first responsive design (Principle V). Centralized tokens enforce the
  premium, consistent visual identity (Principle II) and make WCAG AA contrast choices
  explicit and reusable.
- **Alternatives considered**: CSS Modules / vanilla-extract (more boilerplate, slower to
  build a cohesive design system); styled-components (runtime cost, discouraged for SSG).

## 5. Animation

- **Decision**: **Framer Motion** (`motion`) for reveal-on-scroll, hover micro-
  interactions, and subtle parallax; plain CSS transitions for the lightest effects.
- **Rationale**: Declarative, GPU-friendly (transform/opacity), with built-in
  `useReducedMotion` / `MotionConfig` to honor `prefers-reduced-motion` (Principles III &
  V). Tasteful, not excessive (Principle II).
- **Alternatives considered**: GSAP (powerful but heavier and another paradigm);
  CSS-only (insufficient for orchestrated scroll reveals); Lottie (asset weight, overkill).
- **Guardrail**: Animate only `transform` and `opacity`; never animate layout properties;
  gate non-essential motion behind reduced-motion.

## 6. Form Handling & Submission (static-friendly)

- **Decision**: **`react-hook-form` + `zod`** for client-side validation; submit via a
  **third-party form service (e.g., Web3Forms)** using a public access key, called
  directly from the client. **Zero serverless functions** in the baseline.
- **Rationale**: Pure-static-compatible (Principle I), no database/backend (Principle VI),
  strong inline validation UX with accessible error messaging, and clear
  idle/validating/submitting/success/error states. The access key is non-secret but still
  injected via an environment variable per Principle constraints; any true secret would
  stay server-side.
- **Alternatives considered**:
  - **Single Vercel serverless/edge relay**: Permitted by the constitution (one function)
    and kept as an option if server-side secret handling or custom email routing is
    needed; not required for the baseline.
  - **Formspree / Getform / Basin**: Equivalent third-party options; interchangeable.
  - **Netlify Forms**: Rejected \u2014 host-specific, not aligned with Vercel deployment.
- **Anti-spam**: Honeypot field + the provider's built-in spam protection / optional
  captcha.

## 7. SEO Approach

- **Decision**: Next.js **Metadata API** for per-page title/description/canonical +
  **Open Graph/Twitter** cards; **JSON-LD** via injected `<script type="application/ld+json">`
  for `Organization` (site-wide) and `LocalBusiness` (per branch); build-time
  **`app/sitemap.ts`** and **`app/robots.ts`**.
- **Rationale**: Fully satisfies Principle IV with framework-native, statically-exported
  output (no runtime needed). One `<h1>` per page enforced via semantic layout.
- **Alternatives considered**: `next-seo` (extra dep; the native Metadata API now covers
  it); `next-sitemap` postbuild (works, but native metadata routes export statically and
  avoid a dependency).

## 8. Fonts

- **Decision**: **`next/font`** self-hosting a high-contrast **serif display** (headings)
  paired with a clean **sans-serif** (body), with `display: swap` and preloading.
- **Rationale**: Self-hosting removes third-party requests and prevents layout shift
  (Principle III), while the serif/sans pairing delivers the premium typographic hierarchy
  (Principle II).
- **Alternatives considered**: Google Fonts via `<link>` (extra connection, slower, CLS
  risk); system fonts (insufficient premium character).

## 9. Maps Integration

- **Decision**: **Lazy-loaded Google Maps embed iframe** per branch plus an external
  **directions link** built from the branch address/coordinates; phone numbers as `tel:`
  links.
- **Rationale**: No API key required for basic embeds/links, no JS SDK weight, and works
  in static output (Principle I & III). Lazy-loading avoids harming LCP.
- **Alternatives considered**: Google Maps JavaScript SDK (API key, billing, heavy JS);
  Leaflet/MapLibre (extra JS and tiles for marginal benefit on a marketing site).
- **Edge case**: If a branch lacks coordinates, fall back to a maps search link built from
  the full address.

## 10. Icons

- **Decision**: **`lucide-react`** (tree-shakeable SVG icons).
- **Rationale**: Lightweight, only used icons are bundled, consistent stroke style fits
  the refined aesthetic.
- **Alternatives considered**: Icon fonts (extra payload, a11y issues); react-icons
  (larger, mixed styles).

## 11. Accessible Interactive Primitives

- **Decision**: Use **Radix UI primitives** (or equivalently accessible patterns) for the
  FAQ **accordion**, mobile-nav / gallery **dialog**, and the preferred-branch **select**.
- **Rationale**: Provides keyboard operability, focus management, and ARIA out of the box,
  helping meet WCAG 2.1 AA (Principle V) without reinventing complex widgets.
- **Alternatives considered**: Hand-rolled widgets (higher a11y risk); full component
  libraries like MUI (heavy, opinionated styling fights the custom premium design).

## 12. Content Management

- **Decision**: **Local typed data files** under `content/` (TypeScript) for branches,
  categories, collections, gallery, FAQs, and site config \u2014 imported at build time.
- **Rationale**: The constitution names local structured data as the only sanctioned
  "admin" surface (Principle VII). Typed files give editor autocomplete, compile-time
  safety, and no CMS/backend.
- **Alternatives considered**: Headless CMS (Sanity/Contentful) \u2014 adds a runtime/service
  dependency unnecessary at this scale; MDX \u2014 useful if long-form articles appear later,
  not needed now.

## 13. Deployment

- **Decision**: **Vercel**, building the Next.js static export; production deploy on merge
  to the main branch, preview deploys per branch/PR; form-service key set as a Vercel
  environment variable.
- **Rationale**: Frictionless static hosting on a global edge CDN, aligned with Principle
  I and the brief.
- **Alternatives considered**: Netlify / Cloudflare Pages / GitHub Pages \u2014 all viable for
  static output, but the brief and constitution specify Vercel.

## 14. Tooling & Quality (no tests)

- **Decision**: **ESLint + Prettier** for code quality; **no automated test suite**.
  Quality gates: successful `next build` (static export), Lighthouse mobile \u2265 90 across
  categories, Core Web Vitals targets, structured-data validation, manual
  keyboard/responsive review.
- **Rationale**: Constitution Principle VII and the brief explicitly exclude tests; the
  defined gates provide objective quality assurance without a test suite.
- **Alternatives considered**: Vitest/Playwright \u2014 explicitly out of scope.

---

## Resolved Unknowns Summary

All Technical Context items are resolved; **no `NEEDS CLARIFICATION` remain**.

| Concern | Resolution |
|---------|-----------|
| Framework | Next.js 15+ App Router, `output: 'export'` |
| Static vs SSG | True static export; no runtime image API |
| Image optimization | `next-image-export-optimizer` (build-time WebP/AVIF), `sharp` fallback |
| Styling | Tailwind CSS v4 + design tokens |
| Animation | Framer Motion, reduced-motion aware |
| Forms | react-hook-form + zod; Web3Forms (0 functions); optional 1 serverless relay |
| SEO | Metadata API + JSON-LD + `sitemap.ts`/`robots.ts` |
| Fonts | `next/font` self-hosted serif + sans |
| Maps | Lazy Google embed iframe + `tel:`/directions links |
| Icons | `lucide-react` |
| A11y primitives | Radix UI (accordion/dialog/select) |
| Content | Local typed `content/*.ts` files |
| Deployment | Vercel static export |
| Tests | None (gates: build + Lighthouse + manual a11y/responsive) |
