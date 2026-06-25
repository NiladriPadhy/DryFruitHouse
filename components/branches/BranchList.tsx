'use client';

import { useMemo, useState } from 'react';
import type { Branch } from '@/lib/types';
import { BranchCard } from './BranchCard';
import { BranchFilter } from './BranchFilter';

/** Client list combining the filter controls with the rendered branch cards. */
export function BranchList({ branches }: { branches: Branch[] }) {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('all');

  const cities = useMemo(
    () =>
      Array.from(new Set(branches.map((b) => b.address.city))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [branches],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return branches.filter((b) => {
      const matchesCity = city === 'all' || b.address.city === city;
      const matchesQuery =
        q === '' ||
        b.name.toLowerCase().includes(q) ||
        b.address.area?.toLowerCase().includes(q) ||
        b.address.city.toLowerCase().includes(q);
      return matchesCity && matchesQuery;
    });
  }, [branches, query, city]);

  return (
    <div>
      {branches.length > 3 && (
        <BranchFilter
          cities={cities}
          query={query}
          onQueryChange={setQuery}
          activeCity={city}
          onCityChange={setCity}
        />
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filtered.map((branch) => (
          <BranchCard key={branch.id} branch={branch} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 rounded-2xl border border-clay bg-sand p-8 text-center text-walnut">
          No branches match your search. Try a different city or clear the filter.
        </p>
      )}
    </div>
  );
}
