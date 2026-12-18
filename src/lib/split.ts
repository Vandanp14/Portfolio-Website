const MAX_CENTS = 100_000_000;

/** "$1,234.50" -> 123450. null for empty, non-numeric or amounts at or below zero. Capped at 100_000_000 cents. */
export function parseAmountToCents(input: string): number | null {
  const text = input.replace(/[$,\s]/g, '');
  if (text === '') return null;
  const n = Number(text);
  if (!Number.isFinite(n) || n <= 0) return null;
  // toFixed(2) first: 12.345 * 100 is 1234.4999..., which would round the wrong way.
  const cents = Math.round(Number((n * 100).toFixed(2)));
  if (cents <= 0) return null;
  return Math.min(cents, MAX_CENTS);
}

/** Largest remainder: everyone gets floor(total / people), the first total % people get one more cent. */
export function splitCents(totalCents: number, people: number): number[] {
  const base = Math.floor(totalCents / people);
  const extra = totalCents % people;
  return Array.from({ length: people }, (_, i) => base + (i < extra ? 1 : 0));
}
