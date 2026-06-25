# Implementation Plan: Premium Dry Fruits Marketing Website

**Branch**: `001-premium-dryfruit-website` | **Date**: 2026-06-14 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-premium-dryfruit-website/spec.md`

## Summary

A luxury-feel, fully static marketing website for a dry fruits / dryfood business that
establishes premium brand presence, showcases product categories (no e-commerce), helps
visitors discover and contact physical branches, and captures inquiries via a contact
form. Technical approach: a **Next.js (App Router) site exported as pure static output**
(`output: 'export'`) styled with **Tailwind CSS** and animated tastefully with **Framer
Motion**, with **build-time image optimization**, **Metadata-API + JSON-LD** SEO, content
driven by **local typed data files**, and a **static-friendly contact form** (third-party
form service, zero persistent backend). Deployed to **Vercel** as static assets. No
automated test suite (per constitution and brief).

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 20 LTS

**Primary Dependencies**: Next.js 15+ (App Router, `output: 'export'`), React 19,
Tailwind CSS v4, Framer Motion (`motion`), `next-image-export-optimizer` (build-time
WebP/AVIF), `react-hook-form` + `zod` (form + validation), `lucide-react` (icons),
`next/font` (self-hosted fonts), optional Radix UI primitives (accessible accordion /
dialog / select)

**Storage**: N/A — no database. Content lives in local typed data files
(`content/*.ts`). Inquiries are delivered via a third-party form service (not persisted
by the site).

**Testing**: None — no automated test suite required (constitution Principle VII).
Quality enforced via static build success, Lighthouse / Core Web Vitals, and manual
accessibility & responsive review.

**Target Platform**: Static web (HTML/CSS/JS) served from Vercel's edge CDN; modern
evergreen browsers, mobile-first from 320px upward.

**Project Type**: Single-project static web frontend (no backend, no separate API).

**Performance Goals**: Core Web Vitals at p75 mobile — LCP < 2.5s, CLS < 0.1, INP <
200ms; Lighthouse mobile ≥ 90 for Performance, Accessibility, Best Practices, SEO.

**Constraints**: Static-first (no runtime app server, no DB); at most one stateless
serverless function permitted (baseline uses a third-party form service → zero functions);
build-time image optimization mandatory; WCAG 2.1 AA; `prefers-reduced-motion` respected;
no secrets committed (env vars only); no cart/checkout/payment/auth/inventory/admin.

**Scale/Scope**: 8 pages (5 core + 3 optional, all in scope); ~9 product categories,
3–6 sample branches; small content-driven marketing site.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Evaluated against Dry Fruit House Constitution v1.0.0. **Initial check: PASS (no
violations).**

| # | Principle | Status | How this plan complies |
|---|-----------|--------|------------------------|
| I | Static-First, Zero-Commerce (NON-NEGOTIABLE) | ✅ PASS | Next.js `output: 'export'` emits pure static assets; no DB/app server; contact form uses a third-party service (0 serverless functions, ≤1 permitted). No cart/checkout/payment/auth/inventory/admin. |
| II | Premium Visual Identity | ✅ PASS | Design tokens (color/type/spacing), serif+sans pairing, Framer Motion used subtly, real licensed imagery with provenance tracking. |
| III | Performance & Core Web Vitals | ✅ PASS | Build-time WebP/AVIF responsive images via `next-image-export-optimizer`, minimal JS, `next/font` (no CLS), GPU-only animations, explicit budgets. |
| IV | SEO & Local Discoverability | ✅ PASS | Per-page Metadata API (title/description/OG/Twitter), one `<h1>` per page, JSON-LD `Organization` + per-branch `LocalBusiness`, build-time `sitemap.xml`/`robots.txt`, canonical URLs. |
| V | Accessibility & Responsive (Mobile-First) | ✅ PASS | Mobile-first Tailwind, WCAG 2.1 AA tokens, keyboard-operable + visible focus (Radix primitives), descriptive `alt`, `prefers-reduced-motion` handling. |
| VI | Lead Generation & Content Integrity | ✅ PASS | Premium copy + clear CTAs; contact form (name, phone, email, subject, message, preferred branch) with `zod` validation, success/error states; accurate branch NAP + maps. |
| VII | Maintainable Simplicity (YAGNI) | ✅ PASS | Component-based; changing content in local typed data files (the only sanctioned content surface); no out-of-scope features; no test suite. |

**Gate result (initial, pre-research)**: PASS — no deviations.

**Re-evaluation (post-Phase 1 design)**: PASS — re-checked after producing `research.md`,
`data-model.md`, `contracts/`, and `quickstart.md`. The design holds the line on every
principle: the content schema contains no price/cart/order fields (I), build-time image
optimization and budgets are specified (III), per-page metadata + JSON-LD + sitemap/robots
contracts exist (IV), accessible primitives and reduced-motion are designed in (V), the
contact-form contract is static-friendly with validation/states (VI), and content stays in
local typed files with no test suite (VII). No new violations introduced; Complexity
Tracking remains intentionally empty.

## Project Structure

### Documentation (this feature)

```text
specs/001-premium-dryfruit-website/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
DryFruitHouse/
├── app/                          # Next.js App Router routes (one folder per page)
│   ├── layout.tsx                # Root layout: header, footer, fonts, base metadata, JSON-LD Organization
│   ├── page.tsx                  # Home (/)
│   ├── globals.css               # Tailwind layers + design tokens (CSS variables)
│   ├── about/page.tsx            # /about
│   ├── range/page.tsx            # /range (product categories showcase)
│   ├── branches/page.tsx         # /branches (store locator + LocalBusiness JSON-LD)
│   ├── contact/page.tsx          # /contact (inquiry form)
│   ├── corporate-gifting/page.tsx# /corporate-gifting
│   ├── gallery/page.tsx          # /gallery
│   ├── faqs/page.tsx             # /faqs
│   ├── sitemap.ts                # Build-time sitemap.xml (static export)
│   └── robots.ts                 # Build-time robots.txt (static export)
├── components/
│   ├── layout/                   # SiteHeader, MobileNav, SiteFooter, Container, Section, SkipToContent
│   ├── home/                     # Hero, CategoryGrid, FeatureHighlights, CollectionShowcase, BranchPreview, InquiryCTA
│   ├── range/                    # CategoryCard, CategorySection
│   ├── branches/                 # BranchCard, BranchList, BranchFilter, MapEmbed
│   ├── contact/                  # ContactForm, FormField, BranchSelect, FormSuccess, FormError
│   ├── gallery/                  # Gallery, Lightbox
│   ├── faqs/                     # FaqAccordion
│   ├── seo/                      # JsonLd renderer
│   └── ui/                       # Button, Badge, OptimizedImage, RevealOnScroll, SocialLinks, Accordion
├── content/                      # The ONLY sanctioned content surface (typed data)
│   ├── site.ts                   # Site config: name, contact, social, nav, OG defaults
│   ├── branches.ts               # Branch records
│   ├── categories.ts             # Product categories
│   ├── collections.ts            # Signature collections / highlights
│   ├── gallery.ts                # Gallery items
│   └── faqs.ts                   # FAQ items
├── lib/
│   ├── types.ts                  # Shared TS types (Branch, Category, ...)
│   ├── seo.ts                    # Metadata builder helpers
│   ├── schema.ts                 # JSON-LD builders (Organization, LocalBusiness)
│   └── validation.ts             # zod schema for the contact form
├── public/
│   └── images/                   # hero/ categories/ branches/ gallery/ og/ (build-time optimized)
├── next.config.mjs               # output: 'export', image export optimizer config
├── tailwind.config.ts            # Tailwind + design tokens
├── postcss.config.mjs
├── tsconfig.json
├── package.json
├── .env.example                  # Form-service key variable name (no secrets committed)
└── vercel.json                   # (optional) headers / clean-URL config
```

**Structure Decision**: Single-project static web frontend using the **Next.js App
Router with `output: 'export'`**. Each route is a folder under `app/`; reusable UI lives
in `components/` grouped by area; all changeable content lives in typed files under
`content/`; cross-cutting helpers (SEO, schema, validation, types) live in `lib/`; images
live in `public/images/` and are optimized at build time. There is intentionally **no
`backend/`, `api/`, or `tests/` directory** — the site is static-first with no runtime
backend and no automated test suite (constitution Principles I and VII).

## Complexity Tracking

> Fill ONLY if Constitution Check has violations that must be justified.

**Not applicable** — the Constitution Check passed with no violations. The static-first,
zero-commerce, content-driven design introduces no deviations from the constitution, so
there is no added complexity to justify.
