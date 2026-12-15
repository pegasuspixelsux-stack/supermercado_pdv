'use client';

import { useEffect } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { STORE } from '@/src/lib/storeConfig';
import { whatsappUrl } from '@/src/utils/format';
import { money } from './price';

// Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (e.g. 59899123456); see src/lib/storeConfig.ts.
const PHONE = STORE.whatsapp;

export default function CartDrawer() {
  const { isOpen, closeCart, lines, total, setQty, clear } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeCart]);

  const message =
    'Hola! Quiero hacer este pedido:\n' +
    lines.map((l) => `• ${l.qty} x ${l.product.name}${l.product.unit ? ` (${l.product.unit})` : ''} — ${money(l.qty * l.product.price, l.product.currency)}`).join('\n') +
    `\n\nTotal: ${money(total, lines[0]?.product.currency)}`;
  const href = lines.length ? whatsappUrl(PHONE, message) : null;

  return (
    <>
      <div onClick={closeCart} aria-hidden="true" className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} />
      <aside
        role="dialog"
        aria-label="Carrito"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 bottom-0 z-50 w-3/4 bg-white shadow-2xl flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-black/10">
          <h2 className="text-lg font-semibold">Tu carrito</h2>
          <button onClick={closeCart} aria-label="Cerrar carrito" className="p-2 rounded-full hover:bg-black/5"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {lines.length === 0 ? (
            <p className="mt-16 text-center text-[#515154]">Tu carrito está vacío.</p>
          ) : (
            <ul className="divide-y divide-black/5">
              {lines.map(({ product: p, qty }) => (
                <li key={p.id} className="py-4 flex gap-3 items-center">
                  <span className="w-12 h-12 rounded-lg bg-lavender-grey-50 flex items-center justify-center text-2xl shrink-0" aria-hidden="true">{p.emoji ?? '🛒'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-[#515154] tabular-nums">{money(p.price, p.currency)}{p.unit ? ` · ${p.unit}` : ''}</p>
                    <div className="mt-2 inline-flex items-center rounded-full border border-black/15">
                      <button onClick={() => setQty(p.id, qty - 1)} aria-label="Quitar uno" className="w-8 h-8 flex items-center justify-center">{qty === 1 ? <Trash2 className="w-4 h-4" /> : <Minus className="w-4 h-4" />}</button>
                      <span className="w-8 text-center text-sm font-semibold tabular-nums">{qty}</span>
                      <button onClick={() => setQty(p.id, qty + 1)} aria-label="Agregar uno" className="w-8 h-8 flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <p className="text-sm font-semibold tabular-nums">{money(qty * p.price, p.currency)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-black/10 p-5 space-y-3">
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{money(total, lines[0]?.product.currency)}</span>
          </div>
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="block text-center h-12 leading-[3rem] rounded-full bg-pacific-blue-800 text-white font-medium hover:bg-pacific-blue-700 transition-colors">
              Enviar pedido por WhatsApp
            </a>
          ) : (
            <button disabled className="w-full h-12 rounded-full bg-black/10 text-black/40 font-medium">
              {lines.length && !PHONE ? 'Falta configurar WhatsApp' : 'Enviar pedido por WhatsApp'}
            </button>
          )}
          {lines.length > 0 && (
            <button onClick={clear} className="w-full text-sm text-[#515154] hover:text-black">Vaciar carrito</button>
          )}
        </div>
      </aside>
    </>
  );
}
