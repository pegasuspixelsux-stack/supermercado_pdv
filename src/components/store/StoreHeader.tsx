'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Menu, ShoppingBasket, ShoppingCart, User, X } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import SearchField, { type SearchFieldProps } from './SearchField';

type Props = Omit<SearchFieldProps, 'size'> & {
  categories: string[];
  category: string;
  onCategory: (c: string) => void;
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
};

export default function StoreHeader({ query, onQuery, sort, onSort, price, onPrice, categories, category, onCategory, menuOpen, onMenuOpenChange }: Props) {
  const setMenuOpen = onMenuOpenChange;
  const { count, openCart } = useCart();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onMenuOpenChange(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, onMenuOpenChange]);

  return (
    <header className="sticky top-0 z-40 bg-green-700 text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 grid grid-cols-[1fr_auto_1fr] md:grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 md:gap-6">
        {/* Left: burger on phones, logo on desktop */}
        <div className="flex items-center">
          <button onClick={() => setMenuOpen(true)} aria-label="Abrir menú" className="md:hidden p-2 -ml-2 rounded-full hover:bg-white/15">
            <Menu className="w-6 h-6" />
          </button>
          <Link href="/" className="hidden md:inline-flex items-center gap-2 font-semibold text-lg tracking-tight">
            <ShoppingBasket className="w-6 h-6 text-white" aria-hidden="true" />
            Supermercado
          </Link>
        </div>

        {/* Center: logo on phones; on desktop the search field with the burger right next to it */}
        <Link href="/" className="md:hidden inline-flex items-center gap-2 font-semibold text-lg tracking-tight">
          <ShoppingBasket className="w-6 h-6 text-white" aria-hidden="true" />
          Supermercado
        </Link>
        <div className="hidden md:flex items-center gap-2 w-full max-w-2xl mx-auto">
          <SearchField query={query} onQuery={onQuery} sort={sort} onSort={onSort} price={price} onPrice={onPrice} />
          <button onClick={() => setMenuOpen(true)} aria-label="Abrir menú" className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/15">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Right: cart */}
        <div className="flex items-center justify-end">
          <button onClick={openCart} aria-label={`Carrito, ${count} productos`} className="relative p-2 rounded-full hover:bg-white/15">
            <ShoppingCart className="w-6 h-6" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-white text-green-800 text-[11px] font-semibold flex items-center justify-center tabular-nums">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Left slide-over menu */}
      <div onClick={() => setMenuOpen(false)} aria-hidden="true" className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} />
      <aside
        role="dialog"
        aria-label="Menú"
        aria-hidden={!menuOpen}
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 max-w-[85vw] bg-white text-[#1D1D1F] shadow-2xl flex flex-col transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-black/10">
          <span className="font-semibold">Categorías</span>
          <button onClick={() => setMenuOpen(false)} aria-label="Cerrar menú" className="p-2 rounded-full hover:bg-black/5"><X className="w-5 h-5" /></button>
        </div>
        <ul className="flex-1 overflow-y-auto py-2">
          {['', ...categories].map((c) => (
            <li key={c || 'all'}>
              <button
                onClick={() => { onCategory(c); setMenuOpen(false); }}
                className={`w-full text-left px-5 py-3 text-sm hover:bg-black/5 ${c === category ? 'font-semibold text-green-800' : ''}`}
              >
                {c || 'Todos los productos'}
              </button>
            </li>
          ))}
        </ul>
        <Link href="/admin/login" className="border-t border-black/10 px-5 py-4 flex items-center gap-2 text-sm text-[#515154] hover:text-black">
          <User className="w-5 h-5" aria-hidden="true" /> Ingresar
        </Link>
      </aside>
    </header>
  );
}
