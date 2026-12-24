/**
 * Where the Sun stands for a place on the Earth, for any day and any tilt of the axis. No picture in here.
 *
 * `t` counts days from 1 January 2025, 00:00 Universal Time. The position of the Sun follows the short formulas of the
 * Astronomical Almanac (good to about 0.01°), with one simplification: one lap takes exactly 365¼ days.
 *
 * Directions are given in the plane of the orbit: X points to where the Sun is seen on the day in March when day and
 * night are equally long, Z points north, at right angles to the plane.
 */
const LAP = 365.25, DEG = Math.PI / 180;

/** The Sun as seen from the Earth: `lon` in degrees along the orbit, `dist` in million km. */
export function sunAt(t) {
  const turn = (360 * t) / LAP, g = (357.537 + turn) * DEG;
  const lon = 280.899 + turn + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g);
  return { lon: ((lon % 360) + 360) % 360, dist: 149.598 * (1.00014 - 0.01671 * Math.cos(g) - 0.00014 * Math.cos(2 * g)) };
}

export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Unit vectors for a day: s to the Sun, a along the axis to the north, p and q in the plane of the equator. `dec`: the latitude where the Sun is overhead. */
export function frame(lon, tilt) {
  const l = lon * DEG, e = tilt * DEG;
  const s = [Math.cos(l), Math.sin(l), 0], a = [0, Math.sin(e), Math.cos(e)], p = [1, 0, 0], q = [0, Math.cos(e), -Math.sin(e)];
  return { s, a, p, q, dec: Math.asin(dot(s, a)) / DEG, ra: Math.atan2(dot(s, q), dot(s, p)) / DEG };
}

// The upper edge of the Sun is seen when its middle is still 0.83° below the horizon: the Sun is a disc and air bends light.
const LOW = -0.833 * DEG;
/** Hours from sunrise to sunset. */
export function daylight(lat, dec) {
  const f = lat * DEG, d = dec * DEG, c = (Math.sin(LOW) - Math.sin(f) * Math.sin(d)) / (Math.cos(f) * Math.cos(d));
  return c >= 1 ? 0 : c <= -1 ? 24 : (Math.acos(c) / Math.PI) * 24;
}
/** Height of the Sun above the horizon at noon, in degrees. */
export const noonHeight = (lat, dec) => 90 - Math.abs(lat - dec);
/** The Sun in the sky, as [east, north, up]; `h`: hours after noon. */
export function sky(lat, dec, h) {
  const f = lat * DEG, d = dec * DEG, H = h * 15 * DEG;
  return [-Math.cos(d) * Math.sin(H), Math.cos(f) * Math.sin(d) - Math.sin(f) * Math.cos(d) * Math.cos(H), Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H)];
}
/** Area of flat ground that a sunbeam of 1 m² lights when the Sun stands `h` degrees high. */
export const spread = (h) => 1 / Math.sin(h * DEG);
