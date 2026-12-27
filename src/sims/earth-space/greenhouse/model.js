// Energy balance with one layer of air that lets sunlight through and absorbs a share of the infrared.
export const SUN = 1361, SECRET = 800, YEARS = 20;
const SIGMA = 5.670374e-8, ZERO = 273.15, SEA = 70 * 1025 * 3990 / 3.156e7;            // W per m² that warms the upper 70 m of the sea by 1 °C in a year
// The share absorbed is set so that air with 280 ppm gives 15 °C and each doubling, with water vapour and clouds, 3 °C more.
const SHARE = SUN / 4 * 0.7;
export const absorbed = (co2) => 2 * (1 - SHARE / (SIGMA * (ZERO + 15 + 3 * Math.log2(co2 / 280)) ** 4));
export function flows(s, T) {
  const share = s.air === 'none' ? 0 : absorbed(s.air === 'x' ? SECRET : s.co2), sun = SUN / 4 * s.sun / 100, back = sun * s.bright / 100, up = SIGMA * (T + ZERO) ** 4;
  return { share, sun, back, taken: sun - back, up, down: share * up / 2, space: (1 - share / 2) * up };
}
export function planet(s, fraction) {
  const now = YEARS * fraction, n = 400, h = YEARS / n, rate = (T) => { const q = flows(s, T); return (q.taken - q.space) / SEA; }, path = [[0, s.start]];
  let T = s.start;
  for (let i = 1; i <= n; i++) { const a = rate(T), b = rate(T + a * h / 2), c = rate(T + b * h / 2), d = rate(T + c * h); T += h / 6 * (a + 2 * b + 2 * c + d); path.push([i * h, T]); }
  const at = fraction * n, i = Math.min(n - 1, Math.floor(at)), here = path[i][1] + (path[i + 1][1] - path[i][1]) * (at - i);
  return { now, T: here, path, ...flows(s, here) };
}
