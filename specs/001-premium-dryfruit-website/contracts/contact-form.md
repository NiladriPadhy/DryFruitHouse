# Contact Form Submission Contract

**Feature**: `001-premium-dryfruit-website` | **Date**: 2026-06-14

The contact form is the site's only outbound interface. It is submitted from the client to
a **static-friendly endpoint** — a third-party form service (baseline) or a single
stateless Vercel serverless/edge relay (optional). No data is persisted by the site.

## Request payload

Validated client-side with `zod` (`lib/validation.ts`) before sending.

```json
{
  "name": "Asha Verma",
  "phone": "+91 98765 43210",
  "email": "asha@example.com",
  "subject": "Gifting",
  "preferredBranch": "downtown-flagship",
  "message": "Do you offer festive gift hampers for a group of 20?",
  "_honeypot": ""
}
```

## Field rules

| Field | Type | Required | Rule |
|-------|------|----------|------|
| `name` | string | Yes | 1–80 chars |
| `phone` | string | Yes | `^[0-9+\-\s()]{7,20}$` |
| `email` | string | Yes | valid email format |
| `subject` | enum | Yes | `General Inquiry` \| `Gifting` \| `Corporate / Bulk` \| `Branch Question` \| `Other` |
| `preferredBranch` | string | No | must equal a known `Branch.id`, or empty |
| `message` | string | Yes | 1–1000 chars |
| `_honeypot` | string | No | MUST be empty; non-empty ⇒ silently reject as spam |

## Transport

- **Baseline (0 serverless functions)**: HTTPS `POST` to the form provider (e.g.,
  Web3Forms) with a **public access key** supplied via `NEXT_PUBLIC_*` env var, plus the
  payload. Content-Type `application/json` or `multipart/form-data` per provider.
- **Optional (1 serverless function)**: HTTPS `POST` to `/api/contact` (Vercel function)
  which validates server-side and relays to email/webhook using a **secret** env var.

## Responses & UI states

| Outcome | Condition | UI state |
|---------|-----------|----------|
| Success | Provider/relay returns 2xx | `success` — show confirmation, reset form |
| Validation error | Client-side zod failure | inline field errors; block submit; stay `idle` |
| Submission error | Network / non-2xx | `error` — show retry guidance + alternate contact; **preserve entered data** |
| Spam | `_honeypot` non-empty | pretend success; do not send |

## Security

- No secrets in the repository. Public access keys via `NEXT_PUBLIC_*`; any true secret
  only in the optional serverless function's server-side env (Constitution Principle I,
  FR-031).
- Honeypot + provider captcha/spam filtering for abuse resistance.
