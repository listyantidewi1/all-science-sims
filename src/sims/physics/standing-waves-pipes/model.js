export const SOUND = { air: 343, unknown: 268 }; // m/s at 20 °C; the unknown gas is carbon dioxide
const LOSS = 0.08; // a wave loses 8% of its height on one trip through the pipe or along the string

/** Complex sine and cosine of a − ib. */
const sine = (a, b) => [Math.sin(a) * Math.cosh(b), -Math.cos(a) * Math.sinh(b)], cosine = (a, b) => [Math.cos(a) * Math.cosh(b), Math.sin(a) * Math.sinh(b)];
const divide = ([a, b], [c, d]) => { const n = c * c + d * d; return [(a * c + b * d) / n, (b * c - a * d) / n]; };

/** A pipe or string of length L that is driven at x = 0 with frequency f. The wave runs to the far end, comes back, and adds to itself. */
export function standing({ system, gas, length, f, tension, mu }) {
  const v = system === 'string' ? Math.sqrt(tension / (mu / 1000)) : SOUND[gas], k = 2 * Math.PI * f / v, closed = system === 'open-closed';
  const base = (closed ? cosine : sine)(k * length, LOSS), top = Math.sinh(LOSS);
  const wave = (fn) => (x) => divide(fn(k * (length - x), LOSS * (1 - x / length)), base).map((n) => n * top);
  // The pressure is zero at an open end and largest at a closed end. The air moves most where the pressure changes least.
  const pressure = wave(closed ? cosine : sine), motion = system === 'string' ? pressure : wave(closed ? sine : cosine);
  return { v, strength: top / Math.hypot(...base), pressure, motion };
}
