import { localNumbers } from '../i18n/index.js';

/**
 * scatter — a small graph of one lab column against another, as SVG that takes the text colour of the page.
 * Points only, no joining line: the pattern is for the student to see.
 */
const NS = 'http://www.w3.org/2000/svg';
const W = 320, H = 220, RIGHT = 14, TOP = 12, BOTTOM = 40;
const DIGIT = 6; // width of a digit in the graph's 10 px letters

/** The columns that hold a number in at least two rows. */
export function plottable(columns, rows) {
  return columns.filter((c) => rows.filter((r) => Number.isFinite(r[c.key])).length > 1);
}

/** Round steps (1, 2 or 5 × 10ⁿ) that cover the values; from zero when the data start near it. */
export function ticksFor(values) {
  let lo = Math.min(...values), hi = Math.max(...values);
  if (lo > 0 && lo < hi * 0.4) lo = 0;
  if (hi < 0 && hi > lo * 0.4) hi = 0;
  if (hi - lo <= Math.abs(hi) * 1e-9) { const pad = Math.abs(hi) * 0.1 || 1; lo -= pad; hi += pad; }
  const raw = (hi - lo) / 4;
  const ten = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].find((m) => m * ten >= raw * 0.999) * ten;
  const first = Math.floor(lo / step + 1e-9), last = Math.ceil(hi / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

const plain = (v) => (v !== 0 && (Math.abs(v) >= 1e5 || Math.abs(v) < 1e-3) ? v.toExponential(1).replace('.0e', 'e') : String(v));

// The column's own format keeps units such as %, unless it is too coarse and gives two ticks the same text.
function tickTexts(col, ticks) {
  if (col.format) {
    try {
      const own = ticks.map((v) => localNumbers(col.format(v), v));
      if (new Set(own).size === ticks.length && own.every((s) => s.length < 9)) return own;
    } catch { /* a format made for other values */ }
  }
  return ticks.map((v) => localNumbers(plain(v), v));
}

export function scatter(rows, colX, colY) {
  const pts = rows.map((r, i) => ({ x: r[colX.key], y: r[colY.key], n: i + 1 })).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const el = (tag, attrs, text) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text != null) e.textContent = text;
    return e;
  };
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lab-graph__svg', role: 'img', 'aria-label': `${colY.label} / ${colX.label}: ${pts.length}` });
  const tx = ticksFor(pts.map((p) => p.x)), ty = ticksFor(pts.map((p) => p.y));
  const scale = (ticks, from, to) => (v) => from + ((v - ticks[0]) / (ticks[ticks.length - 1] - ticks[0])) * (to - from);
  const wordsX = tickTexts(colX, tx), wordsY = tickTexts(colY, ty);
  const LEFT = 26 + DIGIT * Math.max(...wordsY.map((s) => s.length)); // room for the title and the longest number
  const right = W - Math.max(RIGHT, (DIGIT * wordsX[wordsX.length - 1].length) / 2 + 2);
  const px = scale(tx, LEFT, right), py = scale(ty, H - BOTTOM, TOP);
  const grid = { stroke: 'currentColor', 'stroke-opacity': 0.15 };
  const small = { fill: 'currentColor', 'font-size': 10 };
  wordsX.forEach((s, i) => svg.append(
    el('line', { x1: px(tx[i]), x2: px(tx[i]), y1: TOP, y2: H - BOTTOM, ...grid }),
    el('text', { x: px(tx[i]), y: H - BOTTOM + 13, 'text-anchor': 'middle', ...small }, s)));
  wordsY.forEach((s, i) => svg.append(
    el('line', { x1: LEFT, x2: right, y1: py(ty[i]), y2: py(ty[i]), ...grid }),
    el('text', { x: LEFT - 5, y: py(ty[i]) + 3.5, 'text-anchor': 'end', ...small }, s)));
  svg.append(
    el('path', { d: `M${LEFT} ${TOP}V${H - BOTTOM}H${right}`, fill: 'none', stroke: 'currentColor', 'stroke-opacity': 0.6 }),
    el('text', { x: (LEFT + right) / 2, y: H - 8, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 11, 'font-weight': 600 }, colX.label),
    el('text', { x: 0, y: 0, transform: `translate(11 ${(TOP + H - BOTTOM) / 2}) rotate(-90)`, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 11, 'font-weight': 600 }, colY.label));
  for (const p of pts) {
    const dot = el('circle', { cx: px(p.x), cy: py(p.y), r: 4, class: 'lab-graph__dot' });
    const say = (c, v) => `${c.label} ${localNumbers(c.format ? c.format(v) : v, v)}`;
    dot.appendChild(el('title', {}, `#${p.n}: ${say(colX, p.x)}, ${say(colY, p.y)}`));
    svg.appendChild(dot);
  }
  return svg;
}
