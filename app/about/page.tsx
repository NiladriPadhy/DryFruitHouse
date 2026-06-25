import type { Metadata } from 'next';
import { Sprout, ShieldCheck, Award, Leaf } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { InquiryCTA } from '@/components/home/InquiryCTA';

export const metadata: Metadata = buildMetadata({
  title: 'About Us',
  description:
    'For four decades, Dry Fruit House has stood for premium quality, freshness and trust. Discover our story, our values and our commitment to purity and hygiene.',
  path: '/about',
});

const values = [
  {
    icon: Award,
    title: 'Uncompromising Quality',
    text: 'We select only the finest grades and reject anything that falls short. Quality is never negotiable.',
  },
  {
    icon: Leaf,
    title: 'Freshness First',
    text: 'Small-batch handling and brisk turnover ensure every product reaches you at its peak.',
  },
  {
    icon: ShieldCheck,
    title: 'Purity & Hygiene',
    text: 'Clean handling, careful grading and sealed packaging protect taste, nutrition and trust.',
  },
  {
    icon: Sprout,
    title: 'Responsible Sourcing',
    text: 'We partner with growers who share our respect for the land and the craft of cultivation.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-espresso text-cream">
        <Container className="py-20 sm:py-28">
          <div className="max-w-3xl">
            <Badge tone="gold">About Dry Fruit House</Badge>
            <h1 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              A legacy of premium taste, built on trust
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              Since 1984, we have brought families and businesses the very best of
              nature&rsquo;s harvest — premium dry fruits and nuts, sourced with care and
              presented with elegance.
            </p>
          </div>
        </Container>
      </section>

      {/* Story */}
      <Section tone="cream">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-3xl shadow-sm">
              <div className="relative aspect-[5/4]">
                <OptimizedImage
                  src="/images/about/story.jpg"
                  alt="The Dry Fruit House family business through the decades"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <div>
              <Badge>Our Story</Badge>
              <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
                From a humble counter to a trusted name
              </h2>
              <p className="mt-5 leading-relaxed text-walnut">
                Our journey began with a simple belief: that everyone deserves access to
                pure, premium dry fruits. A small family counter, a discerning eye for
                quality, and a commitment to honesty laid the foundation for what we are
                today.
              </p>
              <p className="mt-4 leading-relaxed text-walnut">
                Over four decades, we have grown across cities while holding on to the
                values that started it all — care in sourcing, integrity in handling, and
                warmth in service.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </Section>

      {/* Mission / quality promise */}
      <Section tone="sand">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="olive">Our Promise</Badge>
          <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
            The values behind every selection
          </h2>
          <p className="mt-4 text-walnut">
            These principles guide how we source, handle and present every product that
            carries our name.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {values.map((value, i) => (
            <RevealOnScroll key={value.title} delay={i * 0.08}>
              <div className="flex h-full gap-5 rounded-3xl border border-clay/60 bg-cream p-7">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-amber">
                  <value.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg text-espresso">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-walnut">{value.text}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* Sourcing + hygiene imagery */}
      <Section tone="cream">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <RevealOnScroll delay={0.1}>
            <div className="order-2 lg:order-1">
              <Badge>Sourcing &amp; Hygiene</Badge>
              <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
                From orchard to home, handled with care
              </h2>
              <p className="mt-5 leading-relaxed text-walnut">
                We trace our produce to trusted origins and inspect every lot on arrival.
                Cleaning, grading and packaging follow strict hygiene standards, so what
                reaches your table is pure, fresh and worthy of the Dry Fruit House name.
              </p>
              <p className="mt-4 leading-relaxed text-walnut">
                It is this quiet diligence — repeated season after season — that earns the
                trust of the families and businesses we serve.
              </p>
            </div>
          </RevealOnScroll>
          <RevealOnScroll>
            <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-sm">
                <OptimizedImage
                  src="/images/about/sourcing.jpg"
                  alt="Careful sourcing of premium nuts and dry fruits"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-3xl shadow-sm">
                <OptimizedImage
                  src="/images/about/hygiene.jpg"
                  alt="Hygienic grading and packaging of dry fruits"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </Section>

      <InquiryCTA
        title="Taste the difference quality makes"
        text="Visit a boutique for a tasting, or reach out to explore gifting and bulk options tailored to you."
      />
    </>
  );
}
