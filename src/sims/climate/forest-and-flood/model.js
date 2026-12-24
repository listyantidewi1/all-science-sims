/**
 * One storm on a small river valley: what happens to the rain, and how high the river rises.
 *
 * Runoff: curve number method (USDA, TR-55, table 2-2, soil group C): forest in good condition 70, bare soil 91; after days
 * of rain the usual change to "wet" (condition III). Q = (P − 0.2 S)² / (P + 0.8 S), S = 25400 / CN − 254, all in mm.
 * Leaves: they hold at most about 8 mm in one storm; this part is taken out of the water that does not run off.
 * Delay: NRCS lag equation for a valley 10 km long with a slope of 15 %. The water passes two stores one after the other.
 * River: height ~ flow^0.6 (Manning, wide river); 3 m is the bank, above it the water spreads out and rises more slowly.
 * Soil: modified soil loss equation for one storm (Williams), slope of 15 % and 22 m long, cover factor 1 on bare soil and
 * 1/1000 under forest (Roose 1975).
 */
export const HOURS = 24, RAIN_HOURS = 6, BANK = 3;
const CURVE = { forest: 70, bare: 91 }, LEAVES = 8;
const HEIGHT = 0.57, BASE_FLOW = (0.5 / HEIGHT) ** (1 / 0.6);
const STEP = 0.02;                              // hours
export const SAMPLES = 240;                     // one every 0.1 h

const wetCurve = (cn) => (23 * cn) / (10 + 0.13 * cn);
const storage = (cn) => 25400 / cn - 254;       // mm
const lag = (s) => ((10000 / 0.3048) ** 0.8 * (s / 25.4 + 1) ** 0.7) / (1900 * Math.sqrt(15)); // hours
/** Part of the rain that has fallen after t hours: weak, strong in the middle, weak. */
export const fallen = (t) => (t <= 0 ? 0 : t >= RAIN_HOURS ? 1 : t / RAIN_HOURS - Math.sin((2 * Math.PI * t) / RAIN_HOURS) / (2 * Math.PI));
export const runoff = (p, s) => (p > 0.2 * s ? (p - 0.2 * s) ** 2 / (p + 0.8 * s) : 0);
const onLeaves = (p) => LEAVES * (1 - Math.exp(-p / 25));

function height(flow) {
  const h = HEIGHT * (flow + BASE_FLOW) ** 0.6;
  return h > BANK ? BANK + (h - BANK) * 0.35 : h;
}

/** Flow in the river (mm per hour from the whole valley) for one kind of land. */
function flow(rain, cn) {
  const s = storage(cn), k = lag(s) / 2, out = [0];
  let a = 0, b = 0, before = 0;
  for (let i = 1; i <= HOURS / STEP; i++) {
    const q = runoff(rain * fallen(i * STEP), s);
    a += q - before - (a / k) * STEP;
    b += (a / k - b / k) * STEP;
    before = q;
    if (i % 5 === 0) out.push(b / k);
  }
  return out;
}

/** The whole day for a slope with `forest` (0 … 1) of its land under forest. */
export function day(rain, forest, wet) {
  const cn = { forest: CURVE.forest, bare: CURVE.bare };
  if (wet) for (const k in cn) cn[k] = wetCurve(cn[k]);
  const S = { forest: storage(cn.forest), bare: storage(cn.bare) };
  const f = flow(rain, cn.forest), b = flow(rain, cn.bare), level = f.map((v, i) => height(forest * v + (1 - forest) * b[i]));
  let top = 0;
  level.forEach((h, i) => { if (h > level[top] + 1e-9) top = i; });
  // tonnes from one hectare: 11.8 (Q q)^0.56 K LS C, Q in m³ (1 mm = 10 m³), q in m³/s (1 mm/h = 1/360 m³/s), K LS = 0.15 · 2.2
  const lost = (list, s, cover) => 11.8 * ((10 * runoff(rain, s) * Math.max(...list)) / 360) ** 0.56 * 0.33 * cover;
  const soilF = lost(f, S.forest, 0.001), soilB = lost(b, S.bare, 1);
  const parts = (t) => {
    const p = rain * fallen(t), qf = runoff(p, S.forest), qb = runoff(p, S.bare);
    // whole millimetres that add up: the part that soaks in is the rest
    const all = Math.round(p), leaves = Math.round(forest * onLeaves(p)), ran = Math.round(forest * qf + (1 - forest) * qb);
    const done = (q, s) => q / (runoff(rain, s) || 1);
    return { rain: all, leaves, ran, soaked: all - leaves - ran, soil: forest * soilF * done(qf, S.forest) + (1 - forest) * soilB * done(qb, S.bare) };
  };
  return { level, top: level[top], topAt: rain ? top / 10 : 0, parts };
}
/** The water is over the bank when the height that is shown (one decimal) is more than 3 m. */
export const shownHeight = (h) => Math.round(h * 10) / 10;
export const floods = (h) => shownHeight(h) > BANK;
/** Wheelbarrows of soil (80 kg each) from one football field (0.7 hectare), with two figures: it is only an estimate. */
export function barrows(tonnes) {
  const n = (tonnes * 0.7 * 1000) / 80;
  return n < 1 ? n : Number(n.toPrecision(n < 10 ? 1 : 2));
}
/** Height of the land in the picture at place x (0 … 12). renders/forest-and-flood/scene.py uses the same sums. */
export function land(x) {
  if (x <= 7) { const u = x / 7; return 2 + 3.4 * (1 - 0.5 * u - 0.5 * u * u * (3 - 2 * u)); }
  if (x <= 7.6 || x >= 9.4) return 2;
  if (x <= 7.95) return 2 - (1.4 * (x - 7.6)) / 0.35;
  return x <= 9.05 ? 0.6 : 0.6 + (1.4 * (x - 9.05)) / 0.35;
}
