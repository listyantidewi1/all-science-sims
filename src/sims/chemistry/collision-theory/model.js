// A flat box of 16 nm × 10 nm. Lengths in nm, times in ps, energies in kJ for each mole of collisions.
export const BOX = { w: 16, h: 10 }, SIZE = 0.3, SPAN = 300, HIDDEN = 7, STEPS = 5000, EVERY = 4;
const R = 0.0083145, MASS = 30; // both particles 30 g/mol
const ENERGY = MASS / 4; // ½ × reduced mass × v², with v in nm/ps, gives kJ/mol
export const fraction = (Ea, T) => Math.exp(-Ea / (R * T));

const random = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// Browsers differ in the last digit of log and cos, and collisions magnify that. Rounding gives every device the same run.
const even = (v) => Math.round(v * 1e6) / 1e6;
let kept = '', film;
/** Moves the particles for 300 ps. Walls at temperature T send each particle back with a new speed. */
export function run({ temp, a, b, trial }) {
  const key = [temp, a, b, trial].join();
  if (key === kept) return film;
  const u = random(trial * 7919 + temp * 13 + a * 101 + b * 1009), n = a + b, dt = SPAN / STEPS, r = SIZE / 2;
  const sigma = Math.sqrt(R * temp / MASS), rush = () => even(sigma * Math.sqrt(-2 * Math.log(1 - u()))), bell = () => even(rush() * Math.cos(2 * Math.PI * u()));
  const x = new Float64Array(n), y = new Float64Array(n), vx = new Float64Array(n), vy = new Float64Array(n);
  // One particle in each cell of a 10 × 8 grid, in random order, so that none overlap at the start.
  const cells = Array.from({ length: 80 }, (_, i) => i);
  for (let i = 79; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  for (let i = 0; i < n; i++) { x[i] = (cells[i] % 10 + 0.3 + 0.4 * u()) * BOX.w / 10; y[i] = (Math.floor(cells[i] / 10) + 0.3 + 0.4 * u()) * BOX.h / 8; vx[i] = bell(); vy[i] = bell(); }
  const frames = [], hits = [];
  for (let step = 0; step <= STEPS; step++) {
    if (step % EVERY === 0) frames.push(Float32Array.from({ length: 2 * n }, (_, k) => k % 2 ? y[k >> 1] : x[k >> 1]));
    for (let i = 0; i < n; i++) {
      x[i] += vx[i] * dt; y[i] += vy[i] * dt;
      if (x[i] < r) { x[i] = r; vx[i] = rush(); vy[i] = bell(); } else if (x[i] > BOX.w - r) { x[i] = BOX.w - r; vx[i] = -rush(); vy[i] = bell(); }
      if (y[i] < r) { y[i] = r; vy[i] = rush(); vx[i] = bell(); } else if (y[i] > BOX.h - r) { y[i] = BOX.h - r; vy[i] = -rush(); vx[i] = bell(); }
    }
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const dx = x[j] - x[i], dy = y[j] - y[i], d2 = dx * dx + dy * dy;
      if (d2 >= SIZE * SIZE) continue;
      const gx = vx[j] - vx[i], gy = vy[j] - vy[i], rate = dx * gx + dy * gy;
      if (rate >= 0) continue;
      // Go back to the moment at which the two just touched.
      const g2 = gx * gx + gy * gy, back = (rate + Math.sqrt(rate * rate + g2 * (SIZE * SIZE - d2))) / g2;
      const ex = dx - gx * back, ey = dy - gy * back, s = (ex * gx + ey * gy) / (SIZE * SIZE), p = s * SIZE;
      vx[i] += s * ex; vy[i] += s * ey; vx[j] -= s * ex; vy[j] -= s * ey;
      if ((i < a) !== (j < a)) hits.push({ t: step * dt, x: (x[i] + x[j]) / 2, y: (y[i] + y[j]) / 2, e: ENERGY * p * p });
    }
  }
  kept = key; film = { frames, hits };
  return film;
}
export function collide(s, part) {
  const { frames, hits } = run(s), t = part * SPAN, Ea = s.reaction === 'x' ? HIDDEN : s.Ea;
  const past = hits.filter((k) => k.t <= t), good = past.filter((k) => k.e >= Ea);
  return { t, Ea, place: frames[Math.min(frames.length - 1, Math.round(part * STEPS / EVERY))], past, good, collisions: past.length, reactions: good.length, done: part === 1 };
}
