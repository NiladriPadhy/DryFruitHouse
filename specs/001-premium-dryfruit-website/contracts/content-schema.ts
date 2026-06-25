// Content Schema Contract — Premium Dry Fruits Marketing Website
// Feature: 001-premium-dryfruit-website
//
// These TypeScript interfaces are the stable contract for the site's content surface
// (the only sanctioned "admin" surface per Constitution Principle VII). The concrete
// content lives in `content/*.ts` and is validated against these types at build time.
// Intentionally contains NO price / stock / cart / order fields (Principle I).

/** A physical store location. */
export interface Branch {
  /** Stable unique slug, kebab-case. Matches ^[a-z0-9-]+$ */
  id: string;
  name: string;
  /** Rendered as a tel: link. Digits, +, spaces, -, () only. */
  phone: string;
  address: Address;
  /** At least one entry required. */
  hours: OpeningHours[];
  /** Optional; enables precise map link + JSON-LD geo. */
  geo?: { lat: number; lng: number };
  /** Lazy-loaded map iframe src. */
  mapEmbedUrl?: string;
  /** External directions link (absolute URL). */
  mapLink: string;
  /** Image under /images/branches/...; optimized at build. */
  image?: string;
  /** When true, surfaced in the home branches preview. */
  featured?: boolean;
}

export interface Address {
  street: string;
  area?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface OpeningHours {
  /** e.g., "Mon–Sat" */
  days: string;
  /** 24h "HH:mm" */
  open: string;
  /** 24h "HH:mm" */
  close: string;
}

/** A showcased, non-purchasable product grouping. */
export interface ProductCategory {
  /** kebab-case slug, unique. */
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription?: string;
  /** Image under /images/categories/... */
  image: string;
  highlights?: string[];
  featured?: boolean;
}

/** A curated signature collection / highlight. */
export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  /** Optional reference to ProductCategory.id */
  categoryId?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  /** e.g., "instagram" | "facebook" | "whatsapp" */
  platform: string;
  href: string;
  /** Accessible label. */
  label: string;
}

/** Site-wide configuration; powers chrome, metadata defaults, and Organization JSON-LD. */
export interface SiteConfig {
  brandName: string;
  tagline: string;
  /** Canonical/OG base, e.g., https://www.example.com */
  baseUrl: string;
  /** Fallback social image under /images/og/... */
  defaultOgImage: string;
  contactEmail: string;
  contactPhone: string;
  nav: NavItem[];
  social: SocialLink[];
}

export interface GalleryItem {
  id: string;
  image: string;
  /** Non-empty descriptive alt text (a11y). */
  alt: string;
  caption?: string;
  /** Optional tag → ProductCategory.id */
  categoryId?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order?: number;
  category?: string;
}

/** Allowed contact-form subjects. */
export type InquirySubject =
  | 'General Inquiry'
  | 'Gifting'
  | 'Corporate / Bulk'
  | 'Branch Question'
  | 'Other';

/** Transient contact-form payload — never persisted by the site. */
export interface Inquiry {
  name: string;
  phone: string;
  email: string;
  subject: InquirySubject;
  /** Optional Branch.id, or empty. */
  preferredBranch?: string;
  message: string;
  /** Anti-spam honeypot; must be empty. */
  _honeypot?: string;
}
