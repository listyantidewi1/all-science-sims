const RAD = Math.PI / 180;

// Typical indices for yellow light. `block` is dense flint glass; the page gives it as an unknown material.
export const INDEX = { vacuum: 1, air: 1.0003, water: 1.333, oil: 1.47, glass: 1.5, block: 1.66, diamond: 2.42 };

/** Snell's law. `out` is the angle of refraction in degrees, or null when all the light is reflected. */
export function refract({ top, bottom, angle }) {
  const n1 = INDEX[top], n2 = INDEX[bottom], sin1 = Math.sin(angle * RAD), sin2 = (n1 * sin1) / n2;
  return { n1, n2, sin1, sin2: sin2 <= 1 ? sin2 : null, out: sin2 <= 1 ? Math.asin(sin2) / RAD : null };
}
