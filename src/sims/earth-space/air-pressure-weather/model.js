// A weather map 1500 km wide and 1000 km high. Pressure in hPa, distances in km, wind in km/h.
export const WIDE = 1500, HIGH = 1000, MEAN = 1013, SIZE = 220;
// Hidden lows: place of the centre, depth in hPa and latitude in degrees.
export const HIDDEN = { one: { x: 950, y: 600, deep: 16, lat: 45 }, two: { x: 450, y: 350, deep: 22, lat: -40 }, three: { x: 700, y: 750, deep: 8, lat: 5 } };
export function chart(s) {
  if (s.part === 'hidden') { const q = HIDDEN[s.storm]; return { lat: q.lat, centres: [{ x: q.x, y: q.y, by: -q.deep }] }; }
  return { lat: s.lat, centres: [{ x: WIDE / 2 - s.gap / 2, y: HIGH / 2, by: s.high }, { x: WIDE / 2 + s.gap / 2, y: HIGH / 2, by: -s.low }] };
}
const bump = (c, x, y) => c.by * Math.exp(-((x - c.x) ** 2 + (y - c.y) ** 2) / (2 * SIZE ** 2));
export const pressure = (map, x, y) => map.centres.reduce((sum, c) => sum + bump(c, x, y), MEAN);
// Steady wind near the ground: the push of the pressure difference, the Earth's rotation and friction (drag grows with speed squared) cancel.
const AIR = 1.2, DRAG = 3e-6, SPIN = 1.4584e-4;
export function wind(map, x, y) {
  const push = map.centres.reduce(([u, v], c) => { const b = bump(c, x, y) / SIZE ** 2 / 10 / AIR; return [u + b * (x - c.x), v + b * (y - c.y)]; }, [0, 0]);  // m/s²
  const force = Math.hypot(...push); if (force < 1e-9) return { u: 0, v: 0, speed: 0 };
  const f = SPIN * Math.sin(map.lat * Math.PI / 180), w = (Math.sqrt(f ** 4 + 4 * DRAG ** 2 * force ** 2) - f * f) / (2 * DRAG ** 2), speed = Math.sqrt(w);
  // The wind is turned from the direction of the push: to the right in the north, to the left in the south.
  const along = DRAG * w / force, aside = f * speed / force;
  return { u: 3.6 * speed * (push[0] * along + push[1] * aside) / force, v: 3.6 * speed * (push[1] * along - push[0] * aside) / force, speed: 3.6 * speed };
}
// Air that flows together near the ground must rise: positive values, in millionths per second.
export function rising(map, x, y) { const e = 40, a = wind(map, x + e, y), b = wind(map, x - e, y), c = wind(map, x, y + e), d = wind(map, x, y - e); return -(a.u - b.u + c.v - d.v) / 3.6 / (2 * e * 1000) * 1e6; }
export function weather(s) {
  const map = chart(s), here = wind(map, s.x, s.y), from = here.speed ? (Math.atan2(-here.u, -here.v) * 180 / Math.PI + 360) % 360 : null;
  return { map, p: pressure(map, s.x, s.y), ...here, from, up: rising(map, s.x, s.y) };
}
