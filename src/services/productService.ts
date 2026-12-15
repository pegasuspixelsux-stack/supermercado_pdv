import { collection, getDocs, limit as limitTo, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { sampleProducts } from '../data/sampleProducts';
import type { Product } from '../types/store';

/** Active products from the `products` collection; sample products when it is empty or unreachable. */
export async function getProducts(maxResults = 1000): Promise<Product[]> {
  try {
    if (!db) return sampleProducts;
    const snap = await getDocs(query(collection(db, 'products'), limitTo(maxResults)));
    const list = snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<Product, 'id'>) }))
      .filter((p) => p.active !== false && p.name && typeof p.price === 'number');
    return list.length ? list : sampleProducts;
  } catch {
    return sampleProducts;
  }
}
