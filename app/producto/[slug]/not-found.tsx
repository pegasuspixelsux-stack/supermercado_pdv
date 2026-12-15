import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <main className="min-h-screen bg-[#F5F5F7] flex items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-5xl font-semibold tracking-tight">404</h1>
        <p className="mt-3 text-[#515154]">Este producto no está disponible.</p>
        <Link href="/" className="mt-6 inline-flex h-11 items-center px-6 rounded-full bg-green-700 text-white text-sm font-medium hover:bg-green-800">Volver a la tienda</Link>
      </div>
    </main>
  );
}
