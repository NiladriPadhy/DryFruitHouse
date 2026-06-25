'use client';

import { Search } from 'lucide-react';

interface BranchFilterProps {
  cities: string[];
  query: string;
  onQueryChange: (value: string) => void;
  activeCity: string;
  onCityChange: (value: string) => void;
}

/** Search + city filter controls for the branch list. */
export function BranchFilter({
  cities,
  query,
  onQueryChange,
  activeCity,
  onCityChange,
}: BranchFilterProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-walnut"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by name or area"
          aria-label="Search branches"
          className="w-full rounded-full border border-clay bg-cream py-2.5 pl-11 pr-4 text-sm text-espresso placeholder:text-walnut/70 focus:border-gold focus:outline-none"
        />
      </div>

      <fieldset className="flex flex-wrap gap-2 border-0 p-0">
        <legend className="sr-only">Filter by city</legend>
        <button
          type="button"
          onClick={() => onCityChange('all')}
          aria-pressed={activeCity === 'all'}
          className={chip(activeCity === 'all')}
        >
          All cities
        </button>
        {cities.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => onCityChange(city)}
            aria-pressed={activeCity === city}
            className={chip(activeCity === city)}
          >
            {city}
          </button>
        ))}
      </fieldset>
    </div>
  );
}

function chip(active: boolean): string {
  return [
    'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
    active
      ? 'border-espresso bg-espresso text-cream'
      : 'border-clay bg-cream text-walnut hover:border-gold/50 hover:text-espresso',
  ].join(' ');
}
