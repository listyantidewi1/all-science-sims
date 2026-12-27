// A plot of 10 x 6 squares of 1 m² each. The path runs along the lowest row.
export const COLS = 10, ROWS = 6, CELLS = COLS * ROWS;
export const SPECIES = ['meranti', 'fig', 'rattan', 'fern', 'orchid', 'jelutung', 'ramin', 'ginger', 'palm', 'grass', 'acacia'];
// Number of plants of each species away from the path, and of those that like the light beside it.
const PLOTS = {
  forest: [{ meranti: 58, fig: 48, rattan: 44, fern: 42, jelutung: 36, ginger: 34, ramin: 26, orchid: 12 }, { grass: 34, fern: 18, ginger: 8 }],
  palms: [{ palm: 268, fern: 24, grass: 8 }, { grass: 44, palm: 16 }],
  x: [{ acacia: 252, fern: 14, grass: 10, fig: 8, meranti: 6, rattan: 5, ginger: 3, jelutung: 2 }, { acacia: 30, grass: 20, fern: 10 }],
};
function random(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const cache = {};
export function plants(place) {
  if (cache[place]) return cache[place];
  const next = random(41 + Object.keys(PLOTS).indexOf(place)), [inside, edge] = PLOTS[place], all = [];
  const put = (list, first, count) => { for (const [species, n] of Object.entries(list)) for (let i = 0; i < n; i++) all.push({ species, cell: first + Math.floor(next() * count), x: 0.12 + 0.76 * next(), y: 0.14 + 0.72 * next() }); };
  put(inside, 0, CELLS - COLS); put(edge, CELLS - COLS, COLS);
  return (cache[place] = all);
}
// The squares in the order in which they are counted: drawn by lot, or walking along the path.
export function order(way, repeat) {
  const cells = Array.from({ length: CELLS }, (_, i) => i);
  if (way === 'path') return cells.slice(-COLS).concat(cells.slice(0, -COLS).reverse());
  const next = random(7919 * Number(repeat));
  for (let i = CELLS - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  return cells;
}
export function survey({ place, way, squares, repeat }) {
  const cells = new Set(order(way, repeat).slice(0, squares)), counts = {};
  for (const p of plants(place)) if (cells.has(p.cell)) counts[p.species] = (counts[p.species] ?? 0) + 1;
  const list = Object.entries(counts).sort((a, b) => b[1] - a[1]), N = list.reduce((a, [, n]) => a + n, 0);
  return { cells, list, N, S: list.length, pairs: list.reduce((a, [, n]) => a + n * (n - 1), 0), H: list.reduce((a, [, n]) => a - (n / N) * Math.log(n / N), 0) };
}
export const simpson = ({ N, pairs }) => (N > 1 ? 1 - pairs / (N * (N - 1)) : 0);
