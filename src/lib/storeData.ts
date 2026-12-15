import { getProducts } from '../services/productService';
import type { Product } from '../types/store';

// Short in-memory cache with stale-while-revalidate (see homeData.ts for why).
const CACHE_MS = 60_000;
let cache: { at: number; data: Product[] } | null = null;
let inflight: Promise<Product[]> | null = null;

function refresh(): Promise<Product[]> {
  inflight ??= getProducts()
    .then((data) => {
      cache = { at: Date.now(), data };
      return data;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

export async function loadProducts(): Promise<Product[]> {
  if (cache) {
    if (Date.now() - cache.at >= CACHE_MS) refresh().catch(() => {});
    return cache.data;
  }
  return refresh();
}
