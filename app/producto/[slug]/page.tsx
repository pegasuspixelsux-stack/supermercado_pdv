import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetail from '@/src/components/store/ProductDetail';
import { money } from '@/src/components/store/price';
import { CartProvider } from '@/src/context/CartContext';
import { loadProducts } from '@/src/lib/storeData';
import { STORE } from '@/src/lib/storeConfig';

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

/** The slug is the product's EAN-13 (or its document id when it has none). */
async function find(slug: string) {
  const products = await loadProducts();
  const product = products.find((p) => p.sku === slug || p.id === slug);
  return { products, product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await find(decodeURIComponent(slug));
  if (!product) return { title: `Producto no encontrado | ${STORE.name}`, robots: { index: false, follow: false } };
  return {
    title: `${product.name} | ${STORE.name}`,
    description: product.description ?? `${product.name} a ${money(product.price, product.currency)}.`,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const { products, product } = await find(decodeURIComponent(slug));
  if (!product) notFound();

  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <CartProvider>
      <ProductDetail product={product} related={related} categories={categories} />
    </CartProvider>
  );
}
