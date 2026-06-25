import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ProductCategory } from '@/lib/types';
import { OptimizedImage } from '@/components/ui/OptimizedImage';

/**
 * Non-purchasable category card. Links to the range section and an inquiry CTA —
 * never a cart/price action (Constitution Principle I).
 */
export function CategoryCard({ category }: { category: ProductCategory }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl bg-sand shadow-sm transition-all duration-500 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <OptimizedImage
          src={category.image}
          alt={`${category.name} — premium ${category.name.toLowerCase()} from Dry Fruit House`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent" />
      </div>
      <div className="relative p-6">
        <h3 className="font-display text-xl text-espresso">{category.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-walnut">
          {category.shortDescription}
        </p>
        <Link
          href={`/range#${category.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber transition-colors hover:text-espresso"
          aria-label={`Explore ${category.name}`}
        >
          Explore
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
