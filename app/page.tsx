import type { Metadata, Viewport } from 'next';
import Storefront from '@/src/components/store/Storefront';
import { CartProvider } from '@/src/context/CartContext';
import { loadProducts } from '@/src/lib/storeData';

export const metadata: Metadata = {
  title: 'Supermercado | Compra online',
  description: 'Hacé tu pedido online y recibilo por WhatsApp.',
};

// Green browser chrome (mobile address bar / overscroll), same as the nav and footer.
export const viewport: Viewport = { themeColor: '#15803d' };

// Rebuilt at most once a minute.
export const revalidate = 60;

export default async function Page() {
  const products = await loadProducts();
  return (
    <CartProvider>
      {/* Page canvas + body are green (overscroll above the nav / below the footer, pull-to-refresh).
          `precedence` hoists this into <head> so it applies before the first paint. */}
      <style href="store-canvas" precedence="default">{'html,body{background-color:#15803d}'}</style>
      <Storefront products={products} />
    </CartProvider>
  );
}
