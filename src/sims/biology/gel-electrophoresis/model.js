// Speed of DNA in agarose: measured by van Winkle, Beheshti and Rill (2002). Length in base pairs, gel in percent, field in V/cm, distance in mm.
export const GEL_MM = 80, MINUTES = 120, LADDER = [100, 200, 300, 400, 500, 700, 1000, 1500, 3000];
export function mobility(pairs, percent) {
  const large = 1.99e-4 * Math.exp(-1.59 * percent), small = (3.56 - 0.58 * percent) * 1e-4, m = 7490 + 2780 * percent;
  return 1 / (1 / large - (1 / large - 1 / small) * Math.exp(-pairs / m));
}
export const distance = (pairs, percent, field, minutes) => 10 * mobility(pairs, percent) * field * minutes * 60;
const A = [201, 175], S = [376], AS = [376, 201, 175];
const FAMILY = { father: AS, mother: AS, one: A, two: S };
export function gel(s, fraction) {
  const minutes = MINUTES * fraction, percent = Number(s.gel.slice(1));
  const lanes = s.part === 'family' ? { ladder: LADDER, ...Object.fromEntries(Object.entries(FAMILY).map(([k, v]) => [k, s.enzyme === 'yes' ? v : S])) } : { ladder: LADDER, x: [1200, 550, 250] };
  const bands = Object.fromEntries(Object.entries(lanes).map(([k, sizes]) => [k, sizes.map((pairs) => ({ pairs, mm: distance(pairs, percent, s.field, minutes) }))]));
  const near = bands.ladder.map((b) => ({ ...b, off: Math.abs(b.mm - s.ruler) })).sort((a, b) => a.off - b.off)[0];
  return { minutes, percent, bands, under: minutes > 0 && near.off <= 0.75 ? near.pairs : null };
}

// Copying DNA: every cycle doubles it until the building blocks run low.
export const CYCLES = 40, START = { one: 1, ten: 10, hundred: 100, thousand: 1000, sample: 400 }, VISIBLE = 2.5e10; // 10 ng of a piece of 376 pairs
const LIMIT = 4e12;
export function copies(start, cycles) { let n = start; for (let i = 0; i < cycles; i++) n *= 1 + 1 / (1 + n / LIMIT); return n; }
export function pcr(s, fraction) {
  const cycle = Math.round(CYCLES * fraction), n = copies(START[s.tube], cycle);
  return { cycle, n, seen: n >= VISIBLE, known: s.tube !== 'sample' };
}
