/**
 * Store details used by the cart checkout and the info sections.
 * Override any of them in .env.local (NEXT_PUBLIC_* values are public). Defaults are placeholders.
 */
export const STORE = {
  name: 'Supermercado',
  /** WhatsApp number in international format, digits only (e.g. 59899123456). */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '',
  /** Phone as shown to customers; falls back to the WhatsApp number. */
  phoneDisplay: process.env.NEXT_PUBLIC_STORE_PHONE ?? process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '',
  hours: process.env.NEXT_PUBLIC_STORE_HOURS ?? 'Lunes a sábado de 8:00 a 21:00 · Domingos de 9:00 a 14:00',
  deliveryArea: process.env.NEXT_PUBLIC_STORE_DELIVERY_AREA ?? 'Zona a definir',
  address: process.env.NEXT_PUBLIC_STORE_ADDRESS ?? 'Dirección a definir',
  /** Social profiles (full URLs). Set in .env.local; defaults point to each network's home page. */
  social: {
    instagram: process.env.NEXT_PUBLIC_STORE_INSTAGRAM ?? 'https://www.instagram.com/',
    facebook: process.env.NEXT_PUBLIC_STORE_FACEBOOK ?? 'https://www.facebook.com/',
    youtube: process.env.NEXT_PUBLIC_STORE_YOUTUBE ?? 'https://www.youtube.com/',
  },
  /** Contact email shown on the legal pages (privacy requests, etc.). */
  email: process.env.NEXT_PUBLIC_STORE_EMAIL ?? '',
} as const;
