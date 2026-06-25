import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { absoluteUrl } from '@/lib/utils';

// Static export requires this route to be statically generated.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml', site.baseUrl),
    host: site.baseUrl,
  };
}
