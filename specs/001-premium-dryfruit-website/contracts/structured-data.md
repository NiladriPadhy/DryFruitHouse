# Structured Data (JSON-LD) Contract

**Feature**: `001-premium-dryfruit-website` | **Date**: 2026-06-14

The site exposes structured data to search engines to satisfy Constitution Principle IV
(SEO & Local Discoverability) and FR-025. Built by `lib/schema.ts` and injected as
`<script type="application/ld+json">`. Payloads must validate with no errors in a
structured-data testing tool.

## Organization (site-wide, in root layout)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Dry Fruit House",
  "url": "https://www.example.com",
  "logo": "https://www.example.com/images/og/logo.png",
  "sameAs": [
    "https://instagram.com/...",
    "https://facebook.com/..."
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91 98765 43210",
    "contactType": "customer service",
    "email": "hello@example.com"
  }
}
```

## LocalBusiness (one per Branch, on the Branches page)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.example.com/branches#downtown-flagship",
  "name": "Dry Fruit House — Downtown Flagship",
  "image": "https://www.example.com/images/branches/downtown-flagship.jpg",
  "telephone": "+91 98765 43210",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Heritage Market Road",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "postalCode": "411001",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 18.5204,
    "longitude": 73.8567
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "10:00",
      "closes": "21:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Sunday"],
      "opens": "11:00",
      "closes": "19:00"
    }
  ],
  "url": "https://www.example.com/branches"
}
```

## Rules

- `Organization` appears once site-wide (root layout). One `LocalBusiness` node per branch.
- All URLs are absolute (built from `SiteConfig.baseUrl`).
- `addressCountry` uses ISO-3166 alpha-2 (e.g., `IN`).
- If a branch lacks `geo`, omit the `geo` node (do not emit nulls).
- Field values are sourced from `content/branches.ts` and `content/site.ts` — no
  duplication of source-of-truth.
