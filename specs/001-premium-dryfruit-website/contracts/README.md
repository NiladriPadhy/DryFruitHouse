# Interface Contracts

**Feature**: `001-premium-dryfruit-website` | **Date**: 2026-06-14

This is a static marketing site with no runtime backend API. Its meaningful external
interfaces are:

| Contract | File | Audience |
|----------|------|----------|
| Content schema (typed content surface) | [content-schema.ts](./content-schema.ts) | Content editors / developers |
| Contact form submission | [contact-form.md](./contact-form.md) | Form service / serverless relay |
| Structured data (JSON-LD) | [structured-data.md](./structured-data.md) | Search engines / crawlers |
| Public routes & sitemap | [routes.md](./routes.md) | Users / crawlers |

These contracts are the stable boundaries the implementation must honor. They contain no
commerce surface (no price/cart/checkout/order) by design (Constitution Principle I).
