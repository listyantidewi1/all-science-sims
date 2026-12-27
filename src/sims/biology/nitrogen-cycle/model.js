// Nitrogen of one hectare. Pools in kg N, flows in kg N per year.
export const POOLS = ['nh4', 'no3', 'plants', 'animals', 'dead'], ENDS = ['air', 'river', 'harvest'], YEARS = 20, TAG_YEARS = 5;
const FULL = 200;                                  // nitrogen in plants at which they take up nothing more
const EATEN = 0.15, FALLEN = 0.45, CUT = 0.6, SOAK = 0.9; // shares per year: plants eaten, dying, harvested; nitrate washed out
export const BEANS = 150;                          // kg N per year fixed by a full hectare of beans
export const HIDDEN = 175;                         // fertiliser on field X

export function flows(p, { fert, beans, soil }) {
  const wet = soil === 'wet', mineral = p.nh4 + p.no3, want = 6 * mineral * Math.max(0, 1 - p.plants / FULL);
  const share = mineral > 0 ? p.nh4 / mineral : 0;
  return {
    A: 20 + (beans === 'yes' ? BEANS / 2 : 0),     // air to plants, by bacteria (half of the field is beans)
    B: fert,                                       // bag to ammonium
    C: 5,                                          // rain to nitrate: lightning, dust, gases
    D: (wet ? 2 : 6) * p.nh4,                      // ammonium to nitrate, needs oxygen
    E: want * share, F: want * (1 - share),        // ammonium and nitrate to plants
    G: EATEN * p.plants,                             // eaten
    H: FALLEN * p.plants + p.animals,                 // dead leaves, dung, dead animals
    I: 0.25 * p.dead,                              // decomposers release ammonium
    J: (wet ? 4 : 0.6) * p.no3,                    // nitrate to air, without oxygen
    K: SOAK * p.no3,                                // washed out
    L: CUT * p.plants,                             // harvest
  };
}
const change = (f) => ({ nh4: f.B + f.I - f.D - f.E, no3: f.C + f.D - f.F - f.J - f.K, plants: f.A + f.E + f.F - f.G - f.H + f.dung - f.L, animals: f.G - f.dung, dead: f.H - f.I });

const STEP = 0.01;
function advance(p, set) {
  const f = { ...flows(p, set), dung: p.animals }, d = change(f), next = {};
  for (const k of POOLS) next[k] = p[k] + STEP * d[k];
  return next;
}
let calm;
export function start() {                          // the field after a long time without any help
  if (!calm) { calm = { nh4: 3, no3: 4, plants: 40, animals: 12, dead: 120 }; for (let i = 0; i < 100 / STEP; i++) calm = advance(calm, { fert: 0, beans: 'no', soil: 'airy' }); }
  return calm;
}
const cache = new Map();
function film(set) {
  const key = [set.fert, set.beans, set.soil].join();
  if (!cache.has(key)) {
    const all = [start()];
    for (let i = 1; i <= YEARS / STEP; i++) all.push(advance(all[i - 1], set));
    if (cache.size > 40) cache.clear();
    cache.set(key, all);
  }
  return cache.get(key);
}
export const settings = (s) => (s.field === 'x' ? { fert: HIDDEN, beans: 'no', soil: 'airy' } : { fert: s.fert, beans: s.beans, soil: s.soil });
export function field(s, fraction) {
  const set = settings(s), pools = film(set)[Math.round(fraction * YEARS / STEP)];
  return { year: fraction * YEARS, pools, flows: flows(pools, set) };
}

// 100 marked atoms of nitrogen start in one place of a field that gets 100 kg of fertiliser and has settled down.
const trips = new Map();
export function tagged(from, fraction) {
  if (!trips.has(from)) {
    const set = { fert: 100, beans: 'no', soil: 'airy' }, calm = film(set).at(-1), f = flows(calm, set);
    let now = Object.fromEntries([...POOLS, ...ENDS].map((k) => [k, k === from ? 100 : 0]));
    const all = [now], out = (k, flow) => now[k] * flow / calm[k];
    for (let i = 0; i < TAG_YEARS / STEP; i++) {
      const D = out('nh4', f.D), E = out('nh4', f.E), F = out('no3', f.F), J = out('no3', f.J), K = out('no3', f.K), G = out('plants', f.G), H = out('plants', FALLEN * calm.plants), L = out('plants', f.L), I = out('dead', f.I), dung = now.animals;
      const d = { nh4: I - D - E, no3: D - F - J - K, plants: E + F - G - H - L, animals: G - dung, dead: H + dung - I, air: J, river: K, harvest: L };
      now = Object.fromEntries(Object.entries(now).map(([k, v]) => [k, v + STEP * d[k]]));
      all.push(now);
    }
    trips.set(from, all);
  }
  return { year: fraction * TAG_YEARS, pools: trips.get(from)[Math.round(fraction * TAG_YEARS / STEP)] };
}
