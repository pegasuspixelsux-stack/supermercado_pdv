'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Menu, Search, ShoppingBasket, ShoppingCart, User, X } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';

type Props = {
  query: string;
  onQuery: (q: string) => void;
  categories: string[];
  category: string;
  onCategory: (c: string) => void;
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
};

export default function StoreHeader({ query, onQuery, categories, category, onCategory, menuOpen, onMenuOpenChange }: Props) {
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
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="flex-1 min-w-0 flex items-center h-10 rounded-full bg-white text-[#1D1D1F] overflow-hidden focus-within:ring-4 focus-within:ring-white/40"
          >
            <Search className="w-5 h-5 ml-4 text-black/50 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && (onQuery(''), e.currentTarget.blur())}
              placeholder="Buscar productos (presioná / para escribir)"
              aria-label="Buscar productos"
              className="flex-1 min-w-0 h-full px-3 text-sm outline-none bg-transparent [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button type="button" onClick={() => onQuery('')} aria-label="Borrar búsqueda" className="px-3 text-black/50 hover:text-black">
                <X className="w-4 h-4" />
              </button>
            )}
          </form>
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
