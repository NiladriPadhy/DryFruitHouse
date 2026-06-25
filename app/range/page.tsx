import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { categories } from '@/content/categories';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { CategorySection } from '@/components/range/CategorySection';
import { InquiryCTA } from '@/components/home/InquiryCTA';

export const metadata: Metadata = buildMetadata({
  title: 'Our Range',
  description:
    'Explore our premium range — almonds, cashews, pistachios, walnuts, raisins, dates, seeds, gift packs and healthy snack mixes. Enquire or visit a branch to buy.',
  path: '/range',
});

export default function RangePage() {
  return (
    <>
      <section className="bg-espresso text-cream">
        <Container className="py-20 sm:py-28">
          <div className="max-w-3xl">
            <Badge tone="gold">Our Range</Badge>
            <h1 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              A premium selection for every taste and occasion
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              Browse our curated categories of dry fruits, nuts, seeds and gifting. To
              order or learn more, simply send an enquiry or visit your nearest boutique —
              our team will be delighted to help.
            </p>
          </div>
        </Container>
      </section>

      {/* Quick category nav */}
      <div className="border-b border-clay/40 bg-sand">
        <Container>
          <nav aria-label="Categories" className="flex flex-wrap gap-2 py-5">
            {categories.map((category) => (
              <a
                key={category.id}
                href={`#${category.slug}`}
                className="rounded-full border border-clay bg-cream px-4 py-2 text-sm font-medium text-walnut transition-colors hover:border-gold/50 hover:text-espresso"
              >
                {category.name}
              </a>
            ))}
          </nav>
        </Container>
      </div>

      <div>
        {categories.map((category, i) => (
          <CategorySection key={category.id} category={category} flip={i % 2 === 1} />
        ))}
      </div>

      <InquiryCTA
        title="Ready to order or gift?"
        text="Tell us what you’re looking for — everyday wellness, festive hampers or bulk and corporate orders — and we’ll curate the perfect selection."
      />
    </>
  );
}
