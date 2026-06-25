import type { Metadata } from 'next';
import { Gift, Building2, Package, Sparkles, Check } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

export const metadata: Metadata = buildMetadata({
  title: 'Corporate Gifting & Bulk Orders',
  description:
    'Premium corporate gifting and bulk dry fruit orders from Dry Fruit House. Bespoke hampers, custom branding and dedicated support for businesses and celebrations.',
  path: '/corporate-gifting',
});

const offerings = [
  {
    icon: Gift,
    title: 'Bespoke Hampers',
    text: 'Curated gift boxes tailored to your occasion, budget and brand — beautifully presented and ready to impress.',
  },
  {
    icon: Building2,
    title: 'Corporate Gifting',
    text: 'Make a lasting impression on clients and teams with premium, thoughtfully assembled gifts at scale.',
  },
  {
    icon: Package,
    title: 'Bulk & Wholesale',
    text: 'Consistent quality and reliable supply for festivals, events and ongoing requirements.',
  },
  {
    icon: Sparkles,
    title: 'Custom Branding',
    text: 'Add a personal note, custom packaging or your logo for a truly tailored gifting experience.',
  },
];

const reasons = [
  'Premium, quality-assured produce',
  'Flexible quantities and price points',
  'Elegant, customisable presentation',
  'Reliable timelines for festivals & events',
  'Dedicated support from enquiry to delivery',
  'Trusted by families and businesses since 1984',
];

export default function CorporateGiftingPage() {
  return (
    <>
      <section className="bg-espresso text-cream">
        <Container className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div className="max-w-xl">
            <Badge tone="gold">Corporate Gifting &amp; Bulk Orders</Badge>
            <h1 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              Premium gifting that speaks of thoughtfulness
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              From festive hampers to large corporate orders, we craft premium dry-fruit
              gifting that delights recipients and reflects your values. Tell us your
              vision — we&rsquo;ll bring it to life.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                href="/contact?subject=Corporate%20%2F%20Bulk"
                variant="secondary"
                size="lg"
              >
                Request a Quote
              </Button>
              <Button
                href="/range"
                variant="outline"
                size="lg"
                className="border-cream/40 text-cream hover:border-cream hover:bg-cream/10"
              >
                Explore Our Range
              </Button>
            </div>
          </div>

          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <div className="relative aspect-[4/3]">
                <OptimizedImage
                  src="/images/collections/festive-hampers.jpg"
                  alt="Premium corporate gift hampers of assorted dry fruits"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* Offerings */}
      <Section tone="cream">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>What We Offer</Badge>
          <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
            Gifting solutions for every occasion
          </h2>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-clay/60 bg-cream p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-amber">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg text-espresso">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-walnut">{item.text}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* Why businesses choose us */}
      <Section tone="sand">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-3xl shadow-sm">
              <div className="relative aspect-[4/3]">
                <OptimizedImage
                  src="/images/collections/royal-selection.jpg"
                  alt="A signature presentation box of premium dry fruits"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <div>
              <Badge tone="olive">Why Businesses Choose Us</Badge>
              <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
                A partner you can rely on
              </h2>
              <ul className="mt-6 space-y-3">
                {reasons.map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-walnut">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
                    {reason}
                  </li>
                ))}
              </ul>
              <Button href="/contact?subject=Corporate%20%2F%20Bulk" className="mt-8">
                Start your enquiry
              </Button>
            </div>
          </RevealOnScroll>
        </div>
      </Section>
    </>
  );
}
