import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { mathInput } from '../../../lib/mathinput.js';
import { registerParam } from '../../../lib/params.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { study } from '../function-plotter/graph.js';

const BOUND_MIN = -6;
const BOUND_MAX = 6;
const MIN_GAP = 0.1;
const MAX_STRIP_Y = 1e12;
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

const r1 = (v) => Math.round(v * 10) / 10;

function sqrtAnti(x) {
  const c = Math.max(-2, Math.min(2, x));
  return 0.5 * c * Math.sqrt(Math.max(0, 4 - c * c)) + 2 * Math.asin(c / 2);
}

const PRESETS = {
  parab: {
    expr: 'x^2',
    label: { en: 'Parabola: x²', id: 'Parabola: x²' },
    integral: (a, b) => (b ** 3 - a ** 3) / 3,
  },
  cubic: {
    expr: 'x^3 - x',
    label: { en: 'Cubic: x³ − x', id: 'Kubik: x³ − x' },
    integral: (a, b) => (b ** 4 - a ** 4) / 4 - (b * b - a * a) / 2,
  },
  sine: {
    expr: 'sin(x)',
    label: { en: 'Sine: sin(x)', id: 'Sinus: sin(x)' },
    integral: (a, b) => -Math.cos(b) + Math.cos(a),
  },
  bell: {
    expr: 'e^(-x^2)',
    label: { en: 'Bell curve: e^(−x²)', id: 'Kurva lonceng: e^(−x²)' },
    integral: null,
  },
  sqrt: {
    expr: '√(4 - x^2)',
    label: { en: 'Semicircle: √(4 − x²)', id: 'Setengah lingkaran: √(4 − x²)' },
    integral: (a, b) => (a >= -2 - 1e-9 && b <= 2 + 1e-9 ? sqrtAnti(b) - sqrtAnti(a) : null),
  },
};
const PRESET_KEYS = Object.keys(PRESETS);

const RULE_LABELS = {
  left: { en: 'Left', id: 'Kiri' },
  right: { en: 'Right', id: 'Kanan' },
  midpoint: { en: 'Midpoint', id: 'Titik tengah' },
  trap: { en: 'Trapezoidal', id: 'Trapesium' },
};

/** Adaptive composite Simpson's rule on [a, b] for finite, continuous f. */
function adaptiveSimpson(f, a, b, tol = 1e-8, maxDepth = 12) {
  if (!(b > a)) return 0;
  let bad = false;
  let evals = 0;
  const MAX_EVALS = 12000;
  const evalF = (x) => {
    evals++;
    const y = f(x);
    if (!Number.isFinite(y) || Math.abs(y) > MAX_STRIP_Y) {
      bad = true;
      return 0;
    }
    return y;
  };
  const simpson = (x0, x2, y0, y1, y2) => ((x2 - x0) / 6) * (y0 + 4 * y1 + y2);

  function recurse(x0, x2, y0, y1, y2, whole, eps, depth) {
    if (bad) return 0;
    const xm = (x0 + x2) / 2;
    const xl = (x0 + xm) / 2;
    const xr = (xm + x2) / 2;
    const yl = evalF(xl);
    const yr = evalF(xr);
    if (bad) return 0;
    const left = simpson(x0, xm, y0, yl, y1);
    const right = simpson(xm, x2, y1, yr, y2);
    const delta = left + right - whole;
    if (depth <= 0 || evals >= MAX_EVALS || Math.abs(delta) <= 15 * eps) {
      return left + right + delta / 15;
    }
    return (
      recurse(x0, xm, y0, yl, y1, left, eps / 2, depth - 1) +
      recurse(xm, x2, y1, yr, y2, right, eps / 2, depth - 1)
    );
  }

  const PANELS = 16;
  const h = (b - a) / PANELS;
  let total = 0;
  let prevY = evalF(a);
  if (bad) return null;
  for (let i = 0; i < PANELS; i++) {
    const x0 = a + i * h;
    const x2 = i === PANELS - 1 ? b : a + (i + 1) * h;
    const x1 = (x0 + x2) / 2;
    const y0 = prevY;
    const y1 = evalF(x1);
    const y2 = evalF(x2);
    if (bad) return null;
    prevY = y2;
    const whole = simpson(x0, x2, y0, y1, y2);
    total += recurse(x0, x2, y0, y1, y2, whole, tol / PANELS, maxDepth);
    if (bad) return null;
  }
  return Number.isFinite(total) ? total : null;
}

/** Check whether f is finite and continuous on [a, b] using study() results and samples. */
function analyzeInterval(f, graph, a, b) {
  const span = b - a;
  if (!(span > 0) || !graph) return { ok: false, reason: 'gap' };
  if (graph.wild) return { ok: false, reason: 'wild' };

  const eps = Math.max(1e-7, span * 1e-6);
  // Any vertical asymptote (wall) inside or at the edges of [a, b].
  if (graph.walls.some((w) => w >= a - eps && w <= b + eps)) {
    return { ok: false, reason: 'gap' };
  }
  // Any hole, jump, or domain endpoint strictly inside (a, b).
  if (graph.ends.some((e) => e.x > a + eps && e.x < b - eps)) {
    return { ok: false, reason: 'gap' };
  }

  const fa = f(a);
  const fb = f(b);
  if (!Number.isFinite(fa) || !Number.isFinite(fb) || Math.abs(fa) > MAX_STRIP_Y || Math.abs(fb) > MAX_STRIP_Y) {
    return { ok: false, reason: 'gap' };
  }

  // Detect jump discontinuities right at the endpoints (e.g. floor(x) on [0, 1]) without rejecting √(4 - x²).
  const d1 = Math.min(1e-5, span * 1e-4);
  const d2 = Math.min(1e-8, span * 1e-7);
  const nearA = f(a + d1), closerA = f(a + d2);
  const nearB = f(b - d1), closerB = f(b - d2);
  if (![nearA, closerA, nearB, closerB].every((v) => Number.isFinite(v) && Math.abs(v) <= MAX_STRIP_Y)) {
    return { ok: false, reason: 'gap' };
  }
  if (Math.abs(closerA - fa) > 0.05 * (1 + Math.abs(fa)) && Math.abs(closerA - nearA) < 0.2 * Math.abs(closerA - fa)) {
    return { ok: false, reason: 'gap' };
  }
  if (Math.abs(closerB - fb) > 0.05 * (1 + Math.abs(fb)) && Math.abs(closerB - nearB) < 0.2 * Math.abs(closerB - fb)) {
    return { ok: false, reason: 'gap' };
  }

  // Dense sample scan across [a, b] to catch any remaining NaN / Infinity regions.
  const M = 256;
  for (let i = 1; i < M; i++) {
    const y = f(a + (span * i) / M);
    if (!Number.isFinite(y) || Math.abs(y) > MAX_STRIP_Y) {
      return { ok: false, reason: 'gap' };
    }
  }
  return { ok: true, reason: null };
}

/** Build valid strips and total sum, cleanly skipping strips over asymptotes or undefined regions. */
function computeStrips(f, graph, a, b, N, rule) {
  const dx = (b - a) / N;
  const eps = Math.max(1e-7, (b - a) * 1e-6);
  const walls = graph?.walls ?? [];
  const hasWall = (x0, x1) => walls.some((w) => w >= x0 - eps && w <= x1 + eps);
  const okVal = (y) => Number.isFinite(y) && Math.abs(y) <= MAX_STRIP_Y;

  const strips = [];
  let sum = 0;
  let valid = 0;
  let skipped = 0;

  for (let i = 0; i < N; i++) {
    const x0 = a + i * dx;
    const x1 = i === N - 1 ? b : a + (i + 1) * dx;
    const xm = (x0 + x1) / 2;

    if (hasWall(x0, x1) || !okVal(f(xm))) {
      skipped++;
      continue;
    }

    if (rule === 'trap') {
      const y0 = f(x0);
      const y1 = f(x1);
      if (!okVal(y0) || !okVal(y1)) {
        skipped++;
        continue;
      }
      const area = ((y0 + y1) / 2) * (x1 - x0);
      if (!Number.isFinite(area)) {
        skipped++;
        continue;
      }
      strips.push({ x0, x1, y0, y1, trap: true });
      sum += area;
      valid++;
    } else {
      const sampleX = rule === 'left' ? x0 : rule === 'right' ? x1 : xm;
      const y = f(sampleX);
      if (!okVal(y)) {
        skipped++;
        continue;
      }
      const area = y * (x1 - x0);
      if (!Number.isFinite(area)) {
        skipped++;
        continue;
      }
      strips.push({ x0, x1, y0: y, y1: y, sampleX, y, trap: false });
      sum += area;
      valid++;
    }
  }

  return { strips, sum: valid > 0 ? sum : null, valid, skipped };
}

function niceStep(size) {
  if (!(size > 0) || !Number.isFinite(size)) return 1;
  const p = 10 ** Math.floor(Math.log10(size));
  const m = size / p;
  return p * (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10);
}

function tickList(min, max, step) {
  const out = [];
  const start = Math.ceil(min / step - 1e-9);
  for (let k = start; k * step <= max + step * 1e-9 && out.length < 40; k++) {
    out.push(k * step);
  }
  return out;
}

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const point = () => (getLocale() === 'id' ? ',' : '.');

  function fmt(v, digits = 4) {
    if (!Number.isFinite(v)) return '—';
    if (Math.abs(v) >= 1e7) return v.toExponential(3).replace('.', point()).replace('-', '−');
    const clean = Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v;
    return num(clean, digits).replace('-', '−');
  }

  function fmtAxis(v, step) {
    if (!Number.isFinite(v)) return '0';
    if (Math.abs(v) < step * 1e-6) return '0';
    if (Math.abs(v) >= 1e6 || (Math.abs(v) > 0 && Math.abs(v) < 1e-3)) {
      return v.toExponential(1).replace('.', point()).replace('-', '−');
    }
    const decimals = Math.max(0, Math.min(4, -Math.floor(Math.log10(step)) + (step % 1 ? 1 : 0)));
    return num(Number(v.toFixed(decimals))).replace('-', '−');
  }

  const params = { kind: 'parab', a: -1, b: 2, N: 12, rule: 'left', xRange: 'auto' };
  let parsed = null;
  let paramValues = {};
  let exprText = PRESETS.parab.expr;
  let f = (x) => x * x;
  let cuts = [];
  let cached = null;
  let dirty = true;
  let lastResizes = -1;
  let kindSel = null;

  function invalidate() {
    cached = null;
    dirty = true;
  }

  function matchPreset(text) {
    const trimmed = String(text ?? '').trim();
    return PRESET_KEYS.find((k) => PRESETS[k].expr === trimmed) ?? null;
  }

  const mi = mathInput({
    initial: PRESETS.parab.expr,
    placeholder: 'x^3 - x',
    onChange: (p, vals, text, fromUser) => {
      parsed = p;
      paramValues = vals;
      exprText = text;
      f = p.compile(vals);
      cuts = p.cuts(vals);
      if (fromUser) {
        params.kind = matchPreset(text) ?? 'own';
        if (kindSel) kindSel.value = params.kind;
      }
      invalidate();
    },
  });

  // Left column: typed-function bar above canvas; right column: controls.
  const left = document.createElement('div');
  const canvasWrap = document.createElement('div');
  left.append(mi.el, canvasWrap);

  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(left, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  function getXBounds() {
    if (params.xRange === 'wide') return { xMin: -6, xMax: 6 };
    if (params.xRange === 'fit') {
      const pad = Math.max(0.25, (params.b - params.a) * 0.18);
      return { xMin: params.a - pad, xMax: params.b + pad };
    }
    // Auto: classic [-3, 3] when [a, b] fits inside, expanding smoothly up to [-6.5, 6.5].
    if (params.a >= -2.9 && params.b <= 2.9) return { xMin: -3, xMax: 3 };
    const xMin = Math.max(-6.5, Math.min(-3, Math.floor(params.a - 0.3)));
    const xMax = Math.min(6.5, Math.max(3, Math.ceil(params.b + 0.3)));
    return { xMin, xMax };
  }

  function computeYRange(graph, a, b, strips) {
    const padX = Math.max(0.15, (b - a) * 0.05);
    const hasWallInAB = graph.walls.some((w) => w >= a - padX && w <= b + padX);
    const ys = [];

    for (const line of graph.lines) {
      for (const [x, y] of line) {
        if (x >= a - padX && x <= b + padX && Number.isFinite(y) && Math.abs(y) < MAX_STRIP_Y) {
          ys.push(y);
        }
      }
    }
    if (!hasWallInAB) {
      for (const s of strips) {
        if (Number.isFinite(s.y0) && Math.abs(s.y0) < MAX_STRIP_Y) ys.push(s.y0);
        if (Number.isFinite(s.y1) && Math.abs(s.y1) < MAX_STRIP_Y) ys.push(s.y1);
      }
    }
    // Fall back to the whole visible x-window if f is undefined on [a, b].
    if (!ys.length) {
      for (const line of graph.lines) {
        for (const [, y] of line) {
          if (Number.isFinite(y) && Math.abs(y) < MAX_STRIP_Y) ys.push(y);
        }
      }
    }
    if (!ys.length) return { yMin: -3, yMax: 9 };

    ys.sort((p, q) => p - q);
    const cut = graph.walls.length ? Math.floor(ys.length * 0.08) : 0;
    const loRaw = ys[cut];
    const hiRaw = ys[ys.length - 1 - cut];
    const lo = Math.min(0, loRaw);
    const hi = Math.max(0, hiRaw);
    const span = hi - lo;
    if (!(span > 1e-6) || !Number.isFinite(span)) {
      return { yMin: lo - 2, yMax: hi + 2 };
    }
    const yMin = lo === 0 ? -span * 0.18 : lo - span * 0.14;
    const yMax = hi === 0 ? span * 0.18 : hi + span * 0.14;
    return { yMin, yMax };
  }

  function ensureComputed() {
    if (cached) return cached;
    const { xMin, xMax } = getXBounds();
    const cols = Math.max(300, Math.round(cv.width || 600));
    const graph = study(f, cuts, xMin, xMax, cols);
    const analysis = analyzeInterval(f, graph, params.a, params.b);
    const stripsData = computeStrips(f, graph, params.a, params.b, params.N, params.rule);

    let ref = { value: null, kind: null };
    if (analysis.ok) {
      const preset = params.kind !== 'own' ? PRESETS[params.kind] : null;
      const exactVal = preset?.integral ? preset.integral(params.a, params.b) : null;
      if (exactVal != null && Number.isFinite(exactVal)) {
        ref = { value: exactVal, kind: 'exact' };
      } else {
        const numVal = adaptiveSimpson(f, params.a, params.b);
        if (numVal != null && Number.isFinite(numVal)) {
          ref = { value: numVal, kind: 'numeric' };
        }
      }
    }

    const { yMin, yMax } = computeYRange(graph, params.a, params.b, stripsData.strips);
    cached = { xMin, xMax, yMin, yMax, graph, analysis, stripsData, ref };
    return cached;
  }

  function hatchRegion(ctx, x1, x2, yTop, yBot) {
    if (x2 - x1 < 8 || yBot - yTop < 8) return;
    ctx.strokeStyle = 'rgba(254,202,202,0.22)';
    ctx.lineWidth = 1;
    const h = yBot - yTop;
    ctx.beginPath();
    for (let x = x1 - h; x < x2; x += 7) {
      ctx.moveTo(x, yBot);
      ctx.lineTo(x + h, yTop);
    }
    ctx.stroke();
  }

  function fillStripPolygon(ctx, pts, positive, x1, x2, yTop, yBot) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.closePath();
    ctx.fillStyle = positive ? 'rgba(14,165,233,0.42)' : 'rgba(239,68,68,0.42)';
    ctx.fill();
    if (!positive) {
      ctx.save();
      ctx.clip();
      hatchRegion(ctx, x1, x2, yTop, yBot);
      ctx.restore();
    }
    ctx.strokeStyle = positive ? '#38bdf8' : '#f87171';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function draw() {
    const data = ensureComputed();
    const { xMin, xMax, yMin, yMax, graph, analysis, stripsData, ref } = data;
    const ctx = cv.ctx;
    const W = cv.width;
    const H = cv.height;

    const padL = 52;
    const padR = 20;
    const padT = 26;
    const padB = 30;
    const plotW = Math.max(40, W - padL - padR);
    const plotH = Math.max(40, H - padT - padB);

    const w2sX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const w2sY = (y) => {
      const raw = padT + ((yMax - y) / (yMax - yMin)) * plotH;
      return Math.max(-1e5, Math.min(1e5, raw));
    };

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Grid lines
    const sx = niceStep(((xMax - xMin) * 58) / plotW);
    const sy = niceStep(((yMax - yMin) * 44) / plotH);
    const xTicks = tickList(xMin, xMax, sx);
    const yTicks = tickList(yMin, yMax, sy);

    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(148,163,184,0.16)';
    ctx.beginPath();
    for (const x of xTicks) {
      const px = w2sX(x);
      ctx.moveTo(px, padT);
      ctx.lineTo(px, padT + plotH);
    }
    for (const y of yTicks) {
      const py = w2sY(y);
      ctx.moveTo(padL, py);
      ctx.lineTo(padL + plotW, py);
    }
    ctx.stroke();

    // Plot border
    ctx.strokeStyle = 'rgba(148,163,184,0.28)';
    ctx.strokeRect(padL, padT, plotW, plotH);

    // Zero axes inside plot
    ctx.strokeStyle = 'rgba(226,232,240,0.68)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (yMin <= 0 && yMax >= 0) {
      const y0 = w2sY(0);
      ctx.moveTo(padL, y0);
      ctx.lineTo(padL + plotW, y0);
    }
    if (xMin <= 0 && xMax >= 0) {
      const x0 = w2sX(0);
      ctx.moveTo(x0, padT);
      ctx.lineTo(x0, padT + plotH);
    }
    ctx.stroke();

    // Clipped plot region: strips, asymptotes, curve, open/closed endpoints, bounds.
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    const yBase = w2sY(0);
    const stripPxW = ((params.b - params.a) / params.N / (xMax - xMin)) * plotW;

    for (const s of stripsData.strips) {
      const x1 = w2sX(s.x0);
      const x2 = w2sX(s.x1);
      if (s.trap) {
        const py0 = w2sY(s.y0);
        const py1 = w2sY(s.y1);
        if ((s.y0 >= 0 && s.y1 >= 0) || (s.y0 <= 0 && s.y1 <= 0)) {
          const pos = s.y0 + s.y1 >= 0;
          fillStripPolygon(
            ctx,
            [[x1, yBase], [x1, py0], [x2, py1], [x2, yBase]],
            pos,
            x1, x2,
            Math.min(yBase, py0, py1),
            Math.max(yBase, py0, py1),
          );
        } else {
          // Top chord crosses the x-axis: split into signed positive and negative triangles.
          const t = s.y0 / (s.y0 - s.y1);
          const xz = x1 + t * (x2 - x1);
          fillStripPolygon(
            ctx,
            [[x1, yBase], [x1, py0], [xz, yBase]],
            s.y0 >= 0,
            x1, xz,
            Math.min(yBase, py0),
            Math.max(yBase, py0),
          );
          fillStripPolygon(
            ctx,
            [[xz, yBase], [x2, py1], [x2, yBase]],
            s.y1 >= 0,
            xz, x2,
            Math.min(yBase, py1),
            Math.max(yBase, py1),
          );
        }
      } else {
        const py = w2sY(s.y);
        const pos = s.y >= 0;
        fillStripPolygon(
          ctx,
          [[x1, yBase], [x1, py], [x2, py], [x2, yBase]],
          pos,
          x1, x2,
          Math.min(yBase, py),
          Math.max(yBase, py),
        );
      }
    }

    // Vertical asymptotes (walls)
    if (graph.walls.length && !graph.wild) {
      ctx.strokeStyle = 'rgba(255,123,114,0.75)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 5]);
      for (const w of graph.walls) {
        const px = w2sX(w);
        ctx.beginPath();
        ctx.moveTo(px, padT);
        ctx.lineTo(px, padT + plotH);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    // Function curve from study() — breaks, gaps, and asymptotes never connect.
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = graph.wild ? 1.2 : 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const seg of graph.lines) {
      let started = false;
      for (const [x, y] of seg) {
        if (!Number.isFinite(y)) {
          started = false;
          continue;
        }
        const px = w2sX(x);
        const py = w2sY(y);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
    }
    ctx.stroke();

    // Sample dots when strips are wide enough to stay uncluttered.
    if (stripPxW >= 12) {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#0b1220';
      ctx.lineWidth = 1.2;
      for (const s of stripsData.strips) {
        if (s.trap) {
          for (const [sxPt, syPt] of [[s.x0, s.y0], [s.x1, s.y1]]) {
            ctx.beginPath();
            ctx.arc(w2sX(sxPt), w2sY(syPt), 2.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        } else {
          ctx.beginPath();
          ctx.arc(w2sX(s.sampleX), w2sY(s.y), 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
    }

    // Open and filled endpoints at holes, jumps, and domain edges.
    for (const e of graph.ends) {
      if (!Number.isFinite(e.y)) continue;
      ctx.beginPath();
      ctx.arc(w2sX(e.x), w2sY(e.y), 4.5, 0, Math.PI * 2);
      ctx.fillStyle = e.filled ? '#fbbf24' : '#0b1220';
      ctx.fill();
      ctx.strokeStyle = e.filled ? '#0b1220' : '#fbbf24';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Integration bounds markers at x = a and x = b
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    for (const bx of [params.a, params.b]) {
      const px = w2sX(bx);
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, padT + plotH);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    // Axis ticks & labels in gutters (never collide with shaded strips).
    ctx.fillStyle = 'rgba(203,213,225,0.88)';
    ctx.font = `12px ${FONT}`;
    ctx.textAlign = 'center';
    let lastXLabel = -Infinity;
    for (const x of xTicks) {
      const px = w2sX(x);
      if (px < padL + 8 || px > padL + plotW - 14) continue;
      if (px - lastXLabel < 34) continue;
      ctx.fillText(fmtAxis(x, sx), px, padT + plotH + 17);
      lastXLabel = px;
    }

    ctx.textAlign = 'right';
    let lastYLabel = Infinity;
    for (const y of yTicks) {
      const py = w2sY(y);
      if (py < padT + 8 || py > padT + plotH - 4) continue;
      if (lastYLabel - py < 18) continue;
      ctx.fillText(fmtAxis(y, sy), padL - 7, py + 4);
      lastYLabel = py;
    }

    // Axis names (x and y)
    ctx.fillStyle = '#e8eef9';
    ctx.font = `italic 13px Georgia, serif`;
    ctx.textAlign = 'left';
    ctx.fillText('x', padL + plotW + 5, padT + plotH + 4);
    ctx.textAlign = 'right';
    ctx.fillText('y', padL - 8, padT - 7);

    // Top bound labels a and b (nudged apart when close so they never overlap)
    const xaPx = w2sX(params.a);
    const xbPx = w2sX(params.b);
    const labelA = `a = ${fmt(params.a, 1)}`;
    const labelB = `b = ${fmt(params.b, 1)}`;
    ctx.fillStyle = '#34d399';
    ctx.font = `600 12px ${FONT}`;
    if (xbPx - xaPx < 78) {
      ctx.textAlign = 'right';
      ctx.fillText(labelA, Math.max(padL + 46, (xaPx + xbPx) / 2 - 4), padT - 7);
      ctx.textAlign = 'left';
      ctx.fillText(labelB, Math.min(W - padR - 46, (xaPx + xbPx) / 2 + 4), padT - 7);
    } else {
      ctx.textAlign = 'center';
      ctx.fillText(labelA, Math.max(padL + 26, Math.min(W - padR - 26, xaPx)), padT - 7);
      ctx.fillText(labelB, Math.max(padL + 26, Math.min(W - padR - 26, xbPx)), padT - 7);
    }

    // Readout lines below canvas via cv.readout
    const ruleName = tr(RULE_LABELS[params.rule]);
    const dx = (params.b - params.a) / params.N;
    const dxStr = fmt(dx, dx < 0.05 ? 3 : 2);
    let line1;
    if (stripsData.sum == null) {
      line1 = T(
        `No valid strips in [${fmt(params.a, 1)}, ${fmt(params.b, 1)}]`,
        `Tidak ada pias terdefinisi di [${fmt(params.a, 1)}; ${fmt(params.b, 1)}]`,
      );
    } else {
      const skippedNote = stripsData.skipped > 0
        ? T(` (${stripsData.valid}/${params.N} valid strips)`, ` (${stripsData.valid}/${params.N} pias valid)`)
        : '';
      line1 = params.rule === 'trap'
        ? T(
          `Trapezoidal sum (N = ${params.N}, Δx = ${dxStr}): ${fmt(stripsData.sum, 4)}${skippedNote}`,
          `Jumlah trapesium (N = ${params.N}, Δx = ${dxStr}): ${fmt(stripsData.sum, 4)}${skippedNote}`,
        )
        : T(
          `Riemann sum — ${ruleName} (N = ${params.N}, Δx = ${dxStr}): ${fmt(stripsData.sum, 4)}${skippedNote}`,
          `Jumlah Riemann — ${ruleName} (N = ${params.N}, Δx = ${dxStr}): ${fmt(stripsData.sum, 4)}${skippedNote}`,
        );
    }

    let line2Color = '#34d399';
    let line2;
    if (ref.value != null && stripsData.sum != null) {
      const err = stripsData.sum - ref.value;
      const errStr = (err > 0.00005 ? '+' : '') + fmt(err, 4);
      if (ref.kind === 'exact') {
        line2 = T(
          `Exact integral: ${fmt(ref.value, 4)}    Error: ${errStr}`,
          `Integral eksak: ${fmt(ref.value, 4)}    Galat: ${errStr}`,
        );
      } else {
        line2 = T(
          `Reference integral (≈): ${fmt(ref.value, 4)}    Error: ${errStr}`,
          `Integral referensi (≈): ${fmt(ref.value, 4)}    Galat: ${errStr}`,
        );
      }
    } else if (analysis.reason === 'wild') {
      line2Color = '#fbbf24';
      line2 = T(
        'f changes too fast in [a, b] to compute a reference integral',
        'f berubah terlalu cepat di [a, b] untuk menghitung integral referensi',
      );
    } else {
      line2Color = '#ff7b72';
      line2 = T(
        'f has a break or gap in [a, b]',
        'f putus atau tak terdefinisi di [a, b]',
      );
    }

    cv.readout(8, 8, 600, 96);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f8fafc';
    ctx.font = `bold 13px ${FONT}`;
    ctx.fillText(line1, 16, 26);

    ctx.fillStyle = line2Color;
    ctx.font = `600 13px ${FONT}`;
    ctx.fillText(line2, 16, 48);

    // Legend row
    const ly = 72;
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(16, ly - 10, 10, 10);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `12px ${FONT}`;
    ctx.fillText(T('Area > 0 (+)', 'Luas > 0 (+)'), 30, ly);

    ctx.fillStyle = '#ef4444';
    ctx.fillRect(140, ly - 10, 10, 10);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(T('Area < 0 (−)', 'Luas < 0 (−)'), 154, ly);

    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(264, ly - 6, 12, 3);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`f(x) = ${exprText}`, 280, ly);

    cv.canvas.setAttribute(
      'aria-label',
      T(
        `Graph of f(x) = ${exprText} on [${fmt(params.a, 1)}, ${fmt(params.b, 1)}] with ${params.N} ${ruleName} strips. ${line1}. ${line2}.`,
        `Grafik f(x) = ${exprText} pada [${fmt(params.a, 1)}; ${fmt(params.b, 1)}] dengan ${params.N} pias aturan ${ruleName}. ${line1}. ${line2}.`,
      ),
    );
  }

  // Controls
  const presetOptions = [
    ...PRESET_KEYS.map((k) => ({ value: k, label: PRESETS[k].label })),
    { value: 'own', label: { en: 'My own function', id: 'Fungsimu sendiri' } },
  ];
  kindSel = select({
    label: { en: 'Examples', id: 'Contoh' },
    key: 'f-x',
    options: presetOptions,
    value: params.kind,
    onChange: (v) => {
      params.kind = v;
      if (v === 'own') {
        mi.input.focus();
        return;
      }
      if (PRESETS[v]) {
        mi.set(PRESETS[v].expr);
      }
    },
  });

  registerParam('f', {
    get: () => (params.kind === 'own' ? mi.text : ''),
    set: (v) => {
      const s = String(v ?? '').slice(0, 200);
      if (!s.trim()) return;
      params.kind = matchPreset(s) ?? 'own';
      kindSel.value = params.kind;
      mi.set(s);
    },
    initial: '',
  });

  let aS = null;
  let bS = null;

  function setA(v) {
    let na = r1(Math.max(BOUND_MIN, Math.min(BOUND_MAX - MIN_GAP, v)));
    let nb = params.b;
    if (na > r1(nb - MIN_GAP)) {
      nb = r1(Math.min(BOUND_MAX, na + MIN_GAP));
      na = r1(nb - MIN_GAP);
    }
    params.a = na;
    params.b = nb;
    if (aS && aS.value !== na) aS.value = na;
    if (bS && bS.value !== nb) bS.value = nb;
    invalidate();
  }

  function setB(v) {
    let nb = r1(Math.min(BOUND_MAX, Math.max(BOUND_MIN + MIN_GAP, v)));
    let na = params.a;
    if (nb < r1(na + MIN_GAP)) {
      na = r1(Math.max(BOUND_MIN, nb - MIN_GAP));
      nb = r1(na + MIN_GAP);
    }
    params.a = na;
    params.b = nb;
    if (aS && aS.value !== na) aS.value = na;
    if (bS && bS.value !== nb) bS.value = nb;
    invalidate();
  }

  aS = slider({
    label: { en: 'Lower bound a', id: 'Batas bawah a' },
    key: 'lower-bound-a',
    min: BOUND_MIN,
    max: BOUND_MAX,
    step: 0.1,
    value: params.a,
    format: (v) => v.toFixed(1),
    onInput: setA,
  });

  bS = slider({
    label: { en: 'Upper bound b', id: 'Batas atas b' },
    key: 'upper-bound-b',
    min: BOUND_MIN,
    max: BOUND_MAX,
    step: 0.1,
    value: params.b,
    format: (v) => v.toFixed(1),
    onInput: setB,
  });

  const NS = slider({
    label: { en: 'Number of strips N', id: 'Banyak pias N' },
    key: 'number-of-rectangles-n',
    min: 1,
    max: 200,
    step: 1,
    value: params.N,
    format: (v) => String(Math.round(v)),
    onInput: (v) => {
      params.N = Math.max(1, Math.round(v));
      invalidate();
    },
  });

  const ruleSel = select({
    label: { en: 'Rule', id: 'Aturan' },
    key: 'rule',
    options: [
      { value: 'left', label: RULE_LABELS.left },
      { value: 'right', label: RULE_LABELS.right },
      { value: 'midpoint', label: RULE_LABELS.midpoint },
      { value: 'trap', label: RULE_LABELS.trap },
    ],
    value: params.rule,
    onChange: (v) => {
      params.rule = v;
      invalidate();
    },
  });

  const xRangeSel = select({
    label: { en: 'x-axis range', id: 'Rentang sumbu-x' },
    key: 'x-range',
    options: [
      { value: 'auto', label: { en: 'Auto', id: 'Otomatis' } },
      { value: 'wide', label: { en: '−6 to 6', id: '−6 sampai 6' } },
      { value: 'fit', label: { en: 'Zoom to [a, b]', id: 'Fokus ke [a, b]' } },
    ],
    value: params.xRange,
    onChange: (v) => {
      params.xRange = v;
      invalidate();
    },
  });

  ctrlPanel.append(kindSel.el, mi.slidersEl, aS.el, bS.el, NS.el, ruleSel.el, xRangeSel.el);

  // Bilingual lab — how fast each rule converges as N grows.
  const lab = labPanel({
    title: {
      en: 'Riemann sum lab — strips vs error',
      id: 'Lab jumlah Riemann — banyak pias vs galat',
    },
    filename: 'riemann-lab.csv',
    sheetRows: 12,
    graph: { x: 'N', y: 'err' },
    columns: [
      { key: 'setup', label: { en: 'f(x) on [a, b]', id: 'f(x) pada [a, b]' } },
      { key: 'rule', label: { en: 'Rule', id: 'Aturan' } },
      { key: 'N', label: { en: 'Strips N', id: 'Pias N' } },
      { key: 'approx', label: { en: 'Sum', id: 'Jumlah' }, format: (v) => v.toFixed(5) },
      { key: 'err', label: { en: 'Error (sum − ref)', id: 'Galat (jumlah − acuan)' }, format: (v) => v.toExponential(2) },
    ],
    predict: {
      en: 'When you double the number of strips N, by what factor do you expect the error to shrink for the Left rule? Do you expect the Midpoint and Trapezoidal rules to shrink by the same factor or faster?',
      id: 'Saat kamu menggandakan banyak pias N, kira-kira berapa kali galat akan menyusut untuk aturan Kiri? Apakah menurutmu galat aturan Titik tengah dan Trapesium menyusut dengan faktor yang sama atau lebih cepat?',
    },
    procedure: [
      {
        en: 'Keep f(x) = x², a = −1, b = 2, and Left rule. Record at N = 4, 8, 16, 32, and 64.',
        id: 'Biarkan f(x) = x², a = −1, b = 2, dan aturan Kiri. Catat pada N = 4, 8, 16, 32, dan 64.',
      },
      {
        en: 'Switch to the Right rule with the same bounds. Record at N = 8 and N = 16, and compare the sign of the error with the Left rule.',
        id: 'Ubah ke aturan Kanan dengan batas yang sama. Catat pada N = 8 dan N = 16, lalu bandingkan tanda galatnya dengan aturan Kiri.',
      },
      {
        en: 'Switch to Midpoint, then Trapezoidal. For each rule, record at N = 4, 8, 16, and 32.',
        id: 'Ubah ke aturan Titik tengah, lalu Trapesium. Untuk tiap aturan, catat pada N = 4, 8, 16, dan 32.',
      },
      {
        en: 'Try the bell curve e^(−x²) or type your own function (such as cos(x) or √(4 − x²)) and record at N = 10 and N = 40.',
        id: 'Coba kurva lonceng e^(−x²) atau ketik fungsimu sendiri (misalnya cos(x) atau √(4 − x²)), lalu catat pada N = 10 dan N = 40.',
      },
    ],
    conclude: {
      en: 'From your table, by roughly what factor did the error shrink each time you doubled N for the Left/Right rules versus the Midpoint/Trapezoidal rules? Give two pairs of numbers from your table to support your claim.',
      id: 'Dari tabelmu, kira-kira berapa kali galat menyusut setiap kali kamu menggandakan N untuk aturan Kiri/Kanan dibandingkan aturan Titik tengah/Trapesium? Sertakan dua pasang angka dari tabelmu untuk mendukung jawabanmu.',
    },
    source: () => {
      const { stripsData, ref } = ensureComputed();
      if (stripsData.sum == null) return null;
      const sep = getLocale() === 'id' ? '; ' : ', ';
      const interval = `[${fmt(params.a, 1)}${sep}${fmt(params.b, 1)}]`;
      const err = ref.value != null ? stripsData.sum - ref.value : null;
      return {
        setup: `${exprText} ${T('on', 'pada')} ${interval}`,
        rule: tr(RULE_LABELS[params.rule]),
        N: params.N,
        approx: stripsData.sum,
        err: err != null && Number.isFinite(err) ? err : null,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(() => {
    if (cv.resizes !== lastResizes) {
      lastResizes = cv.resizes;
      invalidate();
    }
    if (!dirty) return;
    dirty = false;
    draw();
  });
  animator.start();

  return () => {
    animator.stop();
    mi.destroy();
    cv.destroy();
  };
}
