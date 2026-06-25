'use client';

import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { GalleryItem } from '@/lib/types';
import { OptimizedImage } from '@/components/ui/OptimizedImage';

/** Responsive masonry-style gallery with an accessible lightbox (Radix Dialog). */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <Dialog.Root open={!!active} onOpenChange={(open) => !open && setActive(null)}>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="group block w-full overflow-hidden rounded-3xl shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label={`View ${item.caption ?? item.alt}`}
          >
            <span className="relative block">
              <OptimizedImage
                src={item.image}
                alt={item.alt}
                width={800}
                height={800}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              {item.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 to-transparent p-4 text-left text-sm font-medium text-cream opacity-0 transition-opacity group-hover:opacity-100">
                  {item.caption}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-bark/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 focus:outline-none">
          <Dialog.Title className="sr-only">{active?.caption ?? active?.alt}</Dialog.Title>
          <Dialog.Description className="sr-only">{active?.alt}</Dialog.Description>
          {active && (
            <div className="overflow-hidden rounded-3xl bg-cream shadow-2xl">
              <div className="relative aspect-[4/3]">
                <OptimizedImage src={active.image} alt={active.alt} fill sizes="92vw" />
              </div>
              {active.caption && (
                <p className="p-5 text-center font-display text-lg text-espresso">
                  {active.caption}
                </p>
              )}
            </div>
          )}
          <Dialog.Close
            className="absolute -right-2 -top-12 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-espresso shadow-lg transition-colors hover:bg-sand"
            aria-label="Close"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
