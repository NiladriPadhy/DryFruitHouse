// Shared domain types for the Dry Fruit House site.
// Mirrors specs/001-premium-dryfruit-website/contracts/content-schema.ts.
// Contains NO price / stock / cart / order fields (Constitution Principle I).

export interface Address {
  street: string;
  area?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  /** ISO-3166 alpha-2, e.g. "IN" — used for JSON-LD addressCountry. */
  countryCode: string;
}

export interface OpeningHours {
  /** e.g. "Mon–Sat" */
  days: string;
  /** 24h "HH:mm" */
  open: string;
  /** 24h "HH:mm" */
  close: string;
  /** Schema.org day names for JSON-LD openingHoursSpecification. */
  schemaDays: string[];
}

export interface Branch {
  /** Stable unique slug, kebab-case. */
  id: string;
  name: string;
  /** Rendered as a tel: link. */
  phone: string;
  address: Address;
  hours: OpeningHours[];
  geo?: { lat: number; lng: number };
  mapEmbedUrl?: string;
  /** External directions link (absolute URL). */
  mapLink: string;
  /** Image path under /images/branches/... */
  image?: string;
  featured?: boolean;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription?: string;
  image: string;
  highlights?: string[];
  featured?: boolean;
}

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
  /** e.g. "instagram" | "facebook" | "whatsapp" */
  platform: string;
  href: string;
  label: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  /** Canonical/OG base, e.g. https://www.example.com (no trailing slash). */
  baseUrl: string;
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
  categoryId?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order?: number;
  category?: string;
}

export type InquirySubject =
  | 'General Inquiry'
  | 'Gifting'
  | 'Corporate / Bulk'
  | 'Branch Question'
  | 'Other';

export interface Inquiry {
  name: string;
  phone: string;
  email: string;
  subject: InquirySubject;
  preferredBranch?: string;
  message: string;
  /** Anti-spam honeypot; must be empty. */
  _honeypot?: string;
}
