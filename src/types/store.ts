/** A supermarket product. Stored in the Firestore `products` collection. */
export interface Product {
  id: string;
  /** Valid 13-digit EAN-13 barcode number (digits only; never rendered as a barcode graphic). */
  sku: string;
  name: string;
  description?: string;
  price: number;
  currency: string; // e.g. "UYU"
  category: string;
  /** Square product photo URL. Optional: falls back to the emoji tile. */
  image?: string;
  /** Emoji shown on the placeholder tile when there is no photo. */
  emoji?: string;
  /** "1 kg", "500 ml", "Pack x6"... */
  unit?: string;
  active?: boolean;
}
