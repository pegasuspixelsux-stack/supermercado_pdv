'use client';

import { useEffect, useState } from 'react';
import { OFFERS } from './offers';

/** In-grid offers slideshow (between the two blocks of 6 products): 2:1 banner, image on the left, text on the right. Autoplay, pauses on touch/hover. */
export default function OffersBanner({ onOffer }: { onOffer: (category: string) => void }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % OFFERS.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Ofertas"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      id="ofertas"
      className="col-span-full relative scroll-mt-32  w-full overflow-hidden aspect-[2/1] md:aspect-[4/1] rounded-xl text-white"
    >
      <div className="flex h-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {OFFERS.map((s, n) => (
          <div
            key={s.title}
            aria-hidden={n !== i}
            className="min-w-full h-full grid grid-cols-2 items-center px-5 sm:px-12 gap-3"
            style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})` }}
          >
            <span className="text-7xl sm:text-9xl justify-self-center" aria-hidden="true">{s.emoji}</span>
            <div className="text-left">
              <span className="inline-block rounded-full bg-white text-black px-2.5 py-0.5 text-base sm:text-xl font-bold tabular-nums">{s.badge}</span>
              <h2 className="mt-1 text-lg sm:text-3xl font-semibold leading-tight">{s.title}</h2>
              <button
                tabIndex={n === i ? 0 : -1}
                onClick={() => { onOffer(s.category); document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="mt-2 sm:mt-4 h-8 sm:h-10 px-4 sm:px-6 rounded-full bg-white text-black text-xs sm:text-sm font-semibold"
              >
                Ver ofertas
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
        {OFFERS.map((s, n) => (
          <button key={s.title} onClick={() => setI(n)} aria-label={`Ir a la oferta ${n + 1}`} aria-current={n === i} className={`h-1.5 rounded-full transition-all ${n === i ? 'w-5 bg-white' : 'w-1.5 bg-white/50'}`} />
        ))}
      </div>
    </section>
  );
}
