import type { Metadata } from 'next';
import Storefront from '@/src/components/store/Storefront';
import { CartProvider } from '@/src/context/CartContext';
import { loadProducts } from '@/src/lib/storeData';

export const metadata: Metadata = {
  title: 'Supermercado | Compra online',
  description: 'Hacé tu pedido online y recibilo por WhatsApp.',
};

// Rebuilt at most once a minute.
export const revalidate = 60;

export default async function Page() {
  const products = await loadProducts();
  return (
    <CartProvider>
      <Storefront products={products} />
    </CartProvider>
  );
}
