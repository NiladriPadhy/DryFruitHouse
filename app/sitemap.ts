import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { absoluteUrl } from '@/lib/utils';

// Static export requires this route to be statically generated.
export const dynamic = 'force-static';

const paths = [
  '/',
  '/about',
  '/range',
  '/branches',
  '/corporate-gifting',
  '/gallery',
  '/faqs',
  '/contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return paths.map((path) => ({
    url: absoluteUrl(path, site.baseUrl),
    lastModified: now,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
