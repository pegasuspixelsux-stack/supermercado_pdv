export const money = (n: number, currency = 'UYU') =>
  `${currency === 'UYU' ? '$' : currency + ' '}${Math.round(n).toLocaleString('es-UY')}`;
