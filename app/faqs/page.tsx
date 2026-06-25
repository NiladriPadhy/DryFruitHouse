import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { faqs } from '@/content/faqs';
import { site } from '@/content/site';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { FaqAccordion } from '@/components/faqs/FaqAccordion';
import { JsonLd } from '@/components/seo/JsonLd';
import { InquiryCTA } from '@/components/home/InquiryCTA';

export const metadata: Metadata = buildMetadata({
  title: 'FAQs',
  description:
    'Answers to common questions about Dry Fruit House — ordering, freshness, gifting, bulk orders, branches and storage.',
  path: '/faqs',
});

export default function FaqsPage() {
  // FAQPage structured data for richer search results.
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      <section className="bg-espresso text-cream">
        <Container className="py-20 sm:py-24">
          <div className="max-w-3xl">
            <Badge tone="gold">FAQs</Badge>
            <h1 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              Frequently asked questions
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              Everything you need to know about ordering, quality, gifting and visiting
              {` ${site.brandName}`}.
            </p>
          </div>
        </Container>
      </section>

      <Section tone="cream">
        <div className="mx-auto max-w-3xl">
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      <InquiryCTA
        title="Still have a question?"
        text="Our team is happy to help. Send us a message and we’ll get back to you shortly."
      />
    </>
  );
}
