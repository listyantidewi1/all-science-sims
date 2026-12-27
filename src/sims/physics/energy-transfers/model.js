export const G = 9.8, LENGTH = 100, END = 45, DIPS = [5, 0], SECONDS = 30; // N/kg, metres, height of the far end, heights of the two dips

const wave = (a, b, u) => a + (b - a) * (1 - Math.cos(Math.PI * u)) / 2;
/** Height of the track and its steepness at the horizontal place x (m). */
export function track(x, { start, hill }) {
  const i = Math.min(3, Math.floor(x / 25)), u = x / 25 - i, q = Math.PI / 25;
  if (i === 0) return [start + (DIPS[0] - start) * Math.sin(Math.PI * u / 2), (DIPS[0] - start) * Math.cos(Math.PI * u / 2) * q / 2];
  if (i === 3) return [DIPS[1] + (END - DIPS[1]) * (1 - Math.cos(Math.PI * u / 2)), (END - DIPS[1]) * Math.sin(Math.PI * u / 2) * q / 2];
  const [a, b] = i === 1 ? [DIPS[0], hill] : [hill, DIPS[1]];
  return [wave(a, b, u), (b - a) * Math.sin(Math.PI * u) * q / 2];
}

const DT = 0.005;
/** The whole ride, step by step. The friction force is mu × weight all along the track, so mass drops out. Returns place, speed and path. */
export function ride({ start, hill, mu }) {
  const s = { start, hill }, out = [], drag = mu * G;
  const pull = (x) => { const m = track(x, s)[1]; return [-G * m / Math.hypot(1, m), 1 / Math.hypot(1, m)]; };
  let x = 0, v = 0, path = 0, still = false;
  for (let i = 0; i <= SECONDS / DT; i++) {
    out.push([x, v, path]);
    if (still) continue;
    const way = v ? Math.sign(v) : Math.sign(pull(x)[0]);
    const go = (px, pv) => { const [a, c] = pull(Math.min(LENGTH, Math.max(0, px))); return [pv * c, a - way * drag]; };
    const [x1, v1] = go(x, v), [x2, v2] = go(x + x1 * DT / 2, v + v1 * DT / 2), [x3, v3] = go(x + x2 * DT / 2, v + v2 * DT / 2), [x4, v4] = go(x + x3 * DT, v + v3 * DT);
    const next = v + (v1 + 2 * v2 + 2 * v3 + v4) * DT / 6;
    if (v && next * v < 0) { v = 0; if (Math.abs(pull(x)[0]) <= drag) still = true; continue; } // it turns round, or friction holds it
    if (!v && Math.abs(pull(x)[0]) <= drag) { still = true; continue; }
    path += Math.abs(v + next) / 2 * DT; v = next;
    x += (x1 + 2 * x2 + 2 * x3 + x4) * DT / 6;
    if (x < 0) { x = 0; v = 0; }
  }
  return out;
}

let last = '', kept = null;
/** State of the ride at `part` (0 to 1) of 30 seconds. Energies in J. */
export function cart({ start, hill, mass, mu }, part = 0) {
  const key = [start, hill, mu].join();
  if (key !== last) { kept = ride({ start, hill, mu }); last = key; }
  const [x, v, path] = kept[Math.round(part * SECONDS / DT)], height = track(x, { start, hill })[0];
  return { t: part * SECONDS, x, height, speed: Math.abs(v), path, kinetic: mass * v * v / 2, potential: mass * G * height, thermal: mu * mass * G * path, total: mass * G * start };
}
