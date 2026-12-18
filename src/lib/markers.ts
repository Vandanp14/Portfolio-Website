export type MarkerPart = { text: string; marked: boolean };

// No lookbehind: Safari before 16.4 throws a SyntaxError on it.
const NUMBER = /(\d+\/\d+|\d+(?:,\d{3})*(?:\.\d+)?(?: ?(?:%|ms))?)/;

/**
 * Splits text into plain and marked parts. Numbers, percentages, "ms" figures
 * and ratios like 86/86 are marked. Digits inside words (S3, IMDSv2), versions
 * (v2.1, V4) and bare decimals (OpenAPI 3.0) stay plain.
 */
export function markedParts(text: string): MarkerPart[] {
  const out: MarkerPart[] = [];
  text.split(new RegExp(NUMBER, 'g')).forEach((part, i) => {
    if (part === '') return;
    if (i % 2 === 0) {
      out.push({ text: part, marked: false });
      return;
    }
    const before = out[out.length - 1];
    const afterWord = before !== undefined && /[A-Za-z0-9_.]$/.test(before.text);
    const bareDecimal = /^\d+\.\d+$/.test(part);
    out.push({ text: part, marked: !afterWord && !bareDecimal });
  });
  return out;
}
