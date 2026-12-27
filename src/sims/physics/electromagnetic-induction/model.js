export const AREA = Math.PI * 0.025 ** 2, REACH = 0.06, FROM = 0.24, CLIP = 2.5; // m², m, m, s

/** Magnetic flux (Wb) through one turn when the middle of the magnet is x metres from the middle of the coil. */
export const flux = (x, B) => B * AREA / (1 + (x / REACH) ** 2) ** 1.5;
const slope = (x, B) => -3 * B * AREA * (x / REACH ** 2) / (1 + (x / REACH) ** 2) ** 2.5;

/** Place (m) and velocity (m/s) of the magnet t seconds after the start. */
export function motion(t, { speed, path }) {
  const half = FROM / speed;
  if (t <= half) return [-FROM + speed * t, speed];
  if (path === 'hold') return [0, 0];
  if (t >= 2 * half) return [path === 'through' ? FROM : -FROM, 0];
  return path === 'through' ? [speed * (t - half), speed] : [-speed * (t - half), -speed];
}

/** Voltage (V) of the coil. The flux counts as positive when the field points to the right, as with the north pole in front. */
export const voltage = (t, s) => { const [x, v] = motion(t, s); return -s.turns * (s.front === 'north' ? 1 : -1) * slope(x, s.B) * v; };

/** Everything at `part` (0 to 1) of 2.5 seconds. `kicks` are the largest voltages so far, one for each half of the movement. */
export function induction(s, part = 0) {
  const t = part * CLIP, [x, v] = motion(t, s), half = FROM / s.speed, near = REACH / 2 / s.speed;
  const kick = (from, peak) => t <= from ? null : voltage(Math.min(t, peak), s);
  const kicks = [kick(0, half - near), s.path === 'hold' ? null : kick(half, half + near)];
  return { t, x, v, emf: voltage(t, s), flux: (s.front === 'north' ? 1 : -1) * flux(x, s.B), kicks, gap: s.path !== 'hold' && t >= half + near ? 2 * near : null };
}
