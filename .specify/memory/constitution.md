<!--
SYNC IMPACT REPORT
==================
Version change: (uninitialized template) → 1.0.0
Bump rationale: Initial ratification of the project constitution (first concrete version).

Modified principles: N/A (initial adoption; all principles newly authored from template placeholders)
Added principles:
  - I. Static-First, Zero-Commerce (NON-NEGOTIABLE)
  - II. Premium Visual Identity
  - III. Performance & Core Web Vitals
  - IV. SEO & Local Discoverability
  - V. Accessibility & Responsive (Mobile-First)
  - VI. Lead Generation & Content Integrity
  - VII. Maintainable Simplicity (YAGNI)
Added sections:
  - Technology & Deployment Constraints (was [SECTION_2_NAME])
  - Development Workflow & Quality Gates (was [SECTION_3_NAME])
Removed sections: None

Templates reviewed for consistency:
  ✅ .specify/templates/plan-template.md   — "Constitution Check" gate references the
       constitution generically; no hard-coded principle conflicts. No edit required.
  ✅ .specify/templates/spec-template.md   — Test sections are optional; compatible with
       the "no tests required" stance. No edit required.
  ✅ .specify/templates/tasks-template.md  — Tests explicitly OPTIONAL; aligns with this
       constitution. No edit required.
  ✅ .specify/templates/checklist-template.md — Generic; no principle references. No edit required.
  ⚠ .github/prompts/*.prompt.md & .github/agents/*.agent.md — Spec Kit command/agent files;
       no outdated principle references found. No edit required.

Follow-up TODOs: None. RATIFICATION_DATE set to initial adoption date (2026-06-14).
-->

# Dry Fruit House Constitution

Dry Fruit House is a premium static marketing website for a dry fruits / dryfood
business. Its purpose is brand presence, product showcase, branch discovery, and
lead generation through contact — NOT online selling. This constitution defines the
non-negotiable principles every contribution MUST uphold.

## Core Principles

### I. Static-First, Zero-Commerce (NON-NEGOTIABLE)

The site MUST ship as a fully static, pre-rendered website.

- The production build MUST emit static assets (HTML/CSS/JS) deployable to Vercel as
  static output; no runtime application server is required to serve core pages.
- The site MUST NOT implement e-commerce of any kind: no cart, no checkout, no online
  payment, no pricing transactions, and no direct product selling.
- The site MUST NOT implement user authentication, inventory management, order
  tracking, or a backend admin panel. Optional local content configuration files
  (see Principle VII) are the only sanctioned content surface.
- Core pages MUST NOT depend on a stateful backend or runtime database. The single
  permitted server-side touchpoint is one stateless serverless/edge function used
  solely as a thin relay for the contact form (Principle VI).

Rationale: The business goal is trust, showcase, and inquiry — not transactions. A
static-first rule guarantees speed, security, low cost, and frictionless Vercel
deployment, and prevents scope creep into commerce features that are explicit non-goals.

### II. Premium Visual Identity

Every page MUST communicate a premium, refined, established brand.

- The design MUST use a warm, natural, food-inspired palette with generous, high-end
  spacing and deliberate composition.
- Typography MUST follow a clear, consistent hierarchy; design tokens (color, spacing,
  type scale, radii) MUST be defined once and reused across all pages.
- Motion MUST be smooth, subtle, and tasteful. Excessive, distracting, or
  performance-harming animation is prohibited.
- All imagery MUST be real, high-quality, and business-relevant (dry fruits, nuts,
  packaging, gifting, stores, premium food presentation). Fake or obviously AI-styled
  visuals are prohibited unless indistinguishable from professional photography.
- Image sources MUST be legally usable; provenance/licensing MUST be recorded where
  required.

Rationale: The brand must read as trustworthy, premium, clean, and established. Visual
consistency and authentic imagery are the primary trust signals for this audience.

### III. Performance & Core Web Vitals

Speed is a feature and MUST be protected by measurable budgets.

- Production pages MUST meet, on a mid-tier mobile profile: Largest Contentful Paint
  < 2.5s, Cumulative Layout Shift < 0.1, and Interaction to Next Paint < 200ms.
- Lighthouse mobile scores MUST be ≥ 90 for Performance, Accessibility, Best
  Practices, and SEO before any deploy is considered passing.
- Images MUST be optimized at build time: modern formats (WebP/AVIF), responsive
  sizes, explicit dimensions to avoid layout shift, and lazy-loading below the fold.
- JavaScript MUST be kept minimal; unused libraries and heavy dependencies are
  prohibited. Animations MUST use GPU-friendly techniques and MUST NOT block the main
  thread.

Rationale: A premium feel collapses if the site is slow. Hard budgets keep performance
from eroding as content and effects are added.

### IV. SEO & Local Discoverability

The site MUST be built to be found, especially for local branch searches.

- Every page MUST have a unique, descriptive `<title>` and meta description, plus Open
  Graph and Twitter Card metadata for social sharing.
- Markup MUST be semantic with a correct heading structure (exactly one `<h1>` per
  page) and meaningful landmarks.
- Structured data (JSON-LD) MUST be present: `Organization` site-wide and
  `LocalBusiness` for each branch (name, address, phone, geo/map reference).
- The build MUST produce `sitemap.xml`, `robots.txt`, and canonical URLs.

Rationale: Lead generation depends on discoverability. Schema and clean metadata make
branches and the brand surfaceable in search and maps.

### V. Accessibility & Responsive (Mobile-First)

The experience MUST be usable by everyone, on any device.

- Layouts MUST be designed mobile-first and remain fully responsive across common
  breakpoints (mobile, tablet, desktop) with no horizontal overflow.
- Color and text MUST meet WCAG 2.1 AA contrast; interactive elements MUST be
  keyboard-operable with visible focus states.
- All meaningful images MUST have descriptive `alt` text; decorative images MUST be
  marked as such.
- Animations MUST honor `prefers-reduced-motion` and degrade gracefully.

Rationale: Accessibility broadens reach, is a legal and ethical baseline, and reinforces
the premium, considered quality of the brand.

### VI. Lead Generation & Content Integrity

The site MUST convert visitors into inquiries with accurate, credible content.

- Content MUST sound premium, concise, and credible, emphasizing quality, freshness,
  trust, tradition, hygiene, gifting, and variety. Clear calls to action for
  contacting branches, inquiry, and bulk/corporate orders MUST be present.
- The contact form MUST include the fields: name, phone, email, subject, message, and
  preferred branch, with inline validation UX and graceful success/error states.
- Form submission MUST use a static-friendly approach — a reputable third-party form
  service OR the single stateless serverless/edge relay permitted in Principle I —
  never a database or persistent backend.
- Branch data MUST be accurate and complete for every branch: branch name, phone
  number, full address, and a working map embed or map link.

Rationale: Inquiry is the conversion goal. Accurate branch data and a frictionless,
trustworthy contact flow are what turn premium presentation into business leads.

### VII. Maintainable Simplicity (YAGNI)

Build only what the brief requires, in a maintainable way.

- The architecture MUST be component-based with reusable, composable components and no
  duplicated structure.
- Content that changes (branches, product categories, copy, gallery items) SHOULD live
  in local structured data files (e.g., JSON/MDX/TS) so non-technical updates do not
  require code changes — this is the only sanctioned "admin" surface.
- Features outside the brief (commerce, auth, inventory, dashboards, heavy backends)
  MUST NOT be added. Overengineering and speculative abstraction are prohibited.
- An automated test suite is NOT required for this project; quality is enforced via the
  gates in Development Workflow & Quality Gates.

Rationale: A focused, simple, content-driven codebase is easier to maintain, faster to
ship, and aligned with the explicit non-goals of the project.

## Technology & Deployment Constraints

- The site MUST use a modern, component-based static-site framework with first-class
  Vercel support, static generation/export, built-in image optimization, and strong
  metadata/SEO capabilities (e.g., Next.js with static export, or Astro). The specific
  framework is selected in the implementation plan but MUST satisfy these constraints.
- Image optimization MUST happen at build time; raw, unoptimized hero/background images
  MUST NOT be shipped.
- Animation SHOULD use CSS transforms/opacity or a lightweight, well-supported library;
  any animation dependency MUST respect Principle III budgets and Principle V reduced
  motion.
- The deployment target is Vercel. The production build MUST succeed as static output
  and pass all quality gates before release.
- No secrets may be committed. Any form-service keys or function configuration MUST be
  provided via environment variables, never hard-coded.

## Development Workflow & Quality Gates

- Code review MUST confirm that changes preserve every Core Principle, with explicit
  attention to static-first compliance, performance budgets, accessibility, SEO
  metadata, and visual consistency.
- Before a change is merged or deployed, it MUST pass these gates: the static build
  succeeds; Lighthouse mobile thresholds (Principle III) are met; there are no new
  accessibility regressions; required metadata and JSON-LD exist on new/changed pages;
  and the browser console is free of errors.
- Verification is performed via build success, Lighthouse/Core Web Vitals checks, and
  manual visual/responsive review across breakpoints. No automated test suite is
  required.
- Branch and contact data MUST be verified for accuracy, and image assets MUST be
  optimized with provenance recorded, before publishing.

## Governance

- This constitution supersedes all other practices and conventions for this project.
  Where guidance conflicts, the constitution wins.
- Amendments MUST be documented, justified, version-bumped per the policy below, and
  accompanied by any necessary updates to dependent templates and docs.
- Versioning policy (semantic):
  - MAJOR: Backward-incompatible governance changes or principle removals/redefinitions.
  - MINOR: A new principle/section is added or guidance is materially expanded.
  - PATCH: Clarifications, wording, or non-semantic refinements.
- Compliance: every pull request and review MUST verify adherence to these principles.
  Any deviation MUST be justified in the implementation plan's Complexity Tracking and
  approved in review; unjustified violations block the merge.
- Runtime development guidance lives in the project README and the per-feature plan
  documents under `specs/`; those MUST stay consistent with this constitution.

**Version**: 1.0.0 | **Ratified**: 2026-06-14 | **Last Amended**: 2026-06-14
