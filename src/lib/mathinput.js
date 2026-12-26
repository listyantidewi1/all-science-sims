/**
 * mathInput — shared typed-function bar powered by src/lib/mathexpr.js.
 *
 * Renders an `f(x) =` text box, touch-friendly symbol keys, a MathML preview of
 * how the text was read, friendly English/Indonesian error messages, and
 * optional sliders when the visitor includes parameter letters like `a` or `k`.
 */
import { parseFunction, MathError } from './mathexpr.js';
import { slider } from './controls.js';
import { getLocale, tr } from '../i18n/index.js';

const KEYS = [
  ['x', 'x'], ['x²', '^2'], ['xⁿ', '^'], ['√', '√('], ['|x|', '|'],
  ['(', '('], [')', ')'], ['π', 'π'], ['e', 'e'],
  ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['ln', 'ln('], ['log₁₀', 'log('],
];

const STYLE_ID = 'math-input-styles';
const CSS = `
.mi-bar { background: #0b1220; color: #e8eef9; padding: var(--space-3); display: grid; gap: var(--space-2); border-bottom: 1px solid rgba(148,163,184,0.22); }
.mi-line { display: flex; align-items: center; gap: var(--space-2); font: 600 17px/1.3 ui-monospace, Menlo, Consolas, monospace; }
.mi-line input { flex: 1; min-width: 0; min-height: 44px; padding: 6px 12px; font: inherit; font-weight: 500; color: #fff; background: #131d31; border: 2px solid #3b4a67; border-radius: 8px; }
.mi-line input:focus-visible { outline: 2px solid #58c4dd; outline-offset: 1px; }
.mi-line input[aria-invalid="true"] { border-color: #ff7b72; }
.mi-keys { display: flex; flex-wrap: wrap; gap: 6px; }
.mi-keys button { min-width: 40px; min-height: 40px; padding: 4px 8px; border: 1px solid #3b4a67; border-radius: 6px; background: #1b2740; color: #e8eef9; font: 500 14px system-ui, -apple-system, Roboto, sans-serif; cursor: pointer; }
.mi-keys button:hover { background: #27375a; }
.mi-read { min-height: 44px; display: flex; align-items: center; overflow-x: auto; }
.mi-read math { font-size: 20px; color: #58c4dd; font-family: 'Cambria Math', 'STIX Two Math', math, serif; margin: 0; width: max-content; }
.mi-read p { margin: 0; font-size: 14px; color: #ffb4ad; }
.mi-note { margin: 0; font-size: 12px; color: rgba(203,213,225,0.78); }
.mi-sliders { display: grid; gap: var(--space-3); }`;

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const s = document.createElement('style');
  s.id = STYLE_ID;
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Create a typed-function bar.
 * @param {object} opts
 * @param {string} opts.initial - initial expression text
 * @param {(parsed: ReturnType<typeof parseFunction>, values: Record<string, number>, text: string, fromUser: boolean) => void} opts.onChange
 * @param {() => void} [opts.onEnter]
 * @param {string} [opts.placeholder]
 */
export function mathInput({ initial = 'x^2', onChange, onEnter, placeholder = 'x^3 - 3x' } = {}) {
  ensureStyles();
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const point = getLocale() === 'id' ? ',' : '.';
  const make = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  const bar = make('div', 'mi-bar');
  const line = make('label', 'mi-line');
  const input = make('input');
  Object.assign(input, { type: 'text', maxLength: 200, autocomplete: 'off', spellcheck: false, placeholder });
  input.setAttribute('autocapitalize', 'off');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('aria-label', T('Type a function of x', 'Ketik fungsi x'));
  line.append(make('span', '', 'f(x) ='), input);

  const keys = make('div', 'mi-keys');
  const read = make('div', 'mi-read');
  read.setAttribute('aria-live', 'polite');
  const note = make('p', 'mi-note', T(
    'Angles in radians · log(x) is base 10, ln(x) is base e · Extra letters become sliders.',
    'Sudut dalam radian · log(x) berbasis 10, ln(x) berbasis e · Huruf lain menjadi penggeser.'
  ));

  const slidersEl = make('div', 'mi-sliders');
  slidersEl.style.display = 'none';
  const values = {};
  const sliders = new Map();

  let currentText = '';
  let currentParsed = null;
  let waiting = 0;

  function syncSliders(letters) {
    for (const letter of letters) {
      if (sliders.has(letter)) continue;
      values[letter] = values[letter] ?? 1;
      sliders.set(letter, slider({
        label: letter,
        key: `p-${letter}`,
        min: -5,
        max: 5,
        step: 0.1,
        value: values[letter],
        format: (v) => v.toFixed(2),
        onInput: (v) => {
          values[letter] = v;
          if (currentParsed && currentParsed.letters.includes(letter)) {
            onChange?.(currentParsed, { ...values }, currentText, true);
          }
        },
      }));
    }
    slidersEl.replaceChildren(...letters.map((l) => sliders.get(l).el));
    slidersEl.style.display = letters.length ? 'grid' : 'none';
  }

  function apply(next, { fromUser = false } = {}) {
    currentText = next;
    if (input.value !== next) input.value = next;
    let parsed;
    try {
      parsed = parseFunction(next);
    } catch (err) {
      if (!(err instanceof MathError)) throw err;
      input.setAttribute('aria-invalid', String(Boolean(next.trim())));
      read.replaceChildren(make('p', '', tr(err.text)));
      return false;
    }
    input.removeAttribute('aria-invalid');
    const formula = parsed.mathml(point);
    read.replaceChildren(formula);
    currentParsed = parsed;
    syncSliders(parsed.letters);
    onChange?.(parsed, { ...values }, next, fromUser);
    return true;
  }

  function typed() {
    clearTimeout(waiting);
    waiting = setTimeout(() => {
      apply(input.value, { fromUser: true });
      bar.dispatchEvent(new Event('change', { bubbles: true }));
    }, 200);
  }

  for (const [label, snippet] of KEYS) {
    const b = make('button', '', label);
    b.type = 'button';
    b.setAttribute('aria-label', T(`Insert ${label}`, `Sisipkan ${label}`));
    b.addEventListener('pointerdown', (e) => e.preventDefault());
    b.addEventListener('click', () => {
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      input.setRangeText(snippet, start, end, 'end');
      typed();
    });
    keys.append(b);
  }

  input.addEventListener('input', typed);
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    clearTimeout(waiting);
    if (apply(input.value, { fromUser: true })) {
      bar.dispatchEvent(new Event('change', { bubbles: true }));
      onEnter?.();
    }
  });

  bar.append(line, keys, read, note);
  apply(initial, { fromUser: false });

  return {
    el: bar,
    slidersEl,
    input,
    read,
    get text() { return currentText; },
    get parsed() { return currentParsed; },
    get values() { return { ...values }; },
    set(next) { return apply(next, { fromUser: false }); },
    destroy() { clearTimeout(waiting); },
  };
}
