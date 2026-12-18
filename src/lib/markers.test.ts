import { describe, expect, it } from 'vitest';
import { markedParts } from './markers';

const marked = (s: string) => markedParts(s).filter((p) => p.marked).map((p) => p.text);

describe('markedParts', () => {
  it('keeps the text intact', () => {
    const s = 'Cut 36.5% in 37 ms on S3, v2.1, 86/86';
    expect(markedParts(s).map((p) => p.text).join('')).toBe(s);
  });
  it('does not mark digits inside words or versions', () => {
    expect(marked('stored in S3')).toEqual([]);
    expect(marked('upgraded to v2.1')).toEqual([]);
    expect(marked('enforced IMDSv2, everywhere')).toEqual([]);
    expect(marked('wrote OpenAPI 3.0 specs')).toEqual([]);
    expect(marked('moved to V4')).toEqual([]);
  });
  it('marks percentages, ms and counts', () => {
    expect(marked('down 36.5% overall')).toEqual(['36.5%']);
    expect(marked('in 37 ms')).toEqual(['37 ms']);
    expect(marked('over 82,000+ rows')).toEqual(['82,000']);
  });
  it('marks a ratio as one marker', () => {
    expect(marked('passed 86/86 tests')).toEqual(['86/86']);
  });
});
