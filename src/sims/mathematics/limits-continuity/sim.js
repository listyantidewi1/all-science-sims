import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, slider, toggle, button, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { mathInput } from '../../../lib/mathinput.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { study } from '../function-plotter/graph.js';

const PRESETS = [
  ['sinc',      'sin(x)/x',            0, { en: 'Hole: sin(x)/x at c = 0',          id: 'Lubang: sin(x)/x di c = 0' }],
  ['removable', '(x^2 - 1)/(x - 1)',   1, { en: 'Hole: (x² − 1)/(x − 1) at c = 1',  id: 'Lubang: (x² − 1)/(x − 1) di c = 1' }],
  ['jump',      '|x|/x',               0, { en: 'Jump: |x|/x at c = 0',             id: 'Lompatan: |x|/x di c = 0' }],
  ['asymptote', '1/x',                 0, { en: 'Asymptote: 1/x at c = 0',          id: 'Asimtot: 1/x di c = 0' }],
  ['continuous','x^2 - 1',             1, { en: 'Continuous: x² − 1 at c = 1',      id: 'Kontinu: x² − 1 di c = 1' }],
  ['sqrt',      'sqrt(x)',             0, { en: 'One-sided: √x at c = 0',           id: 'Satu sisi: √x di c = 0' }],
];

const CYAN = '#58c4dd';
const LEFT_COL = '#f472b6';   // x -> c-
const RIGHT_COL = '#fbbf24';  // x -> c+
const GREEN = '#34d399';
const RED = '#fb7185';
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

/** Numerical one-sided limit at c: returns finite number, '+inf', '-inf', or null (no limit / outside domain). */
function oneSidedLimit(f, c, side) {
  const vals = [];
  for (let k = 3; k <= 8; k++) {
    const h = 10 ** -k;
    const v = f(c + side * h);
    if (Number.isNaN(v)) return null;
    if (!Number.isFinite(v)) return v > 0 ? '+inf' : '-inf';
    vals.push(v);
  }
  const last = vals.at(-1);
  const prev = vals.at(-2);
  const prev2 = vals.at(-3);
  if (Math.abs(last) > 1e5 && Math.abs(last) > Math.abs(prev) * 2.5) {
    return last > 0 ? '+inf' : '-inf';
  }
  const d1 = Math.abs(last - prev);
  const d2 = Math.abs(prev - prev2);
  if (d1 < 5e-3 * (1 + Math.abs(last))) return last;
  if (d1 > d2 * 2 && Math.abs(last) > 500) return last > 0 ? '+inf' : '-inf';
  // Rapid oscillation (e.g. sin(1/x))
  return null;
}

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const fmtVal = (v, digits = 3) => {
    if (v === '+inf') return '+∞';
    if (v === '-inf') return '−∞';
    if (v === null || !Number.isFinite(v)) return T('no value', 'tidak ada nilai');
    const clean = Math.abs(v) < 0.5 * 10 ** -digits ? 0 : Number(v.toFixed(digits));
    return num(clean, digits).replace('-', '−');
  };
  const fmtTick = (v) => {
    const clean = Math.abs(v) < 1e-6 ? 0 : Number(v.toFixed(2));
    return num(clean).replace('-', '−');
  };

  const left = document.createElement('div');
  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(left, ctrlPanel);

  let kind = PRESETS[0][0];
  let exprText = PRESETS[0][1];
  let rule = null;
  let f = (x) => Math.sin(x) / x;
  let cuts = [];
  let graph = null;

  let cVal = PRESETS[0][2];
  let delta = 0.50;
  let zoomIn = false;
  let animating = false;
  let dirty = true;
  let seenResizes = -1;

  let xLo = -4, xHi = 4, yLo = -3, yHi = 3;

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  const padL = 48, padR = 18, padT = 28, padB = 34;
  const w2sX = (x, W) => padL + ((x - xLo) / (xHi - xLo)) * (W - padL - padR);
  const s2wX = (sx, W) => xLo + ((sx - padL) / Math.max(1, W - padL - padR)) * (xHi - xLo);
  const w2sY = (y, H) => {
    const raw = padT + ((yHi - y) / Math.max(1e-6, yHi - yLo)) * (H - padT - padB);
    return Math.max(-2000, Math.min(H + 2000, raw));
  };

  function analyzeAtC() {
    const limL = oneSidedLimit(f, cVal, -1);
    const limR = oneSidedLimit(f, cVal, 1);
    const rawFc = f(cVal);
    const hasWall = limL === '+inf' || limL === '-inf' || limR === '+inf' || limR === '-inf';
    const fc = Number.isFinite(rawFc) && !(hasWall && Math.abs(rawFc) > 1e7) ? rawFc : null;

    const finiteL = typeof limL === 'number';
    const finiteR = typeof limR === 'number';
    const sameSide = finiteL && finiteR && Math.abs(limL - limR) < 1e-2 * (1 + Math.abs(limL));
    const twoSided = sameSide ? (limL + limR) / 2 : (limL === limR && (limL === '+inf' || limL === '-inf')) ? limL : null;

    let statusKey = 'dne';
    let statusText = '';
    if (sameSide && fc !== null && Math.abs(fc - twoSided) < 1e-2 * (1 + Math.abs(fc))) {
      statusKey = 'continuous';
      statusText = T('Continuous at c (limit equals f(c))', 'Kontinu di c (limit sama dengan f(c))');
    } else if (sameSide) {
      statusKey = 'hole';
      statusText = T('Removable discontinuity (hole): limit exists, but f(c) differs or has no value', 'Diskontinu dapat dihilangkan (lubang): limit ada, tetapi f(c) berbeda atau tidak bernilai');
    } else if (hasWall) {
      statusKey = 'asymptote';
      statusText = T('Infinite discontinuity (vertical asymptote)', 'Diskontinu tak hingga (asimtot tegak)');
    } else if (finiteL && finiteR) {
      statusKey = 'jump';
      statusText = T('Jump discontinuity: left and right limits disagree', 'Diskontinu lompat: limit kiri dan limit kanan berbeda');
    } else if (finiteL || finiteR) {
      statusKey = 'onesided';
      statusText = T('Only one side lies in the domain of f(x)', 'Hanya satu sisi yang masuk daerah asal f(x)');
    } else {
      statusKey = 'none';
      statusText = T('No finite limit at c', 'Tidak memiliki limit berhingga di c');
    }

    const xL = cVal - delta;
    const xR = cVal + delta;
    const rawYL = f(xL), rawYR = f(xR);
    const yL = Number.isFinite(rawYL) ? rawYL : null;
    const yR = Number.isFinite(rawYR) ? rawYR : null;

    return { limL, limR, fc, twoSided, statusKey, statusText, xL, xR, yL, yR };
  }

  function recompute() {
    if (!rule) return;
    const halfX = zoomIn ? Math.max(0.6, delta * 2.2) : 4.0;
    xLo = zoomIn ? cVal - halfX : Math.min(-4, cVal - 2.5);
    xHi = zoomIn ? cVal + halfX : Math.max(4, cVal + 2.5);

    const cols = Math.max(240, Math.round(cv.width || 560));
    graph = study(f, cuts, xLo, xHi, cols);

    const ys = graph.lines.flat().map((p) => p[1]).filter((y) => Number.isFinite(y) && Math.abs(y) < 500).sort((a, b) => a - b);
    const info = analyzeAtC();
    const anchorYs = [info.limL, info.limR, info.fc].filter((v) => typeof v === 'number' && Math.abs(v) < 50);

    if (zoomIn && anchorYs.length) {
      const midY = anchorYs.reduce((a, b) => a + b, 0) / anchorYs.length;
      const spread = Math.max(1.2, Math.max(...anchorYs) - Math.min(...anchorYs) + 1.0);
      yLo = midY - spread;
      yHi = midY + spread;
    } else if (ys.length >= 4) {
      const lo = ys[Math.floor(ys.length * 0.05)];
      const hi = ys[Math.floor(ys.length * 0.95)];
      const pad = Math.max(1.0, (hi - lo) * 0.25);
      const lim = Math.min(25, Math.max(3, Math.max(Math.abs(lo - pad), Math.abs(hi + pad))));
      yLo = -lim;
      yHi = lim;
    } else {
      yLo = -3;
      yHi = 3;
    }
    dirty = true;
  }

  const mi = mathInput({
    initial: PRESETS[0][1],
    placeholder: 'sin(x)/x',
    onChange(parsed, values, text, fromUser) {
      rule = parsed;
      exprText = text;
      f = parsed.compile(values);
      cuts = parsed.cuts(values);
      const match = PRESETS.find((p) => p[1].replace(/\s+/g, '') === text.trim().replace(/\s+/g, ''));
      if (fromUser) {
        kind = match ? match[0] : 'own';
        kindSel.value = kind;
      }
      recompute();
    },
  });

  left.append(mi.el, canvasWrap);

  const kindSel = select({
    label: { en: 'Example function', id: 'Contoh fungsi' },
    key: 'example',
    value: kind,
    options: [
      ...PRESETS.map(([id, , , label]) => ({ value: id, label })),
      { value: 'own', label: { en: 'Your own function', id: 'Fungsimu sendiri' } },
    ],
    onChange: (val) => {
      kind = val;
      const p = PRESETS.find((item) => item[0] === val);
      if (p) {
        cVal = p[2];
        cSlider.value = cVal;
        mi.set(p[1]);
      }
    },
  });

  const cSlider = slider({
    label: { en: 'Target point c', id: 'Titik target c' },
    key: 'c',
    min: -3.5, max: 3.5, step: 0.1, value: cVal,
    format: (v) => v.toFixed(1),
    onInput: (v) => { cVal = v; recompute(); },
  });

  const deltaSlider = slider({
    label: { en: 'Approach distance δ', id: 'Jarak pendekatan δ' },
    key: 'delta',
    min: 0.01, max: 1.50, step: 0.01, value: delta,
    format: (v) => v.toFixed(2),
    onInput: (v) => {
      delta = v;
      animating = false;
      animBtn.label = { en: 'Animate x → c', id: 'Animasi x → c' };
      recompute();
    },
  });

  const zoomToggle = toggle({
    label: { en: 'Zoom in around c', id: 'Perbesar sekitar titik c' },
    key: 'zoom',
    value: zoomIn,
    onChange: (v) => { zoomIn = v; recompute(); },
  });

  const animBtn = button({
    label: { en: 'Animate x → c', id: 'Animasi x → c' },
    primary: true,
    onClick: () => {
      if (animating) {
        animating = false;
        animBtn.label = { en: 'Animate x → c', id: 'Animasi x → c' };
      } else {
        if (delta <= 0.03) { delta = 1.20; deltaSlider.value = delta; }
        animating = true;
        animBtn.label = { en: 'Pause', id: 'Jeda' };
        if (!runner.isRunning()) runner.start();
      }
      dirty = true;
    },
  });

  const resetBtn = button({
    label: { en: 'Reset δ', id: 'Setel ulang δ' },
    onClick: () => {
      animating = false;
      animBtn.label = { en: 'Animate x → c', id: 'Animasi x → c' };
      delta = 0.50;
      deltaSlider.value = delta;
      recompute();
    },
  });

  const lab = labPanel({
    title: { en: 'Limit Approach Lab', id: 'Lab Pendekatan Limit' },
    filename: 'limits-continuity-data.csv',
    predict: {
      en: 'For f(x) = sin(x)/x at c = 0, plugging in x = 0 gives 0/0. Predict what happens to f(0 − δ) and f(0 + δ) as δ gets closer to 0.',
      id: 'Untuk f(x) = sin(x)/x di c = 0, memasukkan x = 0 menghasilkan 0/0. Prediksikan apa yang terjadi pada f(0 − δ) dan f(0 + δ) saat δ makin mendekati 0.',
    },
    procedure: [
      { en: 'With sin(x)/x at c = 0, record rows at δ = 1.00, 0.50, 0.20, 0.05, and 0.01.', id: 'Dengan sin(x)/x di c = 0, catat data pada δ = 1,00; 0,50; 0,20; 0,05; dan 0,01.' },
      { en: 'Observe how both f(c − δ) and f(c + δ) approach 1.000 even though f(0) has no value.', id: 'Amati bagaimana f(c − δ) dan f(c + δ) sama-sama mendekati 1,000 meskipun f(0) tidak memiliki nilai.' },
      { en: 'Switch to Jump: |x|/x at c = 0 and record at δ = 0.50 and δ = 0.01. Compare the gap |f(c+δ) − f(c−δ)|.', id: 'Pindah ke Lompatan: |x|/x di c = 0 dan catat pada δ = 0,50 dan δ = 0,01. Bandingkan selisih |f(c+δ) − f(c−δ)|.' },
      { en: 'Try typing your own rational function such as (x^2 - 4)/(x - 2) at c = 2 and test its limit.', id: 'Coba ketik fungsi rasionalmu sendiri seperti (x^2 - 4)/(x - 2) di c = 2 lalu uji limitnya.' },
    ],
    columns: [
      { key: 'expr', label: { en: 'Function', id: 'Fungsi' } },
      { key: 'c', label: { en: 'c', id: 'c' }, format: (v) => v.toFixed(1) },
      { key: 'delta', label: { en: 'δ', id: 'δ' }, format: (v) => v.toFixed(2) },
      { key: 'fLeft', label: { en: 'f(c − δ)', id: 'f(c − δ)' }, format: (v) => (typeof v === 'number' ? v.toFixed(3) : String(v)) },
      { key: 'fRight', label: { en: 'f(c + δ)', id: 'f(c + δ)' }, format: (v) => (typeof v === 'number' ? v.toFixed(3) : String(v)) },
      { key: 'gap', label: { en: '|f(c+δ) − f(c−δ)|', id: '|f(c+δ) − f(c−δ)|' }, format: (v) => (typeof v === 'number' ? v.toFixed(3) : String(v)) },
    ],
    graph: { x: 'delta', y: 'fRight' },
    conclude: {
      en: 'Explain the difference between a removable hole (like sin(x)/x at 0) and a jump discontinuity (like |x|/x at 0) using your recorded left and right values.',
      id: 'Jelaskan perbedaan antara lubang dapat dihilangkan (seperti sin(x)/x di 0) dan diskontinu lompat (seperti |x|/x di 0) menggunakan nilai kiri dan kanan yang kamu catat.',
    },
    source: () => {
      const info = analyzeAtC();
      const gap = info.yL !== null && info.yR !== null ? Math.abs(info.yR - info.yL) : null;
      return {
        expr: exprText,
        c: Number(cVal.toFixed(2)),
        delta: Number(delta.toFixed(2)),
        fLeft: info.yL !== null ? Number(info.yL.toFixed(4)) : T('no value', 'tidak ada'),
        fRight: info.yR !== null ? Number(info.yR.toFixed(4)) : T('no value', 'tidak ada'),
        gap: gap !== null ? Number(gap.toFixed(4)) : T('no value', 'tidak ada'),
      };
    },
  });

  ctrlPanel.append(
    kindSel.el,
    mi.slidersEl,
    cSlider.el,
    deltaSlider.el,
    zoomToggle.el,
    row(animBtn, resetBtn),
    lab.el,
  );

  registerParam('f', {
    initial: PRESETS[0][1],
    get: () => exprText,
    set: (v) => { if (typeof v === 'string' && v.trim()) mi.set(v); },
  });

  const drag = dragHandle(cv.canvas, {
    sideways: true,
    hitTest(x) {
      const cx = w2sX(cVal, cv.width || 560);
      return Math.abs(x - cx) < 18 ? 'c' : null;
    },
    onDrag(_, x) {
      const next = Math.max(-3.5, Math.min(3.5, Math.round(s2wX(x, cv.width || 560) * 10) / 10));
      if (next !== cVal) {
        cVal = next;
        cSlider.value = cVal;
        recompute();
      }
    },
    handles: () => [{
      id: 'c',
      x: w2sX(cVal, cv.width || 560),
      y: (cv.height || 400) * 0.5,
      label: T(
        `Target point c = ${num(cVal, 1)}. Use Left/Right arrows to move c.`,
        `Titik target c = ${num(cVal, 1)}. Gunakan panah Kiri/Kanan untuk menggeser c.`
      ),
    }],
    keyStep: 12,
  });

  function draw() {
    const { ctx, width: W, height: H } = cv;
    const info = analyzeAtC();

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Clip region for graph
    const plotX = padL, plotY = padT, plotW = W - padL - padR, plotH = H - padT - padB;

    // Grid lines
    const niceStep = (span) => {
      const raw = span / 6;
      const pow = 10 ** Math.floor(Math.log10(Math.max(1e-6, raw)));
      const frac = raw / pow;
      return (frac <= 1.5 ? 1 : frac <= 3.5 ? 2 : frac <= 7 ? 5 : 10) * pow;
    };
    const xStep = niceStep(xHi - xLo);
    const yStep = niceStep(yHi - yLo);

    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    ctx.font = `500 11px ${FONT}`;
    ctx.fillStyle = '#94a3b8';

    for (let x = Math.ceil(xLo / xStep) * xStep; x <= xHi + 1e-9; x += xStep) {
      const sx = w2sX(x, W);
      ctx.beginPath(); ctx.moveTo(sx, plotY); ctx.lineTo(sx, plotY + plotH); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(fmtTick(x), sx, plotY + plotH + 6);
    }
    for (let y = Math.ceil(yLo / yStep) * yStep; y <= yHi + 1e-9; y += yStep) {
      const sy = w2sY(y, H);
      ctx.beginPath(); ctx.moveTo(plotX, sy); ctx.lineTo(plotX + plotW, sy); ctx.stroke();
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(fmtTick(y), plotX - 6, sy);
    }

    // Axes
    ctx.strokeStyle = 'rgba(226,232,240,0.45)';
    ctx.lineWidth = 1.5;
    if (xLo <= 0 && xHi >= 0) {
      const ax = w2sX(0, W);
      ctx.beginPath(); ctx.moveTo(ax, plotY); ctx.lineTo(ax, plotY + plotH); ctx.stroke();
    }
    if (yLo <= 0 && yHi >= 0) {
      const ay = w2sY(0, H);
      ctx.beginPath(); ctx.moveTo(plotX, ay); ctx.lineTo(plotX + plotW, ay); ctx.stroke();
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(plotX, plotY, plotW, plotH);
    ctx.clip();

    // Shaded δ-neighborhood strip around c
    const sxL = w2sX(cVal - delta, W);
    const sxR = w2sX(cVal + delta, W);
    const sxC = w2sX(cVal, W);
    ctx.fillStyle = 'rgba(88,196,221,0.10)';
    ctx.fillRect(sxL, plotY, sxR - sxL, plotH);

    // Vertical guide line at x = c
    ctx.strokeStyle = info.statusKey === 'asymptote' ? 'rgba(251,113,133,0.75)' : 'rgba(226,232,240,0.45)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(sxC, plotY); ctx.lineTo(sxC, plotY + plotH); ctx.stroke();
    ctx.setLineDash([]);

    // Vertical asymptotes detected by study()
    if (graph) {
      ctx.strokeStyle = 'rgba(251,113,133,0.5)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 4]);
      for (const wx of graph.walls) {
        const sx = w2sX(wx, W);
        ctx.beginPath(); ctx.moveTo(sx, plotY); ctx.lineTo(sx, plotY + plotH); ctx.stroke();
      }
      ctx.setLineDash([]);

      // Curve branches
      ctx.strokeStyle = CYAN;
      ctx.lineWidth = 2.6;
      ctx.lineJoin = 'round';
      for (const line of graph.lines) {
        if (line.length < 2) continue;
        ctx.beginPath();
        line.forEach(([x, y], i) => {
          const sx = w2sX(x, W), sy = w2sY(y, H);
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
      }

      // Open & filled endpoints (holes/jumps) from graph.ends
      for (const end of graph.ends) {
        const ex = w2sX(end.x, W), ey = w2sY(end.y, H);
        ctx.beginPath();
        ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
        if (end.filled) {
          ctx.fillStyle = CYAN; ctx.fill();
        } else {
          ctx.fillStyle = '#0b1220'; ctx.fill();
          ctx.strokeStyle = CYAN; ctx.lineWidth = 2.2; ctx.stroke();
        }
      }
    }

    // Explicitly mark limit target(s) & f(c) at x = c
    if (typeof info.limL === 'number') {
      const ly = w2sY(info.limL, H);
      ctx.beginPath(); ctx.arc(sxC, ly, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#0b1220'; ctx.fill();
      ctx.strokeStyle = info.statusKey === 'continuous' ? GREEN : LEFT_COL;
      ctx.lineWidth = 2.4; ctx.stroke();
    }
    if (typeof info.limR === 'number' && (typeof info.limL !== 'number' || Math.abs(info.limR - info.limL) > 1e-2)) {
      const ry = w2sY(info.limR, H);
      ctx.beginPath(); ctx.arc(sxC, ry, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#0b1220'; ctx.fill();
      ctx.strokeStyle = RIGHT_COL;
      ctx.lineWidth = 2.4; ctx.stroke();
    }
    if (info.fc !== null) {
      const fy = w2sY(info.fc, H);
      ctx.beginPath(); ctx.arc(sxC, fy, 5, 0, Math.PI * 2);
      ctx.fillStyle = info.statusKey === 'continuous' ? GREEN : '#ffffff';
      ctx.fill();
    }

    // Approach beads at c - δ (left, magenta) and c + δ (right, amber)
    const drawBead = (x, y, color, tag) => {
      if (y === null || !Number.isFinite(y)) return;
      const sx = w2sX(x, W), sy = w2sY(y, H);
      if (sy < plotY - 20 || sy > plotY + plotH + 20) return;

      // Dashed projections to x-axis and y-axis
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(sx, sy); ctx.lineTo(plotX, sy);
      ctx.moveTo(sx, sy); ctx.lineTo(sx, plotY + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      ctx.beginPath(); ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      ctx.strokeStyle = '#0b1220'; ctx.lineWidth = 1.8; ctx.stroke();

      ctx.fillStyle = color;
      ctx.font = `700 11px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(tag, sx, sy - 9);
    };
    drawBead(info.xL, info.yL, LEFT_COL, 'c − δ');
    drawBead(info.xR, info.yR, RIGHT_COL, 'c + δ');

    ctx.restore();

    // Label for x = c at top of plot
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `700 12px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`c = ${num(cVal, 1)}`, Math.max(plotX + 30, Math.min(plotX + plotW - 30, sxC)), 6);

    // Status badge top-right
    const badgeColor = info.statusKey === 'continuous' ? GREEN
      : info.statusKey === 'hole' ? '#38bdf8'
      : info.statusKey === 'jump' ? RIGHT_COL
      : RED;
    const badgeLabel = info.statusKey === 'continuous' ? T('Continuous', 'Kontinu')
      : info.statusKey === 'hole' ? T('Hole (Limit exists)', 'Lubang (Limit ada)')
      : info.statusKey === 'jump' ? T('Jump (No two-sided limit)', 'Lompatan (Limit dua sisi tak ada)')
      : info.statusKey === 'asymptote' ? T('Asymptote', 'Asimtot tegak')
      : T('One-sided / Gap', 'Satu sisi / Celah');
    ctx.fillStyle = badgeColor;
    ctx.font = `700 11px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(badgeLabel, W - padR, 7);

    // Readout underneath canvas
    cv.readout(10, 10, 320, 110);
    ctx.font = `700 12px ${FONT}`;
    ctx.fillStyle = LEFT_COL;
    ctx.fillText(
      T(
        `Left (x → c⁻): f(${num(info.xL, 2)}) = ${fmtVal(info.yL)}  →  lim⁻ = ${fmtVal(info.limL, 2)}`,
        `Kiri (x → c⁻): f(${num(info.xL, 2)}) = ${fmtVal(info.yL)}  →  lim⁻ = ${fmtVal(info.limL, 2)}`
      ),
      14, 24
    );
    ctx.fillStyle = RIGHT_COL;
    ctx.fillText(
      T(
        `Right (x → c⁺): f(${num(info.xR, 2)}) = ${fmtVal(info.yR)}  →  lim⁺ = ${fmtVal(info.limR, 2)}`,
        `Kanan (x → c⁺): f(${num(info.xR, 2)}) = ${fmtVal(info.yR)}  →  lim⁺ = ${fmtVal(info.limR, 2)}`
      ),
      14, 44
    );
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(
      T(
        `Two-sided limit = ${info.twoSided === null ? 'does not exist' : fmtVal(info.twoSided, 2)}  ·  f(c) = ${fmtVal(info.fc, 2)}`,
        `Limit dua sisi = ${info.twoSided === null ? 'tidak ada' : fmtVal(info.twoSided, 2)}  ·  f(c) = ${fmtVal(info.fc, 2)}`
      ),
      14, 64
    );
    ctx.fillStyle = badgeColor;
    ctx.font = `600 12px ${FONT}`;
    ctx.fillText(info.statusText, 14, 84);

    cv.canvas.setAttribute('aria-label', T(
      `Limits and continuity for f(x) = ${exprText} at c = ${num(cVal, 1)}. ${info.statusText}.`,
      `Limit dan kekontinuan untuk f(x) = ${exprText} di c = ${num(cVal, 1)}. ${info.statusText}.`
    ));
  }

  const runner = loop((dt) => {
    if (cv.resizes !== seenResizes) {
      seenResizes = cv.resizes;
      recompute();
    }
    if (animating) {
      delta = Math.max(0.01, delta * Math.exp(-1.15 * dt));
      deltaSlider.value = Number(delta.toFixed(2));
      if (delta <= 0.012) {
        delta = 0.01;
        deltaSlider.value = 0.01;
        animating = false;
        animBtn.label = { en: 'Animate x → c', id: 'Animasi x → c' };
      }
      if (zoomIn) recompute(); else dirty = true;
    }
    if (dirty) {
      dirty = false;
      draw();
    }
  });

  recompute();
  draw();
  runner.start();

  return {
    destroy() {
      runner.stop();
      drag.destroy();
      mi.destroy();
      cv.destroy();
    },
  };
}
