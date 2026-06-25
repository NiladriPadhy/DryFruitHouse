import type { Metadata } from 'next';
import { site } from '@/content/site';
import { absoluteUrl } from '@/lib/utils';

interface PageMetaInput {
  title: string;
  description: string;
  /** Site-relative path, e.g. "/range". */
  path: string;
  /** Optional OG image path; falls back to the site default. */
  ogImage?: string;
}

/**
 * Build per-page Next.js metadata (title, description, canonical, Open Graph,
 * Twitter) for SEO and social sharing (Constitution Principle IV / FR-023).
 */
export function buildMetadata({
  title,
  description,
  path,
  ogImage,
}: PageMetaInput): Metadata {
  const canonical = absoluteUrl(path, site.baseUrl);
  const image = absoluteUrl(ogImage ?? site.defaultOgImage, site.baseUrl);
  const fullTitle =
    path === '/' ? `${site.brandName} — Premium Dry Fruits & Gifting` : `${title} | ${site.brandName}`;

  return {
    metadataBase: new URL(site.baseUrl),
    // `absolute` bypasses the root layout's title template so the brand suffix
    // isn't appended twice.
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      siteName: site.brandName,
      title: fullTitle,
      description,
      url: canonical,
      images: [{ url: image, width: 1200, height: 630, alt: site.brandName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
