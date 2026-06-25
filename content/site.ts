import type { SiteConfig } from '@/lib/types';

/**
 * Site-wide configuration — the single source of truth for brand identity,
 * navigation, contact details, and social links. Editable by non-developers.
 */
export const site: SiteConfig = {
  brandName: 'Dry Fruit House',
  tagline: 'Premium dry fruits, nuts & gourmet gifting — sourced with care since 1984.',
  baseUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.dryfruithouse.example').replace(
    /\/$/,
    '',
  ),
  defaultOgImage: '/images/og/default.jpg',
  contactEmail: 'hello@dryfruithouse.example',
  contactPhone: '+91 98765 43210',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Our Range', href: '/range' },
    { label: 'Branches', href: '/branches' },
    { label: 'Gifting', href: '/corporate-gifting' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ],
  social: [
    {
      platform: 'instagram',
      href: 'https://instagram.com/',
      label: 'Dry Fruit House on Instagram',
    },
    {
      platform: 'facebook',
      href: 'https://facebook.com/',
      label: 'Dry Fruit House on Facebook',
    },
    {
      platform: 'whatsapp',
      href: 'https://wa.me/919876543210',
      label: 'Message Dry Fruit House on WhatsApp',
    },
  ],
};

/** Secondary links used in the footer. */
export const footerLinks: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Range', href: '/range' },
  { label: 'Branches', href: '/branches' },
  { label: 'Corporate Gifting', href: '/corporate-gifting' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];
