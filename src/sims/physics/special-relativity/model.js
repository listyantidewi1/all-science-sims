export const C = 0.3, HEIGHT = 1.5, LIFE = 2.2, MUONS = 10000; // m/ns; m between the mirrors; μs, mean life of a muon at rest; muons at the start
const RUN = 1.5; // m that the rod travels before and after the gate

export function relativity({ scene, beta, rest, fall }, part = 0) {
  const gamma = 1 / Math.sqrt(1 - beta * beta), v = beta * C;
  if (scene === 'clock') {
    // On the ground, the light follows two slanting lines at the same speed c.
    const tick = 2 * HEIGHT / C * gamma, t = tick * part; return { gamma, t, ship: t / gamma, tick, x: v * t, way: v * tick, up: part < 0.5 ? 2 * part : 2 - 2 * part, done: part >= 1 };
  }
  if (scene === 'rod') {
    const length = rest / gamma, whole = beta ? (length + 2 * RUN) / v : 0, t = whole * part, front = -RUN + v * t;
    return { gamma, length, t, front, timer: beta ? Math.min(length, Math.max(0, front)) / v : 0, blocked: front > 0 && front < length, done: beta > 0 && front >= length };
  }
  const flight = beta ? fall * 1e3 / v / 1e3 : 0, t = flight * part; // μs
  return { gamma, flight, t, depth: fall * part, left: Math.exp(-t / (gamma * LIFE)), done: beta > 0 && part >= 1 };
}
