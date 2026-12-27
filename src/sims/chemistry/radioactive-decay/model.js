// Half-lives and the length of the film, both in the unit of the isotope. X is radon-222.
export const ISOTOPES = {
  Tc: { half: 6.01, span: 50, unit: 'h' }, I: { half: 8.02, span: 50, unit: 'd' },
  Co: { half: 5.27, span: 50, unit: 'y' }, C: { half: 5730, span: 50000, unit: 'y' },
  x: { half: 3.82, span: 25, unit: 'd' },
};
const random = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

let kept = '', sample;
/** The moment at which each nucleus will decay. Nucleus 0 is the marked one. */
export function moments({ isotope, count, trial }) {
  const key = [isotope, count, trial].join();
  if (key !== kept) {
    const u = random(trial * 7919 + isotope.charCodeAt(0) * 101 + count), { half } = ISOTOPES[isotope];
    const each = Array.from({ length: count }, () => -half * Math.log2(1 - u()));
    sample = { each, sorted: [...each].sort((a, b) => a - b) }; kept = key;
  }
  return sample;
}
export function decay(s, part) {
  const { each, sorted } = moments(s), { half, span, unit } = ISOTOPES[s.isotope], t = part * span;
  const left = each.reduce((n, m) => n + (m > t), 0);
  return { t, span, unit, each, sorted, left, mean: (time) => s.count * 2 ** (-time / half) };
}
