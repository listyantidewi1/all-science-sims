// Median, quartiles and fences. The quartiles are the medians of the two halves; with an odd number of values the median
// itself belongs to neither half. For an odd number this is the same as the place (n + 1) / 4 in the row.
export const MIN_N = 5, MAX_N = 30;
const clean = (v) => Math.round(v * 1e6) / 1e6; // 9.4 - 8.25 must not become 1.1500000000000004

/** The middle of the places from … to-1 of an ordered list: its value and the one or two places it comes from. */
export function middle(list, from, to) {
  const a = Math.floor((from + to - 1) / 2), b = Math.ceil((from + to - 1) / 2);
  return { value: clean((list[a] + list[b]) / 2), at: a === b ? [a] : [a, b] };
}

export function summary(values, k = 1.5) {
  const s = [...values].sort((a, b) => a - b), n = s.length, h = Math.floor(n / 2);
  const med = middle(s, 0, n), q1 = middle(s, 0, h), q3 = middle(s, n - h, n);
  const min = s[0], max = s[n - 1], iqr = clean(q3.value - q1.value);
  const lo = clean(q1.value - k * iqr), hi = clean(q3.value + k * iqr);
  const inside = s.filter((v) => v >= lo && v <= hi);
  return {
    s, n, h, min, max, q1, med, q3, iqr, lo, hi,
    range: clean(max - min),
    mean: s.reduce((a, b) => a + b, 0) / n,
    outliers: s.filter((v) => v < lo || v > hi),
    whisker: [Math.min(inside[0] ?? q1.value, q1.value), Math.max(inside[inside.length - 1] ?? q3.value, q3.value)],
    parts: parts(s, q1, med, q3),
  };
}

/** The four parts of the box plot: where each begins and ends, its length, and the places in the row that lie between the lines. */
function parts(s, q1, med, q3) {
  const n = s.length, places = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);
  const first = (q) => q.at[q.at.length - 1] + (q.at.length === 1 ? 1 : 0), last = (q) => q.at[0] + (q.at.length === 1 ? 0 : 1); // a quartile between two pupils leaves both in their parts
  return [
    { from: s[0], to: q1.value, places: places(0, last(q1)) },
    { from: q1.value, to: med.value, places: places(first(q1), last(med)) },
    { from: med.value, to: q3.value, places: places(first(med), last(q3)) },
    { from: q3.value, to: s[n - 1], places: places(first(q3), n) },
  ].map((p) => ({ ...p, length: clean(p.to - p.from) }));
}

/** Read a list that somebody typed. Between digits a comma is the decimal comma in Indonesian, unless the list uses it as separator. */
export function parse(text, comma) {
  const numbers = [], bad = [];
  for (let word of String(text).split(/[\s;]+/)) {
    if (comma && /^[1-9]\d{0,2}(\.\d{3})+$/.test(word)) word = word.replaceAll('.', ''); // 1.500 is one thousand five hundred in Indonesian
    for (const bit of comma && /^[+−-]?\d+,\d+,?$/.test(word) && !/^\d+(,\d+){2,}/.test(word) ? [word.replace(/,$/, '').replace(',', '.')] : word.split(',')) {
      if (!bit) continue;
      const v = Number(bit.replace('−', '-'));
      if (Number.isFinite(v) && Math.abs(v) < 1e6) numbers.push(v); else bad.push(bit);
    }
  }
  return { numbers, bad };
}

/** Round steps for a number line of about `count` parts. */
export function ticks(lo, hi, count) {
  const raw = (hi - lo) / Math.max(1, count) || 1, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map((m) => m * p).find((m) => m >= raw * 0.999);
  const list = [];
  for (let i = Math.ceil(lo / step - 1e-9); i * step <= hi + step * 1e-6; i++) list.push(clean(i * step) || 0); // not -0
  return { step, list };
}
