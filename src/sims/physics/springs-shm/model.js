// A mass on an ideal spring with a drag force -b·v, let go from rest at distance A below the resting point.
// Position and speed are the exact solution of m·x″ = -k·x - b·x′; x is counted downwards.
export function motion({ m, k, b, A }, t) {
  const g = b / (2 * m), d = k / m - g * g;
  if (Math.abs(d) < 1e-9) {
    const e = Math.exp(-g * t);
    return { x: A * (1 + g * t) * e, v: -A * g * g * t * e };
  }
  if (d > 0) {
    const w = Math.sqrt(d), e = A * Math.exp(-g * t);
    return { x: e * (Math.cos(w * t) + (g / w) * Math.sin(w * t)), v: -e * (k / m / w) * Math.sin(w * t) };
  }
  const q = Math.sqrt(-d), slow = -g + q, fast = -g - q;
  return {
    x: (A * (slow * Math.exp(fast * t) - fast * Math.exp(slow * t))) / (2 * q),
    v: (A * slow * fast * (Math.exp(fast * t) - Math.exp(slow * t))) / (2 * q),
  };
}

/** The run lasts six swings of the same mass and spring without damping. */
export const runTime = ({ m, k }) => 12 * Math.PI * Math.sqrt(m / k);

/** What a stopwatch and a ruler give after the part `f` (0 to 1) of the run. */
export function spring(s, f) {
  const time = f * runTime(s), d = s.k / s.m - (s.b / (2 * s.m)) ** 2;
  const period = d > 1e-9 ? (2 * Math.PI) / Math.sqrt(d) : null; // null: it creeps back without swinging
  const swings = period ? Math.floor(time / period + 1e-9) : 0;
  return {
    time, ...motion(s, time), period, swings,
    clock: swings ? swings * period : null,             // when the last full swing was completed
    reach: swings ? motion(s, swings * period).x : null, // how far below the resting point it then was
  };
}
