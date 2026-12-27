// Measured freezing points (K below 0 °C) of water solutions with 0, 1, 2, 5, 10, 15 and 20 % solute by mass, from the CRC Handbook table "Concentrative Properties of Aqueous Solutions" (15 % lies between its rows for 14 and 16 %). Sucrose and glucose hardly differ from the simple law.
const PERCENT = [0, 1, 2, 5, 10, 15, 20];
const solute = (M, parts, lower) => ({ M, parts, lower });
export const SOLUTES = {
  sucrose: solute(342.3, 1, [0, 0.055, 0.11, 0.29, 0.63, 1.02, 1.47]), glycol: solute(62.07, 1, [0, 0.3, 0.61, 1.58, 3.37, 5.45, 7.93]), nacl: solute(58.44, 2, [0, 0.59, 1.19, 3.05, 6.56, 10.89, 16.46]),
  cacl2: solute(110.98, 3, [0, 0.44, 0.88, 2.35, 5.86, 11.02, 18.3]), x: solute(180.16, 1, [0, 0.105, 0.21, 0.55, 1.17, 1.87, 2.7]),
};
export const KF = 1.86, KB = 0.512, FIRST = 0.6; // K kg/mol; the share of the film after which something happens
/** `grams` of solute in 1 kg of water. The measured freezing point gives the effective amount of particles, which is used for all three tests. */
export function dissolve(s) {
  const q = SOLUTES[s.solute], percent = 100 * s.grams / (1000 + s.grams), i = Math.min(PERCENT.length - 2, Math.max(0, PERCENT.findIndex((p) => p > percent) - 1));
  // Between the table values the ratio to the simple law changes smoothly, so that ratio is interpolated, not the temperature.
  const molal = (p) => 1000 * p / (100 - p) / q.M, simple = KF * q.parts, ratio = (k) => k ? q.lower[k] / (simple * molal(PERCENT[k])) : ratio(1), f = (percent - PERCENT[i]) / (PERCENT[i + 1] - PERCENT[i]);
  const m = s.grams / q.M, particles = q.parts * m * (percent >= 20 ? ratio(6) : ratio(i) + (ratio(i + 1) - ratio(i)) * f);
  return { m, particles, freezes: 0 - KF * particles, boils: 100 + KB * particles, pressure: particles * 0.997 * 8.314 * 298.15 / 100 };
}
export function run(s, f = 1) {
  const r = dissolve(s), before = Math.min(1, f / FIRST), start = { freeze: 5, boil: 95, osmosis: 0 }[s.test], end = { freeze: r.freezes, boil: r.boils, osmosis: r.pressure }[s.test];
  return { ...r, start, end, now: start + (end - start) * before, before, after: Math.max(0, (f - FIRST) / (1 - FIRST)), done: f >= FIRST - 1e-9 };
}
