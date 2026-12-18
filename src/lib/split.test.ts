import { describe, expect, it } from 'vitest';
import { parseAmountToCents, splitCents } from './split';

describe('splitCents', () => {
  it('gives the extra cents to the first people', () => {
    expect(splitCents(10000, 3)).toEqual([3334, 3333, 3333]);
    expect(splitCents(10000, 3).reduce((a, b) => a + b, 0)).toBe(10000);
    expect(splitCents(1, 4)).toEqual([1, 0, 0, 0]);
    expect(splitCents(700, 7)).toEqual([100, 100, 100, 100, 100, 100, 100]);
  });
});

describe('parseAmountToCents', () => {
  it('parses money text', () => {
    expect(parseAmountToCents('100')).toBe(10000);
    expect(parseAmountToCents('12.345')).toBe(1235);
    expect(parseAmountToCents('$1,234.50')).toBe(123450);
  });
  it('rejects bad input', () => {
    expect(parseAmountToCents('')).toBeNull();
    expect(parseAmountToCents('abc')).toBeNull();
    expect(parseAmountToCents('-5')).toBeNull();
  });
  it('caps huge amounts', () => {
    expect(parseAmountToCents('1e9')).toBe(100_000_000);
  });
});
