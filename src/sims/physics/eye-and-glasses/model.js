// The whole eye is one thin lens in air. Relaxed, it focuses a very distant object 24 mm behind it. Glasses are a second thin
// lens 12 mm in front of the eye lens. Paraxial rays in millimetres, powers in dioptres.
export const RELAXED = 1000 / 24, VERTEX = 12, PUPIL = 3; // D, mm, mm (height of the outer ray at the eye lens)
export const MUSCLE = { off: 0, young: 8, old: 1 }; // the most power the eye can add, D

/** Outer ray from a point on the axis `u` mm away. Returns ray heights and slopes, the image distance `v` and the width of the light patch on the retina (mm). */
export function traceEye(u, glasses, added, length) {
  const uG = Math.max(1, u - VERTEX), k = 1 + VERTEX / uG - (VERTEX * glasses) / 1000, hG = PUPIL / k;
  const s0 = hG / uG, s1 = s0 - (hG * glasses) / 1000, s2 = s1 - (PUPIL * (RELAXED + added)) / 1000;
  return { hG, hE: PUPIL, s0, s1, s2, v: -PUPIL / s2, blur: 2 * Math.abs(PUPIL + s2 * length) };
}

/** Power (D) that a relaxed eye would have to add for a sharp image. Negative: the eye is already too strong. */
export function powerNeeded(u, glasses, length) {
  const uG = Math.max(1, u - VERTEX), k = 1 + VERTEX / uG - (VERTEX * glasses) / 1000;
  return 1000 * (1 / uG - glasses / 1000) / k + 1000 / length - RELAXED;
}

/** The eye uses its focus muscles as far as it can and as far as it helps. `far` is the base-10 logarithm of the distance in cm. */
export function eye({ far, length, glasses, focus }) {
  const u = 10 * 10 ** far, added = Math.max(0, Math.min(MUSCLE[focus], powerNeeded(u, glasses, length)));
  return { u, added, ...traceEye(u, glasses, added, length) };
}
export const SHARP = 0.03; // mm, a patch that cannot be told from a point here
