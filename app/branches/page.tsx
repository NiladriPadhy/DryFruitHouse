import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { branches } from '@/content/branches';
import { site } from '@/content/site';
import { localBusinessSchema } from '@/lib/schema';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { BranchList } from '@/components/branches/BranchList';
import { JsonLd } from '@/components/seo/JsonLd';
import { InquiryCTA } from '@/components/home/InquiryCTA';

export const metadata: Metadata = buildMetadata({
  title: 'Branches',
  description:
    'Find a Dry Fruit House boutique near you. View store addresses, phone numbers, opening hours and directions across Pune, Mumbai and Bengaluru.',
  path: '/branches',
});

export default function BranchesPage() {
  const schema = branches.map((branch) => localBusinessSchema(branch, site));

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-espresso text-cream">
        <Container className="py-20 sm:py-28">
          <div className="max-w-3xl">
            <Badge tone="gold">Store Locator</Badge>
            <h1 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              Find a Dry Fruit House near you
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              Visit one of our boutiques for a personal tasting, expert guidance and
              bespoke gifting assistance. Tap a number to call, or get directions in a
              single tap.
            </p>
          </div>
        </Container>
      </section>

      <Section tone="cream">
        <BranchList branches={branches} />
      </Section>

      <InquiryCTA
        title="Can’t find a branch nearby?"
        text="Send us an enquiry — we’ll help with deliveries, gifting and bulk orders wherever you are."
      />
    </>
  );
}
