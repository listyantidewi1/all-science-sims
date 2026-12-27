// The equations of Hodgkin and Huxley (1952) for the giant axon of a squid at 6.3 °C. Potentials in mV, time in ms, current in µA per cm².
const CNA = 120, CK = 36, CL = 0.3, EK = -77, EL = -54.387;
export const REST = -65, START = 2, WIDTH = 0.5, SPAN = { pulse: 30, steady: 200 }, SECRET = 70;
const ratio = (x, y) => (Math.abs(x / y) < 1e-6 ? y * (1 + x / y / 2) : x / (1 - Math.exp(-x / y)));
const rates = (V) => [
  [0.1 * ratio(V + 40, 10), 4 * Math.exp(-(V + 65) / 18)],                      // m: opens the sodium channels
  [0.07 * Math.exp(-(V + 65) / 20), 1 / (1 + Math.exp(-(V + 35) / 10))],        // h: shuts them again
  [0.01 * ratio(V + 55, 10), 0.125 * Math.exp(-(V + 65) / 80)],                 // n: opens the potassium channels
];
export const sodiumLimit = (percent) => 50 + 24.07 * Math.log(percent / 100);  // Nernst: how high sodium alone could bring the inside
function film(current, percent, drug, span) {
  const ENA = sodiumLimit(percent), na = drug === 'a' ? 0 : CNA, stuck = drug === 'b' ? 0 : 1, h = 0.01, each = 10, out = [];
  const slope = ([V, m, j, n], t) => {
    const [a, b, c] = rates(V);
    return [current(t) - na * m ** 3 * j * (V - ENA) - CK * n ** 4 * (V - EK) - CL * (V - EL), a[0] * (1 - m) - a[1] * m, b[0] * (1 - j) - b[1] * j, stuck * (c[0] * (1 - n) - c[1] * n)]; // B: the potassium gates stay as they are at rest
  };
  let y = [REST, ...rates(REST).map(([a, b]) => a / (a + b))];
  const move = (s, d, q) => s.map((v, i) => v + q * d[i]), settle = 6000;         // first come to rest in this bath
  for (let i = -settle; i <= span / h; i++) {
    if (i >= 0 && i % each === 0) out.push({ t: i * h, V: y[0], na: 100 * y[1] ** 3 * y[2], k: 100 * y[3] ** 4 });
    const t = i < 0 ? -1 : (i + 0.5) * h, p = slope(y, t), q = slope(move(y, p, h / 2), t), r = slope(move(y, q, h / 2), t), z = slope(move(y, r, h), t);
    y = y.map((v, l) => v + h * (p[l] + 2 * q[l] + 2 * r[l] + z[l]) / 6);
  }
  return out;
}
const cache = new Map();
export function axon(s, fraction) {
  const steady = s.part === 'steady', percent = steady ? 100 : s.bath === 'known' ? s.sodium : SECRET, drug = steady ? 'none' : s.drug, again = !steady && s.second !== 'none', at = START + s.gap;
  const key = [s.part, steady ? s.steady : s.strength, percent, drug, again ? s.second + s.gap : ''].join();
  if (!cache.has(key)) {
    const inside = (t, from) => t >= from && t < from + WIDTH, size = s.second === 'double' ? 2 * s.strength : s.strength;
    const current = steady ? (t) => (t >= START ? s.steady : 0) : (t) => (inside(t, START) ? s.strength : again && inside(t, at) ? size : 0);
    if (cache.size > 60) cache.clear();
    cache.set(key, film(current, percent, drug, SPAN[s.part]));
  }
  const path = cache.get(key), i = Math.round(fraction * (path.length - 1)), seen = path.slice(0, i + 1);
  const tops = seen.filter((p, j) => j > 0 && j < seen.length - 1 && p.V > seen[j - 1].V && p.V >= seen[j + 1].V);
  const first = seen.filter((p) => !again || p.t < at).reduce((a, p) => Math.max(a, p.V), -Infinity), later = again ? tops.filter((p) => p.t >= at) : [];
  return { path, i, ...path[i], first, second: later.length ? Math.max(...later.map((p) => p.V)) : null, spikes: tops.filter((p) => p.V > 0).length, again, at };
}
