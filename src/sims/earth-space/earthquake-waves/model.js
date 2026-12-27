// Direct waves through the upper crust with the speeds of the iasp91 Earth model for depths of 0 to 20 km (km/s).
export const P = 5.8, S = 3.36, WIDE = 240, HIGH = 160, SECONDS = 70;
// Places in km from the left and lower edge of the map.
export const STATIONS = { a: [40, 120], b: [200, 130], c: [120, 30] };
// Clocks run already when a mystery quake starts, so its beginning (`late`, in s) is not known to the pupil.
export const HIDDEN = { one: { x: 90, y: 80, depth: 10, late: 7 }, two: { x: 170, y: 60, depth: 5, late: 12 }, three: { x: 130, y: 90, depth: 60, late: 4 } };
export function quake(s, fraction) {
  const own = s.quake === 'own', { x, y, depth, late } = own ? { x: s.x, y: s.y, depth: s.depth, late: 0 } : HIDDEN[s.quake];
  const arrivals = Object.fromEntries(Object.entries(STATIONS).map(([k, [u, v]]) => { const map = Math.hypot(x - u, y - v), path = Math.hypot(map, depth); return [k, { map, path, p: late + path / P, s: late + path / S }]; }));
  return { own, x, y, depth, late, now: SECONDS * fraction, arrivals, at: arrivals[s.station], gap: s.ts - s.tp };
}
// Ground motion of a sketched seismogram: a small P wave train, then a larger S wave train, each dying away.
export function shake({ p, s }, t) {
  const train = (start, size, slow, beat) => (t < start ? 0 : size * Math.exp(-(t - start) / slow) * Math.sin(beat * (t - start)));
  return 0.03 * Math.sin(7.3 * t) * Math.cos(3.1 * t) + train(p, 0.38, 5, 6.5) + train(s, 1, 7, 4.2);
}
