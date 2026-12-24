/**
 * The shadows of the Moon and the Earth, in kilometres.
 *
 * Frame: the Earth in the middle, x away from the Sun, y north (at right angles to the Earth's path), z towards somebody
 * who looks from the side with the Sun on the left. At new Moon the Moon stands at x = -distance, at full Moon at +distance.
 *
 * The Sun is a ball, so behind the Moon or the Earth there are two cones: `umbra` is where the whole Sun is hidden (its
 * radius becomes negative behind the tip: there a ring of the Sun stays visible), `penumbra` where a part of it is hidden.
 */
export const SUN = 695700, EARTH = 6371, MOON = 1737.4, SUN_FAR = 149.6e6;
const SHADE = 6378 * 1.01; // the air makes the shadow of the Earth about 1% wider
const TILT = 5.145, OBLIQUE = 23.44, RAD = Math.PI / 180;

const cone = (r, sunFar) => (t) => ({ umbra: r - (t * (SUN - r)) / sunFar, penumbra: r + (t * (SUN + r)) / sunFar });
/** Radii of the Moon's shadow, t km behind the Moon. */
export const moonShadow = (distance, sunFar = SUN_FAR) => cone(MOON, sunFar - distance);
/** Radii of the Earth's shadow, t km behind the Earth. */
export const earthShadow = (sunFar = SUN_FAR) => cone(SHADE, sunFar);
/** How far the full shadow of the Moon reaches. */
export const umbraLength = (distance, sunFar = SUN_FAR) => (MOON * (sunFar - distance)) / (SUN - MOON);
/** The highest that the tilted path can lead above or below the line. */
export const highest = (distance) => distance * Math.sin(TILT * RAD);
/** Speed of the Moon across the line (km/h): nearer means faster. The line itself follows the Sun, 0.041° in an hour. */
export const speed = (distance) => (0.549 * (384400 / distance) ** 2 - 0.041) * RAD * distance;

/** The part of circle a that lies under circle b (0 to 1); s: distance of the two middles. */
export function covered(a, b, s) {
  if (s >= a + b) return 0;
  if (s <= Math.abs(a - b)) return b >= a ? 1 : (b / a) ** 2;
  const p = Math.acos((s * s + a * a - b * b) / (2 * s * a)), q = Math.acos((s * s + b * b - a * a) / (2 * s * b));
  return (a * a * (p - Math.sin(2 * p) / 2) + b * b * (q - Math.sin(2 * q) / 2)) / (Math.PI * a * a);
}
/** The part of the Sun that is hidden at this distance from the middle of a shadow with these radii. */
export const hidden = ({ umbra, penumbra }, off) => covered((penumbra - umbra) / 2, (penumbra + umbra) / 2, off);

/** What kind of eclipse people see at the best place and time. */
export function kindOf(side, height, distance, sunFar = SUN_FAR) {
  const h = Math.abs(height);
  if (side === 'new') {
    const onEarth = h < EARTH, t = distance - (onEarth ? Math.sqrt(EARTH ** 2 - h * h) : 0), off = onEarth ? 0 : h - EARTH;
    const { umbra, penumbra } = moonShadow(distance, sunFar)(t);
    if (off < Math.abs(umbra)) return umbra > 0 ? 'total' : 'ring';
    return off < penumbra ? 'partial' : 'none';
  }
  const { umbra, penumbra } = earthShadow(sunFar)(distance);
  return h + MOON <= umbra ? 'total' : h - MOON < umbra ? 'partial' : h - MOON < penumbra ? 'faint' : 'none';
}

// ---- The place of the Sun and the turning Earth on a date
const days = (iso) => (Date.parse(`${iso}Z`) - Date.UTC(2000, 0, 1, 12)) / 86400000;
export function sunOn(iso) {
  const n = days(iso), g = (357.529 + 0.98560028 * n) * RAD, q = 280.459 + 0.98564736 * n;
  const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const right = Math.atan2(Math.cos(OBLIQUE * RAD) * Math.sin(L), Math.cos(L)) / RAD;
  const early = ((((q - right + 180) % 360) + 360) % 360) - 180; // equation of time, in degrees
  const hours = (days(iso) + 0.5) * 24;
  return { longitude: L, noon: wrap(-15 * (hours % 24) + 180 - early), far: SUN_FAR * (1.00014 - 0.01671 * Math.cos(g) - 0.00014 * Math.cos(2 * g)) };
}
const wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180;

/** Directions of the Earth in the frame: `pole` (North Pole), `noon` (Equator below the Sun), `east`; and the longitude at noon. */
export function earthAt({ longitude, noon }) {
  const s = Math.sin(OBLIQUE * RAD), c = Math.cos(OBLIQUE * RAD);
  const pole = [-s * Math.sin(longitude), c, s * Math.cos(longitude)];
  const len = Math.hypot(pole[1], pole[2]) || 1;
  const m = [-len, (pole[0] * pole[1]) / len, (pole[0] * pole[2]) / len];
  return { pole, m, east: cross(pole, m), noon };
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export function latLon(p, earth, later = 0) {
  const r = Math.hypot(...p);
  return { lat: Math.asin(dot(p, earth.pole) / r) / RAD, lon: wrap(earth.noon - 15 * later + Math.atan2(dot(p, earth.east), dot(p, earth.m)) / RAD) };
}
/** Where a place stands `later` hours after: the Earth turns by 15 degrees in an hour. */
export function turned(p, earth, later) {
  const a = 15 * later * RAD, c = Math.cos(a), s = Math.sin(a), k = earth.pole, q = cross(k, p), d = dot(k, p) * (1 - c);
  return p.map((v, i) => v * c + q[i] * s + k[i] * d);
}

/**
 * Where the shadow axis (new Moon) or the Moon itself (full Moon) stands `later` hours after it is closest to the line:
 * [y, z]. `slope`: angle between the path of the Moon and the path of the Sun, about 5 degrees near the crossing.
 */
export function offLine(side, height, distance, later = 0, slope = 0) {
  const way = side === 'new' ? 1 : -1, gone = speed(distance) * later, c = Math.cos(slope), s = Math.sin(slope);
  return [height * c + gone * s, way * (gone * c - height * s)];
}
/** The Moon in the frame: seen from the Sun it stands exactly in front of the middle of its shadow. */
export function moonAt(side, distance, [y, z], sunFar = SUN_FAR) {
  const k = side === 'new' ? 1 - distance / sunFar : 1;
  return [side === 'new' ? -distance : distance, y * k, z * k];
}
/** The place on Earth nearest to the middle of the shadow, or `away` km from it, measured on the ground towards the middle of the disc. */
export function placeAt([y, z], away = 0) {
  const off = Math.hypot(y, z), a = Math.asin(Math.min(1, off / EARTH)) - away / EARTH, k = off ? (EARTH * Math.sin(a)) / off : 0;
  return [-EARTH * Math.cos(a), off ? y * k : EARTH * Math.sin(a), z * k];
}

/** The Sun and the Moon in the sky of somebody at p: sizes and distance as angles (radians), right and up as in a picture with north up. */
export function sky(p, moon, sunFar = SUN_FAR) {
  const M = moon.map((v, i) => v - p[i]), S = [-sunFar - p[0], -p[1], -p[2]], m = Math.hypot(...M), s = Math.hypot(...S);
  const x = -(M[2] / m - S[2] / s), y = M[1] / m - S[1] / s, a = Math.asin(SUN / s), b = Math.asin(MOON / m), apart = Math.hypot(x, y);
  const up = -dot(p, [1, 0, 0]) / Math.hypot(...p); // height of the Sun as a sine
  return { sun: a, moon: b, x, y, apart, up, cover: covered(a, b, apart), kind: apart >= a + b ? 'none' : apart <= Math.abs(a - b) ? (b >= a ? 'total' : 'ring') : 'partial' };
}
