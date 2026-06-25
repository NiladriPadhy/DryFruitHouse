import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

/** Brand introduction band pairing copy with supporting imagery. */
export function BrandIntro() {
  return (
    <Section tone="cream">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-3xl shadow-sm">
            <div className="relative aspect-[5/4]">
              <OptimizedImage
                src="/images/about/story.jpg"
                alt="The Dry Fruit House story — four decades of premium sourcing"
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
              Four decades of trust, freshness and fine taste
            </h2>
            <p className="mt-5 leading-relaxed text-walnut">
              What began as a small family counter has grown into a name synonymous with
              premium dry fruits and thoughtful gifting. Through every season, our promise
              has stayed the same — source the finest, handle it with care, and present it
              beautifully.
            </p>
            <p className="mt-4 leading-relaxed text-walnut">
              From everyday wellness to grand celebrations, we bring you nature&rsquo;s
              best with the warmth of tradition and the assurance of quality.
            </p>
            <Button href="/about" variant="outline" className="mt-8">
              Discover our journey
            </Button>
          </div>
        </RevealOnScroll>
      </div>
    </Section>
  );
}
