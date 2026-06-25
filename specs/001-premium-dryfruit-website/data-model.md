# Phase 1 Data Model: Premium Dry Fruits Marketing Website

**Feature**: `001-premium-dryfruit-website` | **Date**: 2026-06-14 | **Plan**: [plan.md](./plan.md)

This site has **no database**. The "data model" describes the **typed content entities**
stored as local TypeScript files under `content/` and the transient contact-inquiry
payload. All entities map to the Key Entities in [spec.md](./spec.md). Types live in
`lib/types.ts`.

---

## Entity Overview

```mermaid
erDiagram
    SITE_CONFIG ||--o{ NAV_ITEM : has
    SITE_CONFIG ||--o{ SOCIAL_LINK : has
    PRODUCT_CATEGORY ||--o{ COLLECTION : "featured in"
    BRANCH ||--o{ OPENING_HOURS : has
    BRANCH ||--o{ INQUIRY : "preferred by"
    PRODUCT_CATEGORY ||--o{ INQUIRY : "subject of"
    GALLERY_ITEM }o--|| PRODUCT_CATEGORY : "optionally tagged"
```

---

## 1. Branch

A physical store location. Drives the Branches page, the home branch preview, the contact
form's preferred-branch selector, and per-branch `LocalBusiness` JSON-LD.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `string` (slug) | Yes | Stable unique key, kebab-case (e.g., `downtown-flagship`) |
| `name` | `string` | Yes | Display name |
| `phone` | `string` (E.164-ish) | Yes | Rendered as `tel:` link |
| `address` | `Address` | Yes | See Address sub-type |
| `hours` | `OpeningHours[]` | Yes | One or more day-range rows |
| `geo` | `{ lat: number; lng: number }` | No | Used for map link/JSON-LD; falls back to address search |
| `mapEmbedUrl` | `string` (URL) | No | Lazy-loaded iframe src |
| `mapLink` | `string` (URL) | Yes | External directions link (from geo or address) |
| `image` | `string` (path) | No | `/images/branches/...`; optimized at build |
| `featured` | `boolean` | No | If true, surfaced in home preview |

**Validation rules**:
- `id` unique across all branches; matches `^[a-z0-9-]+$`.
- `phone` non-empty; digits/`+`/spaces/`-`/`()` only.
- `mapLink` is a valid absolute URL.
- At least one `hours` entry.

### Address (sub-type)

| Field | Type | Required |
|-------|------|----------|
| `street` | `string` | Yes |
| `area` | `string` | No |
| `city` | `string` | Yes |
| `state` | `string` | Yes |
| `postalCode` | `string` | Yes |
| `country` | `string` | Yes |

### OpeningHours (sub-type)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `days` | `string` | Yes | e.g., `"Mon–Sat"` |
| `open` | `string` (HH:mm) | Yes | 24h |
| `close` | `string` (HH:mm) | Yes | 24h |

---

## 2. ProductCategory

A showcased, **non-purchasable** dryfood grouping. Drives the Our Range page and home
featured categories. Each links to an inquiry CTA — never a price or purchase action.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `string` (slug) | Yes | e.g., `almonds` |
| `name` | `string` | Yes | e.g., `Almonds` |
| `slug` | `string` | Yes | URL/anchor fragment |
| `shortDescription` | `string` | Yes | Card copy (premium tone) |
| `longDescription` | `string` | No | Section copy |
| `image` | `string` (path) | Yes | `/images/categories/...` |
| `highlights` | `string[]` | No | e.g., quality/origin tags |
| `featured` | `boolean` | No | Surfaced on home |

**Validation rules**:
- `id`/`slug` unique; `^[a-z0-9-]+$`.
- Required baseline set present: `almonds`, `cashews`, `pistachios`, `walnuts`,
  `raisins`, `dates`, `seeds`, `gift-packs`, `healthy-snack-mixes`.
- No price, currency, or purchase field exists on this entity (enforced by type).

---

## 3. Collection (Signature Collection / Highlight)

A curated feature shown on Home / Our Range showcase.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `string` (slug) | Yes | |
| `title` | `string` | Yes | |
| `description` | `string` | Yes | |
| `image` | `string` (path) | Yes | |
| `categoryId` | `string` | No | Optional reference to a `ProductCategory.id` |

**Validation rules**: `categoryId`, if present, must match an existing category.

---

## 4. SiteConfig

Site-wide configuration consumed by header, footer, metadata defaults, and JSON-LD
`Organization`.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `brandName` | `string` | Yes | |
| `tagline` | `string` | Yes | |
| `baseUrl` | `string` (URL) | Yes | Canonical/OG base |
| `defaultOgImage` | `string` (path) | Yes | Fallback social image |
| `contactEmail` | `string` (email) | Yes | |
| `contactPhone` | `string` | Yes | |
| `nav` | `NavItem[]` | Yes | Primary navigation |
| `social` | `SocialLink[]` | Yes | Placeholders allowed |

### NavItem

| Field | Type | Required |
|-------|------|----------|
| `label` | `string` | Yes |
| `href` | `string` | Yes |

### SocialLink

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `platform` | `string` | Yes | e.g., `instagram` |
| `href` | `string` (URL) | Yes | Placeholder URL allowed |
| `label` | `string` | Yes | Accessible label |

---

## 5. GalleryItem

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `string` | Yes | |
| `image` | `string` (path) | Yes | `/images/gallery/...` |
| `alt` | `string` | Yes | Descriptive alt text (a11y) |
| `caption` | `string` | No | |
| `categoryId` | `string` | No | Optional tag → `ProductCategory.id` |

**Validation rules**: `alt` is non-empty (Principle V).

---

## 6. FaqItem

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `string` | Yes | |
| `question` | `string` | Yes | |
| `answer` | `string` | Yes | Plain text or limited markup |
| `order` | `number` | No | Display order |
| `category` | `string` | No | Optional grouping |

---

## 7. PageMetadata (derived, not stored as content)

Produced per route via `lib/seo.ts` helpers; consumed by the Next.js Metadata API.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `title` | `string` | Yes | Unique per page |
| `description` | `string` | Yes | Unique per page |
| `canonical` | `string` (URL) | Yes | `baseUrl` + path |
| `openGraph` | `OpenGraph` | Yes | type/title/description/image/url/siteName |
| `twitter` | `{ card: 'summary_large_image' }` | Yes | |
| `structuredData` | `object` (JSON-LD) | No | Organization / LocalBusiness payload |

---

## 8. Inquiry (transient — not persisted by the site)

The contact-form payload. Validated by a `zod` schema (`lib/validation.ts`) and delivered
to the business via the form service; the site never stores it.

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | `string` | Yes | 1–80 chars |
| `phone` | `string` | Yes | matches `^[0-9+\-\s()]{7,20}$` |
| `email` | `string` | Yes | valid email |
| `subject` | `enum` | Yes | one of: General Inquiry, Gifting, Corporate / Bulk, Branch Question, Other |
| `preferredBranch` | `string` | No | must be a known `Branch.id` (or empty) |
| `message` | `string` | Yes | 1–1000 chars |
| `_honeypot` | `string` | No | must be empty (anti-spam) |

**State machine** (UI): `idle → validating → submitting → success` or
`submitting → error → idle` (entered data preserved on error).

---

## Relationships & Integrity

- `Collection.categoryId` → `ProductCategory.id` (optional FK; validated at build via
  a small content-integrity check or typed lookups).
- `GalleryItem.categoryId` → `ProductCategory.id` (optional FK).
- `Inquiry.preferredBranch` → `Branch.id` (optional; selector options sourced from
  `branches.ts`).
- `Branch` → `LocalBusiness` JSON-LD; `SiteConfig` → `Organization` JSON-LD.
- No entity contains price, stock, cart, or order fields — commerce is structurally
  excluded (Principle I).
