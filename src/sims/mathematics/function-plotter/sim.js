import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { parseFunction, MathError } from '../../../lib/mathexpr.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { study, slope } from './graph.js';

// The first six keep the names of older versions, which are part of links that people saved.
const EXAMPLES = [
  ['cubic', 'ax^3 + bx^2 + cx + d', { en: 'Cubic', id: 'Kubik' }, { a: 1, b: 0, c: -4, d: 0 }],
  ['quadratic', 'ax^2 + bx + c', { en: 'Quadratic', id: 'Kuadrat' }, { a: 1, b: 0, c: -2 }],
  ['sine', 'a sin(bx + c) + d', { en: 'Sine wave', id: 'Gelombang sinus' }, { a: 1, b: 1, c: 0, d: 0 }],
  ['cosine', 'a cos(bx + c) + d', { en: 'Cosine wave', id: 'Gelombang kosinus' }, { a: 1, b: 1, c: 0, d: 0 }],
  ['expo', 'a e^(bx) + d', { en: 'Exponential', id: 'Eksponensial' }, { a: 1, b: 1, d: 0 }],
  ['log', 'a ln(x) + d', { en: 'Logarithm', id: 'Logaritma' }, { a: 1, d: 0 }],
  ['line', 'mx + c', { en: 'Straight line', id: 'Garis lurus' }, { m: 1, c: 0 }],
  ['abs', '|x - 2| - 1', { en: 'Absolute value', id: 'Nilai mutlak' }],
  ['circle', '√(16 - x^2)', { en: 'Half a circle', id: 'Setengah lingkaran' }],
  ['rational', '1/(x^2 - 4)', { en: 'Fraction with asymptotes', id: 'Pecahan dengan asimtot' }],
  ['hole', '(x^2 - 1)/(x - 1)', { en: 'Line with a hole', id: 'Garis berlubang' }],
  ['tan', 'tan x', { en: 'Tangent', id: 'Tangen' }],
  ['fading', '3e^(-x/4) cos(3x)', { en: 'Fading wave', id: 'Gelombang meredam' }],
  ['steps', 'floor(x)', { en: 'Staircase', id: 'Tangga' }],
];
const KEYS = [['x', 'x'], ['x²', '^2'], ['xⁿ', '^'], ['√', '√('], ['|x|', '|'], ['(', '('], [')', ')'], ['π', 'π'], ['e', 'e'], ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['ln', 'ln('], ['log₁₀', 'log(']];
const HOME = { cx: 0, cy: 0, hx: 6, ratio: 1 }; // middle, half the width, units of y in the length of one unit of x
const BLUE = '#58c4dd', YELLOW = '#ffd866', RED = '#ff7b72', GREEN = '#83c167', GREY = 'rgba(203,213,225,0.85)';
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const DRAWING = 1.6, CHANGING = 0.7; // seconds

const CSS = `
.fp-bar { min-width: 0; background: #0b1220; color: #e8eef9; padding: var(--space-3); display: grid; gap: var(--space-2); }
.fp-line { display: flex; align-items: center; gap: var(--space-2); font: 600 18px/1.3 ui-monospace, Menlo, Consolas, monospace; }
.fp-line input { flex: 1; min-width: 0; min-height: 44px; padding: 6px 12px; font: inherit; font-weight: 500; color: #fff; background: #131d31; border: 2px solid #3b4a67; border-radius: 8px; }
.fp-line input:focus-visible { outline: 2px solid ${BLUE}; outline-offset: 1px; }
.fp-line input[aria-invalid="true"] { border-color: ${RED}; }
.fp-keys { display: flex; flex-wrap: wrap; gap: 6px; }
.fp-keys button { min-width: 42px; min-height: 40px; padding: 4px 8px; border: 1px solid #3b4a67; border-radius: 6px; background: #1b2740; color: #e8eef9; font: 500 15px ${FONT}; cursor: pointer; }
.fp-keys button:hover { background: #27375a; }
.fp-read { min-height: 58px; display: flex; align-items: center; overflow-x: auto; }
.fp-read math { font-size: 22px; color: ${BLUE}; font-family: 'Cambria Math', 'STIX Two Math', math, serif; margin: 0; width: max-content; }
.fp-read p { margin: 0; font-size: 15px; color: #ffb4ad; overflow-wrap: anywhere; }
.fp-controls .btn { min-height: 44px; }
.fp-previous { margin: 0; padding: 6px 12px; color: #e8eef9; background: #131d31; font-size: 14px; overflow-wrap: anywhere; }
.fp-move .btn { padding: 8px 12px; min-width: 40px; min-height: 40px; justify-content: center; }
.fp-help { font-size: var(--type-sm); }
.fp-help summary { cursor: pointer; font-weight: 600; }
.fp-help dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: var(--space-2) 0 0; }
.fp-help dt { font-family: ui-monospace, Menlo, Consolas, monospace; }
.fp-help dd { margin: 0; color: var(--color-muted); }`;

export function mount(rootEl) {
  const T = (en, id) => tr({ en, id });
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const point = getLocale() === 'id' ? ',' : '.';

  // ---- page ----------------------------------------------------------------------------------------------------------------
  const left = make('div'), bar = make('div', 'fp-bar'), line = make('label', 'fp-line'), keys = make('div', 'fp-keys'), read = make('div', 'fp-read');
  const input = make('input');
  Object.assign(input, { type: 'text', maxLength: 200, autocomplete: 'off', spellcheck: false, placeholder: 'x^2 - 3' });
  input.setAttribute('autocapitalize', 'off');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('aria-label', T('Type a function of x', 'Ketik fungsi x'));
  line.append(make('span', '', 'f(x) ='), input);
  read.setAttribute('aria-live', 'polite');
  for (const [label, text] of KEYS) {
    const b = make('button', '', label);
    b.type = 'button';
    b.setAttribute('aria-label', T(`Insert ${label}`, `Sisipkan ${label}`));
    b.addEventListener('pointerdown', (e) => e.preventDefault()); // the text box keeps its place (and the phone its keyboard)
    b.addEventListener('click', () => {
      input.setRangeText(text, input.selectionStart, input.selectionEnd, 'end');
      typed();
    });
    keys.append(b);
  }
  bar.append(line, keys, read);
  const picture = make('div'), previous = make('p', 'fp-previous');
  previous.hidden = true;
  left.append(make('style', '', CSS), bar, previous, picture);
  const panel = make('div', 'sim-controls fp-controls');
  rootEl.append(left, panel);

  const cv = createCanvas(picture, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  // ---- state ---------------------------------------------------------------------------------------------------------------
  const values = { a: 1, b: 0, c: -4, d: 0 };
  const startOf = (letter) => values[letter] ?? 1;
  let activeText = '', rule = null, f = () => NaN, view = { ...HOME }, graph = null, x0 = 1;
  let show = { points: true, tangent: false, table: false };
  let paused = false, dirty = true, drawnFor = '', move = null; // move: the drawing that is going on, { kind, t, from }

  const half = () => ({ x: view.hx, y: ((view.hx * cv.height) / cv.width) * view.ratio });
  const px = (x) => ((x - view.cx) / view.hx + 1) * (cv.width / 2);
  const py = (y) => Math.max(-1e6, Math.min(1e6, (1 - (y - view.cy) / half().y) * (cv.height / 2)));
  const xOf = (p) => ((p * 2) / cv.width - 1) * view.hx + view.cx;

  const places = (size) => Math.max(0, Math.min(8, 2 - Math.floor(Math.log10(size || 1)) - 1));
  const near = () => Math.max(2, places(view.hx));
  /** A number for the page: short, and in powers of ten when it is far too long. */
  function say(v, digits = near()) {
    if (!Number.isFinite(v)) return T('not defined here', 'tidak terdefinisi di sini');
    if (v === 0) return '0';
    if (Math.abs(v) < 0.5 * 10 ** -digits && Math.abs(v) >= 1e-6) {
      return num(Number(v.toPrecision(2))).replace('-', '−');
    }
    if (Math.abs(v) >= 1e6 || Math.abs(v) < 1e-6) {
      const [mantissa, exponent] = v.toExponential(2).split('e');
      return `${num(Number(mantissa)).replace('-', '−')} · 10^${Number(exponent)}`;
    }
    return num(Number(v.toFixed(digits))).replace('-', '−');
  }
  function sayX(v) { // 1.5708 → π/2 for sine and its family
    const n = Math.round((v / Math.PI) * 12);
    if (!rule?.trig || !n || Math.abs(n) > 240 || Math.abs((n * Math.PI) / 12 - v) > 1e-6) return say(v);
    const g = ((a, b) => { while (b) [a, b] = [b, a % b]; return a; })(Math.abs(n), 12), p = Math.abs(n) / g, q = 12 / g;
    return `${n < 0 ? '−' : ''}${p === 1 ? '' : p}π${q === 1 ? '' : `/${q}`}`;
  }

  // ---- a new rule ----------------------------------------------------------------------------------------------------------
  function setRule(next, { animate = true } = {}) {
    if (input.value !== next) input.value = next;
    let parsed;
    try { parsed = parseFunction(next); } catch (err) {
      if (!(err instanceof MathError)) throw err;
      input.setAttribute('aria-invalid', 'true');
      read.replaceChildren(make('p', '', tr(err.text)));
      previous.textContent = T('Showing the last valid function: ', 'Menampilkan fungsi terakhir yang valid: ') + activeText;
      previous.hidden = false;
      return false;
    }
    input.removeAttribute('aria-invalid');
    previous.hidden = true;
    activeText = next;
    pick.value = exampleOf(next);
    const formula = parsed.mathml(point);
    const same = rule && formula.outerHTML === rule.formula;
    if (!same || !read.querySelector('math')) read.replaceChildren(formula);
    if (same) { describe(); return true; }
    const continuous = (g) => g && !g.walls.length && !g.ends.length && g.lines.length === 1 && !g.wild && g.lines[0].length > 1;
    const from = continuous(graph) ? f : null;
    rule = Object.assign(parsed, { formula: formula.outerHTML });
    placeSliders();
    recount();
    if (!seen()) fit();
    move = null;
    if (animate && !animator.reduceMotion && !paused) move = { kind: from && continuous(graph) ? 'change' : 'draw', t: 0, from };
    return true;
  }
  function recount() {
    f = rule.compile(values);
    graph = null;
    look();
  }
  function look() {
    const h = half();
    graph = study(f, rule.cuts(values), view.cx - h.x, view.cx + h.x, Math.round(cv.width));
    drawnFor = `${cv.width} ${cv.height}`;
    dirty = true;
    describe();
  }
  const samples = () => graph.lines.flat().map((p) => p[1]).filter((y) => Math.abs(y) < 1e100);
  function seen() {
    const ys = samples(), h = half().y;
    return !ys.length || ys.filter((y) => Math.abs(y - view.cy) < h).length > ys.length * 0.04;
  }
  /** Choose the height of the window so that the curve fills it. Beside an asymptote a part must stay outside. */
  function fit() {
    const ys = samples().sort((a, b) => a - b);
    if (!ys.length) return;
    const cut = graph.walls.length ? Math.floor(ys.length * 0.08) : 0;
    let lo = ys[cut], hi = ys[ys.length - 1 - cut];
    if (hi - lo < 1e-9 * (1 + Math.abs(hi))) { const h = (view.hx * cv.height) / cv.width; lo -= h; hi += h; }
    view.cy = (lo + hi) / 2;
    view.ratio = Math.max(1e-6, (((hi - lo) / 2) * 1.15) / ((view.hx * cv.height) / cv.width));
    look();
  }

  // ---- controls ------------------------------------------------------------------------------------------------------------
  const own = { value: 'own', label: { en: 'My own function', id: 'Fungsimu sendiri' } };
  const pick = select({
    label: { en: 'Examples', id: 'Contoh' }, key: 'function', value: 'cubic',
    options: [...EXAMPLES.map(([value, rule_, name]) => ({ value, label: `${tr(name)}: ${rule_}` })), own],
    onChange: (v) => {
      clearTimeout(waiting);
      const ex = EXAMPLES.find((e) => e[0] === v);
      if (!ex) { input.focus(); return; }
      view = { ...HOME };
      setRule(ex[1]);
      moved();
    },
  });
  // Only reset coefficients on a manual selection. Shared links omit sliders
  // at their initial values, so applying a link must retain those values.
  pick.el.addEventListener('change', () => {
    const defaults = EXAMPLES.find(([id]) => id === pick.value)?.[3];
    for (const [key, value] of Object.entries(defaults ?? {})) {
      values[key] = value;
      if (sliders.has(key)) sliders.get(key).value = value;
    }
  }, true);
  const exampleOf = (s) => EXAMPLES.find((e) => e[1] === s)?.[0] ?? 'own';
  registerParam('f', {
    get: () => (pick.value === 'own' ? activeText : ''),
    set: (v) => { if (!setRule(String(v).slice(0, 200))) pick.value = exampleOf(activeText); moved(); },
    initial: '',
  });
  let waiting = 0;
  function typed() {
    clearTimeout(waiting);
    waiting = setTimeout(() => { setRule(input.value); moved(); left.dispatchEvent(new Event('change', { bubbles: true })); }, 250); // `change`: the share link is written again
  }
  input.addEventListener('input', typed);
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    clearTimeout(waiting);
    if (setRule(input.value)) {
      moved();
      if (!paused && !animator.reduceMotion) replay();
      left.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });

  const letterBox = make('div');
  letterBox.style.cssText = 'display:grid;gap:var(--space-3)';
  const sliders = new Map();
  function placeSliders() {
    for (const letter of rule.letters) {
      if (sliders.has(letter)) continue;
      values[letter] = startOf(letter);
      sliders.set(letter, slider({
        label: letter, key: letter, min: -6, max: 6, step: 0.05, value: values[letter], format: (v) => v.toFixed(2),
        onInput: (v) => { values[letter] = v; if (rule.letters.includes(letter)) { move = null; recount(); } },
      }));
    }
    letterBox.replaceChildren(...rule.letters.map((l) => sliders.get(l).el));
    letterBox.style.display = rule.letters.length ? 'grid' : 'none';
  }

  // The view belongs to a link too: "middle x, middle y, half width, stretch".
  const viewText = () => [view.cx, view.cy, view.hx, view.ratio].map((v) => Number(v.toPrecision(6))).join('_');
  registerParam('view', {
    get: viewText, initial: viewText(),
    set: (v) => {
      const [cx, cy, hx, ratio] = String(v).split('_').map(Number);
      if (![cx, cy, hx, ratio].every(Number.isFinite) || Math.abs(cx) > 1e6 || Math.abs(cy) > 1e12 || hx < 0.005 || hx > 5000 || ratio < 1e-6 || ratio > 1e12) return;
      view = { cx, cy, hx, ratio };
      moved();
    },
  });

  const xSlider = slider({ label: { en: 'Point at x', id: 'Titik di x' }, key: 'x', min: -6, max: 6, step: 0.05, value: x0, format: (v) => v.toFixed(near()), onInput: (v) => { x0 = v; dirty = true; describe(); } });
  const xInput = xSlider.el.querySelector('input');
  /** The window moved: count again, and give the slider of the point the same ends. */
  function moved() {
    look();
    const step = 10 ** Math.floor(Math.log10(view.hx / 100)) * 5;
    const lo = Math.ceil((view.cx - view.hx) / step - 1e-9) * step, hi = Math.floor((view.cx + view.hx) / step + 1e-9) * step;
    Object.assign(xInput, { min: lo.toFixed(9), max: hi.toFixed(9), step: step.toFixed(9) });
    x0 = Math.max(lo, Math.min(hi, x0));
    xSlider.apply(x0);
  }
  const zoom = (k) => { view.hx = Math.max(0.005, Math.min(5000, view.hx * k)); moved(); };
  const pan = (dx, dy) => { view.cx += dx * view.hx; view.cy += dy * half().y; view.cx = Math.max(-1e6, Math.min(1e6, view.cx)); moved(); };
  const small = (label, name, onClick) => { const b = button({ label, onClick: () => { move = null; onClick(); left.dispatchEvent(new Event('change', { bubbles: true })); } }); b.el.setAttribute('aria-label', name); b.el.title = name; return b; };
  function replay() {
    if (input.value !== activeText) {
      clearTimeout(waiting);
      if (!setRule(input.value)) return;
      moved();
      left.dispatchEvent(new Event('change', { bubbles: true }));
    }
    paused = false;
    pauseB.label = { en: 'Pause drawing', id: 'Jeda gambar' };
    move = { kind: 'draw', t: 0, from: null }; dirty = true;
  }
  const pauseB = button({ label: { en: 'Pause drawing', id: 'Jeda gambar' }, onClick: () => {
    paused = !paused;
    pauseB.label = paused ? { en: 'Resume drawing', id: 'Lanjutkan gambar' } : { en: 'Pause drawing', id: 'Jeda gambar' };
    dirty = true;
  } });

  const moves = (...items) => { const r = row(...items); r.classList.add('fp-move'); r.style.gap = '6px'; return r; };
  const flag = (key, label, value) => toggle({ label, key, value, onChange: (on) => { show[key] = on; dirty = true; describe(); } });
  const help = make('details', 'fp-help');
  help.append(make('summary', '', T('What can I type?', 'Apa saja yang bisa diketik?')));
  const list = make('dl');
  for (const [k, v] of [
    ['2x^2 - 3x', T('powers with ^, multiplication without a sign', 'pangkat dengan ^, perkalian tanpa tanda')],
    ['(x+1)/(x-2)', T('brackets keep a fraction together', 'kurung menyatukan pecahan')],
    ['1/2x', T('is ½·x; write 1/(2x) for the other one', 'artinya ½·x; tulis 1/(2x) untuk yang lain')],
    ['√x  |x|  π  e', T('or sqrt(x), abs(x), pi', 'atau akar(x), abs(x), pi')],
    ['sin cos tan', T('x is in radians; also cot, arcsin …', 'x dalam radian; juga cot, arcsin …')],
    ['ln x  log x', T('base e and base 10; log2(x) for base 2', 'basis e dan basis 10; log2(x) atau ²log x untuk basis 2')],
    ['1e-3', T('scientific notation: 1 × 10⁻³; write 2*e for twice the constant e', 'notasi ilmiah: 1 × 10⁻³; tulis 2*e untuk dua kali konstanta e')],
    ['a x + b', T('other letters become sliders', 'huruf lain menjadi penggeser')],
    ['floor round min max', T('steps, and the smaller or larger: max(x, 0.5) or max(x; 0.5)', 'tangga, dan yang lebih kecil atau besar: max(x; 0,5)')],
  ]) list.append(make('dt', '', k), make('dd', '', v));
  help.append(list);

  panel.append(
    pick.el, letterBox,
    row(button({ label: { en: '▶ Draw it again', id: '▶ Gambar ulang' }, primary: true, onClick: replay }), pauseB),
    xSlider.el,
    flag('points', { en: 'Mark roots and turning points', id: 'Tandai akar dan titik balik' }, true).el,
    flag('tangent', { en: 'Tangent at the point', id: 'Garis singgung di titik itu' }, false).el,
    flag('table', { en: 'Start with a table of points', id: 'Mulai dari tabel titik' }, false).el,
    moves(
      small('+', T('Zoom in', 'Perbesar'), () => zoom(0.5)), small('−', T('Zoom out', 'Perkecil'), () => zoom(2)),
      small('←', T('Look further left', 'Lihat lebih ke kiri'), () => pan(-0.5, 0)), small('→', T('Look further right', 'Lihat lebih ke kanan'), () => pan(0.5, 0)),
      small('↑', T('Look further up', 'Lihat lebih ke atas'), () => pan(0, 0.5)), small('↓', T('Look further down', 'Lihat lebih ke bawah'), () => pan(0, -0.5)),
    ),
    row(
      small(T('Fit the height', 'Paskan tingginya'), T('Fit the height of the window to the curve', 'Paskan tinggi jendela dengan kurva'), () => { fit(); }),
      small(T('Normal view', 'Tampilan awal'), T('Back to the normal view', 'Kembali ke tampilan awal'), () => { view = { ...HOME }; moved(); }),
    ),
    help,
  );

  panel.append(labPanel({
    title: { en: 'Lab: input and output', id: 'Lab: masukan dan keluaran' },
    filename: 'function-plotter.csv',
    predict: {
      en: 'For f(x) = x^2, how do you think f(−2) and f(2) compare? Write your prediction and why.',
      id: 'Untuk f(x) = x^2, bagaimana menurutmu perbandingan f(−2) dan f(2)? Tulis prediksi dan alasanmu.',
    },
    procedure: [
      { en: 'Type x^2 in the function box and press Enter. Press Normal view.', id: 'Ketik x^2 di kotak fungsi, lalu tekan Enter. Tekan Tampilan awal.' },
      { en: 'Set Point at x to −2. Read f(x) below the graph and press Record.', id: 'Atur Titik di x ke −2. Baca f(x) di bawah grafik, lalu tekan Catat.' },
      { en: 'Repeat at x = −1, 0, 1 and 2 without changing the function.', id: 'Ulangi pada x = −1, 0, 1, dan 2 tanpa mengubah fungsi.' },
      { en: 'Compare the rows for opposite values of x.', id: 'Bandingkan baris untuk nilai x yang berlawanan tanda.' },
    ],
    columns: [
      { key: 'rule', label: { en: 'Function', id: 'Fungsi' } },
      { key: 'x', label: 'x', format: (v) => say(v) },
      { key: 'y', label: 'f(x)', format: (v) => say(v) },
    ],
    graph: { x: 'x', y: 'y' },
    sheetRows: 5,
    conclude: {
      en: 'What relationship do you find between f(−x) and f(x)? Support your claim with at least two pairs of measurements.',
      id: 'Hubungan apa yang kamu temukan antara f(−x) dan f(x)? Dukung kesimpulanmu dengan paling sedikit dua pasang hasil pengukuran.',
    },
    source: () => {
      if (input.value !== activeText) throw new Error(T('Finish entering a valid function first.', 'Selesaikan penulisan fungsi yang valid terlebih dahulu.'));
      const y = f(x0);
      if (!Number.isFinite(y)) throw new Error(T('Choose a point where the function has a finite real value.', 'Pilih titik dengan nilai fungsi real berhingga.'));
      return { rule: activeText, x: x0, y };
    },
  }).el);

  // ---- picture -------------------------------------------------------------------------------------------------------------
  const nice = (size) => { const p = 10 ** Math.floor(Math.log10(size)), m = size / p; return p * (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10); };
  const ticks = (mid, h, step) => { const out = []; for (let k = Math.ceil((mid - h) / step); k * step <= mid + h && out.length < 60; k++) out.push(k * step); return out; };
  const smooth = (t) => { const s = Math.max(0, Math.min(1, t)); return s * s * s * (s * (6 * s - 15) + 10); };
  const xStep = () => nice((view.hx * 2 * 58) / cv.width);

  function grid(ctx, W, H) {
    const h = half(), sx = xStep(), sy = view.ratio === 1 ? sx : nice((h.y * 2 * 46) / H);
    const label = (v, step) => (Math.abs(v) >= 1e6 || (step < 1e-4) ? v.toExponential(1).replace('.', point) : num(Number(v.toFixed(places(step) + 1)))).replace('-', '−');
    const ox = Math.max(0, Math.min(W, px(0))), oy = Math.max(0, Math.min(H, py(0)));
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(88,196,221,0.17)';
    ctx.beginPath();
    for (const x of ticks(view.cx, h.x, sx)) { ctx.moveTo(px(x), 0); ctx.lineTo(px(x), H); }
    for (const y of ticks(view.cy, h.y, sy)) { ctx.moveTo(0, py(y)); ctx.lineTo(W, py(y)); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(232,238,249,0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (py(0) >= 0 && py(0) <= H) { ctx.moveTo(0, oy); ctx.lineTo(W, oy); }
    if (px(0) >= 0 && px(0) <= W) { ctx.moveTo(ox, 0); ctx.lineTo(ox, H); }
    ctx.stroke();
    ctx.fillStyle = GREY;
    ctx.font = `12px ${FONT}`;
    ctx.textAlign = 'center';
    const under = oy + 16 < H - 2 ? oy + 15 : oy - 6;
    let right = -Infinity;
    for (const x of ticks(view.cx, h.x, sx)) {
      const pos = px(x), words = label(x, sx), width = ctx.measureText(words).width;
      if (Math.abs(x) <= sx / 2 || pos - width / 2 < 3 || pos + width / 2 > W - 22 || pos - width / 2 < right + 6) continue;
      // When the curve runs just below the x-axis, place the number above it.
      const other = under > oy ? oy - 7 : oy + 15, y = f(x);
      const at = Number.isFinite(y) && Math.abs(py(y) - (under - 5)) < 11 && other > 11 && other < H - 2 ? other : under;
      ctx.fillText(words, pos, at);
      right = pos + width / 2;
    }
    const rightSide = ox < 46;
    ctx.textAlign = rightSide ? 'left' : 'right';
    for (const y of ticks(view.cy, h.y, sy)) if (Math.abs(y) > sy / 2 && py(y) > 22 && py(y) < H - 8 && Math.abs(py(y) - oy) > 10) ctx.fillText(label(y, sy), rightSide ? ox + 6 : ox - 6, py(y) + 4);
    ctx.font = `italic 15px Georgia, serif`;
    ctx.fillStyle = '#e8eef9';
    ctx.textAlign = 'left';
    ctx.fillText('x', W - 13, oy - 7 < 12 ? oy + 16 : oy - 7);
    ctx.fillText('y', ox + 8 > W - 14 ? ox - 16 : ox + 8, 14);
  }

  function curve(ctx, upTo, blend, from) {
    ctx.strokeStyle = BLUE;
    ctx.lineWidth = graph.wild ? 1 : 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    let tip = null;
    for (const l of graph.lines) {
      let first = true;
      for (const [x, y] of l) {
        if (x > upTo) break;
        const at = blend < 1 ? from(x) * (1 - blend) + y * blend : y;
        if (!Number.isFinite(at)) { first = true; continue; }
        const p = [px(x), py(at)];
        if (first) ctx.moveTo(...p); else ctx.lineTo(...p);
        first = false;
        tip = p;
      }
    }
    ctx.stroke();
    if (blend === 1) for (const l of graph.lines) {
      if (l.length === 1 && l[0][0] <= upTo) spot(ctx, ...l[0], 'circle', BLUE, 3);
    }
    return tip;
  }

  const spot = (ctx, x, y, shape, color, size = 6, filled = true) => {
    const X = px(x), Y = py(y);
    ctx.beginPath();
    if (shape === 'square') ctx.rect(X - size * 0.85, Y - size * 0.85, size * 1.7, size * 1.7);
    else if (shape === 'diamond') { ctx.moveTo(X, Y - size * 1.25); ctx.lineTo(X + size * 1.25, Y); ctx.lineTo(X, Y + size * 1.25); ctx.lineTo(X - size * 1.25, Y); ctx.closePath(); }
    else ctx.arc(X, Y, size, 0, 2 * Math.PI);
    ctx.fillStyle = filled ? color : '#0b1220';
    ctx.fill();
    ctx.strokeStyle = filled ? '#0b1220' : color;
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);
    grid(ctx, W, H);

    const h = half(), lo = view.cx - h.x, wide = 2 * h.x;
    // How far the drawing is: first the points of the table, one after the other, then the line, then the marks.
    const long = show.table ? 2 : 1, t = move ? move.t / (move.kind === 'draw' ? DRAWING * long : CHANGING) : 1;
    const dots = show.table && move?.kind === 'draw' ? Math.min(1, t * 2) : 1;
    const s = move?.kind === 'draw' ? smooth(show.table ? t * 2 - 1 : t) : 1, blend = move?.kind === 'change' ? smooth(t) : 1;
    const upTo = lo + s * wide;

    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = 'rgba(255,123,114,0.75)';
    ctx.lineWidth = 1.5;
    if (blend === 1) for (const x of graph.walls) if (x <= upTo) { ctx.beginPath(); ctx.moveTo(px(x), 0); ctx.lineTo(px(x), H); ctx.stroke(); }
    ctx.setLineDash([]);

    const tip = s > 0 ? curve(ctx, upTo + wide * 1e-6, blend, move?.from) : null;
    if (blend === 1) for (const e of graph.ends) if (e.x <= upTo) spot(ctx, e.x, e.y, 'circle', BLUE, 5, e.filled);
    if (show.table) {
      for (const x of ticks(view.cx, h.x, xStep())) {
        const y = f(x);
        if (Number.isFinite(y) && x <= lo + dots * wide && blend === 1) spot(ctx, x, y, 'circle', '#e8eef9', 4.5);
      }
    }
    if (move?.kind === 'draw' && tip && s < 1) {
      const glow = ctx.createRadialGradient(...tip, 0, ...tip, 16);
      glow.addColorStop(0, 'rgba(255,255,255,0.95)');
      glow.addColorStop(0.3, 'rgba(88,196,221,0.6)');
      glow.addColorStop(1, 'rgba(88,196,221,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(...tip, 16, 0, 2 * Math.PI); ctx.fill();
    }

    const m = slope(f, x0), y0 = f(x0), at = Number.isFinite(y0);
    if (!move) {
      if (show.tangent && m !== null) {
        ctx.strokeStyle = YELLOW;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, py(y0 + m * (lo - x0))); ctx.lineTo(W, py(y0 + m * (lo + wide - x0))); ctx.stroke();
      }
      if (show.points) {
        for (const x of graph.roots) spot(ctx, x, 0, 'square', RED);
        for (const p of graph.turns) spot(ctx, p.x, p.y, 'diamond', GREEN);
      }
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = 'rgba(255,216,102,0.6)';
      ctx.lineWidth = 1.2;
      if (at) { ctx.beginPath(); ctx.moveTo(px(x0), py(0)); ctx.lineTo(px(x0), py(y0)); ctx.stroke(); }
      ctx.setLineDash([]);
      spot(ctx, x0, at ? y0 : 0, 'circle', YELLOW, 8, at);
    }
    numbers(ctx, m, y0);
  }

  const some = (list) => (list.length > 8 ? `${list.slice(0, 8).join('; ')}; …` : list.join('; '));
  const noValue = () => T('no value here', 'tidak ada nilai di sini');
  function lines(m, y0) {
    const out = [[YELLOW, `x = ${say(x0)}   f(x) ${Number.isFinite(y0) ? `= ${say(y0)}` : `: ${noValue()}`}`]];
    if (show.tangent) out.push([YELLOW, m === null ? T('No tangent with a slope here', 'Tidak ada garis singgung bergradien di sini') : `${T('Slope of the tangent', 'Gradien garis singgung')} = ${say(m)}`]);
    if (graph.wild) out.push([RED, T('f changes faster than this picture can show. Zoom in.', 'f berubah lebih cepat daripada yang bisa ditampilkan. Perbesar gambarnya.')]);
    else if (!graph.lines.length) out.push([RED, T('No finite real values were found in this window.', 'Tidak ditemukan nilai real berhingga di jendela ini.')]);
    else if (!graph.lines.some((l) => l.length > 1)) out.push([RED, T('Only isolated values were found. Try zooming in.', 'Hanya ditemukan titik-titik terpisah. Coba perbesar.')]);
    else if (show.points && graph.crowded) out.push([GREY, T('Too many roots or turning points to mark. Zoom in.', 'Akar atau titik balik terlalu banyak untuk ditandai. Perbesar gambarnya.')]);
    else if (show.points) {
      if (graph.roots.length) out.push([RED, `■ ${T('Roots', 'Akar')}: x ≈ ${some(graph.roots.map(sayX))}`]);
      if (graph.turns.length) out.push([GREEN, `◆ ${T('Turning points', 'Titik balik')} ≈ ${some(graph.turns.map((p) => `(${sayX(p.x)}; ${say(p.y)})`))}`]);
    }
    if (graph.walls.length && !graph.wild) out.push([RED, `┆ ${T('Vertical asymptotes', 'Asimtot tegak')}: x ≈ ${some(graph.walls.map(sayX))}`]);
    if (view.ratio !== 1) out.push([GREY, T('The two axes have different scales.', 'Kedua sumbu memakai skala yang berbeda.')]);
    return out;
  }
  function numbers(ctx, m, y0) {
    const all = lines(m, y0);
    cv.readout(8, 8, 600, 24 * all.length + 8);
    ctx.font = `14px ${FONT}`;
    all.forEach(([color, words], i) => { ctx.fillStyle = color; ctx.fillText(words, 14, 26 + 24 * i); });
  }
  function describe() {
    cv.canvas.setAttribute('aria-label', `${T('Graph of', 'Grafik')} f(x) = ${activeText}. ${lines(slope(f, x0), f(x0)).map((l) => l[1]).join('. ')}`);
  }

  // ---- pointer -------------------------------------------------------------------------------------------------------------
  let touch = false, grab = null;
  const kind = (e) => { touch = e.pointerType === 'touch'; };
  cv.canvas.addEventListener('pointerdown', kind); // before dragHandle hears of it
  const drag = dragHandle(cv.canvas, {
    hitTest: (x, y) => {
      const y0 = f(x0);
      if (Math.hypot(x - px(x0), y - py(Number.isFinite(y0) ? y0 : 0)) < 18) return 'point';
      return touch ? null : 'window'; // a finger beside the point scrolls the page; the arrow buttons move the window
    },
    onStart: (id, x, y) => { move = null; grab = { x, y, cx: view.cx, cy: view.cy }; },
    onDrag: (id, x, y) => {
      if (id === 'point') { xSlider.apply(xOf(x)); return; }
      view.cx = Math.max(-1e6, Math.min(1e6, grab.cx - ((x - grab.x) * 2 * view.hx) / cv.width));
      view.cy = grab.cy + ((y - grab.y) * 2 * half().y) / cv.height;
      moved();
    },
    onEnd: () => { dirty = true; describe(); left.dispatchEvent(new Event('change', { bubbles: true })); },
    hoverCursor: 'grab',
    handles: () => { const y0 = f(x0); return [{ id: 'point', x: px(x0), y: Math.max(0, Math.min(cv.height, py(Number.isFinite(y0) ? y0 : 0))), label: T('Point on the curve, left and right', 'Titik pada kurva, kiri dan kanan') }]; },
    keyStep: 5,
  });

  const animator = loop((dt) => {
    if (drawnFor !== `${cv.width} ${cv.height}`) moved();
    if (move && !paused) {
      move.t += dt;
      if (move.t >= (move.kind === 'draw' ? DRAWING * (show.table ? 2 : 1) : CHANGING)) move = null;
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    draw();
  });
  setRule(EXAMPLES[0][1]);
  moved();
  animator.start();
  return () => { clearTimeout(waiting); animator.stop(); drag.destroy(); cv.destroy(); };
}
