// What the graph of f looks like between two values of x: the line itself, and the places that matter on it.

const golden = (Math.sqrt(5) - 1) / 2;

/** The lowest place of g between a and b. */
function lowest(g, a, b) {
  let c = b - golden * (b - a), d = a + golden * (b - a), gc = g(c), gd = g(d);
  for (let i = 0; i < 80 && b - a > 1e-13 * (1 + Math.abs(a)); i++) {
    if (gc < gd) { b = d; d = c; gd = gc; c = b - golden * (b - a); gc = g(c); }
    else { a = c; c = d; gc = gd; d = a + golden * (b - a); gd = g(d); }
  }
  return (a + b) / 2;
}

/** 0.4999999999 → 0.5, if g does not get worse. */
function neat(x, g) {
  const r = Number(x.toFixed(6));
  return Math.abs(x - r) < 1e-7 && Math.abs(g(r)) <= Math.abs(g(x)) + 1e-12 ? r : x;
}

/** Where g is 0: it changes its sign there, or only touches. A stretch where g stays 0 has no single place. */
export function zeros(g, lo, hi, n = 1500) {
  const found = [], xs = [], ys = [];
  for (let i = 0; i <= n; i++) { xs.push(lo + ((hi - lo) * i) / n); ys.push(g(xs[i])); }
  const add = (x) => { if (!found.length || x - found.at(-1) > (hi - lo) * 1e-9) found.push(x); };
  for (let i = 0; i <= n; i++) {
    if (ys[i] === 0) {
      if ((i === 0 || ys[i - 1] !== 0) && (i === n || ys[i + 1] !== 0)) add(xs[i]);
      continue;
    }
    if (i && Number.isFinite(ys[i - 1]) && Number.isFinite(ys[i]) && ys[i - 1] * ys[i] < 0) {
      let a = xs[i - 1], b = xs[i];
      const up = ys[i] > 0;
      for (let k = 0; k < 60; k++) { const m = (a + b) / 2, v = g(m); if (v === 0) { a = b = m; break; } if ((v > 0) === up) b = m; else a = m; }
      const x = neat((a + b) / 2, g);
      // 1/x also changes its sign, without a zero
      const gx = g(x);
      if (Number.isFinite(gx) && Math.abs(gx) <= Math.max(Math.abs(ys[i - 1]), Math.abs(ys[i]))) add(x);
    } else if (i > 0 && i < n && Number.isFinite(ys[i - 1]) && Number.isFinite(ys[i]) && Number.isFinite(ys[i + 1]) && ys[i - 1] * ys[i] > 0 && ys[i] * ys[i + 1] > 0) {
      const [p, q, r] = [ys[i - 1], ys[i], ys[i + 1]].map(Math.abs);
      if (q <= p && q <= r && (q < p || q < r)) {
        const x = neat(lowest((t) => Math.abs(g(t)), xs[i - 1], xs[i + 1]), g);
        const gx = g(x);
        if (Number.isFinite(gx) && Math.abs(gx) < 1e-10 * (1 + Math.max(p, r))) add(x);
      }
    }
  }
  return found;
}

/** What f does when x comes close to c from one side: a number, Infinity, -Infinity, or null. */
function limit(f, c, side, span) {
  let before = null, last = null, grows = true, shrinks = true;
  for (let k = 0; k < 7; k++) {
    const v = f(c + side * span * 10 ** (-4 - k));
    if (Number.isNaN(v)) return null;
    if (!Number.isFinite(v)) return v;
    if (last !== null) {
      const d = v - last;
      if (Math.abs(d) < 2e-4 * (1 + Math.abs(v))) return v;
      if (before !== null && (d * before < 0 || Math.abs(d) < 0.9 * Math.abs(before))) grows = false;
      if (before !== null && (d * before < 0 || Math.abs(d) >= Math.abs(before))) shrinks = false;
      before = d;
    }
    last = v;
  }
  return grows ? Math.sign(before) * Infinity : shrinks ? last : null;
}

const MOST = 40;

/**
 * lines:  [[[x, y], …], …]   the graph, cut wherever it jumps or ends
 * walls:  [x, …]             vertical asymptotes
 * ends:   [{ x, y, filled }] open and filled circles at jumps, gaps and ends
 * roots:  [x, …]    turns: [{ x, y, high }]    crowded: there are too many of them to mark
 * wild:   true when f changes faster than the picture can show
 */
export function study(f, cutters, lo, hi, columns) {
  const span = hi - lo, eps = span * 1e-9;
  let cuts = [];
  for (const g of cutters) cuts.push(...zeros(g, lo, hi));
  cuts = [...new Set(cuts)].sort((a, b) => a - b).filter((c, i, all) => !i || c - all[i - 1] > eps);
  const many = cuts.length > 150;
  if (many) cuts = [];

  const out = { lines: [], walls: [], ends: [], roots: [], turns: [], crowded: false, wild: many };
  const atCut = cuts.map((c) => ({ c, y: f(c), left: limit(f, c, -1, span), right: limit(f, c, 1, span) }));
  for (const cut of atCut) {
    const { c, y, left, right } = cut;
    const wall = Math.abs(left) === Infinity || Math.abs(right) === Infinity;
    if (wall) out.walls.push(c);
    // tan(π/2) is a very large number for the computer, which does not hold π exactly: that is no value
    const has = Number.isFinite(y) && !(wall && Math.abs(y) > 1e9), sides = [left, right].filter(Number.isFinite), same = (a, b) => Math.abs(a - b) < 2e-3 * (1 + Math.abs(a));
    cut.through = has && sides.length === 2 && same(left, y) && same(right, y); // √(x²) at 0: nothing breaks
    if (cut.through) continue;
    for (const s of sides) if (!(has && same(s, y)) && !out.ends.some((e) => e.x === c && same(e.y, s))) out.ends.push({ x: c, y: s, filled: false });
    if (has) out.ends.push({ x: c, y, filled: true });
  }

  // Three places in every column, not evenly spaced: a very fast wave then looks like a band, never like a slow wave.
  const xs = [];
  for (let i = 0; i < columns; i++) for (const p of [0, 0.29, 0.71]) xs.push(lo + (span * (i + p)) / columns);
  xs.push(hi);
  let k = 0, bends = 0, samples = 0;
  const walls = [{ c: lo - eps, right: null }, ...atCut.filter((cut) => !cut.through), { c: hi + eps, left: null }];
  for (let w = 0; w + 1 < walls.length; w++) {
    const a = walls[w], b = walls[w + 1];
    let line = [];
    const close = () => { if (line.length) out.lines.push(line); line = []; };
    const put = (x, y) => line.push([x, Math.max(-1e200, Math.min(1e200, y))]);
    const beside = (c, side, y) => { if (y !== null) put(Number.isFinite(y) ? c : c + side * eps, Number.isFinite(y) ? y : y * 1e200 || Math.sign(y) * 1e200); };
    beside(a.c, 1, a.right);
    let old = null;
    while (k < xs.length && xs[k] < b.c - eps) {
      const x = xs[k++];
      if (x <= a.c + eps) continue;
      const y = f(x);
      if (!Number.isFinite(y)) {
        if (Number.isNaN(y)) {
          if (line.length) { const e = edge(f, line.at(-1)[0], x); put(e, f(e)); }
        } else if (line.length && Math.abs(line.at(-1)[1]) < 1e100) {
          put(x, y);
        }
        close();
        old = null;
        continue;
      }
      if (many && line.length && Math.abs(y - line.at(-1)[1]) > span * 4) close();
      if (!line.length && old === null && k > 1 && xs[k - 2] > a.c && Number.isNaN(f(xs[k - 2]))) { const e = edge(f, x, xs[k - 2]); put(e, f(e)); }
      if (line.length > 1) { const [p, q] = line.slice(-2); samples++; if ((q[1] - p[1]) * (y - q[1]) < 0) bends++; }
      put(x, y);
      old = y;
    }
    beside(b.c, -1, b.left);
    close();
    marks(a.c + eps * 2, b.c - eps * 2);
  }
  out.wild ||= bends > samples / 6 && bends > 40;
  const step = span * 1e-5;
  out.roots = out.roots.filter((x) => !cuts.some((c) => Math.abs(c - x) < eps * 10));
  for (const { c, y } of atCut) if (y === 0 && f(c - step) !== 0 && f(c + step) !== 0) out.roots.push(c); // else 0 is a whole step of a staircase
  out.roots = [...new Set(out.roots)].sort((a, b) => a - b).filter((x, i, all) => !i || x - all[i - 1] > span * 1e-7);
  if (out.wild || out.roots.length > MOST || out.turns.length > MOST) { out.crowded = true; out.roots = []; out.turns = []; }
  if (out.ends.length > 3 * MOST) out.ends = [];
  return out;

  function marks(a, b) {
    if (out.wild || b - a < eps * 10 || out.turns.length > MOST) return;
    const n = Math.max(60, Math.ceil((1500 * (b - a)) / span)), at = (i) => a + ((b - a) * i) / n;
    out.roots.push(...zeros(f, a, b, n));
    let p = f(at(0)), q = f(at(1));
    for (let i = 2; i <= n; i++) {
      const r = f(at(i)), high = q > p && q >= r, low = q < p && q <= r;
      // A step as small as the rounding of the computer is not a hill.
      if ((high || low) && Math.max(Math.abs(q - p), Math.abs(q - r)) > 1e-11 * (1 + Math.abs(q)) && r !== undefined && !Number.isNaN(r) && !(q === r && f(at(i + 1)) === r)) {
        let x = lowest(high ? (t) => -f(t) : f, at(i - 2), at(i));
        const tidy = Number(x.toFixed(5));
        if (Math.abs(x - tidy) < 1e-6 && (high ? f(tidy) >= f(x) - 1e-11 : f(tidy) <= f(x) + 1e-11)) x = tidy;
        if (Number.isFinite(f(x))) out.turns.push({ x, y: f(x), high });
      }
      p = q; q = r;
    }
  }
}

/** The last x with a value, between `yes` (has one) and `no`. */
function edge(f, yes, no) {
  for (let i = 0; i < 50; i++) { const m = (yes + no) / 2; if (Number.isNaN(f(m))) no = m; else yes = m; }
  return yes;
}

/** The slope of f at x, or null at a corner, a jump, an end or where the graph is upright. */
export function slope(f, x) {
  const y = f(x);
  if (!Number.isFinite(y)) return null;
  const h = 1e-5 * Math.max(1, Math.abs(x));
  const one = (s, d) => (f(x + s * d) - y) / (s * d);
  const l = one(-1, h), r = one(1, h), m = (l + r) / 2;
  if (!Number.isFinite(m)) return null;
  const fine = (one(-1, h / 10) + one(1, h / 10)) / 2;
  if (Math.abs(l - r) > 0.01 * (1 + Math.abs(m)) || Math.abs(fine - m) > 0.5 * (1 + Math.abs(m))) return null;
  return m;
}
