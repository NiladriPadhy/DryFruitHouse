import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import type { Branch } from '@/lib/types';
import { MapEmbed } from './MapEmbed';

/** Full branch card: name, tap-to-call phone, address, hours, map + directions. */
export function BranchCard({ branch }: { branch: Branch }) {
  const { address } = branch;
  const directionsLink =
    branch.mapLink ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${address.street} ${address.city} ${address.postalCode}`,
    )}`;

  return (
    <article className="grid overflow-hidden rounded-3xl border border-clay/60 bg-cream shadow-sm transition-shadow hover:shadow-lg md:grid-cols-2">
      <div className="p-7">
        <h3 className="font-display text-xl text-espresso">{branch.name}</h3>

        <address className="mt-4 space-y-3 not-italic">
          <p className="flex items-start gap-3 text-sm text-walnut">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
            <span>
              {address.street}, {address.area}
              <br />
              {address.city}, {address.state} {address.postalCode}
            </span>
          </p>
          <p className="flex items-center gap-3 text-sm text-walnut">
            <Phone className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
            <a
              href={`tel:${branch.phone.replace(/\s/g, '')}`}
              className="font-medium hover:text-espresso"
            >
              {branch.phone}
            </a>
          </p>
          <div className="flex items-start gap-3 text-sm text-walnut">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
            <ul className="space-y-0.5">
              {branch.hours.map((h) => (
                <li key={h.days}>
                  <span className="font-medium text-espresso">{h.days}:</span> {h.open} –{' '}
                  {h.close}
                </li>
              ))}
            </ul>
          </div>
        </address>

        <a
          href={directionsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-bark"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          Get directions
        </a>
      </div>

      <div className="p-7 pt-0 md:pt-7 md:pl-0">
        <MapEmbed branch={branch} />
      </div>
    </article>
  );
}
