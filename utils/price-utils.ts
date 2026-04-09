export function parsePrice(rawValue: string): number {
  const normalized = String(rawValue).replace(/[^0-9.\-]/g, '');
  return Number.parseFloat(normalized);
}

export function calculateItemTotal(prices: string[]): number {
  return prices.reduce((sum, current) => sum + parsePrice(current), 0);
}
