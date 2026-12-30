export const HEIGHT = 12, SECONDS = 12; // m, s
export const GRAVITY = { earth: 9.8, mars: 3.7, moon: 1.6 }; // N/kg
/** Half-widths of the two sides at the top of the ramp (m). */
export const SIDES = { bowl: [9, 9], gentle: [9, 20] };

const half = (x, shape) => SIDES[shape][x < 0 ? 0 : 1];
/** Height of the ramp, its steepness and how fast the steepness changes at the horizontal place x (m). */
export const ramp = (x, shape) => { const a = half(x, shape); return [HEIGHT * (x / a) ** 2, 2 * HEIGHT * x / a ** 2, 2 * HEIGHT / a ** 2]; };
export const leftPlace = (height, shape) => -SIDES[shape][0] * Math.sqrt(height / HEIGHT);

const DT = 0.004;
/** The ride from the forces: gravity along the ramp, and friction mu × the push of the ramp, which is larger in a curve. Mass drops out. */
export function ride({ start, gate, mu, planet, shape }) {
  const g = GRAVITY[planet], out = [];
  const pull = (x) => { const [, m, c] = ramp(x, shape), k = Math.hypot(1, m); return { a: -g * m / k, cos: 1 / k, bend: c / k ** 3 }; };
  let x = leftPlace(start, shape), v = 0, lost = 0, still = false, gateSpeed = null, gateTime = null, turn = null, turnTime = null;
  for (let i = 0; i <= SECONDS / DT; i++) {
    out.push([x, v, lost]);
    if (still) continue;
    const way = v ? Math.sign(v) : Math.sign(pull(x).a);
    const rub = (p, pv) => mu * (g * p.cos + pv * pv * p.bend);
    const go = (px, pv) => { const p = pull(px); return [pv * p.cos, p.a - way * rub(p, pv), rub(p, pv) * Math.abs(pv)]; };
    if (!v && Math.abs(pull(x).a) <= rub(pull(x), 0)) { still = true; continue; }
    const k1 = go(x, v), k2 = go(x + k1[0] * DT / 2, v + k1[1] * DT / 2), k3 = go(x + k2[0] * DT / 2, v + k2[1] * DT / 2), k4 = go(x + k3[0] * DT, v + k3[1] * DT);
    const add = (n) => (k1[n] + 2 * k2[n] + 2 * k3[n] + k4[n]) * DT / 6, next = v + add(1), place = x + add(0);
    if (v && next * v < 0) { // it turns round here
      if (turn === null && x > 0) { turn = ramp(x, shape)[0]; turnTime = i * DT; }
      v = 0; continue;
    }
    const line = leftPlace(gate, shape);
    if (gateSpeed === null && gate < start && x < line + 1e-12 && place >= line) { const part = (line - x) / (place - x); gateSpeed = v + (next - v) * part; gateTime = (i + part) * DT; }
    x = place; v = next; lost += add(2);
  }
  return { out, gateSpeed, gateTime, turn, turnTime };
}

let last = '', kept = null;
/** What the skater does at `part` (0 to 1) of 12 seconds. Energies in J; `gate` and `turn` stay empty until they have happened. */
export function skater({ start, gate, mass, mu, planet, shape }, part = 0) {
  const key = [start, gate, mu, planet, shape].join();
  if (key !== last) { kept = ride({ start, gate, mu, planet, shape }); last = key; }
  const t = part * SECONDS, [x, v, lost] = kept.out[Math.round(t / DT)], [height, slope] = ramp(x, shape), g = GRAVITY[planet];
  return {
    t, x, height, slope, direction: v < 0 ? -1 : 1, speed: Math.abs(v), kinetic: mass * v * v / 2, potential: mass * g * height, thermal: mass * lost, total: mass * g * start,
    gate: kept.gateTime !== null && kept.gateTime <= t ? kept.gateSpeed : null, turn: kept.turnTime !== null && kept.turnTime <= t ? kept.turn : null,
  };
}
