// First experiment: a cell without the substance is put into a solution. Concentrations in mmol/L, speeds in mmol/L per second.
export const SECONDS = 60;
export const GOODS = {
  oxygen: { way: 'fat', k: 0.2 },
  glucose: { way: 'carrier', max: 2, half: 1.5 },     // GLUT1: half speed at 1.5 mmol/L
  x: { way: 'pump', max: 1, half: 2, leak: 0.008 },
  y: { way: 'fat', k: 0.06 },
};
export function speeds(id, outside, inside, energy) {
  const g = GOODS[id];
  if (g.way === 'fat') return { into: g.k * outside, out: g.k * inside };
  if (g.way === 'carrier') return { into: g.max * outside / (g.half + outside), out: g.max * inside / (g.half + inside) };
  return { into: energy === 'on' ? g.max * outside / (g.half + outside) : 0, out: energy === 'on' ? g.leak * inside : 0 };
}
export function uptake({ goods, outside, energy }, fraction) {
  const t = SECONDS * fraction, n = Math.max(1, Math.ceil(t / 0.02)), h = t / n;
  let inside = 0;
  const rate = (c) => { const v = speeds(goods, outside, c, energy); return v.into - v.out; };
  for (let i = 0; i < n && t > 0; i++) { const a = rate(inside), b = rate(inside + h * a / 2); inside += h * b; }
  return { t, inside, ...speeds(goods, outside, inside, energy) };
}

// Second experiment: sodium and potassium of an animal cell for one hour. Pump speed in ATP, mmol/L per minute.
export const OUT = { na: 145, k: 4 }, REST = { na: 12, k: 140 }, MINUTES = 60;
const NA = 3 / (OUT.na - REST.na), K = 2 / (REST.k - OUT.k), PUMP_MAX = 4;
const load = (na) => { const x = (na / 18) ** 3; return x / (1 + x); };
export const pump = (na, on) => (on ? PUMP_MAX * load(na) : 0);
const scale = 1 / (PUMP_MAX * load(REST.na));         // at rest the pump uses 1 mmol/L of ATP per minute
export const runs = { on: () => true, off: (t) => t < 10, back: (t) => t < 10 || t >= 30 };
const cache = new Map(), STEP = 0.05;
export function ions(cut, fraction) {
  if (!cache.has(cut)) {
    let now = { na: REST.na, k: REST.k, atp: 0, naOut: 0, kIn: 0 };
    const film = [now];
    for (let i = 0; i < MINUTES / STEP; i++) {
      const p = scale * pump(now.na, runs[cut](i * STEP)) * STEP, k = Math.min(2 * p, now.k + 1e9);
      now = { na: now.na + NA * (OUT.na - now.na) * STEP - 3 * p, k: now.k - K * (now.k - OUT.k) * STEP + k, atp: now.atp + p, naOut: now.naOut + 3 * p, kIn: now.kIn + 2 * p };
      film.push(now);
    }
    cache.set(cut, film);
  }
  const film = cache.get(cut), i = Math.round(fraction * (film.length - 1)), on = runs[cut](i * STEP);
  return { t: i * STEP, on, ...film[i], use: scale * pump(film[i].na, on) };
}
