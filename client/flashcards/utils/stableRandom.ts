export function getStableRandom(seed: string): number {
  // prosty deterministyczny hash -> [0..1)
  let hashValue = 2166136261;

  for (let index = 0; index < seed.length; index += 1) {
    hashValue ^= seed.charCodeAt(index);
    hashValue = Math.imul(hashValue, 16777619);
  }

  // mapowanie na [0..1)
  const unsignedValue = hashValue >>> 0;
  return unsignedValue / 4294967296;
}
