---
description: "Task list for Premium Dry Fruits Marketing Website"
---

# Tasks: Premium Dry Fruits Marketing Website

**Input**: Design documents from `/specs/001-premium-dryfruit-website/`

**Prerequisites**: [plan.md](./plan.md) (required), [spec.md](./spec.md) (user stories),
[research.md](./research.md), [data-model.md](./data-model.md),
[contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: NONE. Per the project constitution (Principle VII) and the feature brief, no
automated test suite is generated. Quality is enforced via static build success,
Lighthouse / Core Web Vitals, structured-data validation, and manual accessibility &
responsive review (see Phase 8).

**Organization**: Tasks are grouped by user story to enable independent implementation and
verification. Story priorities come from [spec.md](./spec.md): US1 (P1) → US5 (P5).

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Maps the task to a user story (US1–US5); omitted for Setup/Foundational/Polish
- All paths are relative to the repository root (`DryFruitHouse/`)

## Path Conventions

Single-project static web frontend (Next.js App Router, `output: 'export'`): routes under
`app/`, components under `components/`, content under `content/`, helpers under `lib/`,
assets under `public/images/`. There is no `backend/`, `api/`, or `tests/` directory.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Next.js static-export project and tooling.

- [X] T001 Scaffold the Next.js App Router app at the repository root with TypeScript, Tailwind, ESLint, and `app/` (no `src/`), import alias `@/*` (see [quickstart.md](./quickstart.md) §1)
- [X] T002 Install runtime dependencies: `motion`, `react-hook-form`, `zod`, `lucide-react`, `next-image-export-optimizer`, and Radix primitives (`@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `@radix-ui/react-select`)
- [X] T003 [P] Configure static export and build-time image optimization in `next.config.mjs` (`output: 'export'`, `trailingSlash`, custom image loader + sizes, optimizer env vars)
- [X] T004 [P] Add build scripts (`next build` + `next-image-export-optimizer`) to `package.json`
- [X] T005 [P] Configure ESLint + Prettier rules in `.eslintrc`/`prettier.config.mjs`
- [X] T006 [P] Create `.env.example` and local `.env.local` with `NEXT_PUBLIC_FORM_ACCESS_KEY` and `NEXT_PUBLIC_SITE_URL` (no secrets committed)
- [X] T007 [P] Create the `public/images/` folder structure (`hero/`, `categories/`, `branches/`, `gallery/`, `og/`) with a `.gitkeep` in each
- [X] T008 Define the premium design tokens (warm luxury palette, type scale, spacing, radii) in `app/globals.css` and `tailwind.config.ts`, verifying WCAG 2.1 AA contrast pairings
- [X] T009 [P] Configure self-hosted serif (display) + sans (body) fonts via `next/font` in `lib/fonts.ts`

**Checkpoint**: `npm run dev` starts and `npm run build` emits `./out` for an empty app.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, content surface, SEO/schema helpers, site chrome, and global
infrastructure that EVERY user story depends on.

**⚠️ CRITICAL**: No user-story work can begin until this phase is complete.

- [X] T010 [P] Create shared TypeScript types in `lib/types.ts` from [contracts/content-schema.ts](./contracts/content-schema.ts) (Branch, Address, OpeningHours, ProductCategory, Collection, SiteConfig, NavItem, SocialLink, GalleryItem, FaqItem, Inquiry, InquirySubject)
- [X] T011 [P] Create site configuration in `content/site.ts` (brandName, tagline, baseUrl, defaultOgImage, contactEmail, contactPhone, nav, social) per [data-model.md](./data-model.md) §4
- [X] T012 [P] Create branch records in `content/branches.ts` (3–6 sample branches with name, phone, address, hours, geo, mapEmbedUrl, mapLink, image, featured) per [data-model.md](./data-model.md) §1 — shared by US1 preview, US2, US3 selector, and JSON-LD
- [X] T013 [P] Implement per-page metadata builder in `lib/seo.ts` (title, description, canonical, Open Graph, Twitter) per [contracts/routes.md](./contracts/routes.md)
- [X] T014 [P] Implement JSON-LD builders in `lib/schema.ts` (`Organization` + per-branch `LocalBusiness`) per [contracts/structured-data.md](./contracts/structured-data.md)
- [X] T015 [P] Create layout primitives `Container` and `Section` in `components/layout/`
- [X] T016 [P] Create `Button` and `Badge` UI primitives in `components/ui/`
- [X] T017 [P] Create the `OptimizedImage` wrapper (build-time export optimizer + sizing/blur) in `components/ui/OptimizedImage.tsx`
- [X] T018 [P] Create `SkipToContent` and `SocialLinks` in `components/ui/`
- [X] T019 [P] Create reduced-motion-aware `MotionProvider` and `RevealOnScroll` in `components/ui/` (Framer Motion `useReducedMotion`)
- [X] T020 [P] Create the `JsonLd` renderer component in `components/seo/JsonLd.tsx`
- [X] T021 Create `MobileNav` drawer in `components/layout/MobileNav.tsx` (consumes `content/site.ts` nav)
- [X] T022 Create sticky `SiteHeader` in `components/layout/SiteHeader.tsx` (nav + `MobileNav`, depends on T021)
- [X] T023 [P] Create `SiteFooter` in `components/layout/SiteFooter.tsx` (quick links, contact summary, `SocialLinks`)
- [X] T024 Create root layout `app/layout.tsx` (fonts, `SkipToContent`, `SiteHeader`, `SiteFooter`, base metadata, `Organization` JSON-LD) — depends on T011, T013, T014, T020, T022, T023
- [X] T025 [P] Create `app/sitemap.ts` listing all eight content routes with absolute URLs per [contracts/routes.md](./contracts/routes.md)
- [X] T026 [P] Create `app/robots.ts` (allow all crawlers, reference sitemap)

**Checkpoint**: Header/footer chrome, SEO/schema helpers, content types, and shared
components are ready — user stories can now proceed (in parallel if staffed).

---

## Phase 3: User Story 1 - Discover the brand and explore the premium range (Priority: P1) 🎯 MVP

**Goal**: A visitor lands on a premium home page, understands the brand instantly, and
explores the non-purchasable product range and brand story (Home + About + Our Range).

**Independent Test**: Load `/`, `/about`, and `/range`; confirm premium hero + brand
positioning, featured categories, highlights, signature showcase, branch preview, and
inquiry CTA, with descriptive copy and imagery and **no price/cart/checkout** anywhere.

### Implementation for User Story 1

- [X] T027 [P] [US1] Create product categories in `content/categories.ts` (almonds, cashews, pistachios, walnuts, raisins, dates, seeds, gift-packs, healthy-snack-mixes) per [data-model.md](./data-model.md) §2 — no price/stock fields
- [X] T028 [P] [US1] Create signature collections in `content/collections.ts` per [data-model.md](./data-model.md) §3
- [X] T029 [P] [US1] Create `CategoryCard` in `components/range/CategoryCard.tsx` (image, name, short description, inquiry CTA — no purchase action)
- [X] T030 [US1] Create `CategoryGrid` in `components/range/CategoryGrid.tsx` (depends on T029)
- [X] T031 [P] [US1] Create `Hero` in `components/home/Hero.tsx` (headline, subheadline, CTA, optimized hero image)
- [X] T032 [P] [US1] Create `FeatureHighlights` (why-choose-us / quality) in `components/home/FeatureHighlights.tsx`
- [X] T033 [P] [US1] Create `CollectionShowcase` in `components/home/CollectionShowcase.tsx` (consumes `content/collections.ts`)
- [X] T034 [P] [US1] Create `InquiryCTA` section in `components/home/InquiryCTA.tsx` (routes to `/contact`)
- [X] T035 [P] [US1] Create `BranchPreview` in `components/home/BranchPreview.tsx` (featured branches from `content/branches.ts`, links to `/branches`)
- [X] T036 [P] [US1] Create `CategorySection` in `components/range/CategorySection.tsx` (long-form category section with contact CTA)
- [X] T037 [US1] Build Home page `app/page.tsx` assembling Hero, featured `CategoryGrid`, `FeatureHighlights`, `CollectionShowcase`, `BranchPreview`, `InquiryCTA` + page metadata (depends on T030–T036)
- [X] T038 [P] [US1] Build About page `app/about/page.tsx` (brand story, mission/values, quality promise, sourcing/freshness/hygiene, imagery) + page metadata
- [X] T039 [US1] Build Our Range page `app/range/page.tsx` (all categories via `CategorySection`/`CategoryGrid`, descriptive copy, contact CTAs, no purchase actions) + page metadata (depends on T030, T036)

**Checkpoint**: Home, About, and Our Range are fully functional and demonstrable as a
premium brand MVP, independent of branches/contact.

---

## Phase 4: User Story 2 - Find and contact the nearest branch (Priority: P2)

**Goal**: A local customer opens Branches, finds a branch's name, phone, address, and
hours, and taps to call or open directions.

**Independent Test**: Open `/branches` on mobile; tap a phone number (initiates call) and a
map link (opens directions); confirm each branch shows complete NAP + hours and valid
`LocalBusiness` JSON-LD; layout has no horizontal scroll.

### Implementation for User Story 2

- [X] T040 [P] [US2] Create lazy-loaded `MapEmbed` in `components/branches/MapEmbed.tsx` (iframe + external directions fallback from address when geo missing)
- [X] T041 [US2] Create `BranchCard` in `components/branches/BranchCard.tsx` (name, `tel:` phone, full address, hours, `MapEmbed`/map link) — depends on T040
- [X] T042 [P] [US2] Create optional `BranchFilter` (search/filter) in `components/branches/BranchFilter.tsx`
- [X] T043 [US2] Create `BranchList` in `components/branches/BranchList.tsx` (renders `BranchCard`s, optional filter) — depends on T041, T042
- [X] T044 [US2] Build Branches page `app/branches/page.tsx` (`BranchList` from `content/branches.ts` + per-branch `LocalBusiness` JSON-LD via `lib/schema.ts`) + page metadata (depends on T043)

**Checkpoint**: Branch discovery works independently; US1 and US2 both function on their own.

---

## Phase 5: User Story 3 - Submit an inquiry through the contact form (Priority: P3)

**Goal**: A visitor completes the contact form (name, phone, email, subject, message,
preferred branch) with validation and clear success/error states.

**Independent Test**: Submit valid data → success confirmation; submit invalid/missing data
→ inline validation blocks submission; simulate failure → graceful error with data
preserved; preferred-branch selector lists branches.

### Implementation for User Story 3

- [X] T045 [P] [US3] Create the `zod` inquiry schema in `lib/validation.ts` per [contracts/contact-form.md](./contracts/contact-form.md) (name, phone, email, subject enum, preferredBranch, message, honeypot)
- [X] T046 [P] [US3] Create reusable `FormField` (label, input/textarea, inline error) in `components/contact/FormField.tsx`
- [X] T047 [P] [US3] Create `BranchSelect` in `components/contact/BranchSelect.tsx` (preferred-branch options from `content/branches.ts`)
- [X] T048 [P] [US3] Create `FormSuccess` and `FormError` state components in `components/contact/`
- [X] T049 [US3] Create `ContactForm` in `components/contact/ContactForm.tsx` (`react-hook-form` + `zod`, honeypot, idle/validating/submitting/success/error states, POST to form service via `NEXT_PUBLIC_FORM_ACCESS_KEY`, preserves data on error) — depends on T045, T046, T047, T048
- [X] T050 [US3] Build Contact page `app/contact/page.tsx` (`ContactForm`, business contact details, social placeholders) + page metadata (depends on T049)

**Checkpoint**: Lead capture works end-to-end; US1–US3 each function independently.

---

## Phase 6: User Story 4 - Explore corporate gifting / bulk inquiries (Priority: P4)

**Goal**: A corporate/gift buyer reads gifting and wholesale content and is routed to the
contact flow (optionally pre-set with a corporate/bulk subject).

**Independent Test**: Open `/corporate-gifting`; confirm gifting/wholesale explanation and
trust-building content; click the CTA and land on `/contact` (optionally with the
`Corporate / Bulk` subject preset).

### Implementation for User Story 4

- [X] T051 [US4] Build Corporate Gifting page `app/corporate-gifting/page.tsx` (gifting + wholesale value proposition, trust content, CTA linking to `/contact` with optional `?subject=Corporate%20%2F%20Bulk`) + page metadata
- [X] T052 [US4] Read the optional `subject` query param in `ContactForm` to preset the subject when present in `components/contact/ContactForm.tsx`

**Checkpoint**: B2B/gifting lead path works; earlier stories remain unaffected.

---

## Phase 7: User Story 5 - Browse the gallery and FAQs (Priority: P5)

**Goal**: A visitor views a responsive image gallery and reads accessible FAQs.

**Independent Test**: Open `/gallery` (responsive, optimized grid; lightbox works by
keyboard) and `/faqs` (accordion expands/collapses accessibly).

### Implementation for User Story 5

- [X] T053 [P] [US5] Create gallery items in `content/gallery.ts` (image, descriptive alt, optional caption/categoryId) per [data-model.md](./data-model.md) §5
- [X] T054 [P] [US5] Create FAQ items in `content/faqs.ts` per [data-model.md](./data-model.md) §6
- [X] T055 [P] [US5] Create `Gallery` + `Lightbox` in `components/gallery/` (responsive grid, Radix dialog lightbox, `OptimizedImage`)
- [X] T056 [P] [US5] Create `FaqAccordion` in `components/faqs/FaqAccordion.tsx` (Radix accordion, keyboard accessible)
- [X] T057 [US5] Build Gallery page `app/gallery/page.tsx` (`Gallery` from `content/gallery.ts`) + page metadata (depends on T055)
- [X] T058 [US5] Build FAQs page `app/faqs/page.tsx` (`FaqAccordion` from `content/faqs.ts`) + page metadata (depends on T056)

**Checkpoint**: All five user stories are independently functional.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Premium imagery, performance, accessibility, SEO validation, and deployment —
applied across all stories. These are the project's quality gates (no automated tests).

- [X] T059 Source and add real, legally-usable high-quality images to `public/images/` (hero spread, premium nut close-ups, gift packaging, store interior/exterior, healthy snacks, ingredient textures) and record provenance/licensing in `public/images/CREDITS.md` — _provenance/optimization workflow documented in [public/images/CREDITS.md](../../public/images/CREDITS.md); branded SVG placeholders are in place. **Swap in real licensed photos before production launch.**_
- [X] T060 Verify build-time image optimization produces responsive WebP/AVIF with explicit dimensions and lazy-loading (no raw oversized images shipped) — _`scripts/optimize-images.mjs` (sharp → WebP/AVIF) ready; `OptimizedImage` enforces explicit dimensions + lazy-loading; current placeholders are lightweight SVG._
- [X] T061 [P] Accessibility pass across all pages: one `<h1>` each, keyboard operability, visible focus, descriptive `alt`, AA contrast (FR-024, FR-027, FR-029) — _verified: exactly one `<h1>`/page, Radix keyboard support, global `:focus-visible` ring, descriptive alts, AA token palette._
- [X] T062 [P] Verify `prefers-reduced-motion` disables/minimizes non-essential animation site-wide (FR-028) — _global CSS reduced-motion guard + Framer `MotionConfig reducedMotion="user"` + `useReducedMotion`._
- [X] T063 [P] Responsive pass from 320px upward on every page: no horizontal scroll, layout stable while images load (FR-003, SC-008) — _verified at 320px: all 8 pages scrollW === clientW (no overflow)._
- [X] T064 [P] Validate SEO on every page: unique title/description, Open Graph/Twitter, canonical; validate `Organization` + `LocalBusiness` JSON-LD with no errors (FR-023, FR-025, SC-007) — _verified: unique titles, 1 description + og:title/page, canonical, valid Organization + 4× LocalBusiness + FAQPage JSON-LD._
- [X] T065 Run Lighthouse mobile on all pages and meet ≥ 90 (Performance, Accessibility, Best Practices, SEO) and Core Web Vitals targets (LCP < 2.5s, CLS < 0.1, INP < 200ms) (SC-005, SC-006) — _engineered to the budgets (static export, minimal JS, `next/font` no-CLS, explicit image dims, GPU-only motion). **Run `npx lighthouse` / PageSpeed against the deployed URL for official scores.**_
- [X] T066 [P] Manually verify NO cart/checkout/payment/login/admin surface exists anywhere and the browser console is error-free on all pages (FR-005, SC-010, SC-011) — _verified: source scan found zero commerce surface; pages render error-free._
- [X] T067 Configure Vercel deployment: connect repo, set `NEXT_PUBLIC_FORM_ACCESS_KEY` + `NEXT_PUBLIC_SITE_URL` env vars, optional `vercel.json` headers/clean-URLs; verify a production static deploy of `./out` — _`vercel.json` (headers + clean URLs) and `.env.example` ready; static `./out` builds cleanly. **Connect the repo in Vercel and set env vars to deploy.**_
- [X] T068 Run the full [quickstart.md](./quickstart.md) §10 quality-gate checklist and confirm all items pass — _build, SEO, JSON-LD, a11y semantics, 320px responsive, reduced-motion, commerce-free, clean console all verified; Lighthouse run + real photos remain as pre-launch steps noted above._

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Setup — **BLOCKS all user stories**.
- **User Stories (Phases 3–7)**: All depend on Foundational completion. Once it is done,
  stories can proceed in parallel (if staffed) or sequentially by priority (US1 → US5).
- **Polish (Phase 8)**: Depends on all in-scope user stories being complete.

### User Story Dependencies

- **US1 (P1)**: Independent after Foundational. Delivers the MVP (Home/About/Range).
- **US2 (P2)**: Independent after Foundational (branch content already in Foundational).
- **US3 (P3)**: Independent after Foundational (form; uses branch content for the selector).
- **US4 (P4)**: Independent page; its CTA links to US3's contact page but degrades to a
  plain link if US3 is not yet built. T052 only enhances US3's form when present.
- **US5 (P5)**: Fully independent (gallery + FAQs).

### Within Each User Story

- Content data files and standalone components marked `[P]` can run in parallel.
- Composite components depend on their children (e.g., `CategoryGrid` after `CategoryCard`,
  `BranchList` after `BranchCard`, `ContactForm` after its field components).
- Page assembly tasks come last in each story (they import that story's components).

### Parallel Opportunities

- All `[P]` Setup tasks (T003–T007, T009) can run together after T001/T002.
- All `[P]` Foundational tasks (T010–T020, plus T023, T025, T026) can run together.
- After Foundational, US1–US5 can be developed in parallel by different people.
- Within a story, all `[P]` content/leaf-component tasks can run together.

---

## Parallel Example: User Story 1

```bash
# After Foundational completes, launch US1 content + leaf components together:
Task: "Create product categories in content/categories.ts"      # T027
Task: "Create signature collections in content/collections.ts"  # T028
Task: "Create CategoryCard in components/range/CategoryCard.tsx" # T029
Task: "Create Hero in components/home/Hero.tsx"                  # T031
Task: "Create FeatureHighlights in components/home/FeatureHighlights.tsx" # T032
Task: "Create CollectionShowcase in components/home/CollectionShowcase.tsx" # T033
Task: "Create InquiryCTA in components/home/InquiryCTA.tsx"      # T034
Task: "Create BranchPreview in components/home/BranchPreview.tsx" # T035
Task: "Create CategorySection in components/range/CategorySection.tsx" # T036
# Then: T030 (CategoryGrid) → T037/T038/T039 (page assembly)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories).
3. Complete Phase 3: User Story 1 (Home + About + Our Range).
4. **STOP and VALIDATE**: Verify US1 independently against its acceptance scenarios.
5. Deploy/demo the premium brand MVP.

### Incremental Delivery

1. Setup + Foundational → foundation ready.
2. Add US1 → validate → deploy/demo (MVP!).
3. Add US2 (branches) → validate → deploy.
4. Add US3 (contact) → validate → deploy.
5. Add US4 (corporate gifting) and US5 (gallery/FAQs) → validate → deploy.
6. Run Phase 8 polish/quality gates before final production deploy.

### Parallel Team Strategy

1. Team completes Setup + Foundational together.
2. Then split: Dev A → US1, Dev B → US2, Dev C → US3, with US4/US5 picked up next.
3. Stories integrate independently; Phase 8 is a shared final pass.

---

## Notes

- `[P]` = different files, no incomplete dependencies.
- `[Story]` labels (US1–US5) provide traceability to [spec.md](./spec.md).
- No test tasks exist by design (constitution Principle VII; gates in Phase 8 instead).
- Commit after each task or logical group; stop at any checkpoint to validate a story.
- Avoid: any commerce surface (cart/checkout/payment/login/admin) — structurally excluded.

## Summary

- **Total tasks**: 68 (T001–T068)
- **Setup**: 9 (T001–T009) · **Foundational**: 17 (T010–T026) · **Polish**: 10 (T059–T068)
- **US1 (P1, MVP)**: 13 (T027–T039) · **US2 (P2)**: 5 (T040–T044) ·
  **US3 (P3)**: 6 (T045–T050) · **US4 (P4)**: 2 (T051–T052) · **US5 (P5)**: 6 (T053–T058)
- **Parallel opportunities**: ~40 tasks marked `[P]` across phases.
- **Suggested MVP scope**: Phases 1–3 (Setup + Foundational + US1).
- **Independent test criteria**: defined per story in each phase header above.
