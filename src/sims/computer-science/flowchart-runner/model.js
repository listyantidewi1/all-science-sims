// The flowcharts. Blocks stand on a (column, row) grid, `line` is their line of pseudocode and `gives` the variable that a
// process block changes. `run` carries out the whole chart; the page shows the steps one by one.
const B = (en, id) => ({ en, id });

export const CHARTS = {
  max3: {
    name: B('Largest of three numbers', 'Terbesar dari tiga bilangan'),
    inputs: [{ k: 'a', v: 7, max: 99 }, { k: 'b', v: 12, max: 99 }, { k: 'c', v: 5, max: 99 }],
    vars: ['a', 'b', 'c', 'max'],
    cols: 6, rows: 8,
    pseudo: {
      en: ['START', 'INPUT a, b, c', 'max ← a', 'IF b > max THEN', '    max ← b', 'IF c > max THEN', '    max ← c', 'OUTPUT max', 'END'],
      id: ['MULAI', 'BACA a, b, c', 'max ← a', 'JIKA b > max MAKA', '    max ← b', 'JIKA c > max MAKA', '    max ← c', 'TULIS max', 'SELESAI'],
    },
    nodes: [
      { id: 'start', type: 'start', c: 2.4, r: 0.5, text: B('Start', 'Mulai'), line: 0, next: 'in' },
      { id: 'in', type: 'io', c: 2.4, r: 1.5, text: B('Input a, b, c', 'Baca a, b, c'), line: 1, next: 'p1', run: (v, inp) => { v.a = inp.a; v.b = inp.b; v.c = inp.c; } },
      { id: 'p1', type: 'process', gives: 'max', c: 2.4, r: 2.5, text: B('max ← a', 'max ← a'), line: 2, next: 'd1', run: (v) => { v.max = v.a; } },
      { id: 'd1', type: 'decision', c: 2.4, r: 3.7, text: B('b > max?', 'b > max?'), line: 3, cond: (v) => v.b > v.max, yes: 'p2', no: 'd2' },
      { id: 'p2', type: 'process', gives: 'max', c: 4.8, r: 3.7, text: B('max ← b', 'max ← b'), line: 4, next: 'd2', run: (v) => { v.max = v.b; } },
      { id: 'd2', type: 'decision', c: 2.4, r: 5.1, text: B('c > max?', 'c > max?'), line: 5, cond: (v) => v.c > v.max, yes: 'p3', no: 'out' },
      { id: 'p3', type: 'process', gives: 'max', c: 4.8, r: 5.1, text: B('max ← c', 'max ← c'), line: 6, next: 'out', run: (v) => { v.max = v.c; } },
      { id: 'out', type: 'io', c: 2.4, r: 6.5, text: B('Output max', 'Tulis max'), line: 7, next: 'end', run: (v, inp, out) => { out.push(v.max); } },
      { id: 'end', type: 'end', c: 2.4, r: 7.5, text: B('End', 'Selesai'), line: 8 },
    ],
    edges: [
      { from: 'start', to: 'in' }, { from: 'in', to: 'p1' }, { from: 'p1', to: 'd1' },
      { from: 'd1', to: 'p2', out: 'right', in: 'left', label: 'yes' },
      { from: 'd1', to: 'd2', label: 'no' },
      { from: 'p2', to: 'd2', pts: [[4.8, 4.4], [2.4, 4.4]] },
      { from: 'd2', to: 'p3', out: 'right', in: 'left', label: 'yes' },
      { from: 'd2', to: 'out', label: 'no' },
      { from: 'p3', to: 'out', pts: [[4.8, 5.85], [2.4, 5.85]] },
      { from: 'out', to: 'end' },
    ],
  },
  sum: {
    name: B('Sum of 1 to n', 'Jumlah 1 sampai n'),
    inputs: [{ k: 'n', v: 5, max: 50 }],
    vars: ['n', 'i', 'sum'],
    cols: 6, rows: 7.4,
    pseudo: {
      en: ['START', 'INPUT n', 'i ← 1, sum ← 0', 'WHILE i ≤ n DO', '    sum ← sum + i', '    i ← i + 1', 'END WHILE', 'OUTPUT sum', 'END'],
      id: ['MULAI', 'BACA n', 'i ← 1, sum ← 0', 'SELAMA i ≤ n LAKUKAN', '    sum ← sum + i', '    i ← i + 1', 'AKHIR SELAMA', 'TULIS sum', 'SELESAI'],
    },
    nodes: [
      { id: 'start', type: 'start', c: 2.2, r: 0.5, text: B('Start', 'Mulai'), line: 0, next: 'in' },
      { id: 'in', type: 'io', c: 2.2, r: 1.5, text: B('Input n', 'Baca n'), line: 1, next: 'p1', run: (v, inp) => { v.n = inp.n; } },
      { id: 'p1', type: 'process', c: 2.2, r: 2.5, text: B('i ← 1, sum ← 0', 'i ← 1, sum ← 0'), line: 2, next: 'd1', run: (v) => { v.i = 1; v.sum = 0; } },
      { id: 'd1', type: 'decision', c: 2.2, r: 3.8, text: B('i ≤ n?', 'i ≤ n?'), line: 3, cond: (v) => v.i <= v.n, yes: 'p2', no: 'out' },
      { id: 'p2', type: 'process', gives: 'sum', c: 2.2, r: 5.0, text: B('sum ← sum + i', 'sum ← sum + i'), line: 4, next: 'p3', run: (v) => { v.sum = v.sum + v.i; } },
      { id: 'p3', type: 'process', gives: 'i', c: 2.2, r: 6.0, text: B('i ← i + 1', 'i ← i + 1'), line: 5, next: 'd1', run: (v) => { v.i = v.i + 1; } },
      { id: 'out', type: 'io', c: 4.6, r: 5.0, text: B('Output sum', 'Tulis sum'), line: 7, next: 'end', run: (v, inp, out) => { out.push(v.sum); } },
      { id: 'end', type: 'end', c: 4.6, r: 6.0, text: B('End', 'Selesai'), line: 8 },
    ],
    edges: [
      { from: 'start', to: 'in' }, { from: 'in', to: 'p1' }, { from: 'p1', to: 'd1' },
      { from: 'd1', to: 'p2', label: 'yes' },
      { from: 'd1', to: 'out', out: 'right', in: 'top', label: 'no', pts: [[4.6, 3.8]] },
      { from: 'p2', to: 'p3' },
      { from: 'p3', to: 'd1', out: 'bottom', in: 'left', pts: [[2.2, 6.75], [0.55, 6.75], [0.55, 3.8]] },
      { from: 'out', to: 'end' },
    ],
  },
  evenodd: {
    name: B('Even or odd', 'Genap atau ganjil'),
    inputs: [{ k: 'n', v: 7, max: 999 }],
    note: B('mod gives the remainder of a division: 7 mod 2 = 1.', 'mod memberi sisa pembagian: 7 mod 2 = 1.'),
    vars: ['n', 'r'],
    cols: 6, rows: 7,
    pseudo: {
      en: ['START', 'INPUT n', 'r ← n mod 2', 'IF r = 0 THEN', '    OUTPUT "even"', 'ELSE', '    OUTPUT "odd"', 'END'],
      id: ['MULAI', 'BACA n', 'r ← n mod 2', 'JIKA r = 0 MAKA', '    TULIS "genap"', 'JIKA TIDAK', '    TULIS "ganjil"', 'SELESAI'],
    },
    nodes: [
      { id: 'start', type: 'start', c: 3, r: 0.5, text: B('Start', 'Mulai'), line: 0, next: 'in' },
      { id: 'in', type: 'io', c: 3, r: 1.5, text: B('Input n', 'Baca n'), line: 1, next: 'p1', run: (v, inp) => { v.n = inp.n; } },
      { id: 'p1', type: 'process', gives: 'r', c: 3, r: 2.5, text: B('r ← n mod 2', 'r ← n mod 2'), line: 2, next: 'd1', run: (v) => { v.r = ((v.n % 2) + 2) % 2; } },
      { id: 'd1', type: 'decision', c: 3, r: 3.8, text: B('r = 0?', 'r = 0?'), line: 3, cond: (v) => v.r === 0, yes: 'oe', no: 'oo' },
      { id: 'oe', type: 'io', c: 1.3, r: 5.0, text: B('Output "even"', 'Tulis "genap"'), line: 4, next: 'end', run: (v, inp, out) => { out.push(B('even', 'genap')); } },
      { id: 'oo', type: 'io', c: 4.7, r: 5.0, text: B('Output "odd"', 'Tulis "ganjil"'), line: 6, next: 'end', run: (v, inp, out) => { out.push(B('odd', 'ganjil')); } },
      { id: 'end', type: 'end', c: 3, r: 6.3, text: B('End', 'Selesai'), line: 7 },
    ],
    edges: [
      { from: 'start', to: 'in' }, { from: 'in', to: 'p1' }, { from: 'p1', to: 'd1' },
      { from: 'd1', to: 'oe', out: 'left', in: 'top', label: 'yes', pts: [[1.3, 3.8]] },
      { from: 'd1', to: 'oo', out: 'right', in: 'top', label: 'no', pts: [[4.7, 3.8]] },
      { from: 'oe', to: 'end', pts: [[1.3, 5.7], [3, 5.7]] },
      { from: 'oo', to: 'end', pts: [[4.7, 5.7], [3, 5.7]] },
    ],
  },
  fizzbuzz: {
    name: B('FizzBuzz', 'FizzBuzz'),
    inputs: [{ k: 'n', v: 15, max: 30 }],
    note: B('mod gives the remainder of a division: 7 mod 3 = 1.', 'mod memberi sisa pembagian: 7 mod 3 = 1.'),
    vars: ['n', 'i'],
    cols: 7, rows: 10,
    pseudo: {
      en: ['START', 'INPUT n', 'i ← 1', 'WHILE i ≤ n DO', '    IF i mod 15 = 0 THEN OUTPUT "FizzBuzz"', '    ELSE IF i mod 3 = 0 THEN OUTPUT "Fizz"', '    ELSE IF i mod 5 = 0 THEN OUTPUT "Buzz"', '    ELSE OUTPUT i', '    i ← i + 1', 'END WHILE', 'END'],
      id: ['MULAI', 'BACA n', 'i ← 1', 'SELAMA i ≤ n LAKUKAN', '    JIKA i mod 15 = 0 MAKA TULIS "FizzBuzz"', '    JIKA TIDAK, JIKA i mod 3 = 0 MAKA TULIS "Fizz"', '    JIKA TIDAK, JIKA i mod 5 = 0 MAKA TULIS "Buzz"', '    JIKA TIDAK TULIS i', '    i ← i + 1', 'AKHIR SELAMA', 'SELESAI'],
    },
    nodes: [
      { id: 'start', type: 'start', c: 1.6, r: 0.5, text: B('Start', 'Mulai'), line: 0, next: 'in' },
      { id: 'in', type: 'io', c: 1.6, r: 1.5, text: B('Input n', 'Baca n'), line: 1, next: 'p1', run: (v, inp) => { v.n = inp.n; } },
      { id: 'p1', type: 'process', gives: 'i', c: 1.6, r: 2.5, text: B('i ← 1', 'i ← 1'), line: 2, next: 'd1', run: (v) => { v.i = 1; } },
      { id: 'd1', type: 'decision', c: 1.6, r: 3.8, text: B('i ≤ n?', 'i ≤ n?'), line: 3, cond: (v) => v.i <= v.n, yes: 'd2', no: 'end' },
      { id: 'd2', type: 'decision', c: 1.6, r: 5.0, text: B('i mod 15 = 0?', 'i mod 15 = 0?'), line: 4, cond: (v) => v.i % 15 === 0, yes: 'o1', no: 'd3' },
      { id: 'o1', type: 'io', c: 4.1, r: 5.0, text: B('Output "FizzBuzz"', 'Tulis "FizzBuzz"'), line: 4, next: 'inc', run: (v, inp, out) => { out.push('FizzBuzz'); } },
      { id: 'd3', type: 'decision', c: 1.6, r: 6.2, text: B('i mod 3 = 0?', 'i mod 3 = 0?'), line: 5, cond: (v) => v.i % 3 === 0, yes: 'o2', no: 'd4' },
      { id: 'o2', type: 'io', c: 4.1, r: 6.2, text: B('Output "Fizz"', 'Tulis "Fizz"'), line: 5, next: 'inc', run: (v, inp, out) => { out.push('Fizz'); } },
      { id: 'd4', type: 'decision', c: 1.6, r: 7.4, text: B('i mod 5 = 0?', 'i mod 5 = 0?'), line: 6, cond: (v) => v.i % 5 === 0, yes: 'o3', no: 'o4' },
      { id: 'o3', type: 'io', c: 4.1, r: 7.4, text: B('Output "Buzz"', 'Tulis "Buzz"'), line: 6, next: 'inc', run: (v, inp, out) => { out.push('Buzz'); } },
      { id: 'o4', type: 'io', c: 1.6, r: 8.6, text: B('Output i', 'Tulis i'), line: 7, next: 'inc', run: (v, inp, out) => { out.push(v.i); } },
      { id: 'inc', type: 'process', gives: 'i', c: 4.1, r: 8.6, text: B('i ← i + 1', 'i ← i + 1'), line: 8, next: 'd1', run: (v) => { v.i = v.i + 1; } },
      { id: 'end', type: 'end', c: 6.0, r: 3.8, text: B('End', 'Selesai'), line: 10 },
    ],
    edges: [
      { from: 'start', to: 'in' }, { from: 'in', to: 'p1' }, { from: 'p1', to: 'd1' },
      { from: 'd1', to: 'd2', label: 'yes' },
      { from: 'd1', to: 'end', out: 'right', in: 'left', label: 'no' },
      { from: 'd2', to: 'o1', out: 'right', in: 'left', label: 'yes' },
      { from: 'd2', to: 'd3', label: 'no' },
      { from: 'd3', to: 'o2', out: 'right', in: 'left', label: 'yes' },
      { from: 'd3', to: 'd4', label: 'no' },
      { from: 'd4', to: 'o3', out: 'right', in: 'left', label: 'yes' },
      { from: 'd4', to: 'o4', label: 'no' },
      { from: 'o1', to: 'inc', out: 'right', in: 'right', pts: [[5.6, 5.0], [5.6, 8.6]] },
      { from: 'o2', to: 'inc', out: 'right', in: 'right', pts: [[5.6, 6.2], [5.6, 8.6]] },
      { from: 'o3', to: 'inc', out: 'right', in: 'right', pts: [[5.6, 7.4], [5.6, 8.6]] },
      { from: 'o4', to: 'inc', out: 'right', in: 'left' },
      { from: 'inc', to: 'd1', out: 'bottom', in: 'left', pts: [[4.1, 9.4], [0.3, 9.4], [0.3, 3.8]] },
    ],
  },
  gcd: {
    name: B('GCD by subtraction', 'FPB dengan pengurangan'),
    inputs: [{ k: 'a', v: 48, max: 99 }, { k: 'b', v: 18, max: 99 }],
    vars: ['a', 'b'],
    cols: 8, rows: 7.2,
    pseudo: {
      en: ['START', 'INPUT a, b', 'WHILE a ≠ b DO', '    IF a > b THEN', '        a ← a − b', '    ELSE', '        b ← b − a', 'END WHILE', 'OUTPUT a', 'END'],
      id: ['MULAI', 'BACA a, b', 'SELAMA a ≠ b LAKUKAN', '    JIKA a > b MAKA', '        a ← a − b', '    JIKA TIDAK', '        b ← b − a', 'AKHIR SELAMA', 'TULIS a', 'SELESAI'],
    },
    nodes: [
      { id: 'start', type: 'start', c: 3.1, r: 0.5, text: B('Start', 'Mulai'), line: 0, next: 'in' },
      { id: 'in', type: 'io', c: 3.1, r: 1.5, text: B('Input a, b', 'Baca a, b'), line: 1, next: 'd1', run: (v, inp) => { v.a = inp.a; v.b = inp.b; } },
      { id: 'd1', type: 'decision', c: 3.1, r: 2.9, text: B('a ≠ b?', 'a ≠ b?'), line: 2, cond: (v) => v.a !== v.b, yes: 'd2', no: 'out' },
      { id: 'out', type: 'io', c: 5.5, r: 2.9, text: B('Output a', 'Tulis a'), line: 8, next: 'end', run: (v, inp, out) => { out.push(v.a); } },
      { id: 'end', type: 'end', c: 7.35, r: 2.9, text: B('End', 'Selesai'), line: 9 },
      { id: 'd2', type: 'decision', c: 3.1, r: 4.4, text: B('a > b?', 'a > b?'), line: 3, cond: (v) => v.a > v.b, yes: 'pa', no: 'pb' },
      { id: 'pa', type: 'process', gives: 'a', c: 1.4, r: 5.7, text: B('a ← a − b', 'a ← a − b'), line: 4, next: 'd1', run: (v) => { v.a = v.a - v.b; } },
      { id: 'pb', type: 'process', gives: 'b', c: 4.8, r: 5.7, text: B('b ← b − a', 'b ← b − a'), line: 6, next: 'd1', run: (v) => { v.b = v.b - v.a; } },
    ],
    edges: [
      { from: 'start', to: 'in' }, { from: 'in', to: 'd1' },
      { from: 'd1', to: 'out', out: 'right', in: 'left', label: 'no' },
      { from: 'out', to: 'end', out: 'right', in: 'left' },
      { from: 'd1', to: 'd2', label: 'yes' },
      { from: 'd2', to: 'pa', out: 'left', in: 'top', label: 'yes', pts: [[1.4, 4.4]] },
      { from: 'd2', to: 'pb', out: 'right', in: 'top', label: 'no', pts: [[4.8, 4.4]] },
      { from: 'pa', to: 'd1', out: 'bottom', in: 'left', pts: [[1.4, 6.5], [0.15, 6.5], [0.15, 2.9]] },
      { from: 'pb', to: 'd1', out: 'bottom', in: 'left', pts: [[4.8, 6.5], [0.15, 6.5], [0.15, 2.9]] },
    ],
  },
  x: {
    name: B('Chart X', 'Diagram X'),
    note: B('mod gives the remainder of a division, div the whole number without it: 47 mod 10 = 7 and 47 div 10 = 4.', 'mod memberi sisa pembagian, div memberi bilangan bulatnya tanpa sisa: 47 mod 10 = 7 dan 47 div 10 = 4.'),
    inputs: [{ k: 'n', v: 23, max: 9999 }],
    vars: ['n', 's'],
    cols: 6, rows: 7.4,
    pseudo: {
      en: ['START', 'INPUT n', 's ← 0', 'WHILE n > 0 DO', '    s ← s + (n mod 10)', '    n ← n div 10', 'END WHILE', 'OUTPUT s', 'END'],
      id: ['MULAI', 'BACA n', 's ← 0', 'SELAMA n > 0 LAKUKAN', '    s ← s + (n mod 10)', '    n ← n div 10', 'AKHIR SELAMA', 'TULIS s', 'SELESAI'],
    },
    nodes: [
      { id: 'start', type: 'start', c: 2.2, r: 0.5, text: B('Start', 'Mulai'), line: 0, next: 'in' },
      { id: 'in', type: 'io', c: 2.2, r: 1.5, text: B('Input n', 'Baca n'), line: 1, next: 'p1', run: (v, inp) => { v.n = inp.n; } },
      { id: 'p1', type: 'process', gives: 's', c: 2.2, r: 2.5, text: B('s ← 0', 's ← 0'), line: 2, next: 'd1', run: (v) => { v.s = 0; } },
      { id: 'd1', type: 'decision', c: 2.2, r: 3.8, text: B('n > 0?', 'n > 0?'), line: 3, cond: (v) => v.n > 0, yes: 'p2', no: 'out' },
      { id: 'p2', type: 'process', gives: 's', c: 2.2, r: 5.0, w: 2.6, text: B('s ← s + (n mod 10)', 's ← s + (n mod 10)'), line: 4, next: 'p3', run: (v) => { v.s += v.n % 10; } },
      { id: 'p3', type: 'process', gives: 'n', c: 2.2, r: 6.0, text: B('n ← n div 10', 'n ← n div 10'), line: 5, next: 'd1', run: (v) => { v.n = Math.floor(v.n / 10); } },
      { id: 'out', type: 'io', c: 4.8, r: 5.0, text: B('Output s', 'Tulis s'), line: 7, next: 'end', run: (v, inp, out) => { out.push(v.s); } },
      { id: 'end', type: 'end', c: 4.8, r: 6.0, text: B('End', 'Selesai'), line: 8 },
    ],
    edges: [
      { from: 'start', to: 'in' }, { from: 'in', to: 'p1' }, { from: 'p1', to: 'd1' },
      { from: 'd1', to: 'p2', label: 'yes' },
      { from: 'd1', to: 'out', out: 'right', in: 'top', label: 'no', pts: [[4.8, 3.8]] },
      { from: 'p2', to: 'p3' },
      { from: 'p3', to: 'd1', out: 'bottom', in: 'left', pts: [[2.2, 6.75], [0.55, 6.75], [0.55, 3.8]] },
      { from: 'out', to: 'end' },
    ],
  },
};

// The largest of three again, but the second question compares c with b instead of max. Wrong only when b < c < a.
CHARTS.bug = {
  ...CHARTS.max3,
  name: B('Largest of three, with a mistake', 'Terbesar dari tiga, dengan kesalahan'),
  pseudo: { en: CHARTS.max3.pseudo.en.map((l) => l.replace('c > max', 'c > b')), id: CHARTS.max3.pseudo.id.map((l) => l.replace('c > max', 'c > b')) },
  nodes: CHARTS.max3.nodes.map((n) => (n.id === 'd2' ? { ...n, text: B('c > b?', 'c > b?'), cond: (v) => v.c > v.b } : n)),
};

export const LIMIT = 400;
/** Carries out a chart. Each step: the block, the answer of a question, the variables afterwards and what came out. */
export function run(key, inputs) {
  const chart = CHARTS[key], vars = Object.fromEntries(chart.vars.map((k) => [k, undefined])), steps = [];
  let id = 'start';
  while (id && steps.length < LIMIT) {
    const block = chart.nodes.find((n) => n.id === id), out = [];
    let branch = null;
    if (block.type === 'decision') { branch = block.cond(vars) ? 'yes' : 'no'; id = block[branch]; } else { block.run?.(vars, inputs, out); id = block.next ?? null; }
    steps.push({ block, branch, next: id, vars: { ...vars }, out });
  }
  return { chart, steps, stopped: id !== null };
}
