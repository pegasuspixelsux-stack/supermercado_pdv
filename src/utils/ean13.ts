/** GS1 prefixes used for the catalog: Uruguay, Argentina, Brazil, Spain. */
export const GS1_PREFIXES = ['773', '779', '789', '841'] as const;

/** Modulo-10 check digit for the first 12 digits of an EAN-13. */
export function ean13CheckDigit(first12: string): number {
  if (!/^\d{12}$/.test(first12)) throw new Error(`Need 12 digits, got "${first12}"`);
  const sum = [...first12].reduce((acc, d, i) => acc + Number(d) * (i % 2 === 0 ? 1 : 3), 0);
  return (10 - (sum % 10)) % 10;
}

/** Builds a valid 13-digit EAN-13: 3-digit GS1 prefix + 9-digit body (left-padded) + check digit. */
export function generateValidEAN13(prefix: string, body: string): string {
  const first12 = `${prefix}${body.padStart(12 - prefix.length, '0')}`;
  return `${first12}${ean13CheckDigit(first12)}`;
}

export function isValidEAN13(code: string): boolean {
  return /^\d{13}$/.test(code) && ean13CheckDigit(code.slice(0, 12)) === Number(code[12]);
}
