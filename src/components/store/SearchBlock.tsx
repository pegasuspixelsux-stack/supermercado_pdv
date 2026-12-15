'use client';

import { useEffect } from 'react';
import SearchField, { type SearchFieldProps } from './SearchField';

export type { PriceRange, Sort } from './SearchField';

/** Phones: the search field (with its Filtros button) sticks under the top nav. On desktop the same field lives in the nav. Press "/" to focus it. */
export default function SearchBlock(props: Omit<SearchFieldProps, 'size'>) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement).tagName);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        // Focus whichever search field is visible (nav on desktop, the row below the nav on phones).
        const fields = [...document.querySelectorAll<HTMLInputElement>('input[type=search][aria-label="Buscar productos"]')];
        fields.find((f) => f.offsetParent !== null)?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="md:hidden sticky top-14 z-30 bg-green-700 text-white px-4 sm:px-6 pt-1 pb-3">
      <div className="max-w-3xl mx-auto">
        <SearchField {...props} size="row" />
      </div>
    </div>
  );
}
