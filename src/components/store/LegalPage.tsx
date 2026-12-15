import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShoppingBasket } from 'lucide-react';
import { STORE } from '@/src/lib/storeConfig';

const NAV = [
  { href: '/privacidad', label: 'Privacidad' },
  { href: '/terminos', label: 'Términos' },
  { href: '/cookies', label: 'Cookies' },
];

/** Shared shell for the legal pages: green bar like the store nav, readable text column. */
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <header className="bg-green-700 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 font-semibold"><ShoppingBasket className="w-5 h-5" aria-hidden="true" />{STORE.name}</Link>
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-white/90 hover:text-white"><ArrowLeft className="w-4 h-4" aria-hidden="true" />Volver a la tienda</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <article className="bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-6 sm:p-10 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:mt-8 [&_h2]:mb-2 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-[#3a3a3c] [&_p]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-sm [&_ul]:text-[#3a3a3c] [&_ul]:space-y-1 [&_ul]:mt-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="!text-xs !text-[#515154] tabular-nums">Última actualización: {updated}</p>
          {children}
        </article>
        <nav aria-label="Legal" className="mt-6 flex justify-center gap-6 text-sm text-[#515154]">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="hover:text-black underline-offset-4 hover:underline">{n.label}</Link>)}
        </nav>
      </main>
    </div>
  );
}
