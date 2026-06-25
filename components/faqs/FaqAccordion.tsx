'use client';

import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/lib/types';

/** Accessible FAQ accordion (Radix) with keyboard support and animated panels. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const sorted = [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <Accordion.Root type="single" collapsible className="space-y-3">
      {sorted.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="overflow-hidden rounded-2xl border border-clay/60 bg-cream"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg text-espresso transition-colors hover:bg-sand/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold">
              {item.question}
              <ChevronDown
                className="h-5 w-5 shrink-0 text-amber transition-transform duration-300 group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="px-6 pb-5 leading-relaxed text-walnut">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
