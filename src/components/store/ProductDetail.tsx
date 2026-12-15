'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Minus, Plus, ShoppingBasket, ShoppingCart } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { categoryTint } from '@/src/data/sampleProducts';
import type { Product } from '@/src/types/store';
import CartDrawer from './CartDrawer';
import ProductCard from './ProductCard';
import StoreFooter from './StoreFooter';
import { money } from './price';

export default function ProductDetail({ product: p, related, categories }: { product: Product; related: Product[]; categories: string[] }) {
  const router = useRouter();
  const { count, openCart, qtyOf, add, setQty } = useCart();
  const qty = qtyOf(p.id);

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <header className="sticky top-0 z-40 bg-green-700 text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 grid grid-cols-[1fr_auto_1fr] items-center">
          <Link href="/" className="inline-flex items-center gap-1 text-sm hover:underline underline-offset-4"><ArrowLeft className="w-5 h-5" aria-hidden="true" /><span className="hidden sm:inline">Volver a la tienda</span></Link>
          <Link href="/" className="inline-flex items-center gap-2 font-semibold text-lg tracking-tight"><ShoppingBasket className="w-6 h-6" aria-hidden="true" />Supermercado</Link>
          <div className="flex justify-end">
            <button onClick={openCart} aria-label={`Carrito, ${count} productos`} className="relative p-2 rounded-full hover:bg-white/15">
              <ShoppingCart className="w-6 h-6" />
              {count > 0 && <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-white text-green-800 text-[11px] font-semibold flex items-center justify-center tabular-nums">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <nav aria-label="Ruta" className="text-sm text-[#515154] mb-4">
          <Link href="/" className="hover:underline">Inicio</Link> <span aria-hidden="true">/</span>{' '}
          <Link href={`/?categoria=${encodeURIComponent(p.category)}`} className="hover:underline">{p.category}</Link>
        </nav>

        <article className="bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-square" style={{ background: categoryTint[p.category] ?? '#f1f0f4' }}>
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-contain p-4" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-9xl" aria-hidden="true">{p.emoji ?? '🛒'}</div>
            )}
          </div>
          <div className="p-6 sm:p-8 flex flex-col gap-3">
            <p className="text-xs uppercase tracking-widest text-green-700 font-semibold">{p.category}</p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{p.name}</h1>
            {p.description && <p className="text-sm sm:text-base text-[#515154] leading-relaxed">{p.description}</p>}
            <p className="text-3xl font-semibold tabular-nums mt-2">{money(p.price, p.currency)}</p>
            {p.sku && <p className="text-xs text-[#515154] tabular-nums">Código EAN: {p.sku}</p>}

            <div className="mt-4">
              {qty === 0 ? (
                <button onClick={() => add(p)} className="h-12 px-8 rounded-full bg-green-700 text-white font-medium hover:bg-green-800 transition-colors inline-flex items-center gap-2">
                  <Plus className="w-5 h-5" aria-hidden="true" /> Agregar al carrito
                </button>
              ) : (
                <div className="inline-flex items-center h-12 rounded-full bg-green-700 text-white">
                  <button onClick={() => setQty(p.id, qty - 1)} aria-label="Quitar uno" className="w-12 h-12 rounded-full hover:bg-white/15 flex items-center justify-center"><Minus className="w-5 h-5" /></button>
                  <span className="min-w-8 text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
                  <button onClick={() => setQty(p.id, qty + 1)} aria-label="Agregar uno" className="w-12 h-12 rounded-full hover:bg-white/15 flex items-center justify-center"><Plus className="w-5 h-5" /></button>
                </div>
              )}
              {qty > 0 && <button onClick={openCart} className="ml-4 text-sm text-green-800 underline underline-offset-4">Ver carrito</button>}
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section aria-label="Productos relacionados" className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight mb-4">También te puede interesar</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {related.map((r) => <ProductCard key={r.id} product={r} />)}
            </div>
          </section>
        )}
      </main>

      <StoreFooter categories={categories} onCategory={(c) => router.push(c ? `/?categoria=${encodeURIComponent(c)}` : '/')} />
      <CartDrawer />
    </div>
  );
}
