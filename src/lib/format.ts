const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  LKR: 'Rs ',
};

/**
 * Format a catalog base price as a human-readable label.
 * Returns "Contact for quote" when basePrice is null.
 */
export function formatPriceLabel(basePrice: number | null, currency: string): string {
  if (basePrice === null) {
    return 'Contact for quote';
  }
  const symbol = CURRENCY_SYMBOLS[currency.toUpperCase()] ?? `${currency} `;
  const formatted = Number.isInteger(basePrice)
    ? basePrice.toString()
    : basePrice.toFixed(2);
  return `From ${symbol}${formatted}`;
}
