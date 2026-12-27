// A village of 200 people. Each tie is a contact on every day. A person is ill, and passes the illness on, for five days and is then immune.
export const PEOPLE = 200, DAYS = 100, ILL = 5, SECRET = 12;
const chance = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export function village(kind, run) {
  const next = chance(run * 7919 + kind.length * 131), n = PEOPLE, ties = Array.from({ length: n }, () => new Set()), pick = (k) => Math.floor(next() * k);
  const tie = (a, b) => { if (a === b || ties[a].has(b)) return false; ties[a].add(b); ties[b].add(a); return true; };
  if (kind === 'stars') {                                             // newcomers prefer people who already have many contacts
    const ends = []; for (let i = 0; i < 3; i++) for (let j = 0; j < i; j++) { tie(i, j); ends.push(i, j); }
    for (let i = 3; i < n; i++) for (let made = 0; made < 2;) { const j = ends[pick(ends.length)]; if (tie(i, j)) { made++; ends.push(j); } if (made === 2) ends.push(i, i); }
  } else if (kind === 'mixed') { for (let made = 0; made < 2 * n;) if (tie(pick(n), pick(n))) made++; }
  else for (let i = 0; i < n; i++) for (const step of [1, 2]) { if (kind === 'trips' && next() < 0.1) { while (!tie(i, pick(n))); } else if (!tie(i, (i + step) % n)) while (!tie(i, pick(n))); }
  return { ties: ties.map((s) => [...s]), next };
}
export function outbreak(kind, percent, vaccinated, who, run) {
  const { ties, next } = village(kind, run), n = PEOPLE, since = Array(n).fill(Infinity), immune = Array(n).fill(false), luck = Array.from({ length: n }, () => next());
  const list = Array.from({ length: n }, (_, i) => i), dose = Math.round(vaccinated / 100 * n);
  let order = [...list].sort((a, b) => luck[a] - luck[b]);
  if (who === 'hubs') order.sort((a, b) => ties[b].length - ties[a].length);
  if (who === 'friends') { const chosen = new Set(); for (let guard = 0; chosen.size < dose && guard < 20000; guard++) { const f = ties[Math.floor(next() * n)]; if (f.length) chosen.add(f[Math.floor(next() * f.length)]); } order = [...chosen]; }
  order.slice(0, dose).forEach((i) => { immune[i] = true; });
  const open = list.filter((i) => !immune[i]); if (open.length) since[open[Math.floor(next() * open.length)]] = 0;
  const ill = [], total = [];
  for (let day = 0; day <= DAYS; day++) {
    ill.push(list.filter((i) => since[i] <= day && day < since[i] + ILL).length); total.push(list.filter((i) => since[i] <= day).length);
    const caught = [];
    for (const i of list) if (since[i] <= day && day < since[i] + ILL) for (const j of ties[i]) if (!immune[j] && since[j] === Infinity && next() < percent / 100) caught.push(j);
    for (const j of caught) since[j] = Math.min(since[j], day + 1);
  }
  return { ties, since, immune, ill, total, dose };
}
const cache = new Map(), RUNS = 10;
const seen = (...key) => { const k = key.join(); if (!cache.has(k)) { if (cache.size > 400) cache.clear(); cache.set(k, outbreak(...key)); } return cache.get(k); };
export function epidemic(s, fraction) {
  const day = Math.round(DAYS * fraction), percent = s.illness === 'known' ? s.catch : SECRET, one = (run) => seen(s.ties, percent, s.dose, s.dose ? s.who : 'luck', run);
  if (s.part === 'ten') { const runs = Array.from({ length: RUNS }, (_, k) => one(k + 1)), sizes = runs.map((r) => r.total[day]); return { day, runs, sizes, mean: sizes.reduce((a, b) => a + b) / RUNS, big: sizes.filter((v) => v >= PEOPLE / 10).length }; }
  const r = one(s.run); return { day, ...r, now: r.ill[day], sofar: r.total[day], peak: Math.max(...r.ill.slice(0, day + 1)) };
}
