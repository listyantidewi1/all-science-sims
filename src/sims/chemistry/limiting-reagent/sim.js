import { react, REACTIONS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const EQUATION = { water: '2 H₂ + O₂ → 2 H₂O', ammonia: 'N₂ + 3 H₂ → 2 NH₃', methane: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', mgo: '2 Mg + O₂ → 2 MgO', x: '? A + ? B → P' };
const ATOM = { H: ['#f1f5f9', 0.5], O: ['#ff6b6b', 0.75], N: ['#5b9bff', 0.75], C: ['#8d9bb0', 0.75], M: ['#4ade80', 0.85], A: [gold, 0.85], B: [blue, 0.65], P: [mint, 1.1] };
const SHAPE = {
  'H₂': [['H', -0.4, 0], ['H', 0.4, 0]], 'O₂': [['O', -0.6, 0], ['O', 0.6, 0]], 'N₂': [['N', -0.6, 0], ['N', 0.6, 0]], 'Mg': [['M', 0, 0]], 'MgO': [['M', -0.7, 0], ['O', 0.7, 0]],
  'CH₄': [['H', -0.8, -0.6], ['H', 0.8, -0.6], ['H', -0.8, 0.6], ['H', 0.8, 0.6], ['C', 0, 0]], 'H₂O': [['H', -0.75, 0.5], ['H', 0.75, 0.5], ['O', 0, 0]], 'NH₃': [['H', -0.85, 0.4], ['H', 0.85, 0.4], ['H', 0, -0.9], ['N', 0, 0]], 'CO₂': [['O', -1.15, 0], ['O', 1.15, 0], ['C', 0, 0]],
  A: [['A', 0, 0]], B: [['B', 0, 0]], P: [['P', 0, 0]],
};
// 60 places are enough for 6 mol of particles. The order looks random but is always the same.
const COLS = 10, ROWS = 6, SPOT = Array.from({ length: COLS * ROWS }, (_, i) => i).sort((a, b) => (a * 37 + a * a * 11) % 61 - (b * 37 + b * b * 11) % 61 || a - b);

function draw({ w, h, line, dot, box, label }, s, r) {
  const molecule = (name, x, y, u) => { for (const [atom, dx, dy] of SHAPE[name]) dot(x + dx * u, y + dy * u, ATOM[atom][1] * u, ATOM[atom][0], 'rgba(0,0,0,.35)', 1); };
  label(EQUATION[s.rxn], w / 2, h * 0.06, ink, 'center', w < 420 ? 17 : 20);
  const l = 10, t = h * 0.13, W = w - 20, H = h * 0.52, u = Math.min(W / COLS, H / ROWS) * 0.26; box(l, t, W, H, '#0b1a2c', 0); line([[l, t], [l, t + H], [l + W, t + H], [l + W, t], [l, t]], '#c9d6e4', 3);
  let place = 0; const amounts = [...r.left, ...r.made];
  // Reactants keep their places from the start; products take the places that have become free.
  const start = [s.na, s.nb].map((n) => Math.round(n * 10)), used = [], put = (name, i) => molecule(name, l + W * ((SPOT[i] % COLS) + 0.5) / COLS, t + H * (Math.floor(SPOT[i] / COLS) + 0.5) / ROWS, u);
  start.forEach((n, i) => { const now = Math.round(r.left[i] * 10); for (let k = 0; k < n; k++, place++) if (k < now) put(r.names[i], place); else used.push(place); });
  for (let k = place; k < COLS * ROWS; k++) used.push(k);
  let next = 0; r.made.forEach((n, i) => { for (let k = Math.round(n * 10); k > 0; k--) put(r.names[2 + i], used[next++]); });
  const y = h * 0.74, wide = w / r.names.length; r.names.forEach((name, i) => { const x = wide * (i + 0.5); molecule(name, x - 26, y, 9); label(name, x - 4, y, ink, 'left', 16); label(r.part === 0 && i < 2 || r.done ? fmt(amounts[i], 2) + ' mol' : '…', x, y + 27, gold, 'center', 15); });
  if (s.test === 'weigh' && s.rxn !== 'x') { box(w / 2 - 120, h * 0.89 - 6, 240, 32, '#062617', 6); label(r.done ? r.names[2] + T(' collected: ', ' terkumpul: ') + fmt(r.collected, 1) + ' g' : '…', w / 2, h * 0.89 + 10, mint, 'center', 15); }
  else label(T('1 particle in the picture = 0.1 mol', '1 partikel di gambar = 0,1 mol'), w / 2, h * 0.92, faint, 'center', 14);
}

export function mount(root) {
  const mass = (v) => fmt(v, 1), molar = (rxn) => [...REACTIONS[rxn].in, ...REACTIONS[rxn].out].map(([name, , M]) => name + ' ' + mass(M)).join('; ');
  return experiment(root, {
    id: 'limiting-reagent', model: react, draw,
    fields: [
      choice('rxn', L('Reaction', 'Reaksi'), { water: EQUATION.water, ammonia: EQUATION.ammonia, methane: EQUATION.methane, mgo: EQUATION.mgo, x: L('Unknown reaction X', 'Reaksi X yang belum dikenal') }),
      { ...range('na', L('First reactant (mol)', 'Pereaksi pertama (mol)'), 0.1, 3, 0.1, 2.4), format: (v) => fmt(v, 1) + ' mol' }, { ...range('nb', L('Second reactant (mol)', 'Pereaksi kedua (mol)'), 0.1, 3, 0.1, 0.8), format: (v) => fmt(v, 1) + ' mol' },
      { ...choice('test', L('At the end', 'Pada akhirnya'), { look: L('Only look', 'Amati saja'), weigh: L('Collect the first product and weigh it', 'Kumpulkan produk pertama dan timbang') }), visible: (s) => s.rxn !== 'x' },
    ],
    timeline: { seconds: 5, initial: 0, keep: ['test'] },
    describe: (s, r) => r.done ? [[T('The reaction is over', 'Reaksi selesai'), ink], [T('Left: ', 'Tersisa: ') + r.left.map((v, i) => fmt(v, 2) + ' mol ' + r.names[i]).join(', '), rose], [T('Made: ', 'Terbentuk: ') + r.made.map((v, i) => fmt(v, 2) + ' mol ' + r.names[i + 2]).join(', '), mint]]
      : [[T('In the jar: ', 'Di wadah: ') + fmt(s.na, 1) + ' mol ' + r.names[0] + ', ' + fmt(s.nb, 1) + ' mol ' + r.names[1], ink], [T('Play the film to the end', 'Putar film sampai selesai'), faint]],
    note: (s) => s.rxn === 'x' ? L('A and B join to make P. Which whole numbers belong in front of A and B? Find the smallest amounts that leave nothing over.', 'A dan B bergabung menjadi P. Bilangan bulat apa yang harus ada di depan A dan B? Cari jumlah terkecil yang tidak menyisakan apa pun.')
      : { en: `Molar masses in g/mol: ${molar(s.rxn)}. The sim lets every reaction run until something is used up; the ammonia reaction would really stop earlier. When you collect the product by hand, some of it is lost.`, id: `Massa molar dalam g/mol: ${molar(s.rxn)}. Sim membiarkan setiap reaksi berjalan sampai ada yang habis; reaksi amonia sebenarnya berhenti lebih awal. Saat produk dikumpulkan dengan tangan, sebagian hilang.` },
    lab: {
      title: L('What stops the reaction?', 'Apa yang menghentikan reaksi?'),
      predict: L('2.4 mol of H₂ and 0.8 mol of O₂ react to make water. What is left over, and how much water is made?', '2,4 mol H₂ dan 0,8 mol O₂ bereaksi menjadi air. Apa yang tersisa, dan berapa air yang terbentuk?'),
      procedure: [
        L('Water: 2.4 mol of H₂ and 0.8 mol of O₂. Predict, play the film and record.', 'Air: 2,4 mol H₂ dan 0,8 mol O₂. Ramalkan, putar film, dan catat.'),
        L('Keep 2.4 mol of H₂ and use 0.4, 1.2, 1.6 and 2.4 mol of O₂. From which amount on does more O₂ no longer help?', 'Tetap 2,4 mol H₂ dan pakai 0,4; 1,2; 1,6; dan 2,4 mol O₂. Mulai jumlah berapa tambahan O₂ tidak lagi membantu?'),
        L('Ammonia: 2.0 mol of N₂ and 3.0 mol of H₂. The first number is smaller. Is N₂ used up first? Find a rule that works for all reactions.', 'Amonia: 2,0 mol N₂ dan 3,0 mol H₂. Angka pertama lebih kecil. Apakah N₂ yang habis lebih dulu? Cari aturan yang berlaku untuk semua reaksi.'),
        L('Magnesium oxide: 2.0 mol of Mg and 2.0 mol of O₂. Calculate the mass of MgO, then collect and weigh it. What percentage did you get?', 'Magnesium oksida: 2,0 mol Mg dan 2,0 mol O₂. Hitung massa MgO, lalu kumpulkan dan timbang. Berapa persen yang kamu dapat?'),
        L('Reaction X: find the numbers in front of A and B.', 'Reaksi X: cari angka di depan A dan B.'),
      ],
      columns: [{ ...column('what', L('Reaction', 'Reaksi')), format: String }, column('na', L('First, in (mol)', 'Pertama, awal (mol)'), 1), column('nb', L('Second, in (mol)', 'Kedua, awal (mol)'), 1), column('left1', L('First, left (mol)', 'Pertama, sisa (mol)'), 2), column('left2', L('Second, left (mol)', 'Kedua, sisa (mol)'), 2), column('made', L('First product (mol)', 'Produk pertama (mol)'), 2), column('grams', L('Collected (g)', 'Terkumpul (g)'), 1)],
      graph: { x: 'nb', y: 'made' },
      measure: (s, r) => !r.done ? null : { what: EQUATION[s.rxn], na: s.na, nb: s.nb, left1: r.left[0], left2: r.left[1], made: r.made[0], grams: s.test === 'weigh' && s.rxn !== 'x' ? r.collected : null },
      conclude: L('How do you find out before the reaction what will run out first? Why does more of the other reactant not give more product?', 'Bagaimana kamu mengetahui sebelum reaksi mana yang akan habis lebih dulu? Mengapa menambah pereaksi yang lain tidak memberi lebih banyak produk?'),
    },
  });
}
