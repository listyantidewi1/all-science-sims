// First experiment: counted people. Second: small populations without selection. Third: a very large population with selection.
export const GROUPS = {
  a: [360, 480, 160],
  b: [450, 300, 250],                                   // two villages of 500 that do not mix: p = 0.9 and p = 0.3
  adults: [9365, 2993, 29],                              // haemoglobin of 12 387 adults in Nigeria: AA, AS, SS
};
export const genotypes = (p) => [p * p, 2 * p * (1 - p), (1 - p) * (1 - p)];
export function counted(group, p) {
  const seen = GROUPS[group], total = seen[0] + seen[1] + seen[2];
  return { seen, total, expected: genotypes(p).map((v) => v * total) };
}

export const ISLANDS = 10, GENERATIONS = 100;
const chance = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const cache = new Map();
export function drift(size, start, round) {
  const key = [size, start, round].join();
  if (!cache.has(key)) {
    const paths = [];
    for (let k = 0; k < ISLANDS; k++) {
      const next = chance(round * 7919 + k * 104729 + size), genes = 2 * size;
      let p = Math.round(start * genes) / genes;
      const path = [p];
      for (let g = 0; g < GENERATIONS; g++) { let count = 0; if (p > 0 && p < 1) { for (let i = 0; i < genes; i++) if (next() < p) count++; p = count / genes; } path.push(p); }
      paths.push(path);
    }
    if (cache.size > 40) cache.clear();
    cache.set(key, paths);
  }
  return cache.get(key);
}
export function islands({ size, start, round }, fraction) {
  const g = Math.round(fraction * GENERATIONS), paths = drift(Number(size.slice(1)), start, round), now = paths.map((path) => path[g]);
  return { g, paths, now, mean: now.reduce((a, b) => a + b) / ISLANDS, low: Math.min(...now), high: Math.max(...now), fixed: now.filter((p) => p === 0 || p === 1).length };
}

export function selection({ start, wAA, wAa, waa }, fraction) {
  const g = Math.round(fraction * GENERATIONS), path = [start];
  for (let i = 0, p = start; i < GENERATIONS; i++) {
    const [AA, Aa, aa] = genotypes(p), mean = AA * wAA + Aa * wAa + aa * waa;
    if (mean > 0) p = (AA * wAA + Aa * wAa / 2) / mean;
    path.push(p);
  }
  return { g, path, p: path[g], born: genotypes(path[g]) };
}
