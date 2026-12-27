// Rounded average values: melting and boiling point in °C, heat in J/(g·°C) as solid, liquid and gas, heat of melting and of boiling in J/g, and the range shown.
export const SUBSTANCES = {
  water: { melt: 0, boil: 100, c: [2.1, 4.19, 2], fuse: 334, vapour: 2256, from: -50, to: 150 },
  ethanol: { melt: -114, boil: 78, c: [1.9, 2.4, 1.7], fuse: 109, vapour: 840, from: -150, to: 130 },
  iron: { melt: 1538, boil: 2862, c: [0.7, 0.82, 0.45], fuse: 247, vapour: 6090, from: 0, to: 3200 },
  x: { melt: -95, boil: 56, c: [1.7, 2.2, 1.4], fuse: 98, vapour: 520, from: -150, to: 130 },
};
export const HEATER = 500, GRAMS = 100, COUNT = 36; // W; g; particles in the heating picture

const stages = (q) => [q.c[0] * (q.melt - q.from), q.fuse, q.c[1] * (q.boil - q.melt), q.vapour, q.c[2] * (q.to - q.boil)];
export const minutes = (name) => stages(SUBSTANCES[name]).reduce((a, b) => a + b) * GRAMS / HEATER / 60;

/** Temperature and the melted and boiled shares after a time in minutes. */
export function heated(name, time) {
  const q = SUBSTANCES[name], parts = stages(q); let left = time * 60 * HEATER / GRAMS; // J for each gram
  const share = parts.map((need) => { const used = Math.max(0, Math.min(need, left)); left -= need; return used / need; });
  return { T: q.from + share[0] * (q.melt - q.from) + share[2] * (q.boil - q.melt) + share[4] * (q.to - q.boil), melted: share[1], boiled: share[3] };
}
export function matter({ part: view, substance, volume, warm, count }, part = 0) {
  if (view === 'gas') return { T: warm, melted: 1, boiled: 1, way: 20 * part * Math.sqrt((warm + 273) / 293), p: 100 * count / 30 * (warm + 273) / 293 * 1000 / volume };
  const whole = minutes(substance), time = whole * part, q = SUBSTANCES[substance]; let way = 0;
  for (let i = 0; i < 100; i++) way += 20 * part / 100 * Math.sqrt((heated(substance, time * (i + 0.5) / 100).T + 273) / (q.boil + 273)); // the faster, the farther
  return { whole, time, way, ...heated(substance, time) };
}
