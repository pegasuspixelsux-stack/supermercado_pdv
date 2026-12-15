'use client';

import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { categoryTint } from '@/src/data/sampleProducts';
import type { Product } from '@/src/types/store';
import { money } from './price';

export default function ProductCard({ product: p, list = false }: { product: Product; list?: boolean }) {
  const { qtyOf, add, setQty } = useCart();
  const qty = qtyOf(p.id);
  return (
    <article className={`group relative bg-white rounded-xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow flex h-full ${list ? 'flex-row md:flex-col' : 'flex-col'}`}>
      <div className={`relative aspect-square overflow-hidden shrink-0 ${list ? 'w-28 sm:w-40 md:w-full' : 'w-full'}`} style={{ background: categoryTint[p.category] ?? '#f1f0f4' }}>
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-6xl" aria-hidden="true">{p.emoji ?? '🛒'}</div>
        )}
      </div>
      <div className={`p-3 flex flex-col gap-0.5 flex-1 min-w-0 ${list ? 'justify-center md:justify-start' : ''}`}>
        <h3 className="text-sm font-medium leading-tight truncate">
          {/* Stretched link: the whole card opens the product page; the +/- controls sit above it (z-10). */}
          <Link href={`/producto/${encodeURIComponent(p.sku || p.id)}`} title={p.name} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-green-700 after:rounded-xl">
            {p.name}
          </Link>
        </h3>
        <p className="text-xs text-[#515154] min-h-4">{p.unit}</p>
        <div className={`${list ? 'pt-1 md:mt-auto' : 'mt-auto pt-1'} relative z-10 flex items-center justify-between gap-2`}>
          <p className="text-lg font-semibold tabular-nums">{money(p.price, p.currency)}</p>
          {qty === 0 ? (
            <button onClick={() => add(p)} aria-label={`Agregar ${p.name}`} className="w-9 h-9 shrink-0 rounded-full bg-green-700 text-white flex items-center justify-center hover:bg-green-800 transition-colors">
              <Plus className="w-5 h-5" />
            </button>
          ) : (
            <div className="h-9 shrink-0 rounded-full bg-green-700 text-white flex items-center">
              <button onClick={() => setQty(p.id, qty - 1)} aria-label="Quitar uno" className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center"><Minus className="w-4 h-4" /></button>
              <span className="min-w-5 text-center text-sm font-semibold tabular-nums" aria-live="polite">{qty}</span>
              <button onClick={() => setQty(p.id, qty + 1)} aria-label="Agregar uno" className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center"><Plus className="w-4 h-4" /></button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
