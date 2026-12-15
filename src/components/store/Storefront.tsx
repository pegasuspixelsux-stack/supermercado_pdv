'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/src/types/store';
import CartDrawer from './CartDrawer';
import CategoryPills from './CategoryPills';
import HeroBanner from './HeroBanner';
import StoreFooter from './StoreFooter';
import SearchBlock, { type PriceRange, type Sort } from './SearchBlock';
import InfoSections from './InfoSections';
import OffersBanner from './OffersBanner';
import LayoutSelector, { LAYOUT_CLASS, type Layout } from './LayoutSelector';
import ProductCard from './ProductCard';
import StoreHeader from './StoreHeader';

// A page is one block of products, the offers banner, then a second block, then the pagination.
// Phones: 6 + 6. Desktop (4-column grid): 8 + 8, so every grid row is full.
const DESKTOP = '(min-width: 768px)';
const subscribeDesktop = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export default function Storefront({ products }: { products: Product[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [layout, setLayout] = useState<Layout>('cols2');
  const [sort, setSort] = useState<Sort>('relevance');
  const [price, setPrice] = useState<PriceRange>('all');

  // Restore the saved layout after hydration (reading localStorage during render would mismatch the server HTML).
  useEffect(() => {
    const saved = localStorage.getItem('store-layout') as Layout | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && saved in LAYOUT_CLASS) setLayout(saved);
    // Deep link from the product page footer: /?categoria=Bebidas
    const wanted = new URLSearchParams(window.location.search).get('categoria');
    if (wanted) setCategory(wanted);
  }, []);
  const changeLayout = (l: Layout) => {
    setLayout(l);
    localStorage.setItem('store-layout', l);
  };

  const categories = useMemo(() => [...new Set(products.map((p) => p.category).filter(Boolean))], [products]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    const inRange = (n: number) => price === 'all' || (price === 'lt100' ? n < 100 : price === '100-250' ? n >= 100 && n <= 250 : n > 250);
    const list = products.filter((p) => (!category || p.category === category) && inRange(p.price) && (!q || norm(`${p.name} ${p.category}`).includes(q)));
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    return list;
  }, [products, query, category, sort, price]);

  const isDesktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP).matches, () => false);
  const BLOCK = isDesktop ? 8 : 6;
  const PAGE_SIZE = BLOCK * 2;
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const goPage = (n: number) => {
    setPage(n);
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] bg-[linear-gradient(to_bottom,#ffff00_0px,#F5F5F7_320px)] md:bg-[linear-gradient(to_bottom,#15803d_0px,#F5F5F7_560px)] bg-no-repeat">
      <StoreHeader
        query={query}
        onQuery={(q) => { setQuery(q); setPage(1); }}
        sort={sort}
        onSort={(v) => { setSort(v); setPage(1); }}
        price={price}
        onPrice={(v) => { setPrice(v); setPage(1); }}
        categories={categories}
        category={category}
        onCategory={(c) => { setCategory(c); setPage(1); }}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
      />
      <SearchBlock
        query={query}
        onQuery={(q) => { setQuery(q); setPage(1); }}
        sort={sort}
        onSort={(v) => { setSort(v); setPage(1); }}
        price={price}
        onPrice={(v) => { setPrice(v); setPage(1); }}
      />
      <HeroBanner />
      <div className="sticky top-[7.5rem] md:top-20 z-20">
        <CategoryPills categories={categories} active={category} onSelect={(c) => { setCategory(c); setPage(1); }} />
      </div>

      <main id="productos" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 scroll-mt-44 md:scroll-mt-40">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-[#515154] tabular-nums">{filtered.length} productos</p>
          <LayoutSelector value={layout} onChange={changeLayout} />
        </div>
        {visible.length === 0 ? (
          <p className="py-20 text-center text-[#515154]">No encontramos productos para tu búsqueda.</p>
        ) : (
          <div className={LAYOUT_CLASS[layout]}>
            {visible.flatMap((p, n) => {
              const card = <ProductCard key={p.id} product={p} list={layout === 'list'} />;
              // 2:1 offers slideshow between the two blocks of 6 (only when a second block follows)
              return n === BLOCK - 1 && visible.length > BLOCK ? [card, <OffersBanner key="offers" onOffer={(c) => { setCategory(c); setPage(1); }} />] : [card];
            })}
          </div>
        )}

        {pages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4 text-sm">
            <button disabled={current === 1} onClick={() => goPage(current - 1)} className="h-10 px-4 rounded-full bg-white shadow-sm inline-flex items-center gap-1 disabled:opacity-40"><ChevronLeft className="w-4 h-4" />Anterior</button>
            <span className="tabular-nums text-[#1D1D1F]">Página {current} de {pages}</span>
            <button disabled={current === pages} onClick={() => goPage(current + 1)} className="h-10 px-4 rounded-full bg-white shadow-sm inline-flex items-center gap-1 disabled:opacity-40">Siguiente<ChevronRight className="w-4 h-4" /></button>
          </div>
        )}
      </main>
      <InfoSections />
      <StoreFooter categories={categories} onCategory={(c) => { setCategory(c); setPage(1); }} />
      <CartDrawer />
    </div>
  );
}
