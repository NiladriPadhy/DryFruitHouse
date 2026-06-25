import Link from 'next/link';
import { Check, ArrowUpRight } from 'lucide-react';
import type { ProductCategory } from '@/lib/types';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { cn } from '@/lib/utils';

interface CategorySectionProps {
  category: ProductCategory;
  /** Alternate image side for visual rhythm. */
  flip?: boolean;
}

/**
 * Full-width category showcase section (non-purchasable) with descriptive copy,
 * highlights and a contact CTA. Anchored by the category slug for deep links.
 */
export function CategorySection({ category, flip = false }: CategorySectionProps) {
  return (
    <section id={category.slug} className="scroll-mt-24 border-b border-clay/40 py-16 sm:py-20">
      <Container>
        <div
          className={cn(
            'grid items-center gap-10 lg:grid-cols-2',
            flip && 'lg:[&>*:first-child]:order-2',
          )}
        >
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-3xl shadow-sm">
              <div className="relative aspect-[4/3]">
                <OptimizedImage
                  src={category.image}
                  alt={`${category.name} from Dry Fruit House`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <div>
              <Badge>{category.name}</Badge>
              <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
                {category.name}
              </h2>
              <p className="mt-5 leading-relaxed text-walnut">
                {category.longDescription ?? category.shortDescription}
              </p>

              {category.highlights && category.highlights.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {category.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-espresso">
                      <Check className="h-4 w-4 text-olive" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/contact">Enquire about {category.name}</Button>
                <Link
                  href="/branches"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-amber hover:text-espresso"
                >
                  Find in a branch
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
