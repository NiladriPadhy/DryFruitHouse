import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/content/site';
import { branches } from '@/content/branches';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with Dry Fruit House for enquiries, gifting and corporate or bulk orders. Send us a message or reach your nearest branch directly.',
  path: '/contact',
});

export default function ContactPage() {
  const flagship = branches.find((b) => b.featured) ?? branches[0];

  return (
    <>
      <section className="bg-espresso text-cream">
        <Container className="py-20 sm:py-24">
          <div className="max-w-3xl">
            <Badge tone="gold">Contact Us</Badge>
            <h1 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              We&rsquo;d love to hear from you
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              Whether it&rsquo;s a gifting idea, a corporate order or a simple question,
              our team is here to help. Send us a message and we&rsquo;ll respond shortly.
            </p>
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-5">
        {/* Form */}
        <div className="lg:col-span-3">
          <div className="rounded-3xl border border-clay/60 bg-cream p-7 shadow-sm sm:p-9">
            <h2 className="font-display text-2xl text-espresso">Send an enquiry</h2>
            <p className="mt-2 text-sm text-walnut">
              Fields marked <span className="text-red-600">*</span> are required.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Details */}
        <aside className="lg:col-span-2">
          <div className="rounded-3xl bg-sand p-7 sm:p-9">
            <h2 className="font-display text-2xl text-espresso">Reach us directly</h2>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                <div>
                  <p className="font-medium text-espresso">Phone</p>
                  <a
                    href={`tel:${site.contactPhone.replace(/\s/g, '')}`}
                    className="text-walnut hover:text-espresso"
                  >
                    {site.contactPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                <div>
                  <p className="font-medium text-espresso">Email</p>
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="text-walnut hover:text-espresso"
                  >
                    {site.contactEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                <div>
                  <p className="font-medium text-espresso">Flagship Boutique</p>
                  <p className="text-walnut">
                    {flagship.address.street}, {flagship.address.area},{' '}
                    {flagship.address.city} {flagship.address.postalCode}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                <div>
                  <p className="font-medium text-espresso">Hours</p>
                  {flagship.hours.map((h) => (
                    <p key={h.days} className="text-walnut">
                      {h.days}: {h.open} – {h.close}
                    </p>
                  ))}
                </div>
              </li>
            </ul>

            <div className="mt-8 border-t border-clay pt-6">
              <p className="text-sm font-medium text-espresso">Follow us</p>
              <SocialLinks className="mt-3 text-walnut" />
            </div>
          </div>
        </aside>
      </Container>
    </>
  );
}
