'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { OptimizedImage } from '@/components/ui/OptimizedImage';

/** Premium home hero: headline, subheadline, dual CTA, trust strip. */
export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-espresso text-cream">
      {/* Background image + overlays */}
      <div className="absolute inset-0 -z-10">
        <OptimizedImage
          src="/images/hero/hero-main.jpg"
          alt="An artfully arranged spread of premium almonds, cashews, pistachios and dried fruit"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-espresso/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent" />
      </div>

      <Container className="flex min-h-[88vh] flex-col justify-center py-24">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: reduce ? 0 : 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-cream/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
            Premium since 1984
          </span>

          <h1 className="mt-6 font-display text-4xl leading-[1.05] text-cream text-shadow-soft sm:text-5xl lg:text-6xl">
            Nature&rsquo;s finest, <span className="text-gold">hand-selected</span> for you.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            Discover a world of premium dry fruits, nuts and gourmet gifting — sourced
            with care, graded by hand, and presented with the elegance every occasion
            deserves.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/range" variant="secondary" size="lg">
              Explore Our Range
            </Button>
            <Button
              href="/branches"
              size="lg"
              variant="outline"
              className="border-cream/60 bg-espresso/60 text-cream shadow-lg backdrop-blur-md hover:border-cream hover:bg-espresso/80"
            >
              Find a Branch
            </Button>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-cream/85">
            {[
              ['40+', 'Years of trust'],
              ['100%', 'Quality assured'],
              ['50+', 'Premium varieties'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl text-gold">{value}</dt>
                <dd className="text-xs uppercase tracking-[0.15em] text-cream/70">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </Container>
    </section>
  );
}
