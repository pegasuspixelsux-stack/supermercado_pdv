'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { ChevronDown, Clock, MapPin, MessageCircle, Phone, Truck, Leaf } from 'lucide-react';
import { STORE } from '@/src/lib/storeConfig';
import { whatsappUrl } from '@/src/utils/format';

/** Mobile: collapsed accordion with a full-width header. Desktop (md+): always expanded with a plain heading. Pure CSS toggle, no flash. */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <section id={id} className="bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden scroll-mt-20">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        className="md:hidden w-full flex items-center justify-between px-5 h-14 text-left font-semibold"
      >
        {title}
        <ChevronDown className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <h2 className="hidden md:block px-8 pt-8 text-2xl font-semibold tracking-tight">{title}</h2>
      <div id={`${id}-panel`} className={`${open ? 'block' : 'hidden'} md:block px-5 pb-5 pt-1 md:px-8 md:pb-8 md:pt-4`}>
        {children}
      </div>
    </section>
  );
}

const FAQS = [
  { q: '¿A qué zonas y en qué horarios entregan?', a: `Entregamos a domicilio en: ${STORE.deliveryArea}. Atendemos ${STORE.hours.toLowerCase()}. Al hacer tu pedido coordinamos por WhatsApp el día y la franja horaria que mejor te quede.` },
  { q: '¿Hay compra mínima? ¿Cuánto cuesta el envío?', a: 'La compra mínima y el costo del envío dependen de tu zona. Te los confirmamos por WhatsApp antes de cerrar el pedido, sin sorpresas.' },
  { q: '¿Qué métodos de pago aceptan?', a: 'Efectivo contra entrega, transferencia bancaria, tarjetas de débito y crédito, y Mercado Pago. Elegís el método al confirmar tu pedido.' },
  { q: '¿Cómo funcionan los pedidos por WhatsApp?', a: 'Armás tu carrito en la web y lo enviamos por WhatsApp. Revisamos la disponibilidad de cada producto, te confirmamos el total final y los reemplazos si algo no está, y coordinamos la entrega.' },
  { q: '¿Venden al por mayor o a comercios y gastronomía?', a: 'Sí. Escribinos por WhatsApp con el detalle de lo que necesitás y armamos una cuenta para comercios, restaurantes y cafeterías con precios y entregas programadas.' },
  { q: '¿Puedo cambiar o devolver un producto?', a: 'Si un producto fresco llega en mal estado o un producto seco viene dañado o equivocado, avisanos el mismo día por WhatsApp con una foto y lo cambiamos o te devolvemos el importe.' },
];

function Faq() {
  return (
    <ul className="divide-y divide-black/5">
      {FAQS.map(({ q, a }) => (
        <li key={q}>
          <details className="group">
            <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-medium text-sm md:text-base">
              {q}
              <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="pb-4 text-sm text-[#515154] leading-relaxed">{a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}

const PILLARS = [
  { Icon: Leaf, title: 'Selección Fresca Diaria', text: 'Frutas, verduras, carnes y lácteos elegidos cada mañana.' },
  { Icon: Truck, title: 'Entrega Rápida y Programada', text: 'Recibí tu pedido en el día o elegí la franja que prefieras.' },
  { Icon: MessageCircle, title: 'Atención Directa por WhatsApp', text: 'Hablás con nosotros, sin bots ni vueltas.' },
];

function About() {
  return (
    <>
      <p className="text-sm md:text-base text-[#515154] leading-relaxed max-w-3xl">
        En {STORE.name} nos enfocamos en lo esencial: productos frescos todos los días, precios competitivos y entregas rápidas en tu barrio. Cada pedido lo atiende una persona, para que compres con confianza y sin perder tiempo.
      </p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {PILLARS.map(({ Icon, title, text }) => (
          <div key={title} className="rounded-xl bg-lavender-grey-50 p-5">
            <Icon className="w-6 h-6 text-green-700" aria-hidden="true" />
            <h3 className="mt-3 font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-[#515154]">{text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

const REASONS = ['Consulta sobre un pedido', 'Compra mayorista / comercios', 'Entrega y zonas', 'Reclamo o devolución', 'Otro'];
const field = 'w-full h-11 rounded-lg border border-black/15 bg-white px-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/20';

function Contact() {
  const [sent, setSent] = useState(false);
  const wa = whatsappUrl(STORE.whatsapp, `Hola ${STORE.name}! Quiero hacer una consulta.`);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Hola ${STORE.name}!\nNombre: ${f.get('nombre')}\nTeléfono: ${f.get('telefono')}\nMotivo: ${f.get('motivo')}\n\n${f.get('mensaje')}`;
    const url = whatsappUrl(STORE.whatsapp, text);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      setSent(true);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-4 text-sm">
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-green-700 text-white font-medium hover:bg-green-800 transition-colors">
            <MessageCircle className="w-5 h-5" aria-hidden="true" /> Escribinos por WhatsApp
          </a>
        ) : (
          <p className="text-[#515154]">Configurá NEXT_PUBLIC_WHATSAPP_NUMBER para activar el contacto por WhatsApp.</p>
        )}
        <ul className="space-y-3 text-[#1D1D1F]">
          {STORE.phoneDisplay && <li className="flex gap-3"><Phone className="w-5 h-5 shrink-0 text-green-700" aria-hidden="true" /><span className="tabular-nums">{STORE.phoneDisplay}</span></li>}
          <li className="flex gap-3"><Clock className="w-5 h-5 shrink-0 text-green-700" aria-hidden="true" />{STORE.hours}</li>
          <li className="flex gap-3"><Truck className="w-5 h-5 shrink-0 text-green-700" aria-hidden="true" />Cobertura de entrega: {STORE.deliveryArea}</li>
          <li className="flex gap-3"><MapPin className="w-5 h-5 shrink-0 text-green-700" aria-hidden="true" />{STORE.address}</li>
        </ul>
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        <label className="block text-sm font-medium">Nombre
          <input name="nombre" required autoComplete="name" className={`${field} mt-1 font-normal`} />
        </label>
        <label className="block text-sm font-medium">Teléfono / WhatsApp
          <input name="telefono" required type="tel" autoComplete="tel" inputMode="tel" className={`${field} mt-1 font-normal tabular-nums`} />
        </label>
        <label className="block text-sm font-medium">Motivo de consulta
          <select name="motivo" className={`${field} mt-1 font-normal`}>{REASONS.map((r) => <option key={r}>{r}</option>)}</select>
        </label>
        <label className="block text-sm font-medium">Mensaje
          <textarea name="mensaje" required rows={4} className={`${field} mt-1 h-auto py-2 font-normal`} />
        </label>
        <button type="submit" disabled={!STORE.whatsapp} className="h-11 px-6 rounded-full bg-green-700 text-white text-sm font-medium hover:bg-green-800 transition-colors disabled:bg-black/10 disabled:text-black/40">
          Enviar por WhatsApp
        </button>
        {sent && <p role="status" className="text-sm text-green-800">Se abrió WhatsApp con tu mensaje. ¡Gracias!</p>}
      </form>
    </div>
  );
}

export default function InfoSections() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 space-y-4">
      <Section id="faq" title="Preguntas Frecuentes"><Faq /></Section>
      <Section id="nosotros" title="Nosotros"><About /></Section>
      <Section id="contacto" title="Contacto"><Contact /></Section>
    </div>
  );
}
