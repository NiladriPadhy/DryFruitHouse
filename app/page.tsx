import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { featuredCategories } from '@/content/categories';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { Hero } from '@/components/home/Hero';
import { BrandIntro } from '@/components/home/BrandIntro';
import { CategoryGrid } from '@/components/range/CategoryGrid';
import { FeatureHighlights } from '@/components/home/FeatureHighlights';
import { CollectionShowcase } from '@/components/home/CollectionShowcase';
import { BranchPreview } from '@/components/home/BranchPreview';
import { InquiryCTA } from '@/components/home/InquiryCTA';

export const metadata: Metadata = buildMetadata({
  title: 'Home',
  description:
    'Premium dry fruits, nuts and gourmet gifting, hand-selected for freshness and quality. Explore our range and find a Dry Fruit House boutique near you.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />

      <Section tone="sand">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="olive">Our Range</Badge>
          <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
            Featured categories
          </h2>
          <p className="mt-4 text-walnut">
            A taste of our premium selection — explore the full range to discover every
            variety we offer.
          </p>
        </div>
        <div className="mt-12">
          <CategoryGrid categories={featuredCategories} />
        </div>
      </Section>

      <FeatureHighlights />
      <CollectionShowcase />
      <BranchPreview />
      <InquiryCTA />
    </>
  );
}
