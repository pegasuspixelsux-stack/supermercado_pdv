'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { MessageCircle, ShoppingBasket } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { STORE } from '@/src/lib/storeConfig';
import { whatsappUrl } from '@/src/utils/format';

// lucide-react v1 no longer ships brand icons, so these are drawn inline (24x24, stroke).
const svg = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const InstagramIcon = () => svg(<><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>);
const FacebookIcon = () => svg(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />);
const YoutubeIcon = () => svg(<><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><polygon points="10 15 15 12 10 9" /></>);

const link = 'hover:text-black hover:underline underline-offset-4 transition-colors text-left';

type Props = { categories: string[]; onCategory: (c: string) => void };

/** Green footer matching the top nav: brand, social icons, every nav link, and the legal / cookie links. */
export default function StoreFooter({ categories, onCategory }: Props) {
  const { openCart } = useCart();
  const wa = whatsappUrl(STORE.whatsapp, `Hola ${STORE.name}!`);
  const socials = [
    { label: 'Instagram', href: STORE.social.instagram, icon: <InstagramIcon /> },
    { label: 'Facebook', href: STORE.social.facebook, icon: <FacebookIcon /> },
    { label: 'YouTube', href: STORE.social.youtube, icon: <YoutubeIcon /> },
    ...(wa ? [{ label: 'WhatsApp', href: wa, icon: <MessageCircle className="w-5 h-5" aria-hidden="true" /> }] : []),
  ];

  const pick = (c: string) => {
    onCategory(c);
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#ffff00] text-[#1D1D1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1 space-y-4">
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
            <ShoppingBasket className="w-6 h-6" aria-hidden="true" />
            {STORE.name}
          </Link>
          <p className="text-sm text-[#1D1D1F]/80 leading-relaxed">Productos frescos, buenos precios y entrega rápida en tu barrio.</p>
          <ul className="flex gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="w-10 h-10 rounded-full bg-black/10 hover:bg-black/15 flex items-center justify-center transition-colors">
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Categorías" className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#1D1D1F]/60 font-semibold">Tienda</p>
          <ul className="space-y-2 text-sm text-[#1D1D1F]/90">
            <li><button onClick={() => pick('')} className={link}>Todos los productos</button></li>
            {categories.map((c) => <li key={c}><button onClick={() => pick(c)} className={link}>{c}</button></li>)}
          </ul>
        </nav>

        <nav aria-label="Ayuda" className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#1D1D1F]/60 font-semibold">Ayuda</p>
          <ul className="space-y-2 text-sm text-[#1D1D1F]/90">
            <li><a href="#faq" className={link}>Preguntas Frecuentes</a></li>
            <li><a href="#nosotros" className={link}>Nosotros</a></li>
            <li><a href="#contacto" className={link}>Contacto</a></li>
            <li><button onClick={openCart} className={link}>Mi carrito</button></li>
            <li><Link href="/admin/login" className={link}>Ingresar</Link></li>
          </ul>
        </nav>

        <nav aria-label="Legal" className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#1D1D1F]/60 font-semibold">Legal</p>
          <ul className="space-y-2 text-sm text-[#1D1D1F]/90">
            <li><Link href="/privacidad" className={link}>Política de privacidad</Link></li>
            <li><Link href="/terminos" className={link}>Términos de uso</Link></li>
            <li><Link href="/cookies" className={link}>Política de cookies</Link></li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#1D1D1F]/70">
          <p>© <span className="tabular-nums">{new Date().getFullYear()}</span> {STORE.name}. Todos los derechos reservados.</p>
          <p className="flex gap-4">
            <Link href="/privacidad" className={link}>Privacidad</Link>
            <Link href="/terminos" className={link}>Términos</Link>
            <Link href="/cookies" className={link}>Cookies</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
