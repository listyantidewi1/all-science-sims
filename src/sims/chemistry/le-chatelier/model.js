const R = 8.314;
// Numbers in the equation (reactants negative), start amounts and K in mol/L at T (kelvin), dH in J/mol, dT the change of
// temperature in the experiment. X is 2 R ⇌ P and gives off heat.
export const REACTIONS = {
  no2: { names: ['N₂O₄', 'NO₂'], nu: [-1, 2], start: [0.01, 0], T: 298, K: 0.00597, dH: 57200, dT: 25 },
  haber: { names: ['N₂', 'H₂', 'NH₃'], nu: [-1, -3, 2], start: [1, 3, 0], T: 673, K: 0.5, dH: -105000, dT: 50 },
  hi: { names: ['H₂', 'I₂', 'HI'], nu: [-1, -1, 2], start: [0.01, 0.01, 0], T: 698, K: 54.5, dH: -9400, dT: 100 },
  x: { names: ['R', 'P'], nu: [-2, 1], start: [0.03, 0], T: 350, K: 60, dH: -45000, dT: 50 },
};
export const CHANGES = ['reactant', 'product', 'squeeze', 'expand', 'warm', 'cool', 'argon', 'catalyst'];
export const SPAN = 12, MOMENT = 2; // the change comes after 2 of 12 time units
export function constant({ nu, T, K, dH }, at) {
  const more = nu.reduce((a, b) => a + b); // van 't Hoff for the pressure constant, then back to concentrations
  return K * Math.exp(dH / R * (1 / T - 1 / at)) * (T / at) ** more;
}
const drive = (nu, c, K) => c.reduce((f, v, i) => nu[i] < 0 ? f * v ** -nu[i] : f, K) - c.reduce((f, v, i) => nu[i] > 0 ? f * v ** nu[i] : f, 1);
export function settle(nu, c, K) {
  let low = -Infinity, high = Infinity;
  nu.forEach((n, i) => { const limit = -c[i] / n; if (n < 0) high = Math.min(high, limit); else low = Math.max(low, limit); });
  for (let i = 0; i < 80; i++) { const mid = (low + high) / 2; if (drive(nu, c.map((v, j) => v + nu[j] * mid), K) > 0) low = mid; else high = mid; }
  return c.map((v, j) => Math.max(0, v + nu[j] * (low + high) / 2));
}
let kept = '', result;
function follow(rxn, change) {
  const key = rxn + change;
  if (key === kept) return result;
  const q = REACTIONS[rxn], before = settle(q.nu, q.start, q.K), last = q.nu.length - 1;
  let c = [...before], volume = 1, T = q.T;
  if (change === 'reactant') c[0] *= 1.5;
  if (change === 'product') c[last] *= 1.5;
  if (change === 'squeeze') volume = 0.5;
  if (change === 'expand') volume = 2;
  if (change === 'warm') T += q.dT;
  if (change === 'cool') T -= q.dT;
  c = c.map((v) => v / volume);
  const jump = [...c], K = constant(q, T), after = settle(q.nu, c, K), n = 1000, dt = (SPAN - MOMENT) / n;
  // The speed is scaled, so that the last part of every change fades with a time of 1.2 units.
  const h = 1e-6 * Math.max(...after), near = (d) => drive(q.nu, after.map((v, j) => v + q.nu[j] * d), K), rate = 2 * h / (near(-h) - near(h)) / 1.2;
  const path = [jump], slope = (v) => rate * drive(q.nu, v, K), move = (v, d) => v.map((w, j) => Math.max(0, w + q.nu[j] * d));
  for (let i = 0; i < n; i++) { const half = move(c, slope(c) * dt / 2); c = move(c, slope(half) * dt); path.push(c); }
  kept = key; result = { before, jump, after, path, volume, T, K };
  return result;
}
export function shift(s, part) {
  const f = follow(s.rxn, s.change), t = part * SPAN, started = t >= MOMENT;
  const at = (time) => time < MOMENT ? f.before : f.path[Math.min(1000, Math.round((time - MOMENT) / (SPAN - MOMENT) * 1000))];
  return { ...f, t, started, at, now: at(t), volume: started ? f.volume : 1, T: started ? f.T : REACTIONS[s.rxn].T, names: REACTIONS[s.rxn].names, stage: part === 0 ? 'before' : part === 1 ? 'after' : null };
}
