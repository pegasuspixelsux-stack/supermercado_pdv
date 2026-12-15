'use client';

import { ShoppingBasket, Star } from 'lucide-react';
import { STORE } from '@/src/lib/storeConfig';

const scrollTo = (id: string, fallback = 'productos') =>
  (document.getElementById(id) ?? document.getElementById(fallback))?.scrollIntoView({ behavior: 'smooth' });

const AVATARS = [
  { initials: 'MA', bg: 'bg-green-300 text-green-950' },
  { initials: 'JP', bg: 'bg-amber-300 text-amber-950' },
  { initials: 'LS', bg: 'bg-sky-300 text-sky-950' },
  { initials: 'CR', bg: 'bg-rose-300 text-rose-950' },
];

/** Hero box (all breakpoints): supermarket photo, logo top-left, copy + buttons + social proof bottom-left over a gradient. */
export default function HeroBanner() {
  return (
    <section aria-label="Presentación" className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 md:pt-5">
      <div className="relative h-[26rem] md:h-[50vh] md:min-h-[28rem] rounded-2xl overflow-hidden text-white bg-green-900">
        {/* Background photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={STORE.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />

        {/* Overlay: strong dark-green gradient from the bottom-left corner + a soft top fade behind the logo */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(3,30,14,0.85) 0%, rgba(3,30,14,0.45) 40%, rgba(3,30,14,0) 75%), radial-gradient(ellipse 95% 130% at 0% 100%, rgba(3,30,14,1) 0%, rgba(3,30,14,0.92) 40%, rgba(3,30,14,0.6) 62%, rgba(3,30,14,0) 85%), linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0) 30%)',
          }}
        />

        {/* Logo, top-left */}
        <div className="absolute left-8 top-6 hidden md:inline-flex items-center gap-2 text-xl font-semibold tracking-tight">
          <ShoppingBasket className="w-7 h-7" aria-hidden="true" />
          {STORE.name}
        </div>

        {/* Copy, bottom-left */}
        <div className="absolute left-5 right-5 md:left-8 md:right-auto bottom-5 md:bottom-6 max-w-xl">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-green-200">Supermercado online</p>
          <h1 className="mt-2 text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.1]">Tu compra fresca,<br className="md:hidden" /> en la puerta de tu casa</h1>
          <p className="mt-2 text-sm lg:text-base text-white/85 leading-snug max-w-md">
            Frutas, carnes, lácteos y todo para tu despensa, a buen precio y con atención directa por WhatsApp.
          </p>

          <div className="mt-4 hidden md:flex flex-wrap items-center gap-2 md:gap-3">
            <button onClick={() => scrollTo('productos')} className="h-11 px-5 md:px-6 rounded-full bg-white text-green-900 font-semibold hover:bg-green-50 transition-colors">
              Comprar ahora
            </button>
            <button onClick={() => scrollTo('ofertas')} className="h-11 px-5 md:px-6 rounded-full border border-white/60 text-white font-semibold hover:bg-white/15 transition-colors">
              Ver ofertas
            </button>
          </div>

          {/* Social proof */}
          <div className="mt-4 flex items-center gap-3">
            <ul className="flex -space-x-2" aria-hidden="true">
              {AVATARS.map((a) => (
                <li key={a.initials} className={`w-8 h-8 rounded-full border-2 border-green-950 flex items-center justify-center text-[11px] font-bold ${a.bg}`}>{a.initials}</li>
              ))}
            </ul>
            <div className="text-sm leading-tight">
              <p className="flex items-center gap-1 font-semibold">
                <span className="flex" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((n) => <Star key={n} className="w-4 h-4 fill-amber-300 text-amber-300" />)}
                </span>
                <span className="tabular-nums">{STORE.proof.rating}</span>
                <span className="sr-only"> de 5</span>
              </p>
              <p className="text-white/80">{STORE.proof.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
