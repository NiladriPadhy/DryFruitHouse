import Link from 'next/link';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { featuredBranches } from '@/content/branches';

/** Compact preview of featured branches on the home page. */
export function BranchPreview() {
  const branches = featuredBranches.slice(0, 3);

  return (
    <Section tone="cream">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <Badge>Visit Us</Badge>
          <h2 className="mt-4 font-display text-3xl text-espresso sm:text-4xl">
            Boutiques crafted for a premium experience
          </h2>
        </div>
        <Link
          href="/branches"
          className="inline-flex items-center gap-1 text-sm font-semibold text-amber transition-colors hover:text-espresso"
        >
          See all branches
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {branches.map((branch, i) => (
          <RevealOnScroll key={branch.id} delay={i * 0.1}>
            <article className="h-full rounded-3xl border border-clay/60 bg-cream p-6 transition-colors hover:border-gold/50">
              <h3 className="font-display text-xl text-espresso">{branch.name}</h3>
              <p className="mt-3 flex items-start gap-2 text-sm text-walnut">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                <span>
                  {branch.address.street}, {branch.address.area}, {branch.address.city}
                </span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-walnut">
                <Phone className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                <a
                  href={`tel:${branch.phone.replace(/\s/g, '')}`}
                  className="hover:text-espresso"
                >
                  {branch.phone}
                </a>
              </p>
              <Link
                href="/branches"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-amber hover:text-espresso"
              >
                Get directions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
