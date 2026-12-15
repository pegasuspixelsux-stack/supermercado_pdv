'use client';

import { useEffect, useState } from 'react';
import { ShoppingBasket } from 'lucide-react';

export const OFFERS = [
  { badge: '-20%', title: 'Frescos de la huerta', text: 'Frutas, verduras y lácteos con descuento esta semana.', from: '#166534', to: '#4ade80', emoji: '🥬', category: 'Lácteos y Frescos' },
  { badge: '2x1', title: 'Parrilla del finde', text: 'Chorizos, hamburguesas y fiambres en oferta.', from: '#7f1d1d', to: '#ef4444', emoji: '🥩', category: 'Carnicería y Fiambrería' },
  { badge: '-15%', title: 'Despensa llena', text: 'Yerba, aceite, café y más al mejor precio.', from: '#78350f', to: '#f59e0b', emoji: '🧉', category: 'Almacén / Despensa' },
  { badge: '3x2', title: 'Limpieza del hogar', text: 'Llevá 3 y pagá 2 en productos seleccionados.', from: '#0c4a6e', to: '#38bdf8', emoji: '🧴', category: 'Limpieza' },
];

export default function HeroSlideshow({ onOffer }: { onOffer: (category: string) => void }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % OFFERS.length), 5000);
    return () => clearInterval(t);
  }, [paused]);


  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Ofertas"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden hidden md:block h-[50vh] min-h-[22rem] text-white"
    >
      <div className="flex h-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {OFFERS.map((s, n) => (
          <div
            key={s.title}
            aria-hidden={n !== i}
            className="min-w-full h-full flex flex-col items-center justify-center gap-6 px-12 sm:px-16"
            style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})` }}
          >
            {/* Row 1: brand */}
            <div className="flex items-center gap-2 text-xl sm:text-3xl font-semibold tracking-tight">
              <ShoppingBasket className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />
              Supermercado
            </div>
            {/* Row 2: image on the left, offer on the right (50/50) */}
            <div className="grid grid-cols-2 items-center gap-4 sm:gap-8 w-full max-w-4xl">
              <span className="text-7xl sm:text-9xl justify-self-center" aria-hidden="true">{s.emoji}</span>
              <div className="text-left">
                <span className="inline-block rounded-full bg-white text-black px-3 py-0.5 text-lg sm:text-3xl font-bold tabular-nums">{s.badge}</span>
                <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight">{s.title}</h2>
                <p className="mt-1 text-sm sm:text-base text-white/90">{s.text}</p>
              </div>
            </div>
            {/* Row 3: button */}
            <button
              tabIndex={n === i ? 0 : -1}
              onClick={() => { onOffer(s.category); document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="h-11 px-6 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90"
            >
              Ver ofertas
            </button>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {OFFERS.map((s, n) => (
          <button key={s.title} onClick={() => setI(n)} aria-label={`Ir a la oferta ${n + 1}`} aria-current={n === i} className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-white' : 'w-2 bg-white/50'}`} />
        ))}
      </div>
    </section>
  );
}
