'use client';

import { useEffect, useRef, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export type Sort = 'relevance' | 'price-asc' | 'price-desc' | 'name';
export type PriceRange = 'all' | 'lt100' | '100-250' | 'gt250';

export type SearchFieldProps = {
  query: string;
  onQuery: (q: string) => void;
  sort: Sort;
  onSort: (s: Sort) => void;
  price: PriceRange;
  onPrice: (p: PriceRange) => void;
  /** "nav" = compact (desktop top nav); "row" = taller field used on phones. */
  size?: 'nav' | 'row';
};

const SORTS: { value: Sort; label: string }[] = [
  { value: 'relevance', label: 'Relevancia' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'name', label: 'Nombre A–Z' },
];
const PRICES: { value: PriceRange; label: string }[] = [
  { value: 'all', label: 'Todos los precios' },
  { value: 'lt100', label: 'Hasta $100' },
  { value: '100-250', label: '$100 – $250' },
  { value: 'gt250', label: 'Más de $250' },
];

function Options<T extends string>({ title, name, value, options, onChange }: { title: string; name: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-xs uppercase tracking-widest text-[#515154] font-semibold mb-2">{title}</legend>
      <div className="space-y-1">
        {options.map((o) => (
          <label key={o.value} className={`flex items-center gap-3 rounded-lg px-2 py-2 text-sm cursor-pointer hover:bg-black/5 ${o.value === value ? 'font-semibold text-green-800' : ''}`}>
            <input type="radio" name={name} checked={o.value === value} onChange={() => onChange(o.value)} className="accent-green-700" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Search field with a "Filtros" button inside it that opens the sort + price options. */
export default function SearchField({ query, onQuery, sort, onSort, price, onPrice, size = 'nav' }: SearchFieldProps) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const active = (sort !== 'relevance' ? 1 : 0) + (price !== 'all' ? 1 : 0);
  const tall = size === 'row';

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative w-full">
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className={`flex items-center rounded-full bg-white text-[#1D1D1F] focus-within:ring-4 focus-within:ring-white/40 ${tall ? 'h-12 shadow-lg' : 'h-10'}`}
      >
        <Search className="w-5 h-5 ml-4 text-black/50 shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && query && (onQuery(''), e.currentTarget.blur())}
          placeholder={tall ? 'Buscar productos' : 'Buscar productos (presioná / para escribir)'}
          aria-label="Buscar productos"
          className={`flex-1 min-w-0 h-full px-3 outline-none bg-transparent [&::-webkit-search-cancel-button]:appearance-none ${tall ? 'text-base' : 'text-sm'}`}
        />
        {query && (
          <button type="button" onClick={() => onQuery('')} aria-label="Borrar búsqueda" className="px-2 text-black/50 hover:text-black">
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label="Filtros"
          className={`relative shrink-0 mr-1 inline-flex items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors ${tall ? 'h-10' : 'h-8'} ${open || active ? 'bg-green-700 text-white' : 'bg-black/5 hover:bg-black/10'}`}
        >
          <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Filtros</span>
          {active > 0 && <span className="min-w-4 h-4 px-1 rounded-full bg-white text-green-800 text-[10px] font-semibold flex items-center justify-center tabular-nums">{active}</span>}
        </button>
      </form>

      {open && (
        <div role="dialog" aria-label="Filtros" className="absolute right-0 top-full mt-2 z-50 w-full min-w-72 sm:w-80 rounded-xl bg-white text-[#1D1D1F] shadow-[0_8px_30px_rgba(0,0,0,0.2)] p-4 space-y-4">
          <Options title="Ordenar por" name="sort" value={sort} options={SORTS} onChange={onSort} />
          <Options title="Precio" name="price" value={price} options={PRICES} onChange={onPrice} />
          <div className="flex items-center justify-between pt-1 border-t border-black/10">
            <button onClick={() => { onSort('relevance'); onPrice('all'); }} disabled={active === 0} className="text-sm underline underline-offset-4 disabled:opacity-40 disabled:no-underline pt-3">
              Limpiar filtros
            </button>
            <button onClick={() => setOpen(false)} className="mt-3 h-9 px-5 rounded-full bg-green-700 text-white text-sm font-medium hover:bg-green-800">Listo</button>
          </div>
        </div>
      )}
    </div>
  );
}
