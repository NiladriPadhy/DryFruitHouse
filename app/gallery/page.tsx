import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { galleryItems } from '@/content/gallery';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { Gallery } from '@/components/gallery/Gallery';
import { InquiryCTA } from '@/components/home/InquiryCTA';

export const metadata: Metadata = buildMetadata({
  title: 'Gallery',
  description:
    'A visual journey through Dry Fruit House — our premium produce, artisanal gifting and warm, welcoming boutiques.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <section className="bg-espresso text-cream">
        <Container className="py-20 sm:py-24">
          <div className="max-w-3xl">
            <Badge tone="gold">Gallery</Badge>
            <h1 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              A glimpse of the Dry Fruit House world
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              From orchard to boutique, explore the craft, care and elegance behind every
              product we offer.
            </p>
          </div>
        </Container>
      </section>

      <Section tone="cream">
        <Gallery items={galleryItems} />
      </Section>

      <InquiryCTA />
    </>
  );
}
