import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { collections } from '@/content/collections';

/** Signature collection showcase with a refined editorial layout. */
export function CollectionShowcase() {
  return (
    <Section tone="sand">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <Badge tone="olive">Signature Collections</Badge>
          <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
            Curated to delight, crafted to gift
          </h2>
        </div>
        <Link
          href="/range"
          className="inline-flex items-center gap-1 text-sm font-semibold text-amber transition-colors hover:text-espresso"
        >
          View full range
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {collections.map((collection, i) => (
          <RevealOnScroll key={collection.id} delay={i * 0.1}>
            <article className="group relative overflow-hidden rounded-3xl shadow-sm transition-shadow duration-500 hover:shadow-xl">
              <div className="relative aspect-[4/5]">
                <OptimizedImage
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7 text-cream">
                <h3 className="font-display text-2xl text-shadow-soft">{collection.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/85">
                  {collection.description}
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-cream"
                >
                  Enquire to gift
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
