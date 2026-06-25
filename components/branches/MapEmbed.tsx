'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import type { Branch } from '@/lib/types';

/**
 * Lazy-loaded map for a branch. Renders a click-to-load embed (keeps the iframe
 * out of initial load to protect LCP) and always offers an external directions
 * link. Falls back to an address search when no embed URL/geo is available.
 */
export function MapEmbed({ branch }: { branch: Branch }) {
  const [loaded, setLoaded] = useState(false);

  const addressQuery = encodeURIComponent(
    `${branch.name} ${branch.address.street} ${branch.address.city} ${branch.address.postalCode}`,
  );
  const directionsLink =
    branch.mapLink ?? `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;

  if (!branch.mapEmbedUrl) {
    return (
      <a
        href={directionsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex aspect-video w-full items-center justify-center gap-2 rounded-2xl border border-clay bg-sand text-sm font-semibold text-amber transition-colors hover:text-espresso"
      >
        <MapPin className="h-4 w-4" aria-hidden="true" />
        Open in Maps
      </a>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-clay bg-sand">
      {loaded ? (
        <iframe
          src={branch.mapEmbedUrl}
          title={`Map showing ${branch.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group flex h-full w-full flex-col items-center justify-center gap-2 text-sm font-semibold text-amber transition-colors hover:text-espresso"
          aria-label={`Load map for ${branch.name}`}
        >
          <MapPin className="h-7 w-7 transition-transform group-hover:scale-110" aria-hidden="true" />
          Show map
        </button>
      )}
    </div>
  );
}
