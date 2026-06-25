import { Leaf, ShieldCheck, Award, Truck } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

const features = [
  {
    icon: Leaf,
    title: 'Sourced with Care',
    text: 'Hand-picked from trusted growers and the finest origins, season after season.',
  },
  {
    icon: ShieldCheck,
    title: 'Purity & Hygiene',
    text: 'Cleaned, graded and sealed under strict hygiene standards to lock in freshness.',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    text: 'Every lot is quality-checked so only the very best reaches your home.',
  },
  {
    icon: Truck,
    title: 'Always Fresh',
    text: 'Small-batch handling and quick turnover keep flavour and nutrition intact.',
  },
];

/** "Why choose us" quality highlights. */
export function FeatureHighlights() {
  return (
    <Section tone="cream">
      <div className="mx-auto max-w-2xl text-center">
        <Badge>Why Dry Fruit House</Badge>
        <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
          A promise of quality in every handful
        </h2>
        <p className="mt-4 text-walnut">
          For four decades, families and businesses have trusted us for dry fruits that
          are pure, fresh and consistently exceptional.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => (
          <RevealOnScroll key={feature.title} delay={i * 0.08}>
            <div className="h-full rounded-3xl border border-clay/60 bg-cream p-7 transition-colors hover:border-gold/50">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-amber">
                <feature.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg text-espresso">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-walnut">{feature.text}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
