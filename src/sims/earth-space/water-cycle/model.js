// 100 portions of water that go from place to place. Nothing is ever added or taken away: a portion only changes its place.
// Places on the picture: u = 0..1 from left to right, v = 0..1 from top to bottom of the rendered land (the sky goes on above, v < 0).
export const PLACES = ['sea', 'vapour', 'cloud', 'rain', 'river', 'ground', 'plants'];
export const TOTAL = 100;

// From the render script: the river from its spring to the sea, the surface at the front edge, and the top of the ground water.
export const RIVER = [[0.779, 0.212], [0.767, 0.263], [0.75, 0.334], [0.729, 0.388], [0.704, 0.436], [0.677, 0.483], [0.65, 0.522], [0.625, 0.555], [0.6, 0.578], [0.575, 0.595], [0.55, 0.61], [0.527, 0.621], [0.504, 0.633], [0.477, 0.644], [0.45, 0.651], [0.43, 0.652], [0.412, 0.653], [0.391, 0.659], [0.37, 0.662]];
const GROUND = [0.959, 0.955, 0.95, 0.943, 0.932, 0.917, 0.897, 0.869, 0.829, 0.773, 0.749, 0.728, 0.713, 0.702, 0.693, 0.681, 0.656, 0.641, 0.623, 0.595, 0.577, 0.57, 0.55, 0.541, 0.549];
const TABLE = [0.764, 0.764, 0.764, 0.764, 0.764, 0.764, 0.764, 0.764, 0.764, 0.767, 0.766, 0.763, 0.76, 0.755, 0.749, 0.743, 0.737, 0.73, 0.724, 0.717, 0.711, 0.705, 0.701, 0.697, 0.695];
const at = (list, u) => { const x = Math.min(0.9999, Math.max(0, u)) * (list.length - 1), i = Math.floor(x); return list[i] + (list[i + 1] - list[i]) * (x - i); };
export const ground = (u) => at(GROUND, u);
export const CLOUDS = [{ u: 0.27, v: 0.17 }, { u: 0.53, v: 0.04 }, { u: 0.81, v: -0.01 }]; // over the sea, the coast and the mountain
export const CLOUD_SIZE = { u: 0.055, v: 0.015, low: 0.026 }; // where the portions are in a cloud: in its thick lower part, so that none hangs beside it

// How much water moves in one day when the Sun is at 50 %. Made up for this small picture, not measured.
const SEA_UP = 1.6, RIVER_UP = 0.045, LEAVES = 0.15, ROOTS = 0.05, SPRING = 0.015, SEEP = 0.015, RAIN = 0.4;

export function createWater(seed = 5) {
  let s = seed;
  const rand = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const between = (a, b) => a + (b - a) * rand();
  const w = { portions: [], day: 0, up: 0, down: 0, followed: null, onMove: null };
  const due = {};                                         // parts of a portion that wait until they make a whole one

  const place = (p) => {                                  // where a portion is now: [u, v]
    const { way, t } = p;
    let i = 1; while (i < way.length - 1 && way[i][2] < t) i++;
    const a = way[i - 1], b = way[i] ?? a, k = b[2] > a[2] ? Math.min(1, Math.max(0, (t - a[2]) / (b[2] - a[2]))) : 1;
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  };
  function go(p, where, way, then = null) {               // way: [u, v, day of arrival]
    const from = p.at;
    p.at = where; p.t = 0; p.way = way; p.then = then;
    if (from !== where && w.onMove) w.onMove(p, from);
  }
  function inSea(surface) {
    const u = surface ? between(0.02, 0.33) : between(0.02, 0.29);
    return [u, surface ? between(0.51, 0.74) : between(0.79, ground(u) - 0.025)];
  }
  const swim = (p) => { const [u, v] = place(p), to = inSea(rand() < 0.55), d = between(6, 16); go(p, 'sea', [[u, v, 0], [...to, d]], swim); };
  function rise(p) {                                      // evaporation: from the sea, the river or the leaves
    const [u, v] = place(p), sea = p.at === 'sea', r = rand(), k = sea ? (r < 0.65 ? 0 : r < 0.85 ? 1 : 2) : (r < 0.3 ? 0 : r < 0.6 ? 1 : 2), c = CLOUDS[k], d = between(2, 4), a = rand() * 6.283, q = Math.sqrt(rand());
    const to = [c.u + Math.cos(a) * q * CLOUD_SIZE.u, c.v + CLOUD_SIZE.low + Math.sin(a) * q * CLOUD_SIZE.v];
    p.cloud = k; w.up++;
    go(p, 'vapour', [[u, v, 0], [u + (to[0] - u) * 0.2, v + (to[1] - v) * 0.45, d * 0.45], [...to, d]], () => go(p, 'cloud', [[...to, 0], [...to, 1]]));
  }
  function fall(p) {
    const [u0, v0] = place(p), k = p.cloud; let u, v;
    if (k === 0) { u = between(0.18, 0.33); v = between(0.53, 0.74); } else if (k === 1) { u = between(0.45, 0.61); v = ground(u) - between(0.02, 0.12); } else { u = between(0.68, 0.93); v = ground(u) - between(0.05, 0.28); }
    w.down++;
    go(p, 'rain', [[u0, v0, 0], [u, v, 0.9]], k === 0 ? swim : rand() < 0.5 ? flow : sink);
  }
  function flow(p) {                                      // into the river and down to the sea
    const [u, v] = place(p); let i = 0;
    RIVER.forEach((r, j) => { if (Math.hypot(r[0] - u, r[1] - v) < Math.hypot(RIVER[i][0] - u, RIVER[i][1] - v)) i = j; });
    let t = 0.2 + 4 * Math.hypot(RIVER[i][0] - u, RIVER[i][1] - v);
    go(p, 'river', [[u, v, 0], ...RIVER.slice(i).map((r, j) => [...r, t + j * 0.42])], swim);
  }
  function sink(p) {                                      // into the ground, then slowly towards the sea
    const [u, v] = place(p), a = at(TABLE, u) + between(0.03, 0.15), u2 = Math.max(0.42, u - between(0.1, 0.2)), t = 1 + 5 * Math.max(0, a - v);
    go(p, 'ground', [[u, v, 0], [u, ground(u), 0.3], [u, a, t], [u2, Math.min(0.92, a + 0.03), t + 25]]);
  }
  const drink = (p) => { const [u, v] = place(p), x = Math.min(0.95, Math.max(0.62, u) + between(0, 0.05)), g = ground(x); go(p, 'plants', [[u, v, 0], [x, g, 0.9], [x, g - between(0.07, 0.13), 1.4]]); };
  const spring = (p) => { const [u, v] = place(p), x = Math.min(0.75, Math.max(0.45, u)), r = RIVER.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a)); go(p, 'ground', [[u, v, 0], [...r, 1.5]], flow); };
  const seep = (p) => { const [u, v] = place(p); go(p, 'ground', [[u, v, 0], [0.4, 0.84, 1.8], [0.31, 0.82, 2.6]], swim); };

  const list = (where, test = () => true) => w.portions.filter((p) => p.at === where && test(p));
  function send(name, amount, from, act) {                // moves whole portions as soon as enough has come together
    due[name] = Math.min(3, (due[name] ?? 0) + amount);
    while (due[name] >= 1) {
      if (!from.length) { due[name] = Math.min(due[name], 1); return; }
      due[name]--;
      const i = Math.floor(rand() * from.length); act(from.splice(i, 1)[0]);
    }
  }
  w.step = (days, sun) => {                               // sun: 0..1
    const f = sun * 2, sea = list('sea');
    w.day += days;
    for (const p of [...w.portions]) { p.t += days; if (p.then && p.t >= p.way[p.way.length - 1][2]) p.then(p); }
    send('sea', SEA_UP * f ** 0.85 * days * Math.min(1, sea.length / 10), sea.filter((p) => place(p)[1] < 0.76 && p !== w.followed), rise);
    const river = list('river', (p) => p.t > 0.6), leaves = list('plants', (p) => p.t > 1.5), free = (p) => p.at === 'ground' && !p.then && p.t > 2, wet = w.portions.filter(free), forest = wet.filter((p) => place(p)[0] > 0.58);
    send('river', RIVER_UP * f * river.length * days, river, rise);
    send('leaves', LEAVES * f * leaves.length * days, leaves, rise);
    send('roots', ROOTS * f * wet.length * days, forest.length ? forest : wet, drink);
    send('spring', SPRING * wet.length * days, wet.filter(free), spring);
    send('seep', SEEP * wet.length * days, wet.filter(free), seep);
    CLOUDS.forEach((_, k) => { const c = list('cloud', (p) => p.cloud === k && p.t > 0.5); send(`rain${k}`, RAIN * c.length * days, c, fall); });
  };
  w.place = place;
  w.rise = rise;
  w.count = () => { const c = Object.fromEntries(PLACES.map((n) => [n, 0])); for (const p of w.portions) c[p.at]++; return c; };
  /** A portion at the top of the sea, to be followed on its way. */
  w.pick = () => { const top = list('sea', (p) => { const q = place(p); return q[1] < 0.72 && q[0] > 0.08; }), all = top.length ? top : list('sea'); return all[Math.floor(rand() * all.length)] ?? null; };
  for (let i = 0; i < TOTAL; i++) { const p = { id: i, at: 'sea', t: 0, way: [[...inSea(rand() < 0.55), 0]], cloud: 0 }; w.portions.push(p); swim(p); p.t = rand() * 5; }
  for (let i = 0; i < 900; i++) w.step(0.1, 0.5);         // 90 days, until everything has found its usual place
  w.day = w.up = w.down = 0;
  return w;
}

/** First 15 days without counting, so that the clouds, the river and the ground get used to this Sun; then 30 days with counting. */
export const SETTLE = 15, COUNTED = 30;
