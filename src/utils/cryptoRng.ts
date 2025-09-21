// Crypto-safe random number generator
export function getRandomInt(min: bigint, max: bigint): bigint {
  if (max <= min) throw new Error("max must be greater than min");
  const range = max - min + 1n;
  const bits = range.toString(2).length;
  const bytes = Math.ceil(bits / 8);
  let rnd: bigint;
  do {
    const arr = new Uint8Array(bytes);
    if (typeof window !== 'undefined' && window.crypto) {
      window.crypto.getRandomValues(arr);
    } else {
      // fallback for Node.js
      const nodeCrypto = require('crypto');
      nodeCrypto.randomFillSync(arr);
    }
    rnd = BigInt('0x' + Array.from(arr).map(x => x.toString(16).padStart(2, '0')).join(''));
  } while (rnd >= (1n << BigInt(bits)) - ((1n << BigInt(bits)) % range));
  return min + (rnd % range);
}
