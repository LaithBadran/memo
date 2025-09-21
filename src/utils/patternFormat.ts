// Number pattern formatter (e.g., XXX XXX XXX, XXX,XXX,XXX)
export function formatNumberPattern(num: string, pattern: string): string {
  const digits = num.replace(/\D/g, '');
  let result = '';
  let digitIdx = 0;
  for (let i = 0; i < pattern.length && digitIdx < digits.length; i++) {
    if (pattern[i] === 'X' || pattern[i] === '#') {
      result += digits[digitIdx++];
    } else {
      result += pattern[i];
    }
  }
  // Append remaining digits if pattern is shorter
  if (digitIdx < digits.length) result += digits.slice(digitIdx);
  return result;
}
