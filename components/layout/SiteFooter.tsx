import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import { site, footerLinks } from '@/content/site';
import { branches } from '@/content/branches';
import { Container } from './Container';
import { SocialLinks } from '@/components/ui/SocialLinks';

/** Site footer: brand, quick links, contact summary, social, legal. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const flagship = branches.find((b) => b.featured) ?? branches[0];

  return (
    <footer className="bg-espresso text-cream/85">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <p className="font-display text-2xl text-cream">{site.brandName}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
            {site.tagline}
          </p>
          <SocialLinks className="mt-6 text-cream/80" />
        </div>

        <nav aria-label="Footer" className="lg:col-span-1">
          <h2 className="font-display text-lg text-cream">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-cream/75 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-1">
          <h2 className="font-display text-lg text-cream">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-sm text-cream/75">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`tel:${site.contactPhone.replace(/\s/g, '')}`} className="hover:text-gold">
                {site.contactPhone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${site.contactEmail}`} className="hover:text-gold">
                {site.contactEmail}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {flagship.address.street}, {flagship.address.area},{' '}
                {flagship.address.city} {flagship.address.postalCode}
              </span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-1">
          <h2 className="font-display text-lg text-cream">Visit us</h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            Discover our boutiques across India for a tasting and personalised gifting
            assistance.
          </p>
          <Link
            href="/branches"
            className="mt-4 inline-block text-sm font-semibold text-gold underline-offset-4 hover:underline"
          >
            Find a branch near you →
          </Link>
        </div>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream/55 sm:flex-row">
          <p>
            © {year} {site.brandName}. All rights reserved.
          </p>
          <p>Crafted for connoisseurs of quality.</p>
        </Container>
      </div>
    </footer>
  );
}
