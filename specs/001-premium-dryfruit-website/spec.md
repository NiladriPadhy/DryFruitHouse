# Feature Specification: Premium Dry Fruits Marketing Website

**Feature Branch**: `001-premium-dryfruit-website`

**Created**: 2026-06-14

**Status**: Draft

**Input**: User description: "Create a detailed product specification for a premium, static, non-commerce marketing website for a dry fruits / dryfood business — inspired by the workflow of dryfruithouse.com but original, more modern and visually richer. The site must establish brand presence, showcase product categories (no online selling), help users discover branches, and capture inquiries via a contact form. Static-only, Vercel-deployable, SEO-optimized, no tests. The spec should recommend and justify the best modern stack and produce a sitemap, component inventory, content model, sample branch/SEO/form schemas, visual design direction, SEO/image/animation/performance plans, and acceptance criteria."

## Product Overview

A luxury-feel, visually rich **static marketing website** for a dry fruits / dryfood
business. The site positions the brand as premium, trustworthy, natural, and
quality-focused. It is a **brand-presence and lead-generation** site — visitors browse
the brand story, explore product categories, discover physical branches, and submit
inquiries. It is explicitly **not** an e-commerce store: there is no cart, checkout,
payment, login, pricing transaction, or order management.

The experience is mobile-first, fully responsive, accessible, fast, and SEO-optimized,
deployed as static output on Vercel.

### Primary Business Objectives

1. Establish a strong, premium online brand presence.
2. Showcase the dry fruits / dryfood range attractively without e-commerce.
3. Help users locate and contact physical branches easily.
4. Capture customer inquiries (retail, gifting, corporate/bulk) through a contact form.
5. Maximize local-business SEO and discoverability.

### Target Users

- **Walk-in retail customers** evaluating a premium brand before visiting.
- **Premium / gift buyers** looking for quality dry fruits and gift packs.
- **Corporate / bulk inquirers** seeking wholesale or gifting partnerships.
- **Local searchers** looking for the nearest branch, phone number, or directions.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover the brand and explore the premium range (Priority: P1)

A first-time visitor lands on the home page, immediately understands this is a premium
dry fruits brand, is drawn in by rich hero imagery and concise messaging, and explores
the product categories (Almonds, Cashews, Pistachios, Walnuts, Raisins, Dates, Seeds,
Gift Packs, Healthy Snack Mixes) and the brand story — all without any purchasing flow.

**Why this priority**: Brand presence and product showcase are the foundation of the
site. Without this, there is no viable product. This slice alone (Home + About + Our
Range) delivers a usable, demonstrable premium brand site.

**Independent Test**: Load the home page and navigate to About and Our Range. Verify the
brand positioning is clear within seconds, categories are visible with descriptive copy
and imagery, and every category presents an inquiry/contact CTA rather than an "add to
cart" action.

**Acceptance Scenarios**:

1. **Given** a first-time visitor on a mobile device, **When** the home page loads,
   **Then** they see a premium hero (headline, subheadline, CTA, high-quality imagery)
   and can identify what the brand sells and its premium positioning within 5 seconds.
2. **Given** a visitor on the home page, **When** they scroll, **Then** they encounter
   featured categories, quality/why-choose-us highlights, a signature collection
   showcase, a branches preview, and an inquiry CTA — with smooth, tasteful motion.
3. **Given** a visitor on the Our Range page, **When** they browse, **Then** each
   category shows a visual card and descriptive copy with a "Contact / Inquire" CTA and
   **no** price, cart, or checkout element anywhere.
4. **Given** a visitor on the About page, **When** they read, **Then** they find the
   brand story, mission/values, quality promise, and sourcing/freshness/hygiene
   positioning supported by imagery.

---

### User Story 2 - Find and contact the nearest branch (Priority: P2)

A local customer wants to visit a store. They open the Branches page, find the nearest
branch, see its name, phone number, full address and hours, and either tap to call or
open directions on a map.

**Why this priority**: Branch discovery is a primary business objective and a key
conversion path for a physical retail brand. It is independently valuable once the brand
shell (P1) exists.

**Independent Test**: Open the Branches page on mobile, locate a branch card, tap the
phone number to initiate a call, and tap the map link/embed to open directions.

**Acceptance Scenarios**:

1. **Given** a visitor on the Branches page, **When** the page loads, **Then** each
   branch shows name, phone number, full address, opening hours, and a map embed or
   external map link.
2. **Given** a visitor on a mobile device, **When** they tap a branch phone number,
   **Then** the device initiates a call (tel: link).
3. **Given** a visitor on a branch card, **When** they tap the map link, **Then**
   directions open in a maps application or new tab.
4. **Given** multiple branches exist, **When** the visitor scans the list, **Then** the
   layout remains readable and usable on mobile with no horizontal scrolling.

---

### User Story 3 - Submit an inquiry through the contact form (Priority: P3)

A prospective customer wants to ask a question or request information. They open the
Contact page, fill in name, phone, email, subject, message, and select a preferred
branch, then submit and receive a clear confirmation.

**Why this priority**: Inquiry capture is the main lead-generation conversion. It builds
on brand presence (P1) and branch context (P2).

**Independent Test**: Complete and submit the contact form with valid data and confirm a
success state appears; submit with invalid/missing data and confirm inline validation
prevents submission with clear messaging.

**Acceptance Scenarios**:

1. **Given** a visitor on the Contact page, **When** they fill all required fields with
   valid data and submit, **Then** the form submits via a static-friendly method and a
   success confirmation is shown.
2. **Given** a visitor with missing or invalid fields (e.g., malformed email),
   **When** they attempt to submit, **Then** inline validation messages appear and
   submission is blocked until corrected.
3. **Given** a submission fails (network/service error), **When** the error occurs,
   **Then** a graceful error state is shown with guidance to retry or use an alternate
   contact method.
4. **Given** the form includes a preferred-branch selector, **When** the visitor opens
   it, **Then** they can choose from the list of branches.

---

### User Story 4 - Explore corporate gifting / bulk inquiries (Priority: P4)

A corporate buyer or gift purchaser explores gifting and wholesale options and submits a
bulk/corporate inquiry.

**Why this priority**: Expands lead capture to high-value B2B/gifting segments. Valuable
but secondary to core retail brand presence and contact.

**Independent Test**: Open the Corporate Gifting / Bulk Orders page, read the value
proposition, and trigger an inquiry CTA that routes to the contact flow pre-set for a
bulk/corporate subject.

**Acceptance Scenarios**:

1. **Given** a buyer on the Corporate Gifting page, **When** they read the content,
   **Then** they find gifting and wholesale explanations plus trust-building content for
   business buyers.
2. **Given** a buyer ready to inquire, **When** they click the CTA, **Then** they reach
   the contact form (optionally pre-set with a "Corporate / Bulk" subject).

---

### User Story 5 - Browse the gallery and FAQs (Priority: P5)

A visitor views a visual gallery of products/store imagery and reads frequently asked
questions to build confidence.

**Why this priority**: Supporting content that reinforces trust and SEO. Lowest priority
because the site is viable without it.

**Independent Test**: Open the Gallery and verify a responsive, lightweight image grid;
open FAQs and verify expandable question/answer content.

**Acceptance Scenarios**:

1. **Given** a visitor on the Gallery page, **When** it loads, **Then** a responsive,
   performance-optimized image gallery is shown.
2. **Given** a visitor on the FAQs page, **When** they select a question, **Then** the
   answer expands/collapses accessibly.

---

### Edge Cases

- **No matching map data**: If a branch lacks precise coordinates, the card falls back
  to an external map search link using the full address.
- **Form service unavailable**: Submission shows a graceful error and an alternative
  contact path (branch phone/email) without losing the user's entered data.
- **Reduced motion preference**: Users with `prefers-reduced-motion` see content with
  animations disabled or minimized, with no loss of information or functionality.
- **Slow / flaky network**: Images lazy-load with placeholders; the page remains usable
  and layout-stable (no content jumps) while assets load.
- **Very small screens (320px)** and **very large screens**: Layout remains intact,
  readable, and free of horizontal overflow.
- **JavaScript disabled**: Core content (brand, range, branch details, addresses,
  phone numbers) remains readable because the site is statically rendered; the contact
  form degrades to a visible alternate contact method.
- **Long branch lists**: Listing remains scannable (and optionally filterable) without
  performance degradation.
- **Missing image assets**: A tasteful fallback/placeholder preserves layout and premium
  feel.

## Requirements *(mandatory)*

### Functional Requirements

**Global / Navigation**

- **FR-001**: The site MUST present a consistent, accessible global navigation with a
  preferred sticky header linking to Home, About, Our Range, Branches, Contact (and
  optional pages when present).
- **FR-002**: The site MUST include a footer with quick links, business contact details,
  and social link placeholders.
- **FR-003**: The site MUST be fully responsive and mobile-first, usable from 320px width
  upward with no horizontal scrolling.
- **FR-004**: All primary calls to action MUST be clearly styled and route to contact /
  inquiry or branch discovery (never to a cart or checkout).
- **FR-005**: The site MUST NOT contain any cart, checkout, payment, pricing-transaction,
  login/authentication, or order-management functionality.

**Home**

- **FR-006**: The home page MUST include a premium hero with headline, subheadline, CTA,
  and high-quality real hero imagery.
- **FR-007**: The home page MUST include: brand intro, featured product categories,
  why-choose-us / quality highlights, a signature products/collection showcase, a
  branches preview, and an inquiry CTA.

**About**

- **FR-008**: The About page MUST present the brand story, mission/values, quality
  promise, and sourcing/freshness/hygiene positioning with supporting imagery.

**Our Range / Products**

- **FR-009**: The Our Range page MUST present product categories as a visual,
  non-purchasable showcase, including at least: Almonds, Cashews, Pistachios, Walnuts,
  Raisins, Dates, Seeds, Gift Packs, and Healthy Snack Mixes.
- **FR-010**: Each category MUST include descriptive premium copy and a CTA to contact a
  branch or submit an inquiry, with no price or purchase action.

**Branches**

- **FR-011**: The Branches page MUST list multiple branches; each branch MUST display
  branch name, phone number, full address, opening hours, and an embedded map or external
  map link.
- **FR-012**: Phone numbers MUST be tap-to-call (`tel:`) on supported devices, and map
  references MUST open directions in a map application or new tab.
- **FR-013**: The branch listing MUST be mobile-friendly and MAY support simple
  filtering/search when many branches exist.
- **FR-014**: The home page branches preview MUST link to the full Branches page.

**Contact**

- **FR-015**: The Contact page MUST provide a contact form with fields: name, phone,
  email, subject, message, and preferred branch (selectable from the branch list).
- **FR-016**: The form MUST perform inline client-side validation (required fields,
  email format, phone format) and block submission until valid.
- **FR-017**: The form MUST submit via a static-hosting-compatible method (third-party
  form service or a single stateless serverless/edge relay) with no persistent backend
  or database.
- **FR-018**: The form MUST show graceful success and error states and MUST preserve
  entered data on error.
- **FR-019**: The Contact page MUST also display business contact details and
  social/contact placeholders.

**Corporate Gifting / Bulk (optional page, in scope)**

- **FR-020**: When present, the Corporate Gifting / Bulk Orders page MUST explain gifting
  and wholesale inquiries with trust-building content and a CTA routing to the contact
  flow (optionally pre-set with a corporate/bulk subject).

**Gallery & FAQs (optional pages, in scope)**

- **FR-021**: When present, the Gallery page MUST display a responsive, performance-
  optimized image gallery of real business/product/store imagery.
- **FR-022**: When present, the FAQs page MUST display accessible, expandable
  question/answer content.

**SEO & Metadata**

- **FR-023**: Every page MUST have a unique, descriptive title and meta description plus
  Open Graph and Twitter Card metadata for social sharing.
- **FR-024**: Markup MUST be semantic with a correct heading hierarchy (exactly one
  `<h1>` per page) and meaningful landmarks.
- **FR-025**: The site MUST include structured data (JSON-LD): `Organization` site-wide
  and `LocalBusiness` for each branch (name, address, phone, geo/map reference, hours).
- **FR-026**: The build MUST produce `sitemap.xml`, `robots.txt`, and canonical URLs.

**Media & Motion**

- **FR-027**: All meaningful images MUST have descriptive `alt` text; decorative images
  MUST be marked appropriately; images MUST be optimized (modern formats, responsive
  sizes, explicit dimensions, lazy-loading below the fold).
- **FR-028**: Animations MUST be smooth and tasteful, MUST honor `prefers-reduced-motion`,
  and MUST NOT harm performance or block the main thread.

**Accessibility & Delivery**

- **FR-029**: The site MUST meet WCAG 2.1 AA contrast, be keyboard-operable with visible
  focus states, and use descriptive link text.
- **FR-030**: The site MUST build as static output and deploy cleanly on Vercel with no
  runtime application server required for core pages.
- **FR-031**: No secrets MUST be committed to the repository; any form-service keys or
  function configuration MUST be supplied via environment variables.

### Key Entities

- **Branch**: A physical store location. Attributes: id, name, phone, full address
  (street, city, state, postal code), opening hours, geo coordinates (optional), map
  link/embed reference, optional featured image. Relationships: referenced by the contact
  form's preferred-branch selector and by `LocalBusiness` structured data.
- **Product Category**: A showcased dryfood/dry-fruit grouping. Attributes: id, name,
  slug, short description, long description, image(s), optional highlights/tags. Non-
  purchasable; each links to an inquiry CTA.
- **Signature Collection / Product Highlight**: A featured item or curated set shown on
  Home/Our Range. Attributes: id, title, description, image, optional category reference.
- **Inquiry (Contact Submission)**: A transient lead captured by the form (not persisted
  by the site). Attributes: name, phone, email, subject, message, preferred branch,
  timestamp. Delivered to the business via the chosen form mechanism.
- **Page Metadata**: SEO metadata per page. Attributes: title, description, canonical
  URL, Open Graph fields, Twitter Card fields, optional structured-data payload.
- **Gallery Item**: A showcased image. Attributes: id, image, alt text, optional caption,
  optional category/tag.
- **FAQ Item**: Attributes: id, question, answer, optional category/order.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can correctly identify what the brand sells and its
  premium positioning within 5 seconds of the home page loading.
- **SC-002**: Users can find any branch's phone number and full address in 3 clicks or
  fewer from any page.
- **SC-003**: Users can open directions for a branch in a single tap from the branch
  listing.
- **SC-004**: Users can locate, complete, and submit the contact inquiry form in under 2
  minutes, with a clear confirmation on success.
- **SC-005**: On a mid-tier mobile profile, pages meet Core Web Vitals targets at p75:
  Largest Contentful Paint < 2.5s, Cumulative Layout Shift < 0.1, Interaction to Next
  Paint < 200ms.
- **SC-006**: Lighthouse mobile scores are ≥ 90 for Performance, Accessibility, Best
  Practices, and SEO on all primary pages.
- **SC-007**: 100% of pages have a unique title, meta description, and Open Graph data;
  every branch exposes valid `LocalBusiness` structured data that passes a structured-
  data validator with no errors.
- **SC-008**: The site is fully usable from 320px width upward with zero horizontal
  scrolling and remains layout-stable while assets load.
- **SC-009**: All interactive flows (navigation, branch actions, form) are fully operable
  by keyboard and meet WCAG 2.1 AA contrast.
- **SC-010**: The site builds as static output and deploys to Vercel with zero build
  errors and a clean browser console (no errors) on all primary pages.
- **SC-011**: There is no cart, checkout, payment, login, or order-management surface
  anywhere on the site (verified by manual review of every page).

## Assumptions

- **Optional pages in scope**: Corporate Gifting / Bulk Orders, Gallery, and FAQs are
  treated as in-scope (recommended) because the brief provided detailed requirements and
  they add lead-generation and SEO value. They can be deferred without affecting P1–P3.
- **Sample content**: Brand name, marketing copy, branch records, and imagery in this
  spec are illustrative samples. Final real content, verified branch data, and licensed
  images will be supplied by the business before launch.
- **Branch count**: A representative set of 3–6 branches is assumed for design and sample
  data; the structure scales to more.
- **Form delivery**: The business will provide a destination (email/webhook) for
  inquiries via the chosen static-friendly form mechanism; no inquiries are stored on the
  site.
- **Maps**: Standard embedded map iframes or external map links (via address or
  coordinates) are acceptable; no paid mapping platform is required for the baseline.
- **Languages/locale**: A single primary language/locale for v1; internationalization is
  out of scope unless later requested.
- **Analytics/consent**: A lightweight, privacy-friendly analytics option may be added;
  detailed analytics and cookie-consent flows are out of scope for v1 unless required by
  jurisdiction.
- **No tests**: Per the brief and the project constitution, no automated test suite is
  required; quality is enforced via build success, Lighthouse/Core Web Vitals, and manual
  accessibility/responsive review.

---

## Site Map & Information Architecture

```text
/                     Home
/about                About Us
/range                Our Range (product categories showcase)
/branches             Branches (store locator)
/contact              Contact Us (inquiry form)
/corporate-gifting    Corporate Gifting / Bulk Orders   (optional, in scope)
/gallery              Gallery                            (optional, in scope)
/faqs                 FAQs                               (optional, in scope)
sitemap.xml           Generated sitemap
robots.txt            Crawl directives
```

Primary navigation: Home, About, Our Range, Branches, Contact (+ Corporate Gifting in
nav or footer). Footer: quick links, branch contact summary, social placeholders, legal.

## Page-by-Page Feature Summary

| Page | Key Sections / Features |
|------|-------------------------|
| Home | Premium hero (headline, subheadline, CTA, hero image); brand intro; featured categories; why-choose-us/quality highlights; signature collection showcase; branches preview; inquiry CTA; refined motion |
| About | Brand story; mission/values; quality promise; sourcing/freshness/hygiene; supporting imagery |
| Our Range | Category showcase (Almonds, Cashews, Pistachios, Walnuts, Raisins, Dates, Seeds, Gift Packs, Healthy Snack Mixes); product/visual cards; descriptive copy; contact/inquire CTA; no purchase actions |
| Branches | Branch cards (name, phone, address, hours, map embed/link); optional filter/search; mobile-friendly location UX |
| Contact | Contact form (name, phone, email, subject, message, preferred branch); validation; success/error states; business details; social placeholders |
| Corporate Gifting | Gifting/wholesale explanation; trust-building content; inquiry CTA |
| Gallery | Responsive, lightweight image gallery of real product/store imagery |
| FAQs | Accessible expandable Q&A |

## Suggested Reusable Component Inventory

- **Layout/Chrome**: `SiteHeader` (sticky nav), `MobileNavDrawer`, `SiteFooter`,
  `Container`/`Section` wrapper, `SkipToContent` link.
- **Hero/Showcase**: `Hero`, `SectionHeading`/`Eyebrow`, `CategoryCard`, `CategoryGrid`,
  `FeatureHighlight` (why-choose-us), `CollectionShowcase`/`Carousel`,
  `StatsStrip`/`TrustBadges`.
- **Branches**: `BranchCard`, `BranchList`, `BranchFilter` (optional), `MapEmbed`,
  `BranchPreview` (home).
- **Contact/Lead**: `ContactForm`, `FormField`, `Select` (preferred branch),
  `FormSuccess`, `FormError`, `CTASection`/`InquiryCTA`.
- **Media/Motion**: `OptimizedImage` wrapper, `Gallery`/`Lightbox`, `RevealOnScroll`,
  `ParallaxImage`, `MotionConfig` (reduced-motion aware).
- **Content/SEO**: `Seo`/`MetaTags`, `JsonLd` (Organization + LocalBusiness),
  `Breadcrumbs`, `Accordion` (FAQs), `SocialLinks`.

## Content Model & Sample Data Structures

### Sample Branch Data Structure

```json
{
  "id": "downtown-flagship",
  "name": "Dry Fruit House — Downtown Flagship",
  "phone": "+91 98765 43210",
  "address": {
    "street": "12 Heritage Market Road",
    "area": "Old Town",
    "city": "Pune",
    "state": "Maharashtra",
    "postalCode": "411001",
    "country": "India"
  },
  "hours": [
    { "days": "Mon–Sat", "open": "10:00", "close": "21:00" },
    { "days": "Sun", "open": "11:00", "close": "19:00" }
  ],
  "geo": { "lat": 18.5204, "lng": 73.8567 },
  "mapEmbedUrl": "https://www.google.com/maps/embed?...",
  "mapLink": "https://maps.google.com/?q=18.5204,73.8567",
  "image": "/images/branches/downtown-flagship.jpg",
  "featured": true
}
```

### Sample SEO Metadata Structure (per page)

```json
{
  "title": "Premium Almonds, Cashews & Gift Packs | Dry Fruit House",
  "description": "Discover our premium, hand-selected dry fruits and gourmet gift packs. Visit a Dry Fruit House branch near you or send an inquiry.",
  "canonical": "https://www.example.com/range",
  "openGraph": {
    "type": "website",
    "title": "Our Premium Range | Dry Fruit House",
    "description": "Hand-selected almonds, cashews, pistachios, dates, gift packs and more.",
    "image": "/images/og/range.jpg",
    "url": "https://www.example.com/range",
    "siteName": "Dry Fruit House"
  },
  "twitter": { "card": "summary_large_image" },
  "structuredData": "Organization | LocalBusiness (per branch)"
}
```

### Sample Contact Form Field Schema

```json
{
  "fields": [
    { "name": "name", "label": "Full Name", "type": "text", "required": true, "maxLength": 80 },
    { "name": "phone", "label": "Phone", "type": "tel", "required": true, "pattern": "^[0-9+\\-\\s()]{7,20}$" },
    { "name": "email", "label": "Email", "type": "email", "required": true },
    { "name": "subject", "label": "Subject", "type": "select", "required": true,
      "options": ["General Inquiry", "Gifting", "Corporate / Bulk", "Branch Question", "Other"] },
    { "name": "preferredBranch", "label": "Preferred Branch", "type": "select", "required": false,
      "optionsSource": "branches" },
    { "name": "message", "label": "Message", "type": "textarea", "required": true, "maxLength": 1000 }
  ],
  "antiSpam": "honeypot + (optional) provider captcha",
  "submission": "static-friendly (form service or serverless relay)",
  "states": ["idle", "validating", "submitting", "success", "error"]
}
```

## Visual Design Direction

- **Palette**: Warm, natural, luxury earth tones — deep walnut/espresso browns, almond
  cream, pistachio/olive greens, with a restrained metallic gold/amber accent for
  premium emphasis on a clean off-white base.
- **Typography**: A refined pairing — an elegant high-contrast serif for headings
  (premium, editorial feel) with a clean, highly legible sans-serif for body. Strong type
  hierarchy and generous scale.
- **Layout**: Whitespace-driven, grid-based, editorial composition; large imagery; clear
  visual rhythm; consistent spacing scale and radii via design tokens.
- **Components**: Premium card designs, soft shadows, image overlays, subtle gradients,
  rounded corners; tasteful dividers and section eyebrows.
- **Micro-interactions**: Smooth hover/focus states, gentle image zoom on hover, reveal-
  on-scroll, optional subtle parallax on hero/section imagery — all premium, never
  excessive.
- **Imagery treatment**: Rich, warm, high-resolution food/store photography with
  consistent color grading to reinforce a cohesive premium identity.

## Recommended Technical Direction *(recommendation — finalized in /speckit.plan)*

> The project constitution requires a modern, component-based static-site framework with
> first-class Vercel support, static generation/export, built-in image optimization, and
> strong SEO/metadata capabilities. The recommendation below satisfies those constraints;
> the implementation plan ratifies the final choice.

| Concern | Recommendation | Justification |
|---------|----------------|---------------|
| Framework | **Next.js (App Router, static/SSG)** | Best-in-class Vercel support, SSG/static export, file-based routing, first-class metadata API and SEO, mature ecosystem, component architecture. Astro is a strong alternative for content-heavy, minimal-JS sites. |
| Styling | **Tailwind CSS + design tokens** | Rapid, consistent, maintainable styling; small production CSS; easy responsive/mobile-first; tokens enforce premium visual consistency. |
| Animation | **Framer Motion** (or CSS transforms for the lightest effects) | Declarative, performant, GPU-friendly motion; built-in reduced-motion support; tasteful micro-interactions and reveal-on-scroll. |
| Images | **next/image** with modern formats (WebP/AVIF), responsive sizes, lazy-loading | Build-time/edge optimization, prevents layout shift, supports Core Web Vitals targets. |
| Forms | **Static-friendly submission**: a reputable form service (e.g., Web3Forms/Formspree) **or** a single stateless Vercel serverless/edge function relay | No persistent backend; secrets via env vars; graceful success/error states; matches constitution's permitted single relay. |
| SEO | Next.js Metadata API + JSON-LD (Organization + LocalBusiness) + generated sitemap/robots + canonical URLs | Per-page unique metadata, social cards, local-business structured data, crawlability. |
| Deployment | **Vercel** (static output / SSG; optional single serverless function for the form) | Zero-config static hosting, edge CDN, preview deploys, fits static-first constraint. |

**Rationale summary**: A React-based SSG stack (Next.js + Tailwind + Framer Motion +
next/image) is ideal for a premium marketing site needing rich visuals, refined
animation, strong SEO, excellent performance, and frictionless Vercel deployment, while
remaining maintainable and free of backend complexity.

## SEO Plan

- Unique `<title>` + meta description per page; canonical URLs.
- Open Graph + Twitter Card metadata for rich social sharing; per-page OG images.
- Semantic HTML with one `<h1>` per page and logical heading order; descriptive link text
  and image `alt`.
- JSON-LD structured data: `Organization` (site-wide) and `LocalBusiness` per branch
  (name, address, phone, hours, geo/map) to drive local discoverability.
- Generated `sitemap.xml` and `robots.txt`; clean, human-readable URLs.
- Performance-conscious implementation to protect Core Web Vitals (a ranking factor).
- Local SEO emphasis: complete, consistent NAP (name/address/phone) data per branch.

## Image Sourcing & Asset Plan

- **Required image categories**: hero dry-fruits spread; close-up premium nuts (almonds,
  cashews, pistachios, walnuts); gift packaging; store interior/exterior; healthy snack
  mixes; ingredient textures; lifestyle/gifting moments.
- **Sourcing**: Use legally usable, commercially licensed real photography (licensed
  stock or original business photos). Prefer professional, authentic imagery; avoid
  obviously AI-styled visuals unless indistinguishable from professional photography.
- **Provenance**: Track source/license/attribution for each asset where required.
- **Optimization**: Export at appropriate resolutions; convert to WebP/AVIF; define
  responsive sizes; set explicit dimensions; lazy-load below-the-fold; compress without
  visible quality loss to preserve the premium feel.
- **Organization**: Store under `public/images/...` grouped by purpose (hero, categories,
  branches, gallery, og) with same-origin paths for reliable delivery.

## Contact Form Submission Strategy (Static Hosting)

- **Approach**: Static-friendly submission with two acceptable options — (a) a reputable
  third-party form service, or (b) a single stateless Vercel serverless/edge function
  that relays the submission to email/webhook. No database, no persistent backend.
- **Validation**: Inline client-side validation (required, email/phone format) before
  submission; accessible error messaging.
- **Anti-spam**: Honeypot field and/or provider captcha.
- **UX states**: idle → validating → submitting → success / error, with entered data
  preserved on error and a clear confirmation on success.
- **Security**: Service keys/endpoints via environment variables only; never committed.

## Deployment Plan (Vercel)

- Connect the repository to Vercel; framework auto-detected; production build emits static
  output (with an optional single serverless function for the form).
- Preview deployments per branch/PR; production deploy on merge to the main branch.
- Configure environment variables for the form mechanism in Vercel project settings.
- Validate post-deploy: build success, Lighthouse mobile ≥ 90, Core Web Vitals targets,
  structured-data validation, and a clean console on all primary pages.

## Performance Guardrails

- Core Web Vitals (p75, mobile): LCP < 2.5s, CLS < 0.1, INP < 200ms.
- Lighthouse mobile ≥ 90 across Performance, Accessibility, Best Practices, SEO.
- Optimized, responsive, lazy-loaded images in modern formats with explicit dimensions.
- Minimal JavaScript; avoid heavy dependencies; code-split where helpful.
- Animations use GPU-friendly transforms/opacity and never block the main thread.
- No layout shift from fonts/images (reserve space, use font-display strategies).

## Animation Principles

- Motion is **tasteful and purposeful**, reinforcing premium feel — never decorative
  excess.
- Prefer subtle reveals, gentle hover zooms, smooth transitions, and optional light
  parallax.
- Respect `prefers-reduced-motion`: disable/minimize non-essential motion.
- Keep durations and easing consistent via shared motion tokens; avoid jank by using
  transform/opacity only.

## Out of Scope

- E-commerce of any kind: cart, checkout, online payment, pricing transactions, direct
  product selling.
- User authentication / accounts / login.
- Inventory management, order tracking, order management.
- Admin dashboard / CMS backend (content lives in local structured data files; an
  optional lightweight local config is the only sanctioned content surface).
- Backend-heavy architecture or persistent database (only the single stateless form relay
  is permitted).
- Automated test suite (no unit/integration/e2e tests required).
- Internationalization/multi-locale, advanced analytics, and cookie-consent flows (v1).
