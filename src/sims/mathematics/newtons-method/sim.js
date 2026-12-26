import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, slider, button, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { mathInput } from '../../../lib/mathinput.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { study, slope } from '../function-plotter/graph.js';

const TOL = 1e-10; // converged when |f(x)| < TOL (or |Δx| < TOL with tiny |f|)
const MAX_ABS_X = 1e6;
const MIN_SLOPE = 1e-9;
const STEP_RATE = 1.45; // tangent steps per second during animated replay
const HOME_HX = 3;
const PAD_L = 46;
const PAD_R = 18;
const PAD_T = 18;
const PAD_B = 30;
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const MONO = 'ui-monospace, Menlo, Consolas, monospace';

const COLORS = {
  bg: '#0b1220',
  grid: 'rgba(148,163,184,0.16)',
  axis: 'rgba(203,213,225,0.72)',
  tick: 'rgba(203,213,225,0.82)',
  curve: '#38bdf8',
  wall: 'rgba(255,123,114,0.72)',
  tangent: '#fbbf24',
  vertical: 'rgba(251,191,36,0.52)',
  start: '#fde047',
  dot: '#f87171',
  root: '#34d399',
  error: '#ff7b72',
  muted: '#cbd5e1',
};

const PRESETS = {
  cubic1: {
    expr: 'x^3 - 2x - 5',
    label: 'x³ − 2x − 5',
    f: (x) => x * x * x - 2 * x - 5,
    df: (x) => 3 * x * x - 2,
    defaultY: [-10, 10],
  },
  cubic2: {
    expr: 'x^3 - x',
    label: 'x³ − x',
    f: (x) => x * x * x - x,
    df: (x) => 3 * x * x - 1,
    defaultY: [-3, 3],
  },
  expoZero: {
    expr: 'e^x - 2',
    label: 'e^x − 2',
    f: (x) => Math.exp(x) - 2,
    df: (x) => Math.exp(x),
    defaultY: [-3, 12],
  },
  cosFn: {
    expr: 'cos(x) - 0.5x',
    label: { en: 'cos(x) − 0.5x', id: 'cos(x) − 0,5x' },
    f: (x) => Math.cos(x) - 0.5 * x,
    df: (x) => -Math.sin(x) - 0.5,
    defaultY: [-3, 2.5],
  },
  sqrt2: {
    expr: 'x^2 - 2',
    label: 'x² − 2',
    f: (x) => x * x - 2,
    df: (x) => 2 * x,
    defaultY: [-3, 8],
  },
};

const STYLE_ID = 'newtons-method-styles';
const CSS = `
.nm-zoom .btn, .nm-play .btn { min-width: 40px; min-height: 40px; padding: 6px 12px; justify-content: center; }
.nm-zoom { align-items: center; }
.nm-zoom__label { font-size: var(--type-sm); color: var(--color-muted); margin-right: auto; }`;

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const s = document.createElement('style');
  s.id = STYLE_ID;
  s.textContent = CSS;
  document.head.appendChild(s);
}

const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n) => String(n).replace(/\d/g, (d) => SUBS[Number(d)]);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const niceStep = (size) => {
  const safe = Math.max(1e-9, size);
  const p = 10 ** Math.floor(Math.log10(safe));
  const m = safe / p;
  return p * (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10);
};
const placesOf = (step) => Math.max(0, Math.min(6, -Math.floor(Math.log10(Math.max(1e-9, step)))));

function matchPreset(text) {
  const trimmed = String(text ?? '').trim();
  for (const [k, v] of Object.entries(PRESETS)) {
    if (v.expr === trimmed) return k;
  }
  return 'own';
}

export function mount(rootEl) {
  ensureStyles();
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const isId = () => getLocale() === 'id';

  const left = document.createElement('div');
  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';

  // ---- state ----------------------------------------------------------------
  const params = { kind: 'cubic1', x0: 2.5, maxIter: 8 };
  const view = { cx: 0, hx: HOME_HX, yMin: -10, yMax: 10 };

  let currentParsed = null;
  let currentValues = {};
  let currentText = PRESETS.cubic1.expr;
  let compiledF = PRESETS.cubic1.f;
  let graph = { lines: [], walls: [], ends: [], roots: [], turns: [], crowded: false, wild: false };
  let run = { x0: params.x0, xs: [], steps: [], status: 'empty', cycling: false, stoppedStep: 0, badNextX: null };
  let cleared = false;
  let progress = 0;
  let playing = false;
  let dirty = true;
  let drawnFor = '';
  let ready = false;
  let dragStartX = null;
  let dragged = false;

  // ---- formatting (always finite, decimal comma in ID) ----------------------
  function fmtNum(v, digits = 6) {
    if (!Number.isFinite(v)) return '—';
    const clean = Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v;
    return num(clean, digits).replace(/-/g, '−');
  }

  function fmtCompact(v, digits = 3) {
    if (!Number.isFinite(v)) return '—';
    if (Math.abs(v) >= 1e5 || (v !== 0 && Math.abs(v) < 1e-4)) return fmtExp(v);
    const clean = Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v;
    return num(clean, digits).replace(/-/g, '−');
  }

  function fmtExp(v) {
    if (!Number.isFinite(v)) return '—';
    if (v === 0) return '0';
    const s = v.toExponential(2);
    return (isId() ? s.replace('.', ',') : s).replace(/-/g, '−');
  }

  function fmtTick(v, step) {
    if (!Number.isFinite(v)) return '';
    if (Math.abs(v) < step * 1e-6) return '0';
    if (Math.abs(v) >= 1e5 || step < 1e-3) return fmtExp(v);
    const d = placesOf(step);
    return num(Number(v.toFixed(d))).replace(/-/g, '−');
  }

  const xDigits = () => Math.max(2, placesOf(view.hx / 40));

  // ---- function evaluation --------------------------------------------------
  function evalF(x) {
    if (!Number.isFinite(x)) return NaN;
    try {
      const preset = PRESETS[params.kind];
      return preset ? preset.f(x) : compiledF(x);
    } catch {
      return NaN;
    }
  }

  function evalDF(x) {
    if (!Number.isFinite(x)) return null;
    try {
      const preset = PRESETS[params.kind];
      if (preset) {
        const d = preset.df(x);
        return Number.isFinite(d) ? d : null;
      }
      return slope(compiledF, x);
    } catch {
      return null;
    }
  }

  function activeLabel() {
    const preset = PRESETS[params.kind];
    return preset ? tr(preset.label) : currentText.trim() || 'f(x)';
  }

  // ---- coordinate transforms ------------------------------------------------
  const xMin = () => view.cx - view.hx;
  const xMax = () => view.cx + view.hx;
  const plotW = () => Math.max(1, cv.width - PAD_L - PAD_R);
  const plotH = () => Math.max(1, cv.height - PAD_T - PAD_B);
  const w2sX = (x) => PAD_L + ((x - xMin()) / (2 * view.hx)) * plotW();
  const w2sY = (y) => clamp(PAD_T + ((view.yMax - y) / Math.max(1e-12, view.yMax - view.yMin)) * plotH(), -1e5, 1e5);
  const s2wX = (sx) => xMin() + ((sx - PAD_L) / plotW()) * (2 * view.hx);

  // ---- curve study & y auto-fit ---------------------------------------------
  function updateGraph() {
    const cuts = currentParsed ? currentParsed.cuts(currentValues) : [];
    const cols = Math.max(240, Math.round(plotW()));
    graph = study(evalF, cuts, xMin(), xMax(), cols);
    drawnFor = `${cv.width} ${cv.height}`;
  }

  function curveSamples() {
    return graph.lines
      .flat()
      .map((p) => p[1])
      .filter((y) => Number.isFinite(y) && Math.abs(y) < 1e12);
  }

  function curveVisible() {
    const ys = curveSamples();
    if (!ys.length) return true;
    const inView = ys.filter((y) => y >= view.yMin && y <= view.yMax).length;
    return inView > ys.length * 0.12;
  }

  function fitY({ usePresetDefault = false } = {}) {
    const preset = PRESETS[params.kind];
    if (usePresetDefault && preset && Math.abs(view.cx) < 1e-9 && Math.abs(view.hx - HOME_HX) < 1e-9) {
      [view.yMin, view.yMax] = preset.defaultY;
      return;
    }
    const ys = curveSamples().sort((a, b) => a - b);
    if (!ys.length) {
      view.yMin = -8;
      view.yMax = 8;
      return;
    }
    const trim = graph.walls.length ? 0.12 : 0.08;
    const iLo = Math.floor(ys.length * trim);
    const iHi = Math.max(iLo, Math.ceil(ys.length * (1 - trim)) - 1);
    let lo = Math.min(0, ys[iLo]);
    let hi = Math.max(0, ys[iHi]);
    const y0 = evalF(params.x0);
    const coreSpan = Math.max(1e-6, hi - lo);
    if (Number.isFinite(y0) && Math.abs(y0) < 1e12 && Math.abs(y0) <= Math.max(20, coreSpan * 2.5)) {
      lo = Math.min(lo, y0);
      hi = Math.max(hi, y0);
    }
    let span = hi - lo;
    if (span < 1e-6) {
      const mid = (lo + hi) / 2;
      const pad = Math.max(2, Math.abs(mid) * 0.5);
      lo = Math.min(0, mid - pad);
      hi = Math.max(0, mid + pad);
      span = hi - lo;
    }
    const pad = span * 0.16;
    view.yMin = lo - pad;
    view.yMax = hi + pad;
    if (view.yMin > -span * 0.08) view.yMin = -span * 0.14;
    if (view.yMax < span * 0.08) view.yMax = span * 0.14;
  }

  // ---- Newton iteration engine ----------------------------------------------
  function computeRun(x0) {
    const y0 = evalF(x0);
    if (!Number.isFinite(y0)) {
      return { x0, xs: [], steps: [], status: 'undefined_start', cycling: false, stoppedStep: 0, badNextX: null };
    }
    const df0 = evalDF(x0);
    const xs = [{ x: x0, y: y0, df: df0 }];
    const steps = [];
    if (Math.abs(y0) < TOL) {
      return { x0, xs, steps, status: 'converged', cycling: false, stoppedStep: 0, badNextX: null };
    }

    let status = null;
    let stoppedStep = 0;
    let badNextX = null;

    for (let i = 0; i < params.maxIter; i++) {
      const cur = xs[xs.length - 1];
      if (cur.df === null || !Number.isFinite(cur.df)) {
        status = 'no_slope';
        stoppedStep = i;
        break;
      }
      if (Math.abs(cur.df) < MIN_SLOPE) {
        status = 'flat_tangent';
        stoppedStep = i;
        break;
      }
      const next = cur.x - cur.y / cur.df;
      if (!Number.isFinite(next) || Math.abs(next) > MAX_ABS_X) {
        status = 'diverged';
        stoppedStep = i + 1;
        break;
      }
      const nextY = evalF(next);
      if (!Number.isFinite(nextY)) {
        steps.push({ fromX: cur.x, fromY: cur.y, toX: next, toY: null, leftDomain: true });
        status = 'left_domain';
        stoppedStep = i + 1;
        badNextX = next;
        break;
      }
      const nextDF = evalDF(next);
      steps.push({ fromX: cur.x, fromY: cur.y, toX: next, toY: nextY, leftDomain: false });
      xs.push({ x: next, y: nextY, df: nextDF });
      const dx = Math.abs(next - cur.x);
      if (Math.abs(nextY) < TOL || (dx < TOL && Math.abs(nextY) < 1e-4)) {
        status = 'converged';
        stoppedStep = i + 1;
        break;
      }
    }

    let cycling = false;
    if (!status) {
      status = 'max_iter';
      stoppedStep = steps.length;
      if (xs.length >= 3) {
        const last = xs[xs.length - 1];
        if (Math.abs(last.y) > 1e-6) {
          for (let j = 0; j <= xs.length - 3; j++) {
            if (Math.abs(xs[j].x - last.x) < 1e-4) {
              cycling = true;
              break;
            }
          }
        }
      }
    }
    return { x0, xs, steps, status, cycling, stoppedStep, badNextX };
  }

  function iterate(x0, { animate = false } = {}) {
    cleared = false;
    params.x0 = x0;
    run = computeRun(x0);
    if (animate && !animator.reduceMotion && run.steps.length > 0) {
      progress = 0;
      playing = true;
    } else {
      progress = run.steps.length;
      playing = false;
    }
    syncPlayButton();
    describeCanvas();
    dirty = true;
  }

  // ---- mathInput bar (above canvas) -----------------------------------------
  let lastFormula = '';
  const mi = mathInput({
    initial: PRESETS.cubic1.expr,
    placeholder: 'x^3 - 2x - 5',
    onChange(parsed, values, text, fromUser) {
      currentParsed = parsed;
      currentValues = values;
      currentText = text;
      compiledF = parsed.compile(values);

      if (fromUser) {
        const matched = matchPreset(text);
        params.kind = matched;
        if (ready) kindSel.value = matched;
      }

      if (!ready) return;

      const formulaChanged = text.trim() !== lastFormula;
      lastFormula = text.trim();
      updateGraph();
      if (formulaChanged) {
        fitY({ usePresetDefault: params.kind !== 'own' });
      } else if (!curveVisible()) {
        fitY();
      }
      iterate(params.x0, { animate: formulaChanged && !fromUser });
    },
    onEnter() {
      if (!ready) return;
      iterate(params.x0, { animate: true });
    },
  });

  left.append(mi.el, canvasWrap);
  rootEl.append(left, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  // ---- controls -------------------------------------------------------------
  const presetOptions = [
    ...Object.entries(PRESETS).map(([k, v]) => ({ value: k, label: v.label })),
    { value: 'own', label: { en: 'My own function', id: 'Fungsimu sendiri' } },
  ];

  const kindSel = select({
    label: { en: 'Function', id: 'Fungsi' },
    key: 'f-x',
    options: presetOptions,
    value: params.kind,
    onChange: (v) => {
      params.kind = v;
      if (v === 'own') return;
      const preset = PRESETS[v];
      if (!preset) return;
      view.cx = 0;
      view.hx = HOME_HX;
      syncX0Range();
      lastFormula = '';
      mi.set(preset.expr);
    },
  });

  registerParam('f', {
    get: () => (kindSel.value === 'own' ? currentText : ''),
    set: (v) => {
      const s = String(v).slice(0, 200).trim();
      if (!s) return;
      const matched = matchPreset(s);
      params.kind = matched;
      kindSel.value = matched;
      lastFormula = '';
      mi.set(s);
    },
    initial: '',
  });

  const x0Slider = slider({
    label: { en: 'Start x₀', id: 'Awal x₀' },
    key: 'x0',
    min: -HOME_HX,
    max: HOME_HX,
    step: 0.05,
    value: params.x0,
    format: (v) => v.toFixed(xDigits()),
    onInput: (v) => {
      iterate(v, { animate: false });
    },
  });
  const x0Input = x0Slider.el.querySelector('input');

  function syncX0Range() {
    const step = 10 ** Math.floor(Math.log10(Math.max(1e-4, view.hx / 40))) * 5;
    const lo = Math.ceil(xMin() / step - 1e-9) * step;
    const hi = Math.floor(xMax() / step + 1e-9) * step;
    x0Input.min = lo.toFixed(6);
    x0Input.max = hi.toFixed(6);
    x0Input.step = step.toFixed(6);
    if (params.x0 < lo || params.x0 > hi) {
      params.x0 = clamp(params.x0, lo, hi);
    }
    x0Slider.value = params.x0;
  }

  const itSlider = slider({
    label: { en: 'Max iterations', id: 'Iterasi maks.' },
    key: 'max-iterations',
    min: 1,
    max: 25,
    step: 1,
    value: params.maxIter,
    onInput: (v) => {
      params.maxIter = v;
      if (!cleared) iterate(params.x0, { animate: false });
    },
  });

  const playBtn = button({
    label: { en: '↻ Replay', id: '↻ Putar ulang' },
    primary: true,
    onClick: () => {
      if (cleared) {
        iterate(params.x0, { animate: true });
        return;
      }
      if (run.steps.length === 0) return;
      if (playing) {
        playing = false;
      } else if (progress >= run.steps.length - 1e-6) {
        progress = 0;
        playing = true;
      } else {
        playing = true;
      }
      syncPlayButton();
      dirty = true;
    },
  });

  const stepBtn = button({
    label: { en: 'Step →', id: 'Langkah →' },
    onClick: () => {
      if (cleared) {
        cleared = false;
        run = computeRun(params.x0);
        progress = Math.min(1, run.steps.length);
        playing = false;
      } else if (run.steps.length > 0) {
        playing = false;
        if (progress >= run.steps.length - 1e-6) {
          progress = 0;
        } else {
          progress = Math.min(run.steps.length, Math.floor(progress + 1e-6) + 1);
        }
      }
      syncPlayButton();
      describeCanvas();
      dirty = true;
    },
  });

  const clearBtn = button({
    label: { en: 'Clear', id: 'Bersihkan' },
    onClick: () => {
      cleared = true;
      playing = false;
      progress = 0;
      run = { x0: params.x0, xs: [], steps: [], status: 'empty', cycling: false, stoppedStep: 0, badNextX: null };
      syncPlayButton();
      describeCanvas();
      dirty = true;
    },
  });

  function syncPlayButton() {
    if (playing) {
      playBtn.label = { en: '⏸ Pause', id: '⏸ Jeda' };
    } else if (!cleared && run.steps.length > 0 && progress < run.steps.length - 1e-6) {
      playBtn.label = { en: '▶ Play', id: '▶ Putar' };
    } else {
      playBtn.label = { en: '↻ Replay', id: '↻ Putar ulang' };
    }
  }

  const playRow = row(playBtn, stepBtn, clearBtn);
  playRow.classList.add('nm-play');

  function zoomX(factor) {
    const nextHx = clamp(view.hx * factor, 0.05, 500);
    const ratio = nextHx / view.hx;
    if (factor < 1) {
      // Zoom in toward the converged root (if visible) or starting guess x0.
      const last = run.xs.length ? run.xs[run.xs.length - 1].x : params.x0;
      const target = !cleared && run.status === 'converged' && last >= xMin() && last <= xMax()
        ? last
        : clamp(params.x0, xMin(), xMax());
      view.cx = clamp(target + (view.cx - target) * ratio, -1e5, 1e5);
    } else if (nextHx >= HOME_HX) {
      // Pull center gently back toward 0 when zooming out wide.
      view.cx = Math.abs(view.cx) < nextHx * 0.6 ? 0 : view.cx * 0.5;
    }
    view.hx = nextHx;
    syncX0Range();
    updateGraph();
    fitY();
    if (!cleared) iterate(params.x0, { animate: false });
    else dirty = true;
  }

  function resetView() {
    view.cx = 0;
    view.hx = HOME_HX;
    syncX0Range();
    updateGraph();
    fitY({ usePresetDefault: params.kind !== 'own' });
    if (!cleared) iterate(params.x0, { animate: false });
    else dirty = true;
  }

  const zoomLabel = document.createElement('span');
  zoomLabel.className = 'nm-zoom__label';
  zoomLabel.textContent = T('x-range', 'Rentang x');

  const zoomInBtn = button({ label: '+', onClick: () => zoomX(0.5) });
  zoomInBtn.el.setAttribute('aria-label', T('Zoom in x-range', 'Perbesar rentang x'));
  zoomInBtn.el.title = T('Zoom in x-range', 'Perbesar rentang x');

  const zoomOutBtn = button({ label: '−', onClick: () => zoomX(2) });
  zoomOutBtn.el.setAttribute('aria-label', T('Zoom out x-range', 'Perkecil rentang x'));
  zoomOutBtn.el.title = T('Zoom out x-range', 'Perkecil rentang x');

  const zoomResetBtn = button({ label: { en: 'Reset', id: 'Atur ulang' }, onClick: resetView });
  zoomResetBtn.el.setAttribute('aria-label', T('Reset view', 'Atur ulang tampilan'));
  zoomResetBtn.el.title = T('Reset view', 'Atur ulang tampilan');

  const zoomRow = row(zoomLabel, zoomInBtn, zoomOutBtn, zoomResetBtn);
  zoomRow.classList.add('nm-zoom');

  ctrlPanel.append(kindSel.el, mi.slidersEl, x0Slider.el, itSlider.el, playRow, zoomRow);

  // ---- canvas pointer + keyboard dragHandle ---------------------------------
  const drag = dragHandle(cv.canvas, {
    sideways: true,
    cursor: 'crosshair',
    hoverCursor: 'ew-resize',
    hitTest(sx, sy) {
      if (sx >= PAD_L && sx <= cv.width - PAD_R && sy >= PAD_T && sy <= cv.height - PAD_B) return 'x0';
      return null;
    },
    onStart(_id, sx) {
      dragStartX = sx;
      dragged = false;
      const nextX = clamp(s2wX(sx), xMin(), xMax());
      x0Slider.value = nextX;
      iterate(nextX, { animate: false });
    },
    onDrag(_id, sx) {
      if (dragStartX !== null && Math.abs(sx - dragStartX) > 4) dragged = true;
      const nextX = clamp(s2wX(sx), xMin(), xMax());
      x0Slider.value = nextX;
      iterate(nextX, { animate: false });
    },
    onEnd() {
      if (!dragged && !animator.reduceMotion && run.steps.length > 0) {
        progress = 0;
        playing = true;
        syncPlayButton();
        dirty = true;
      }
      dragStartX = null;
      left.dispatchEvent(new Event('change', { bubbles: true }));
    },
    handles: () => {
      const y0 = evalF(params.x0);
      const hy = Number.isFinite(y0) ? clamp(w2sY(y0), PAD_T, cv.height - PAD_B) : clamp(w2sY(0), PAD_T, cv.height - PAD_B);
      return [{
        id: 'x0',
        x: clamp(w2sX(params.x0), PAD_L, cv.width - PAD_R),
        y: hy,
        label: T('Starting guess x₀ (use left and right arrow keys)', 'Tebakan awal x₀ (gunakan tombol panah kiri dan kanan)'),
      }];
    },
    keyStep: 5,
  });

  // ---- Lab panel (full bilingual EN / ID) -----------------------------------
  const lab = labPanel({
    title: {
      en: "Newton's method lab — starting point vs steps",
      id: 'Lab metode Newton — titik awal vs jumlah langkah',
    },
    filename: 'newtons-method-lab.csv',
    columns: [
      { key: 'func', label: { en: 'f(x)', id: 'f(x)' } },
      { key: 'x0', label: { en: 'Start x₀', id: 'Awal x₀' }, format: (v) => v.toFixed(3) },
      { key: 'iters', label: { en: 'Steps', id: 'Langkah' } },
      { key: 'root', label: { en: 'Final x', id: 'x akhir' }, format: (v) => v.toFixed(6) },
      { key: 'fAbs', label: { en: '|f(x)|', id: '|f(x)|' }, format: (v) => v.toExponential(2) },
    ],
    graph: { x: 'x0', y: 'iters' },
    sheetRows: 10,
    predict: {
      en: "Suppose you start twice as far from the root of f(x) = x³ − 2x − 5 (for example, at x₀ = 3.0 instead of x₀ = 2.5). Will Newton's method need about twice as many steps, or only one or two more?",
      id: 'Misalkan kamu mulai dua kali lebih jauh dari akar f(x) = x³ − 2x − 5 (misalnya di x₀ = 3,0 alih-alih x₀ = 2,5). Apakah metode Newton akan membutuhkan kira-kira dua kali lebih banyak langkah, atau hanya satu atau dua langkah lebih banyak?',
    },
    procedure: [
      {
        en: 'Keep f(x) = x³ − 2x − 5 and Max iterations = 8. Set Start x₀ = 2.50, then click Record.',
        id: 'Biarkan f(x) = x³ − 2x − 5 dan Iterasi maks. = 8. Atur Awal x₀ = 2,50, lalu klik Catat.',
      },
      {
        en: 'With the same function and Max iterations = 8, test x₀ = 3.00, 1.50, 0.50, and −2.00. Click Record after each one.',
        id: 'Dengan fungsi yang sama dan Iterasi maks. = 8, uji x₀ = 3,00, 1,50, 0,50, dan −2,00. Klik Catat setelah masing-masing.',
      },
      {
        en: 'Switch to f(x) = x³ − x (keep Max iterations = 8). Test x₀ = 0.60, 0.50, 0.45, and 0.40 and record each run.',
        id: 'Ganti ke f(x) = x³ − x (biarkan Iterasi maks. = 8). Uji x₀ = 0,60, 0,50, 0,45, dan 0,40 lalu catat tiap percobaan.',
      },
      {
        en: 'Return to x³ − 2x − 5 at x₀ = 2.50. Set Max iterations = 3 and record; compare |f(x)| with your 8-iteration row.',
        id: 'Kembali ke x³ − 2x − 5 di x₀ = 2,50. Atur Iterasi maks. = 3 dan catat; bandingkan |f(x)| dengan baris 8 iterasimu.',
      },
      {
        en: 'Type a function of your own (such as x^2 - 5 or x^3 - 2x + 2), choose Start x₀, and record what happens.',
        id: 'Ketik fungsimu sendiri (misalnya x^2 - 5 atau x^3 - 2x + 2), pilih Awal x₀, lalu catat apa yang terjadi.',
      },
    ],
    conclude: {
      en: 'How does starting farther from a root, or shifting x₀ slightly near a turning point, affect the number of steps and which root is reached? Support your claim with numbers from your table.',
      id: 'Bagaimana pengaruh mulai lebih jauh dari akar, atau menggeser x₀ sedikit di dekat titik balik, terhadap banyaknya langkah dan akar yang dicapai? Dukung kesimpulanmu dengan angka dari tabelmu.',
    },
    source: () => {
      if (cleared || run.xs.length === 0) {
        throw new Error(T(
          'Pick a starting x₀ inside the domain first',
          'Pilih tebakan awal x₀ di dalam domain terlebih dahulu'
        ));
      }
      const last = run.xs[run.xs.length - 1];
      if (!Number.isFinite(last.x) || !Number.isFinite(last.y)) {
        throw new Error(T(
          'No real value to record at this x₀',
          'Tidak ada nilai real untuk dicatat pada x₀ ini'
        ));
      }
      return {
        func: activeLabel(),
        x0: run.xs[0].x,
        iters: run.xs.length - 1,
        root: last.x,
        fAbs: Math.abs(last.y),
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- status & readout text ------------------------------------------------
  function statusSummary() {
    if (cleared || run.status === 'empty') {
      return {
        color: COLORS.muted,
        text: T(
          "Click or drag the graph, or move Start x₀, to run Newton's method",
          'Klik atau seret grafik, atau geser Awal x₀, untuk menjalankan metode Newton'
        ),
      };
    }
    if (run.status === 'undefined_start') {
      return {
        color: COLORS.error,
        text: T(
          `f(x₀) has no real value at x₀ = ${fmtNum(run.x0, xDigits())} — move x₀ into the domain`,
          `f(x₀) tidak punya nilai real di x₀ = ${fmtNum(run.x0, xDigits())} — geser x₀ ke dalam domain`
        ),
      };
    }
    const total = run.steps.length;
    const shown = Math.min(total, Math.floor(progress + 1e-6));
    if (shown < total) {
      const pt = run.xs[Math.min(shown, run.xs.length - 1)];
      return {
        color: COLORS.tangent,
        text: T(
          `Step ${shown} / ${total}: x${sub(shown)} ≈ ${fmtNum(pt.x, 6)}   f(x${sub(shown)}) = ${fmtExp(pt.y)}`,
          `Langkah ${shown} / ${total}: x${sub(shown)} ≈ ${fmtNum(pt.x, 6)}   f(x${sub(shown)}) = ${fmtExp(pt.y)}`
        ),
      };
    }
    const last = run.xs[run.xs.length - 1];
    const nSteps = run.xs.length - 1;
    switch (run.status) {
      case 'converged':
        if (nSteps === 0) {
          return {
            color: COLORS.root,
            text: T(
              `x₀ = ${fmtNum(last.x, 6)} is already a root   f(x₀) = ${fmtExp(last.y)}`,
              `x₀ = ${fmtNum(last.x, 6)} sudah merupakan akar   f(x₀) = ${fmtExp(last.y)}`
            ),
          };
        }
        return {
          color: COLORS.root,
          text: T(
            `Converged (${nSteps} ${nSteps === 1 ? 'step' : 'steps'}): x ≈ ${fmtNum(last.x, 6)}   f(x) = ${fmtExp(last.y)}`,
            `Konvergen (${nSteps} langkah): x ≈ ${fmtNum(last.x, 6)}   f(x) = ${fmtExp(last.y)}`
          ),
        };
      case 'flat_tangent':
        return {
          color: COLORS.error,
          text: T(
            `Stopped (step ${run.stoppedStep}): horizontal tangent f'(x) ≈ 0 at x ≈ ${fmtNum(last.x, 6)}`,
            `Berhenti (langkah ${run.stoppedStep}): garis singgung mendatar f'(x) ≈ 0 di x ≈ ${fmtNum(last.x, 6)}`
          ),
        };
      case 'no_slope':
        return {
          color: COLORS.error,
          text: T(
            `Stopped (step ${run.stoppedStep}): no tangent slope at x ≈ ${fmtNum(last.x, 6)} (corner, jump, or vertical tangent)`,
            `Berhenti (langkah ${run.stoppedStep}): tidak ada gradien garis singgung di x ≈ ${fmtNum(last.x, 6)} (sudut tajam, loncatan, atau tegak)`
          ),
        };
      case 'diverged':
        return {
          color: COLORS.error,
          text: T(
            `Diverged (step ${run.stoppedStep}): next guess left |x| ≤ 10⁶ (last x ≈ ${fmtCompact(last.x, 3)})`,
            `Divergen (langkah ${run.stoppedStep}): tebakan berikutnya melampaui |x| ≤ 10⁶ (x terakhir ≈ ${fmtCompact(last.x, 3)})`
          ),
        };
      case 'left_domain':
        return {
          color: COLORS.error,
          text: T(
            `Stopped (step ${run.stoppedStep}): f has no real value at x${sub(run.stoppedStep)} ≈ ${fmtNum(run.badNextX, 6)}`,
            `Berhenti (langkah ${run.stoppedStep}): f tidak punya nilai real di x${sub(run.stoppedStep)} ≈ ${fmtNum(run.badNextX, 6)}`
          ),
        };
      default:
        return {
          color: COLORS.tangent,
          text: run.cycling
            ? T(
                `Did not converge (cycling, ${nSteps} steps): x ≈ ${fmtNum(last.x, 6)}   f(x) = ${fmtExp(last.y)}`,
                `Tidak konvergen (bersiklus, ${nSteps} langkah): x ≈ ${fmtNum(last.x, 6)}   f(x) = ${fmtExp(last.y)}`
              )
            : T(
                `Did not converge (${nSteps} ${nSteps === 1 ? 'step' : 'steps'}): x ≈ ${fmtNum(last.x, 6)}   f(x) = ${fmtExp(last.y)}`,
                `Tidak konvergen (${nSteps} langkah): x ≈ ${fmtNum(last.x, 6)}   f(x) = ${fmtExp(last.y)}`
              ),
        };
    }
  }

  function startDetailText() {
    const y0 = evalF(params.x0);
    const df0 = evalDF(params.x0);
    const yStr = Number.isFinite(y0) ? `= ${fmtCompact(y0, 3)}` : `: ${T('no real value', 'tidak ada nilai real')}`;
    const dStr = df0 !== null && Number.isFinite(df0) ? `= ${fmtCompact(df0, 3)}` : `: ${T('none', 'tidak ada')}`;
    return `x₀ = ${fmtNum(params.x0, xDigits())}   f(x₀) ${yStr}   f'(x₀) ${dStr}`;
  }

  function windowNoteText() {
    if (!graph.lines.some((l) => l.length > 1)) {
      return T(
        'f has no real value in this x-window — zoom out (−) to search wider',
        'f tidak punya nilai real di jendela x ini — perkecil (−) untuk melihat lebih luas'
      );
    }
    const pxPerX = plotW() / (2 * view.hx);
    const pxPerY = plotH() / Math.max(1e-12, view.yMax - view.yMin);
    const diffScale = Math.abs(pxPerX / pxPerY - 1) > 0.12;
    const range = `x: [${fmtCompact(xMin(), 2)}; ${fmtCompact(xMax(), 2)}] · y: [${fmtCompact(view.yMin, 2)}; ${fmtCompact(view.yMax, 2)}]`;
    return diffScale
      ? `${range} · ${T('different axis scales', 'skala sumbu berbeda')}`
      : range;
  }

  function describeCanvas() {
    const summary = statusSummary().text;
    cv.canvas.setAttribute(
      'aria-label',
      T(
        `Newton's method graph for f(x) = ${activeLabel()}. ${summary}.`,
        `Grafik metode Newton untuk f(x) = ${activeLabel()}. ${summary}.`
      )
    );
  }

  // ---- drawing --------------------------------------------------------------
  function drawGridAndAxes(ctx, W, H) {
    const pL = PAD_L, pR = W - PAD_R, pT = PAD_T, pB = H - PAD_B;
    const sx = niceStep((2 * view.hx * 64) / (pR - pL));
    const sy = niceStep(((view.yMax - view.yMin) * 48) / (pB - pT));

    ctx.lineWidth = 1;
    ctx.strokeStyle = COLORS.grid;
    ctx.beginPath();
    for (let k = Math.ceil(xMin() / sx); k * sx <= xMax() + sx * 1e-9; k++) {
      const gx = w2sX(k * sx);
      if (gx < pL - 0.5 || gx > pR + 0.5) continue;
      ctx.moveTo(gx, pT);
      ctx.lineTo(gx, pB);
    }
    for (let k = Math.ceil(view.yMin / sy); k * sy <= view.yMax + sy * 1e-9; k++) {
      const gy = w2sY(k * sy);
      if (gy < pT - 0.5 || gy > pB + 0.5) continue;
      ctx.moveTo(pL, gy);
      ctx.lineTo(pR, gy);
    }
    ctx.stroke();

    // plot frame border (subtle)
    ctx.strokeStyle = 'rgba(148,163,184,0.28)';
    ctx.strokeRect(pL, pT, pR - pL, pB - pT);

    // axes
    const ox = clamp(w2sX(0), pL, pR);
    const oy = clamp(w2sY(0), pT, pB);
    ctx.strokeStyle = COLORS.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (view.yMin <= 0 && view.yMax >= 0) {
      ctx.moveTo(pL, oy);
      ctx.lineTo(pR, oy);
    }
    if (xMin() <= 0 && xMax() >= 0) {
      ctx.moveTo(ox, pT);
      ctx.lineTo(ox, pB);
    }
    ctx.stroke();

    // tick labels along bottom & left margins (never overlap plot or clip)
    ctx.fillStyle = COLORS.tick;
    ctx.font = `11px ${FONT}`;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
    let lastLabelRight = -Infinity;
    for (let k = Math.ceil(xMin() / sx); k * sx <= xMax() + sx * 1e-9; k++) {
      const vx = k * sx;
      const gx = w2sX(vx);
      if (gx < pL + 10 || gx > pR - 14) continue;
      const lbl = fmtTick(vx, sx);
      const w = ctx.measureText(lbl).width;
      if (gx - w / 2 < lastLabelRight + 6) continue;
      ctx.fillText(lbl, gx, pB + 6);
      lastLabelRight = gx + w / 2;
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    let lastLabelY = Infinity;
    for (let k = Math.ceil(view.yMin / sy); k * sy <= view.yMax + sy * 1e-9; k++) {
      const vy = k * sy;
      const gy = w2sY(vy);
      if (gy < pT + 8 || gy > pB - 8) continue;
      if (Math.abs(gy - lastLabelY) < 16) continue;
      ctx.fillText(fmtTick(vy, sy), pL - 6, gy);
      lastLabelY = gy;
    }

    // axis names
    ctx.font = `italic 13px Georgia, serif`;
    ctx.fillStyle = '#e8eef9';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('x', pR - 2, oy - 5 < pT + 14 ? oy + 16 : oy - 5);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('y', ox + 6 > pR - 16 ? ox - 14 : ox + 6, pT + 2);
  }

  function drawArrowTip(ctx, x1, y1, x2, y2, color) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 16) return;
    const ux = dx / len;
    const uy = dy / len;
    const sz = 6;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - ux * sz - uy * (sz * 0.55), y2 - uy * sz + ux * (sz * 0.55));
    ctx.lineTo(x2 - ux * sz + uy * (sz * 0.55), y2 - uy * sz - ux * (sz * 0.55));
    ctx.closePath();
    ctx.fill();
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width;
    const H = cv.height;
    const pL = PAD_L, pR = W - PAD_R, pT = PAD_T, pB = H - PAD_B;

    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, W, H);
    drawGridAndAxes(ctx, W, H);

    // Clip curve, asymptotes, and tangent segments inside the plot frame
    ctx.save();
    ctx.beginPath();
    ctx.rect(pL, pT, pR - pL, pB - pT);
    ctx.clip();

    // Vertical asymptotes from study()
    if (graph.walls.length && !graph.wild) {
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = COLORS.wall;
      ctx.lineWidth = 1.4;
      for (const wx of graph.walls) {
        const sx = w2sX(wx);
        ctx.beginPath();
        ctx.moveTo(sx, pT);
        ctx.lineTo(sx, pB);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    // Function curve from study() — breaks/asymptotes/gaps never connect
    ctx.strokeStyle = COLORS.curve;
    ctx.lineWidth = graph.wild ? 1.2 : 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const seg of graph.lines) {
      let first = true;
      for (const [x, y] of seg) {
        if (!Number.isFinite(y)) { first = true; continue; }
        const sx = w2sX(x);
        const sy = w2sY(y);
        if (first) { ctx.moveTo(sx, sy); first = false; }
        else ctx.lineTo(sx, sy);
      }
    }
    ctx.stroke();

    // Open/filled endpoints at jumps, holes, and domain ends
    for (const e of graph.ends) {
      if (!Number.isFinite(e.y)) continue;
      const sx = w2sX(e.x);
      const sy = w2sY(e.y);
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = e.filled ? COLORS.curve : COLORS.bg;
      ctx.fill();
      ctx.strokeStyle = e.filled ? COLORS.bg : COLORS.curve;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Newton iteration tangents and vertical returns
    const totalSteps = run.steps.length;
    const shownProg = cleared ? 0 : clamp(progress, 0, totalSteps);
    const axisY = w2sY(0);

    if (!cleared && run.xs.length > 0) {
      for (let i = 0; i < totalSteps; i++) {
        const frac = clamp(shownProg - i, 0, 1);
        if (frac <= 0) break;
        const st = run.steps[i];
        const tanFrac = clamp(frac / 0.65, 0, 1);
        const x1 = w2sX(st.fromX);
        const y1 = w2sY(st.fromY);
        const x2 = w2sX(st.toX);
        const tx = x1 + (x2 - x1) * tanFrac;
        const ty = y1 + (axisY - y1) * tanFrac;

        // Tangent line (x_i, f(x_i)) -> (x_{i+1}, 0)
        ctx.strokeStyle = COLORS.tangent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        if (tanFrac >= 0.99 && st.toX >= xMin() && st.toX <= xMax()) {
          drawArrowTip(ctx, x1, y1, x2, axisY, COLORS.tangent);
        }

        // If step left the domain at (toX, 0), draw an error cross on the x-axis
        if (st.leftDomain && tanFrac >= 0.99 && st.toX >= xMin() && st.toX <= xMax()) {
          ctx.beginPath();
          ctx.arc(x2, axisY, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = COLORS.bg;
          ctx.fill();
          ctx.strokeStyle = COLORS.error;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x2 - 4, axisY - 4);
          ctx.lineTo(x2 + 4, axisY + 4);
          ctx.moveTo(x2 + 4, axisY - 4);
          ctx.lineTo(x2 - 4, axisY + 4);
          ctx.stroke();
          continue;
        }

        // Vertical dashed return (x_{i+1}, 0) -> (x_{i+1}, f(x_{i+1}))
        if (!st.leftDomain && frac > 0.65) {
          const vertFrac = clamp((frac - 0.65) / 0.35, 0, 1);
          const y2 = w2sY(st.toY);
          const vy = axisY + (y2 - axisY) * vertFrac;
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = COLORS.vertical;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x2, axisY);
          ctx.lineTo(x2, vy);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // Draw guide vertical line from (x0, 0) to (x0, f(x0)) so x0 is anchored on x-axis too
      const sx0 = w2sX(run.xs[0].x);
      const sy0 = w2sY(run.xs[0].y);
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = 'rgba(253,224,71,0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sx0, axisY);
      ctx.lineTo(sx0, sy0);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (!cleared && run.status === 'undefined_start') {
      // Show x0 marker on the x-axis as an open red circle when f(x0) has no real value
      const sx0 = w2sX(params.x0);
      ctx.beginPath();
      ctx.arc(sx0, axisY, 7, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.bg;
      ctx.fill();
      ctx.strokeStyle = COLORS.error;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Iterate points & non-overlapping labels
    const drawnBoxes = [];
    const placeLabel = (text, x, y, color) => {
      ctx.font = `bold 11px ${MONO}`;
      const tw = ctx.measureText(text).width;
      const th = 12;
      let lx = x + 9;
      let ly = y - 10;
      if (lx + tw > pR - 4) lx = x - tw - 9;
      if (ly - th < pT + 2) ly = y + 14;
      if (lx < pL + 2 || lx + tw > pR - 2 || ly < pT + th || ly > pB - 2) return;
      const box = [lx - 2, ly - th, lx + tw + 2, ly + 2];
      for (const b of drawnBoxes) {
        if (box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]) return;
      }
      drawnBoxes.push(box);
      ctx.fillStyle = 'rgba(11,18,32,0.78)';
      ctx.fillRect(box[0], box[1], box[2] - box[0], box[3] - box[1]);
      ctx.fillStyle = color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(text, lx, ly);
    };

    if (!cleared && run.xs.length > 0) {
      const completedPoints = Math.min(run.xs.length - 1, Math.floor(shownProg + 1e-6));
      const allDone = shownProg >= totalSteps - 1e-6;

      // Draw intermediate dots x_1 .. x_k
      for (let i = 1; i <= completedPoints; i++) {
        const pt = run.xs[i];
        const sx = w2sX(pt.x);
        const sy = w2sY(pt.y);
        const isFinalRoot = allDone && run.status === 'converged' && i === run.xs.length - 1;
        if (isFinalRoot) {
          // Green diamond for converged root (distinct shape + color)
          const r = 6.5;
          ctx.beginPath();
          ctx.moveTo(sx, sy - r);
          ctx.lineTo(sx + r, sy);
          ctx.lineTo(sx, sy + r);
          ctx.lineTo(sx - r, sy);
          ctx.closePath();
          ctx.fillStyle = COLORS.root;
          ctx.fill();
          ctx.strokeStyle = COLORS.bg;
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = COLORS.dot;
          ctx.fill();
          ctx.strokeStyle = COLORS.bg;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Draw draggable starting handle x_0 prominently on top
      const p0 = run.xs[0];
      const sx0 = w2sX(p0.x);
      const sy0 = w2sY(p0.y);
      ctx.beginPath();
      ctx.arc(sx0, sy0, 9, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(253,224,71,0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(sx0, sy0, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.start;
      ctx.fill();
      ctx.strokeStyle = COLORS.bg;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Priority labels: x_0 first, then final point, then intermediate points
      placeLabel('x₀', sx0, sy0, COLORS.start);
      if (completedPoints >= 1) {
        const lastPt = run.xs[completedPoints];
        const lastColor = allDone && run.status === 'converged' ? COLORS.root : '#ffffff';
        placeLabel(`x${sub(completedPoints)}`, w2sX(lastPt.x), w2sY(lastPt.y), lastColor);
      }
      for (let i = 1; i < completedPoints; i++) {
        const pt = run.xs[i];
        placeLabel(`x${sub(i)}`, w2sX(pt.x), w2sY(pt.y), '#e2e8f0');
      }
    }

    ctx.restore();

    // Off-screen step indicator at left/right border of x-axis
    if (!cleared && run.steps.length > 0) {
      const shownCount = Math.min(totalSteps, Math.ceil(shownProg));
      let offLeft = false;
      let offRight = false;
      for (let i = 0; i < shownCount; i++) {
        if (run.steps[i].toX < xMin()) offLeft = true;
        if (run.steps[i].toX > xMax()) offRight = true;
      }
      const badgeY = clamp(axisY, pT + 14, pB - 14);
      ctx.font = `bold 11px ${FONT}`;
      ctx.fillStyle = COLORS.tangent;
      ctx.textBaseline = 'middle';
      if (offLeft) {
        ctx.textAlign = 'left';
        ctx.fillText('←', pL + 4, badgeY - 11);
      }
      if (offRight) {
        ctx.textAlign = 'right';
        ctx.fillText('→', pR - 4, badgeY - 11);
      }
    }

    // Readout below the picture via cv.readout()
    const status = statusSummary();
    const detail = startDetailText();
    const winNote = windowNoteText();
    cv.readout(8, 8, Math.max(640, W), 84);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `bold 13px ${MONO}`;
    ctx.fillStyle = status.color;
    ctx.fillText(status.text, 14, 24);
    ctx.font = `12px ${MONO}`;
    ctx.fillStyle = COLORS.start;
    ctx.fillText(detail, 14, 46);
    ctx.font = `12px ${FONT}`;
    ctx.fillStyle = COLORS.muted;
    ctx.fillText(winNote, 14, 68);
  }

  // ---- animation loop -------------------------------------------------------
  const animator = loop((dt) => {
    if (drawnFor !== `${cv.width} ${cv.height}`) {
      updateGraph();
      dirty = true;
    }
    if (playing && !cleared) {
      progress = Math.min(run.steps.length, progress + dt * STEP_RATE);
      if (progress >= run.steps.length) {
        playing = false;
        syncPlayButton();
        describeCanvas();
      }
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    draw();
  });

  // Initial setup: start with x0 = 2.5 already iterated on cubic1
  ready = true;
  lastFormula = currentText.trim();
  syncX0Range();
  updateGraph();
  fitY({ usePresetDefault: true });
  iterate(params.x0, { animate: !animator.reduceMotion });
  animator.start();

  return () => {
    animator.stop();
    drag.destroy();
    mi.destroy();
    cv.destroy();
  };
}
