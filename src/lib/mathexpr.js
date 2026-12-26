/**
 * mathexpr — reads a function of x the way people write it, and works it out.
 *
 *   const e = parseFunction('2x² + sin x');   // throws MathError with a `text` of { en, id }
 *   e.letters;                                // other letters that need a value: ['a', 'b']
 *   const f = e.compile({ a: 2, b: 1 });      // f(x) → finite real number, or NaN where there is no representable value
 *   e.cuts(values);                           // functions whose zeros are the only places where f can jump or end
 *   e.mathml();                               // <math> element that shows how the text was read
 *
 * Nothing is handed to eval: text → tokens → tree → closures.
 */

export class MathError extends Error {
  constructor(en, id) { super(en); this.text = { en, id }; }
}
const fail = (en, id) => { throw new MathError(en, id); };

// π is rounded in double precision. Recognize exact representable multiples
// of π (or π/2 for cos), but don't erase legitimate small nonzero arguments.
const trigRatio = (v, numerator, denominator, offset = 0) => {
  const k = Math.round((v - offset) / Math.PI);
  if (Math.abs(v) < 1e8 && v === k * Math.PI + offset) return NaN;
  return numerator(v) / denominator(v);
};
const one = () => 1;
const FUNCTIONS = {
  sin: Math.sin, cos: Math.cos, tan: (v) => trigRatio(v, Math.sin, Math.cos, Math.PI / 2),
  cot: (v) => trigRatio(v, Math.cos, Math.sin), sec: (v) => trigRatio(v, one, Math.cos, Math.PI / 2), csc: (v) => trigRatio(v, one, Math.sin),
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, exp: Math.exp, abs: Math.abs,
  floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign,
  log: (v, base) => (base === 10 ? Math.log10(v) : base === 2 ? Math.log2(v) : Math.log(v) / Math.log(base)),
  min: Math.min, max: Math.max,
};
const ALIASES = {
  tg: 'tan', ctg: 'cot', ctan: 'cot', cotan: 'cot', cosec: 'csc', asin: 'arcsin', acos: 'arccos', atan: 'arctan', arctg: 'arctan',
  sgn: 'sign', akar: 'sqrt', mutlak: 'abs',
};
const INVERSE = { sin: 'arcsin', cos: 'arccos', tan: 'arctan' };
const CONSTANTS = { pi: Math.PI, e: Math.E };
const LETTERS = 'abcdhkmnpqrtw'; // may stand for a number; the others are left out so that a misspelt word is noticed
const NAMES = [...Object.keys(FUNCTIONS), ...Object.keys(ALIASES)].sort((a, b) => b.length - a.length);
const MANY = new Set(['min', 'max']);
const LONGEST = 200, DEEPEST = 60;

// ---- text → tokens -------------------------------------------------------------------------------------------------------
const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹', DOWN = '₀₁₂₃₄₅₆₇₈₉';
const digits = (s, set) => [...s].map((c) => (set.includes(c) ? set.indexOf(c) : c === '⁻' ? '-' : c)).join('');

function clean(text) {
  return text
    .replace(/(^|[-−+*/·×(=,;|\s])([⁰¹²³⁴-⁹]+)\s*log/gi, (_, before, n) => `${before}log_${digits(n, UP)}`) // ²log 8, as in Indonesian school books
    .replace(/[⁻⁰¹²³⁴-⁹]+/g, (s) => `^(${digits(s, UP)})`)
    .replace(/[₀-₉]+/g, (s) => `_${digits(s, DOWN)}`)
    .normalize('NFKC').toLowerCase()
    .replace(/[−–—]/g, '-').replace(/\*\*/g, '^').replace(/[×·⋅∙•]/g, '*').replace(/[÷:]/g, '/')
    .replace(/√/g, ' sqrt ').replace(/∛/g, ' cbrt ').replace(/π/g, ' pi ')
    .replace(/[[{]/g, '(').replace(/[\]}]/g, ')');
}

/** 'xsin' → x, sin. Known names first, then single letters; null when that leaves something over, as in 'sinus'. */
function split(word, memo = new Map()) {
  if (!word) return [];
  if (memo.has(word)) return memo.get(word);
  const name = NAMES.find((n) => word.startsWith(n)) ?? (word.startsWith('pi') ? 'pi' : null);
  if (name) {
    const rest = split(word.slice(name.length), memo);
    if (rest) { const result = [name, ...rest]; memo.set(word, result); return result; }
  }
  if (word[0] === 'x' || LETTERS.includes(word[0]) || (word[0] === 'e' && word.length === 1)) {
    const rest = split(word.slice(1), memo);
    if (rest) { const result = [word[0], ...rest]; memo.set(word, result); return result; }
  }
  memo.set(word, null);
  return null;
}

function tokenize(text) {
  const out = [], many = []; // many: is the bracket we are in the list of min(…) or max(…)?
  let i = 0;
  while (i < text.length) {
    const rest = text.slice(i), c = text[i];
    let m;
    if (/\s/.test(c)) { i++; continue; }
    if ((m = (many.at(-1) ? /^(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/ : /^(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:e[+-]?\d+)?/).exec(rest))) {
      out.push({ t: 'num', v: Number(m[0].replace(',', '.')), s: m[0].replace(',', '.') });
      i += m[0].length;
    } else if ((m = /^[a-z]+/.exec(rest))) {
      const parts = split(m[0]);
      // "xe", "kesalahan", "sine": letters that happen to be allowed do not make a word a formula
      if (!parts || parts.filter((p) => p.length === 1).length > 4 || (parts.length > 2 && parts.at(-1) === 'e' && parts.some((p) => p in FUNCTIONS))
        || (parts.length === 2 && parts[1] === 'e' && parts[0] in FUNCTIONS)) unknown(m[0]);
      i += m[0].length;
      for (const p of parts) {
        const name = ALIASES[p] ?? p;
        if (name in FUNCTIONS) out.push({ t: 'fn', name });
        else if (name in CONSTANTS) out.push({ t: 'const', name });
        else out.push({ t: 'var', name });
      }
      if (out.at(-1).name === 'log' && (m = /^(_\(?(\d+)\)?|(\d+)(?=\s*\())/.exec(text.slice(i)))) {
        out.at(-1).base = Number(m[2] ?? m[3]);
        if (!Number.isFinite(out.at(-1).base) || out.at(-1).base < 2) fail('The base of a logarithm must be a whole number from 2 up.', 'Basis logaritma harus bilangan bulat mulai dari 2.');
        i += m[0].length;
      }
    } else if ('+-*/^()|,;'.includes(c)) {
      if (c === '(') {
        // A semicolon is unambiguous in both languages; permit decimal
        // commas in this argument list when it uses semicolons.
        let depth = 0, semicolon = false;
        for (const next of text.slice(i + 1)) {
          if (next === '(') depth++;
          else if (next === ')') { if (depth === 0) break; depth--; }
          else if (next === ';' && depth === 0) { semicolon = true; break; }
        }
        many.push(MANY.has(out.at(-1)?.name) && !semicolon);
      }
      if (c === ')') many.pop();
      out.push({ t: c });
      i++;
    } else {
      const sign = String.fromCodePoint(rest.codePointAt(0));
      if (sign === '!') fail('Factorials (!) are only for whole numbers, so they have no curve to draw.', 'Faktorial (!) hanya untuk bilangan cacah, jadi tidak ada kurva yang bisa digambar.');
      if ('<>≤≥'.includes(sign)) fail('An inequality is not a function. Write one rule that gives a number for each x.', 'Pertidaksamaan bukan fungsi. Tulis satu aturan yang memberi satu bilangan untuk setiap x.');
      fail(`I do not know the sign “${sign}”.`, `Tanda “${sign}” tidak dikenal.`);
    }
  }
  return out;
}

function unknown(word) {
  if (word === 'y') fail('y is the answer of the function, so the rule itself uses only x.', 'y adalah hasil fungsi, jadi aturannya hanya memakai x.');
  fail(`I do not know “${word}”. Check the spelling, or put * between letters that you multiply.`, `“${word}” tidak dikenal. Periksa ejaannya, atau beri tanda * di antara huruf yang dikalikan.`);
}

// ---- tokens → tree -------------------------------------------------------------------------------------------------------
const bin = (op, a, b) => ({ t: 'bin', op, a, b });

function parse(tokens) {
  let i = 0, deep = 0;
  const bars = [0]; // open | signs inside the present bracket
  const peek = () => tokens[i]?.t;
  const show = (tok) => (tok.t === 'num' ? tok.s : tok.name ?? tok.t);
  const inside = (read) => {
    if (++deep > DEEPEST) fail('There are too many brackets inside each other.', 'Terlalu banyak kurung di dalam kurung.');
    const node = read();
    deep--;
    return node;
  };
  const opens = () => ['var', 'const', 'fn', '('].includes(peek()) || (peek() === '|' && !bars.at(-1));

  const sum = () => inside(() => {
    let a = product();
    while (peek() === '+' || peek() === '-') { const op = tokens[i++].t; a = bin(op, a, product()); }
    return a;
  });
  function product() {
    let a = signed();
    for (;;) {
      if (peek() === '*' || peek() === '/') { const op = tokens[i++].t; a = bin(op, a, signed()); }
      else if (opens()) a = bin('*', a, power());
      else if (peek() === 'num') {
        const n = tokens[i].s;
        fail(`What should happen before the ${n}? Write ^${n} for a power, or put the ${n} in front to multiply.`, `Apa yang terjadi sebelum ${n}? Tulis ^${n} untuk pangkat, atau taruh ${n} di depan untuk mengalikan.`);
      } else return a;
    }
  }
  const signed = () => inside(() => {
    if (peek() === '-') { i++; return { t: 'neg', a: signed() }; }
    if (peek() === '+') { i++; return signed(); }
    return power();
  });
  function power() {
    const a = atom();
    if (peek() !== '^') return a;
    i++;
    return bin('^', a, exponent());
  }
  const exponent = () => inside(() => {
    if (peek() === '-') { i++; return { t: 'neg', a: exponent() }; }
    if (peek() === '+') i++;
    return power();
  });

  function atom() {
    const tok = tokens[i];
    if (!tok) {
      if (!i) fail('Type a rule with x, such as x^2.', 'Ketik aturan dengan x, misalnya x^2.');
      const last = show(tokens[i - 1]);
      fail(`Something is missing after “${last}”.`, `Ada yang kurang setelah “${last}”.`);
    }
    i++;
    if (tok.t === 'num' || tok.t === 'const' || tok.t === 'var') return tok;
    if (tok.t === '(') return bracket()[0];
    if (tok.t === '|') {
      bars[bars.length - 1]++;
      const a = sum();
      if (peek() !== '|') fail('A | sign has no partner. Absolute value needs one on each side: |x|.', 'Tanda | belum berpasangan. Nilai mutlak perlu satu di tiap sisi: |x|.');
      i++;
      bars[bars.length - 1]--;
      return { t: 'fn', name: 'abs', args: [a] };
    }
    if (tok.t === 'fn') return inside(() => call(tok));
    if (tok.t === ')') fail(i > 1 && tokens[i - 2].t === '(' ? 'There is nothing between the brackets.' : 'There is a closing bracket too many, or something is missing before it.', i > 1 && tokens[i - 2].t === '(' ? 'Tidak ada apa-apa di dalam kurung.' : 'Kurung tutupnya terlalu banyak, atau ada yang kurang di depannya.');
    if (tok.t === ',' || tok.t === ';') return comma();
    return fail(`Something is missing before “${tok.t}”.`, `Ada yang kurang sebelum “${tok.t}”.`);
  }

  function bracket(list = false) { // the ( is already read
    bars.push(0);
    const args = [sum()];
    while (list && (peek() === ',' || peek() === ';')) { i++; args.push(sum()); }
    if (peek() === ',' || peek() === ';') comma();
    if (peek() !== ')') fail('A closing bracket ) is missing.', 'Kurung tutup ) belum ada.');
    i++;
    bars.pop();
    return args;
  }

  function call({ name, base = 10 }) {
    let up = null;
    if (peek() === '^') { // sin^2 x, sin^-1 x
      i++;
      const minus = peek() === '-';
      if (minus) i++;
      up = peek() === '(' ? (i++, bracket()[0]) : atom();
      if (minus) up = { t: 'neg', a: up };
      if (up.t === 'neg' && up.a.v === 1 && INVERSE[name]) { name = INVERSE[name]; up = null; }
    }
    let args;
    if (peek() === '(') { i++; args = bracket(MANY.has(name)); }
    else if (MANY.has(name)) fail(`Write ${name} with brackets: ${name}(x, 2).`, `Tulis ${name} dengan kurung: ${name}(x, 2).`);
    else if (!tokens[i] || !(opens() || ['num', '-'].includes(peek()))) fail(`Which number should ${name} work on? Write ${name}(x).`, `${name} dari apa? Tulis ${name}(x).`);
    else args = [name === 'sqrt' || name === 'cbrt' ? atom() : bare()];
    const node = { t: 'fn', name, args, ...(name === 'log' ? { base } : {}) };
    return up ? bin('^', node, up) : node;
  }
  /** What a function without brackets takes along: sin 2x is sin(2x), but sin x cos x is sin(x)·cos(x). */
  function bare() {
    if (peek() === '-') { i++; return { t: 'neg', a: bare() }; }
    let numbers = peek() === 'num', a = power();
    while (peek() === 'var' || peek() === 'const' || (numbers && opens())) {
      numbers = false;
      a = bin('*', a, power());
    }
    return a;
  }
  const comma = () => fail('A comma stands between two digits (0,5) or inside min( ) and max( ).', 'Koma dipakai di antara dua angka (0,5) atau di dalam min( ) dan max( ).');

  const tree = sum();
  if (i < tokens.length) {
    if (peek() === ')') fail('There is a closing bracket ) too many.', 'Kurung tutup ) terlalu banyak.');
    if (peek() === ',' || peek() === ';') comma();
    fail(`I do not understand “${show(tokens[i])}” here.`, `“${show(tokens[i])}” di sini tidak bisa dipahami.`);
  }
  return tree;
}

// ---- tree → numbers ------------------------------------------------------------------------------------------------------
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/** [p, q] when the node is a plain fraction, such as −2/3 or 0.2. */
function fraction(n) {
  if (n.t === 'neg') { const f = fraction(n.a); return f && [-f[0], f[1]]; }
  let p, q;
  if (n.t === 'num') {
    const [m, e = '0'] = n.s.split('e');
    const scale = (m.split('.')[1]?.length ?? 0) - Number(e);
    p = Number(m.replace('.', '')) * 10 ** Math.max(0, -scale);
    q = 10 ** Math.max(0, scale);
  }
  else if (n.t === 'bin' && n.op === '/') {
    const a = fraction(n.a), b = fraction(n.b);
    if (!a || !b || !b[0]) return null;
    p = a[0] * b[1] * Math.sign(b[0]); q = a[1] * Math.abs(b[0]);
  } else return null;
  if (!Number.isSafeInteger(p) || !Number.isSafeInteger(q)) return null;
  const g = gcd(Math.abs(p), q) || 1;
  return [p / g, q / g];
}

function compile(n, values) {
  const raw = operation(n, values);
  return (x) => {
    const v = raw(x);
    return Number.isFinite(v) ? v : NaN;
  };
}

function operation(n, values) {
  switch (n.t) {
    case 'num': return () => n.v;
    case 'const': { const v = CONSTANTS[n.name]; return () => v; }
    case 'var': { if (n.name === 'x') return (x) => x; const v = values[n.name] ?? NaN; return () => v; }
    case 'neg': { const a = compile(n.a, values); return (x) => -a(x); }
    case 'fn': {
      const f = FUNCTIONS[n.name], args = n.args.map((a) => compile(a, values)), [a] = args;
      if (n.name === 'log') return (x) => f(a(x), n.base);
      if (args.length === 1) return (x) => f(a(x));
      return (x) => f(...args.map((g) => g(x)));
    }
    default: {
      const a = compile(n.a, values), b = compile(n.b, values);
      if (n.op === '+') return (x) => a(x) + b(x);
      if (n.op === '-') return (x) => a(x) - b(x);
      if (n.op === '*') return (x) => a(x) * b(x);
      if (n.op === '/') return (x) => a(x) / b(x);
      const f = fraction(n.b);
      // x^(1/3) of a negative number: school mathematics takes the real root, Math.pow gives NaN.
      if (f && f[1] > 1 && f[1] % 2) return (x) => { const v = a(x); return v < 0 ? (f[0] % 2 ? -1 : 1) * (-v) ** (f[0] / f[1]) : v ** (f[0] / f[1]); };
      return (x) => { const v = a(x), w = b(x); return Number.isFinite(v) && Number.isFinite(w) ? v ** w : NaN; };
    }
  }
}

function cuts(n, values, out) {
  const of = (node, g = (v) => v) => { if (hasX(node)) { const f = compile(node, values); out.push((x) => g(f(x))); } };
  if (n.t === 'neg') cuts(n.a, values, out);
  if (n.t === 'fn') {
    const [a] = n.args;
    n.args.forEach((k) => cuts(k, values, out));
    if (n.name === 'log' || n.name === 'ln' || n.name === 'sqrt' || n.name === 'sign') of(a);
    if (n.name === 'tan' || n.name === 'sec') of(a, Math.cos);
    if (n.name === 'cot' || n.name === 'csc') of(a, Math.sin);
    if (n.name === 'floor' || n.name === 'ceil') of(a, (v) => Math.sin(Math.PI * v));
    if (n.name === 'round') of(a, (v) => Math.cos(Math.PI * v));
    if (n.name === 'arcsin' || n.name === 'arccos') { of(a, (v) => v - 1); of(a, (v) => v + 1); }
  }
  if (n.t === 'bin') {
    cuts(n.a, values, out);
    cuts(n.b, values, out);
    if (n.op === '/') of(n.b);
    if (n.op === '^') { const f = fraction(n.b); if (!f || f[0] < 0 || f[1] > 1) of(n.a); }
  }
  return out;
}

const kids = (n) => n.args ?? [n.a, n.b].filter(Boolean);
const some = (n, test) => test(n) || kids(n).some((k) => some(k, test));
const hasX = (n) => some(n, (k) => k.t === 'var' && k.name === 'x');

// ---- tree → formula on the page ------------------------------------------------------------------------------------------
const el = (tag, ...children) => {
  const e = document.createElementNS('http://www.w3.org/1998/Math/MathML', tag);
  e.append(...children);
  return e;
};
const op = (s, space = null) => { const e = el('mo', s); if (space !== null) { e.setAttribute('lspace', space); e.setAttribute('rspace', space); } return e; };
const wrap = (l, body, r) => el('mrow', op(l), body, op(r));
const rank = (n) => (n.t === 'num' && n.s.includes('e') ? 2 : n.t === 'bin' ? { '+': 1, '-': 1, '*': 2, '/': 4, '^': 3 }[n.op] : n.t === 'neg' ? 1.5 : 5);
const startsWithDigit = (n) => n.t === 'num' || (n.t === 'bin' && '*^'.includes(n.op) && startsWithDigit(n.a)) || (n.t === 'bin' && n.op === '/');

function draw(n, point) {
  const show = (k) => draw(k, point);
  const atLeast = (k, r) => (rank(k) < r ? wrap('(', show(k), ')') : show(k));
  if (n.t === 'num') {
    const [m, e] = n.s.split('e');
    const mantissa = el('mn', m.replace('.', point).replace(/^(?=[.,])/, '0'));
    return e === undefined ? mantissa : el('mrow', mantissa, op('·'), el('msup', el('mn', '10'), el('mn', e.replace('-', '−'))));
  }
  if (n.t === 'const') return el('mi', n.name === 'pi' ? 'π' : 'e');
  if (n.t === 'var') return el('mi', n.name);
  if (n.t === 'neg') return el('mrow', op('−', '0'), atLeast(n.a, 2));
  if (n.t === 'fn') {
    const [a] = n.args;
    if (n.name === 'abs') return wrap('|', show(a), '|');
    if (n.name === 'sqrt') return el('msqrt', show(a));
    if (n.name === 'cbrt') return el('mroot', show(a), el('mn', '3'));
    const name = n.name === 'log' ? el('msub', el('mi', 'log'), el('mn', String(n.base))) : el('mi', n.name);
    const list = el('mrow');
    n.args.forEach((k, i) => { if (i) list.append(op(';')); list.append(show(k)); });
    return el('mrow', name, wrap('(', list, ')'));
  }
  if (n.op === '/') return el('mfrac', show(n.a), show(n.b));
  if (n.op === '^') return el('msup', rank(n.a) === 5 && !(n.a.t === 'fn' && !['abs', 'sqrt', 'cbrt'].includes(n.a.name)) ? show(n.a) : wrap('(', show(n.a), ')'), show(n.b));
  if (n.op === '*') return el('mrow', atLeast(n.a, 1.5), op(startsWithDigit(n.b) ? '·' : '\u2062', startsWithDigit(n.b) ? '0.2em' : '0.08em'), atLeast(n.b, 2));
  return el('mrow', show(n.a), op(n.op === '-' ? '−' : '+'), atLeast(n.b, n.op === '-' ? 2 : 1.6));
}

/** Read a rule such as `x^2`, `y = 2x + 1` or `f(x) = sin x`. */
export function parseFunction(text) {
  if (text.length > LONGEST) fail(`This is too long. Use at most ${LONGEST} characters.`, `Terlalu panjang. Pakai paling banyak ${LONGEST} karakter.`);
  // Match the original bracket types before normalizing them to parentheses.
  const stack = [];
  for (const ch of text) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (')]}'.includes(ch) && stack.pop() !== { ')': '(', ']': '[', '}': '{' }[ch]) {
      fail('The brackets do not match.', 'Pasangan kurungnya tidak cocok.');
    }
  }
  const rule = clean(text).replace(/^\s*(y|[fgh]\s*\(\s*x\s*\))\s*=/, '');
  if (rule.includes('=')) fail('This is an equation, not a function. Write y = … with only x on the right: one x must give one y.', 'Ini persamaan, bukan fungsi. Tulis y = … dengan hanya x di sebelah kanan: satu x harus memberi satu y.');
  const tree = parse(tokenize(rule));
  const letters = [];
  some(tree, (n) => { if (n.t === 'var' && n.name !== 'x' && !letters.includes(n.name)) letters.push(n.name); return false; });
  return {
    letters: letters.sort(),
    trig: some(tree, (n) => n.t === 'fn' && ['sin', 'cos', 'tan', 'cot', 'sec', 'csc'].includes(n.name)),
    compile: (values = {}) => compile(tree, values),
    cuts: (values = {}) => cuts(tree, values, []),
    mathml: (point = '.') => {
      const m = el('math', el('mi', 'f'), wrap('(', el('mi', 'x'), ')'), op('='), draw(tree, point));
      m.setAttribute('display', 'block');
      return m;
    },
  };
}
