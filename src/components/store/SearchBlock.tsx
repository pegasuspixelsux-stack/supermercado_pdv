'use client';

import { useEffect } from 'react';
import { Search, X } from 'lucide-react';

export type Sort = 'relevance' | 'price-asc' | 'price-desc' | 'name';
export type PriceRange = 'all' | 'lt100' | '100-250' | 'gt250';

type Props = {
  query: string;
  onQuery: (q: string) => void;
  sort: Sort;
  onSort: (s: Sort) => void;
  price: PriceRange;
  onPrice: (p: PriceRange) => void;
};

const selectCls = 'w-full h-10 rounded-full bg-white/15 text-white text-sm px-3 outline-none border border-white/30 [&>option]:text-black';

/** Under the top nav: filters (sort + price) and, on phones, the search field (on desktop the search lives in the nav). Press "/" to focus search, Esc to clear. */
export default function SearchBlock({ query, onQuery, sort, onSort, price, onPrice }: Props) {
  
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

  const dirty = query || sort !== 'relevance' || price !== 'all';

  return (
    <>
      {/* Phones: the search field sticks under the top nav while scrolling. */}
      <div className="md:hidden sticky top-14 z-30 bg-green-700 text-white px-4 sm:px-6 pt-1 pb-3">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="max-w-3xl mx-auto flex items-center h-12 rounded-full bg-white text-[#1D1D1F] overflow-hidden shadow-lg focus-within:ring-4 focus-within:ring-white/40"
        >
          <Search className="w-5 h-5 ml-4 text-black/50 shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && (onQuery(''), e.currentTarget.blur())}
            placeholder="Buscar productos"
            aria-label="Buscar productos"
            className="flex-1 min-w-0 h-full px-3 text-base outline-none bg-transparent [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button type="button" onClick={() => onQuery('')} aria-label="Borrar búsqueda" className="px-4 text-black/50 hover:text-black">
              <X className="w-5 h-5" />
            </button>
          )}
        </form>
      </div>

      <section aria-label="Filtros" className="bg-green-700 text-white px-4 sm:px-6 pb-5">
        <div className="max-w-3xl mx-auto grid grid-cols-2 gap-2">
          <select value={sort} onChange={(e) => onSort(e.target.value as Sort)} aria-label="Ordenar" className={selectCls}>
            <option value="relevance">Ordenar: relevancia</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
            <option value="name">Nombre A–Z</option>
          </select>
          <select value={price} onChange={(e) => onPrice(e.target.value as PriceRange)} aria-label="Precio" className={selectCls}>
            <option value="all">Todos los precios</option>
            <option value="lt100">Hasta $100</option>
            <option value="100-250">$100 – $250</option>
            <option value="gt250">Más de $250</option>
          </select>
          {dirty && (
            <button onClick={() => { onQuery(''); onSort('relevance'); onPrice('all'); }} className="col-span-2 justify-self-center h-8 px-3 text-sm underline underline-offset-2">
              Limpiar filtros
            </button>
          )}
        </div>
      </section>
    </>
  );
}
