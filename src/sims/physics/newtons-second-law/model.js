// One-dimensional cart. The simplified model uses equal static and kinetic coefficients.
export const TRACK = 12;
export const TICK = 0.1;
export const MU = 0.2;

export function forces({ F, m, friction }, v) {
  const limit = friction ? MU * m * 9.8 : 0;
  const f = v > 0 ? limit : Math.min(F, limit);
  return { f, limit, net: F - f, a: (F - f) / m };
}

// Integrate exactly to a stop or to the end of the track, whichever comes first.
// The track ends the observation. It does not imply a collision.
export function advance(x, v, a, dt) {
  const moving = a < 0 ? Math.min(dt, -v / a) : dt;
  const dx = moving * (v + a * moving / 2);
  if (dx >= TRACK - x) {
    const endV = Math.sqrt(Math.max(0, v * v + 2 * a * (TRACK - x)));
    return { x: TRACK, v: endV, elapsed: 2 * (TRACK - x) / (v + endV), done: true };
  }
  return { x: x + dx, v: a < 0 && moving >= -v / a ? 0 : v + a * dt, elapsed: dt, done: false };
}

// Center on the sample means so a long delay before the push does not spoil precision.
export function slope(samples) {
  if (samples.length < 4) return null;
  const meanT = samples.reduce((sum, s) => sum + s.t, 0) / samples.length;
  const meanV = samples.reduce((sum, s) => sum + s.v, 0) / samples.length;
  let covariance = 0, variance = 0;
  for (const {t, v} of samples) {
    covariance += (t - meanT) * (v - meanV);
    variance += (t - meanT) ** 2;
  }
  return variance ? covariance / variance : null;
}
