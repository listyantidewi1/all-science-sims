// The equilibrium tide of an Earth covered with water, seen from a coast on the equator, and tides of two real ports.
const EARTH = 6.371e6, moonPull = 0.0123, sunPull = 332946;
const rise = (mass, distance) => 1.5 * mass * EARTH * (EARTH / distance) ** 3 * 100;   // difference between high and low water (cm)
export const MOON = rise(moonPull, 3.844e8), SUN = rise(sunPull, 1.496e11), MONTH = 29.53, SECRET = 80;
// Measured amplitudes in cm. Bagansiapiapi: M2 and S2 with their measured lag (doi of the table: PMC7479358). Tanjung Priok: means of 1984 to 2004.
export const PORTS = { siapi: { m2: 138.66, s2: 76.99, k1: 26.49, o1: 6.76, lag: 36.4 }, priok: { m2: 10, s2: 5, k1: 34, o1: 21, lag: 0 } };
const turn = Math.PI / 180;
// Hour angles of Sun and Moon (degrees) at hour `t`; the film starts at midnight.
export const angles = (age, t) => { const sun = 15 * (t - 12); return { sun, moon: sun - 360 * (age + t / 24) / MONTH }; };
export function level(s, t) {
  const { sun, moon } = angles(s.age, t);
  if (s.place === 'ideal') {
    const far = s.moon === 'x' ? SECRET : s.far;
    return (s.pull === 'sun' ? 0 : MOON / 2 * (100 / far) ** 3 * Math.cos(2 * moon * turn)) + (s.pull === 'moon' ? 0 : SUN / 2 * Math.cos(2 * sun * turn));
  }
  const q = PORTS[s.place], days = s.age + t / 24;                 // K1 and O1 are in step at new Moon, as in June and December
  return q.m2 * Math.cos(2 * moon * turn) + q.s2 * Math.cos((2 * sun - q.lag) * turn) + q.k1 * Math.cos((sun + 360 / 365.24 * days) * turn) + q.o1 * Math.cos((2 * moon - sun - 360 / 365.24 * days) * turn);
}
export const LONG = { days: 48, month: 720 };
export function tide(s, fraction) {
  const hours = LONG[s.view], t = hours * fraction, step = hours / 720;
  const path = Array.from({ length: 721 }, (_, i) => [i * step, level(s, i * step)]);
  return { hours, t, now: level(s, t), age: (s.age + t / 24) % MONTH, ...angles(s.age, t), path, most: s.place === 'siapi' ? 260 : s.place === 'priok' ? 80 : Math.max(50, ...path.map((p) => Math.abs(p[1]) * 1.1)) };
}
