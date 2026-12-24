// The arithmetic of two steady beats in one round. The small drum plays n beats, the big drum m beats, both evenly spread
// and both starting at 0. Everything is counted in whole small steps, so "together" is exact and never a matter of rounding.
export const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export const lcm = (a, b) => (a * b) / gcd(a, b);

/** The places of one round where something sounds: [{ step, a, b }], a and b = number of the beat (from 1), or 0 for silence. */
export function moments(n, m) {
  const L = lcm(n, m), list = [];
  for (let step = 0; step < L; step++) {
    const a = step % (L / n) === 0 ? step / (L / n) + 1 : 0, b = step % (L / m) === 0 ? step / (L / m) + 1 : 0;
    if (a || b) list.push({ step, a, b });
  }
  return list;
}

/** One round in seconds: the tempo counts the beats of the small drum. */
export const roundTime = (n, bpm) => (n * 60) / bpm;

/** How far a tap at time t (s) is from the nearest beat, when beats come every `gap` seconds from t0 on. Below 0: too early. */
export function tapError(t, t0, gap) {
  const k = Math.max(0, Math.round((t - t0) / gap));
  return t - (t0 + k * gap);
}
