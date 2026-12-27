// A river of 100 km that flows about 25 km a day, sampled at dawn. Organic waste B, nutrients N and oxygen DO in mg/L, poison X and algae A on a scale of 0 to 10.
export const LENGTH = 100, VILLAGE = 25, FARM = [40, 55], FACTORY = 60;
const STEP = 0.25, FULL = 8.1; // km; mg/L of oxygen that fresh water of 26 °C can hold
const HIDDEN = { sewage: 0, fert: 10, factory: 80, treat: 'off', at: 73 }; // River X: poison from a pipe that is on no map
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const inputs = (s) => s.river === 'x' ? HIDDEN : s;
const cache = new Map();
/** The river every 250 m, worked out downstream. Per km: bacteria use 0.025 of the waste (about 0.6 a day), the surface makes up 0.03 of the missing oxygen. */
export function flow(s) {
  const q = inputs(s), key = [q.sewage, q.fert, q.factory, q.treat, q.at].join();
  if (cache.has(key)) return cache.get(key);
  const pass = q.treat === 'on' ? 0.1 : 1, factory = q.at ?? FACTORY, points = [];
  let B = 1, N = 0.1, X = 0, DO = 7.6, A = 0.3;
  for (let i = 0; i <= LENGTH / STEP; i++) {
    const km = i * STEP;
    if (km === VILLAGE) B += 0.16 * q.sewage * pass;
    if (km >= FARM[0] && km < FARM[1]) N += 0.08 * q.fert * STEP / (FARM[1] - FARM[0]);
    if (km === factory) X += 0.1 * q.factory * pass;
    points.push({ km, B, N, X, DO, A });
    const food = A * N / (N + 0.5), dying = 0.02 * A;
    DO = clamp(DO + (0.03 * (FULL - DO) - 0.025 * B - 0.018 * A) * STEP, 0, 12);
    A = clamp(A + (0.18 * food * (1 - A / 10) - dying - 0.03 * X * A / (X + 2)) * STEP, 0, 10);
    N = Math.max(0, N - 0.01 * food * STEP); B = Math.max(0, B + (0.06 * dying * 10 - 0.025 * B) * STEP); X *= 1 - 0.004 * STEP;
  }
  if (cache.size > 200) cache.clear();
  cache.set(key, points); return points;
}
/** One stop of the boat: the oxygen meter and the animals in the net. Stoneflies need the cleanest water, sludge worms live almost anywhere. */
export function sample(s) {
  const p = flow(s)[Math.round(s.km / STEP)], rise = (low, high) => clamp((p.DO - low) / (high - low));
  return { ...p, stonefly: Math.round(12 * rise(5.5, 7) * Math.exp(-1.2 * p.X)), shrimp: Math.round(15 * rise(3.5, 6) * Math.exp(-0.5 * p.X)), bloodworm: Math.round((2 + 22 * (1 - rise(2.5, 6))) * rise(0, 1) * Math.exp(-0.15 * p.X)), sludge: Math.round(3 + 40 * (1 - rise(0.5, 4))), fish: Math.round(10 * rise(2.5, 6) * Math.exp(-0.4 * p.X)) };
}
