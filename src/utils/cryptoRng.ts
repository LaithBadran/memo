// Crypto-safe random number generator
export function getRandomInt(min: number, max: number): number {
  if (min > max) [min, max] = [max, min];
  const span = max - min + 1;
  const g = globalThis as any;
  if (g.crypto && typeof g.crypto.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    g.crypto.getRandomValues(buf);
    return min + (buf[0] % span);
  }
  // Fallback
  return Math.floor(Math.random() * span) + min;
}
