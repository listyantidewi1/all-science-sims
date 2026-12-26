import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, slider, button, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { mathInput } from '../../../lib/mathinput.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { study, slope } from '../function-plotter/graph.js';

const PRESETS = [
  ['cubic', 'x^3 - 3x', { en: 'Cubic', id: 'Kubik' }, (x) => 3 * x * x - 3],
  ['parab', 'x^2', { en: 'Parabola', id: 'Parabola' }, (x) => 2 * x],
  ['sine', 'sin(x)', { en: 'Sine', id: 'Sinus' }, (x) => Math.cos(x)],
  ['expo', 'e^x - 1', { en: 'Exponential', id: 'Eksponensial' }, (x) => Math.exp(x)],
  ['bumpy', 'sin(2x) + 0.3x', { en: 'Tilted wave', id: 'Gelombang miring' }, (x) => 2 * Math.cos(2 * x) + 0.3],
  ['abs', '|x|', { en: 'Absolute value (corner)', id: 'Nilai mutlak (sudut tajam)' }, null],
];

const BLUE = '#58c4dd';
const AMBER = '#f59e0b';
const YELLOW = '#ffd866';
const RED = '#ef4444';
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const fmt = (v, digits = 2) => {
    if (!Number.isFinite(v)) return T('no value here', 'tidak ada nilai di sini');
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

  let kind = 'cubic';
  let exprText = PRESETS[0][1];
  let rule = null;
  let f = (x) => x * x * x - 3 * x;
  let exactDf = PRESETS[0][3];
  let cuts = [];
  let fGraph = null;
  let dGraph = null;
  let xMin = -3;
  let xMax = 3;
  let yRangeF = [-4, 4];
  let yRangeD = [-4, 4];
  let x0 = 1.0;
  let dirty = true;
  let seenResizes = -1;

  const dfAt = (x) => {
    if (exactDf) {
      const v = exactDf(x);
      return Number.isFinite(v) ? v : null;
    }
    const s = slope(f, x);
    return s !== null && Number.isFinite(s) ? s : null;
  };
  const dfNum = (x) => {
    const v = dfAt(x);
    return v === null ? NaN : v;
  };

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  const padL = 44;
  const padR = 18;
  const w2sX = (x, W) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
  const s2wX = (sx, W) => xMin + ((sx - padL) / Math.max(1, W - padL - padR)) * (xMax - xMin);
  const w2sY = (y, panelH, [yLo, yHi], yOff) => {
    const raw = yOff + 24 + ((yHi - y) / Math.max(1e-6, yHi - yLo)) * (panelH - 42);
    return Math.max(yOff - 2000, Math.min(yOff + panelH + 2000, raw));
  };

  function autoRange(graph, fallback = [-4, 4]) {
    const ys = graph.lines.flat().map((p) => p[1]).filter((y) => Number.isFinite(y) && Math.abs(y) < 1e4).sort((a, b) => a - b);
    if (ys.length < 4) return fallback;
    const lo = ys[Math.floor(ys.length * 0.05)];
    const hi = ys[Math.floor(ys.length * 0.95)];
    if (lo >= fallback[0] * 0.92 && hi <= fallback[1] * 0.92 && hi - lo > 0.6) return fallback;
    const pad = Math.max(0.8, (hi - lo) * 0.22);
    const a = Math.min(-0.5, lo - pad);
    const b = Math.max(0.5, hi + pad);
    const lim = Math.min(80, Math.max(2, Math.max(Math.abs(a), Math.abs(b))));
    return [-lim, lim];
  }

  function recompute() {
    if (!rule) return;
    const cols = Math.max(240, Math.round(cv.width || 560));
    fGraph = study(f, cuts, xMin, xMax, cols);
    dGraph = study(dfNum, cuts, xMin, xMax, cols);
    yRangeF = autoRange(fGraph, [-4, 4]);
    yRangeD = autoRange(dGraph, [-4, 4]);
    dirty = true;
    updateAria();
  }

  const mi = mathInput({
    initial: PRESETS[0][1],
    placeholder: 'x^3 - 3x',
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
      exactDf = match && !parsed.letters.length ? match[3] : null;
      recompute();
    },
  });
  left.append(mi.el, canvasWrap);

  const ownOpt = { value: 'own', label: { en: 'Your own function', id: 'Fungsimu sendiri' } };
  const kindSel = select({
    label: { en: 'Function', id: 'Fungsi' },
    key: 'function',
    options: [...PRESETS.map(([id, expr, name]) => ({ value: id, label: `${tr(name)}: ${expr}` })), ownOpt],
    value: kind,
    onChange: (v) => {
      const p = PRESETS.find((e) => e[0] === v);
      kind = v;
      if (!p) { mi.input.focus(); return; }
      exactDf = p[3];
      mi.set(p[1]);
    },
  });
  registerParam('f', {
    get: () => (kind === 'own' ? exprText.trim() : ''),
    initial: '',
    set: (v) => {
      const s = String(v ?? '').trim().slice(0, 200);
      if (!s) return;
      const match = PRESETS.find((p) => p[1].replace(/\s+/g, '') === s.replace(/\s+/g, ''));
      kind = match ? match[0] : 'own';
      kindSel.value = kind;
      mi.set(s);
    },
  });

  const xSlider = slider({
    label: { en: 'Point x', id: 'Titik x' },
    key: 'x',
    min: xMin,
    max: xMax,
    step: 0.05,
    value: x0,
    format: (v) => v.toFixed(2),
    onInput: (v) => { x0 = v; dirty = true; updateAria(); },
  });
  const xInputEl = xSlider.el.querySelector('input');

  function setRange(lo, hi) {
    xMin = lo;
    xMax = hi;
    const step = Number(((hi - lo) / 120).toPrecision(1)) || 0.05;
    xInputEl.min = String(lo);
    xInputEl.max = String(hi);
    xInputEl.step = String(step);
    x0 = Math.max(lo + step, Math.min(hi - step, x0));
    xSlider.value = x0;
    recompute();
  }

  const zoomInB = button({ label: { en: 'Zoom +', id: 'Perbesar +' }, onClick: () => { const h = Math.max(0.75, (xMax - xMin) / 4); setRange(-h, h); } });
  const zoomOutB = button({ label: { en: 'Zoom −', id: 'Perkecil −' }, onClick: () => { const h = Math.min(12, (xMax - xMin)); setRange(-h, h); } });
  const resetB = button({ label: { en: 'Reset view', id: 'Reset' }, onClick: () => { x0 = 1; setRange(-3, 3); } });

  ctrlPanel.append(kindSel.el, mi.slidersEl, xSlider.el, row(zoomInB, zoomOutB, resetB));

  ctrlPanel.appendChild(labPanel({
    title: { en: 'Derivative lab: slope of the tangent', id: 'Lab turunan: kemiringan garis singgung' },
    filename: 'derivative-lab.csv',
    predict: {
      en: 'For f(x) = x³ − 3x, the curve rises, reaches a peak, falls to a valley, and rises again. Where do you expect f\'(x) to equal 0, and what sign will f\'(x) have between the peak and the valley?',
      id: 'Untuk f(x) = x³ − 3x, kurva naik, mencapai puncak, turun ke lembah, lalu naik lagi. Di mana kamu memperkirakan f\'(x) bernilai 0, dan apa tanda f\'(x) di antara puncak dan lembah?',
    },
    procedure: [
      { en: 'Choose x³ − 3x. Move Point x to −1,5, −1,0, 0, 1,0 and 1,5, pressing Record at each value.', id: 'Pilih x³ − 3x. Geser Titik x ke −1,5, −1,0, 0, 1,0, dan 1,5, lalu tekan Catat di setiap nilai.' },
      { en: 'Switch to sin(x). Record f(x) and f\'(x) at x = 0, x = 1,55 and x = 3,0.', id: 'Beralih ke sin(x). Catat f(x) dan f\'(x) di x = 0, x = 1,55, dan x = 3,0.' },
      { en: 'Type |x| in the f(x) box and record f\'(x) at x = −1, x = 0 and x = 1.', id: 'Ketik |x| pada kotak f(x) lalu catat f\'(x) di x = −1, x = 0, dan x = 1.' },
    ],
    columns: [
      { key: 'fn', label: { en: 'f(x)', id: 'f(x)' } },
      { key: 'x', label: { en: 'x', id: 'x' }, format: (v) => fmt(v, 2) },
      { key: 'y', label: { en: 'f(x)', id: 'f(x)' }, format: (v) => (typeof v === 'number' ? fmt(v, 2) : String(v)) },
      { key: 'dy', label: { en: "f'(x)", id: "f'(x)" }, format: (v) => (typeof v === 'number' ? fmt(v, 2) : String(v)) },
    ],
    graph: false,
    sheetRows: 8,
    conclude: {
      en: 'How does the sign of f\'(x) relate to whether f(x) is rising, falling or turning, and what happened to f\'(x) at the corner of |x|? Use numbers from your table.',
      id: 'Bagaimana hubungan tanda f\'(x) dengan naik, turun, atau berbaliknya f(x), dan apa yang terjadi pada f\'(x) di sudut tajam |x|? Pakai angka dari tabelmu.',
    },
    source: () => {
      const y = f(x0);
      const dy = dfAt(x0);
      return {
        fn: exprText.trim(),
        x: Number(x0.toFixed(2)),
        y: Number.isFinite(y) ? Number(y.toFixed(3)) : T('no value', 'tak ada nilai'),
        dy: dy !== null ? Number(dy.toFixed(3)) : T('no tangent', 'tak ada garis singgung'),
      };
    },
  }).el);

  function updateAria() {
    const y = f(x0);
    const dy = dfAt(x0);
    const yStr = Number.isFinite(y) ? fmt(y, 2) : T('not defined', 'tidak terdefinisi');
    const dyStr = dy !== null ? fmt(dy, 2) : T('no tangent here', 'tidak ada garis singgung di sini');
    cv.canvas.setAttribute('aria-label', T(
      `Top graph f(x) = ${exprText} with tangent at x = ${fmt(x0, 2)}, f(x) = ${yStr}. Bottom graph f'(x), slope = ${dyStr}.`,
      `Grafik atas f(x) = ${exprText} dengan garis singgung di x = ${fmt(x0, 2)}, f(x) = ${yStr}. Grafik bawah f'(x), kemiringan = ${dyStr}.`
    ));
  }

  function drawPanel(ctx, W, h, yOff, title, graph, yRange, isDeriv) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, yOff + 20, W - padL - padR, h - 34);
    ctx.clip();

    const stepX = xMax - xMin > 8 ? 2 : 1;
    ctx.strokeStyle = 'rgba(148,163,184,0.16)';
    ctx.lineWidth = 1;
    for (let x = Math.ceil(xMin / stepX) * stepX; x <= xMax + 1e-6; x += stepX) {
      const sx = w2sX(x, W);
      ctx.beginPath(); ctx.moveTo(sx, yOff + 20); ctx.lineTo(sx, yOff + h - 14); ctx.stroke();
    }
    const yZero = w2sY(0, h, yRange, yOff);
    const xZero = w2sX(0, W);
    ctx.strokeStyle = 'rgba(203,213,225,0.58)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(padL, yZero); ctx.lineTo(W - padR, yZero);
    ctx.moveTo(xZero, yOff + 20); ctx.lineTo(xZero, yOff + h - 14);
    ctx.stroke();

    // Vertical asymptotes from cuts.
    if (graph?.walls?.length) {
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(239,68,68,0.65)';
      ctx.lineWidth = 1.2;
      for (const wx of graph.walls) {
        const sx = w2sX(wx, W);
        ctx.beginPath(); ctx.moveTo(sx, yOff + 20); ctx.lineTo(sx, yOff + h - 14); ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    // Continuous curve branches (never joined across discontinuities/corners).
    ctx.strokeStyle = isDeriv ? AMBER : BLUE;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const line of graph?.lines ?? []) {
      let started = false;
      for (let i = 0; i < line.length; i++) {
        const [x, y] = line[i];
        if (!Number.isFinite(y) || Math.abs(y) > 1e6) { started = false; continue; }
        // In f'(x), break cleanly across jump corners like |x| where dy jumps abruptly.
        if (isDeriv && started && i > 0 && Math.abs(y - line[i - 1][1]) > (yRange[1] - yRange[0]) * 0.45) {
          started = false;
        }
        const sx = w2sX(x, W);
        const sy = w2sY(y, h, yRange, yOff);
        if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
      }
    }
    ctx.stroke();

    // Vertical guide at x0.
    const sx0 = w2sX(x0, W);
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = 'rgba(255,216,102,0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(sx0, yOff + 20); ctx.lineTo(sx0, yOff + h - 14); ctx.stroke();
    ctx.setLineDash([]);

    // Tangent line on top panel & point marker on both panels.
    const y0 = isDeriv ? dfAt(x0) : f(x0);
    if (y0 !== null && Number.isFinite(y0)) {
      const sy0 = w2sY(y0, h, yRange, yOff);
      if (!isDeriv) {
        const m = dfAt(x0);
        if (m !== null) {
          const span = (xMax - xMin) * 0.28;
          ctx.strokeStyle = YELLOW;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(w2sX(x0 - span, W), w2sY(y0 - m * span, h, yRange, yOff));
          ctx.lineTo(w2sX(x0 + span, W), w2sY(y0 + m * span, h, yRange, yOff));
          ctx.stroke();
        }
      }
      ctx.fillStyle = RED;
      ctx.beginPath(); ctx.arc(sx0, sy0, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();

    // Frame, y-axis range labels & panel title (all >= 11px and inside canvas).
    ctx.strokeStyle = 'rgba(148,163,184,0.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, yOff + 20, W - padL - padR, h - 34);

    ctx.fillStyle = isDeriv ? AMBER : BLUE;
    ctx.font = `700 12px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillText(title, padL + 4, yOff + 14);

    ctx.fillStyle = 'rgba(203,213,225,0.75)';
    ctx.font = `11px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(fmtTick(yRange[1]), padL - 6, yOff + 29);
    ctx.fillText('0', padL - 6, yZero + 4);
    ctx.fillText(fmtTick(yRange[0]), padL - 6, yOff + h - 16);

    if (isDeriv) {
      ctx.textAlign = 'center';
      for (let x = Math.ceil(xMin / stepX) * stepX; x <= xMax + 1e-6; x += stepX) {
        const sx = w2sX(x, W);
        if (sx < padL + 8 || sx > W - padR - 8) continue;
        ctx.fillText(fmtTick(x), sx, yOff + h - 2);
      }
    }
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width;
    const H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const halfH = Math.floor(H / 2);
    drawPanel(ctx, W, halfH, 0, 'f(x)', fGraph, yRangeF, false);
    drawPanel(ctx, W, H - halfH, halfH, T("f'(x) — tangent slope", "f'(x) — kemiringan garis singgung"), dGraph, yRangeD, true);

    const y0 = f(x0);
    const dy = dfAt(x0);
    const yStr = Number.isFinite(y0) ? `= ${fmt(y0, 2)}` : `: ${T('no value here', 'tidak ada nilai di sini')}`;
    const dyStr = dy !== null ? `= ${fmt(dy, 2)}` : `: ${T('no tangent here', 'tidak ada garis singgung di sini')}`;
    cv.readout(8, 8, 560, 48);
    ctx.font = `700 13px ui-monospace, Menlo, Consolas, monospace`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(`x = ${fmt(x0, 2)}   f(x) ${yStr}`, 14, 26);
    ctx.fillStyle = YELLOW;
    ctx.fillText(`f'(x) ${dyStr}`, 14, 46);
  }

  const drag = dragHandle(cv.canvas, {
    sideways: true,
    cursor: 'ew-resize',
    hoverCursor: 'grab',
    hitTest: (x) => (x >= padL - 8 && x <= cv.width - padR + 8 ? 'point' : null),
    onStart: (_id, x) => { xSlider.apply(s2wX(x, cv.width)); },
    onDrag: (_id, x) => { xSlider.apply(s2wX(x, cv.width)); },
    handles: () => {
      const y = f(x0);
      const halfH = Math.floor(cv.height / 2);
      const sy = Number.isFinite(y) ? Math.max(24, Math.min(halfH - 18, w2sY(y, halfH, yRangeF, 0))) : halfH / 2;
      return [{ id: 'point', x: w2sX(x0, cv.width), y: sy, label: T('Point x on curve (Left/Right arrow keys)', 'Titik x pada kurva (tombol panah Kiri/Kanan)') }];
    },
    keyStep: 6,
  });

  const animator = loop(() => {
    if (cv.resizes !== seenResizes) {
      seenResizes = cv.resizes;
      recompute();
    }
    if (!dirty) return;
    dirty = false;
    draw();
  });
  animator.start();

  return () => {
    animator.stop();
    drag.destroy();
    mi.destroy();
    cv.destroy();
  };
}
