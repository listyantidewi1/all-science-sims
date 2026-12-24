/**
 * Where the Earth stands on its way around the Sun, and what follows from it. No picture in here.
 *
 * `t` counts days from 1 January 2025, 00:00 Universal Time. The formulas are the short ones of the Astronomical Almanac
 * (good to about 0.01°), with one simplification: one lap takes exactly 365¼ days.
 *
 * Directions are given in the plane of the orbit: X points to where the Sun is seen on the day in March when day and
 * night are equally long, Z points north, at right angles to the plane.
 */
export const LAP = 365.25;
export const TILT = 23.44;
const DEG = Math.PI / 180;

/** The Sun as seen from the Earth: `lon` in degrees along the orbit, `dist` in million km. */
export function sunAt(t) {
  const turn = (360 * t) / LAP, g = (357.537 + turn) * DEG;
  const lon = 280.899 + turn + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g);
  return { lon: ((lon % 360) + 360) % 360, dist: 149.598 * (1.00014 - 0.01671 * Math.cos(g) - 0.00014 * Math.cos(2 * g)) };
}

/** Unit vectors for a day: s to the Sun, a along the axis to the north, and p and q in the plane of the equator. */
export function frame(lon, tilt) {
  const l = lon * DEG, e = tilt * DEG;
  const s = [Math.cos(l), Math.sin(l), 0], a = [0, Math.sin(e), Math.cos(e)], p = [1, 0, 0], q = [0, Math.cos(e), -Math.sin(e)];
  return { s, a, p, q, dec: Math.asin(dot(s, a)) / DEG, ra: Math.atan2(dot(s, q), dot(s, p)) / DEG };
}
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** The longitude that has noon, by the hour of Universal Time. */
export const noonAt = (t) => -15 * ((t - Math.floor(t)) * 24 - 12);

// The upper edge of the Sun is seen when its middle is still 0.83° below the horizon: the Sun is a disc and air bends light.
const LOW = -0.833 * DEG;
/** Hours from sunrise to sunset. */
export function daylight(lat, dec) {
  const f = lat * DEG, d = dec * DEG, c = (Math.sin(LOW) - Math.sin(f) * Math.sin(d)) / (Math.cos(f) * Math.cos(d));
  return c >= 1 ? 0 : c <= -1 ? 24 : (Math.acos(c) / DEG / 180) * 24;
}
export function isDay(lat, lon, t, dec) {
  const f = lat * DEG, d = dec * DEG, h = (lon - noonAt(t)) * DEG;
  return Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(h) > Math.sin(LOW);
}
