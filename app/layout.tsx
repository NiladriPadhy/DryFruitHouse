import type { Metadata } from 'next';
import './globals.css';
import { fontDisplay, fontBody } from '@/lib/fonts';
import { site } from '@/content/site';
import { organizationSchema } from '@/lib/schema';
import { MotionProvider } from '@/components/ui/MotionProvider';
import { SkipToContent } from '@/components/ui/SkipToContent';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: {
    default: `${site.brandName} — Premium Dry Fruits & Gifting`,
    template: `%s | ${site.brandName}`,
  },
  description: site.tagline,
  applicationName: site.brandName,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: site.brandName,
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body className="min-h-dvh antialiased">
        <JsonLd data={organizationSchema(site)} />
        <MotionProvider>
          <SkipToContent />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
