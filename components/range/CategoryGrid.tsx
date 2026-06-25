import type { ProductCategory } from '@/lib/types';
import { CategoryCard } from './CategoryCard';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

interface CategoryGridProps {
  categories: ProductCategory[];
}

/** Responsive grid of category cards with staggered reveal. */
export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {categories.map((category, i) => (
        <RevealOnScroll key={category.id} delay={(i % 4) * 0.08} as="div">
          <CategoryCard category={category} />
        </RevealOnScroll>
      ))}
    </div>
  );
}
