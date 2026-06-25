import type { Branch, SiteConfig } from '@/lib/types';
import { absoluteUrl } from '@/lib/utils';

/**
 * JSON-LD structured data builders (Constitution Principle IV / FR-025).
 * Output validates against schema.org with no errors.
 */

export function organizationSchema(site: SiteConfig): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.brandName,
    url: site.baseUrl,
    logo: absoluteUrl('/images/og/logo.svg', site.baseUrl),
    description: site.tagline,
    sameAs: site.social.map((s) => s.href),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.contactPhone,
      contactType: 'customer service',
      email: site.contactEmail,
    },
  };
}

export function localBusinessSchema(
  branch: Branch,
  site: SiteConfig,
): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${absoluteUrl('/branches', site.baseUrl)}#${branch.id}`,
    name: branch.name,
    telephone: branch.phone,
    url: absoluteUrl('/branches', site.baseUrl),
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address.street,
      addressLocality: branch.address.city,
      addressRegion: branch.address.state,
      postalCode: branch.address.postalCode,
      addressCountry: branch.address.countryCode,
    },
    openingHoursSpecification: branch.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.schemaDays,
      opens: h.open,
      closes: h.close,
    })),
  };

  if (branch.image) {
    schema.image = absoluteUrl(branch.image, site.baseUrl);
  }
  if (branch.geo) {
    schema.geo = {
      '@type': 'GeoCoordinates',
      latitude: branch.geo.lat,
      longitude: branch.geo.lng,
    };
  }

  return schema;
}
