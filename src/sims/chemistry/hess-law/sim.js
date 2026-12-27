import { combine, key, TARGETS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const WORD = { graphite: L('C(graphite)', 'C(grafit)'), diamond: L('C(diamond)', 'C(intan)') };
const number = (n) => n === 1 ? '' : (Math.floor(n) || '') + (n % 1 ? '½' : '') + ' ';
const side = (o, lang) => Object.entries(o).map(([name, n]) => number(n) + (WORD[name]?.[lang] ?? name)).join(' + ');
const equation = (q, lang = T('en', 'id')) => Object.keys(q.from).length + Object.keys(q.to).length ? side(q.from, lang) + ' → ' + side(q.to, lang) : '–';
const both = (q, more = () => '') => ({ en: equation(q, 'en') + more('en'), id: equation(q, 'id') + more('id') });
const signed = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v), 1);
const times = (n) => n === 0 ? T('not used', 'tidak dipakai') : (n < 0 ? T('reversed', 'dibalik') + (n < -1 ? ', ' : '') : '') + (Math.abs(n) === 1 ? n < 0 ? '' : T('once', 'satu kali') : Math.abs(n) + ' ×');
const heat = (v) => (lang) => ', ' + (v > 0 ? '+' : '−') + (lang === 'id' ? Math.abs(v).toFixed(1).replace('.', ',') : Math.abs(v).toFixed(1)) + ' kJ';

function draw({ w, h, line, arrow, label }, s, r) {
  const size = w < 420 ? 14 : 17, row = (name, text, y, color) => { label(name, 8, y, faint, 'left', 13); label(text, w - 8, y + (w < 420 ? 18 : 0), color, 'right', size); };
  row(T('wanted', 'yang dicari'), equation(TARGETS[s.target].goal), h * 0.05, gold); row(T('your steps together', 'gabungan langkahmu'), equation(r), h * (w < 420 ? 0.19 : 0.14), ink);
  const t = h * 0.4, b = h * 0.9, levels = [0, ...r.used.map((q) => q.to)], high = Math.max(...levels, 20), low = Math.min(...levels, -20), Y = (v) => t + (b - t) * (high - v) / (high - low), x0 = w * 0.05, cell = w * 0.9 / Math.max(3, r.used.length) ;
  line([[x0, Y(0)], [w * 0.95, Y(0)]], '#dbe6f2', 1.5, [4, 4]); label(T('start', 'awal'), w * 0.95, Y(0) - 10, faint, 'right', 13);
  r.used.forEach((q, i) => {
    const x = x0 + cell * i, m = x + cell * 0.45, color = q.heat < 0 ? rose : blue; line([[x + 4, Y(q.from)], [m + cell * 0.2, Y(q.from)]], ink, 2); line([[m - cell * 0.2, Y(q.to)], [Math.min(w * 0.97, x + cell * 1.15), Y(q.to)]], ink, 2);
    if (Math.abs(Y(q.to) - Y(q.from)) > 6) arrow(m, Y(q.from), m, Y(q.to), color, 3); label(signed(q.heat), m + 8, (Y(q.from) + Y(q.to)) / 2, color, 'left', 15);
  });
  label(T('heat content of the substances', 'kandungan kalor zat'), 8, h * 0.33, faint, 'left', 13);
}

export function mount(root) {
  return experiment(root, {
    id: 'hess-law', model: combine, draw,
    fields: [
      choice('target', L('Wanted: the heat of', 'Dicari: kalor dari'), Object.fromEntries(Object.entries(TARGETS).map(([name, q]) => [name, both(q.goal)]))),
      ...Object.entries(TARGETS).flatMap(([name, { steps }]) => steps.map((q, i) => ({ ...range(key(name, i), both(q, heat(q.dH)), -3, 3, 1, 0), format: times, visible: (s) => s.target === name }))),
    ],
    describe: (s, r) => [[r.used.length ? r.used.map((q) => signed(q.heat)).join('  ') : T('Choose the steps you need', 'Pilih langkah yang kamu perlukan'), ink], [T('Together: ', 'Jumlah: ') + signed(r.total) + ' kJ', gold]],
    note: L('Move a slider to the right to use a step once, twice or three times, to the left to use it the other way round. One step may be of no use. Substances that stand on both sides cancel. Red arrows: heat is given off; blue: heat is taken in. 25 °C, water is liquid.', 'Geser ke kanan untuk memakai suatu langkah satu, dua, atau tiga kali, ke kiri untuk memakainya terbalik. Mungkin ada langkah yang tidak berguna. Zat yang ada di kedua sisi saling meniadakan. Panah merah: kalor dilepas; biru: kalor diserap. 25 °C, air berwujud cair.'),
    lab: {
      title: L('Heat that nobody can measure directly', 'Kalor yang tidak bisa diukur langsung'),
      predict: L('Carbon can burn to CO₂ in one go or first to CO and then to CO₂. Which way gives off more heat?', 'Karbon bisa terbakar langsung menjadi CO₂ atau mula-mula menjadi CO lalu menjadi CO₂. Cara mana yang melepas lebih banyak kalor?'),
      procedure: [
        L('C + ½ O₂ → CO cannot be measured alone, because some CO₂ always forms. Combine steps until “your steps together” is the wanted reaction. Record.', 'C + ½ O₂ → CO tidak bisa diukur sendiri, karena selalu terbentuk sedikit CO₂. Gabungkan langkah sampai “gabungan langkahmu” menjadi reaksi yang dicari. Catat.'),
        L('Do the same for methane from carbon and hydrogen. Which step must be reversed, and which used twice?', 'Lakukan hal yang sama untuk metana dari karbon dan hidrogen. Langkah mana yang harus dibalik, dan mana yang dipakai dua kali?'),
        L('Heating limestone, CaCO₃ → CaO + CO₂: does it take in heat or give it off?', 'Memanaskan batu kapur, CaCO₃ → CaO + CO₂: apakah kalor diserap atau dilepas?'),
        L('Burning alcohol: find the heat for 1 mol. Then calculate the heat per gram (46.1 g/mol).', 'Membakar alkohol: cari kalor untuk 1 mol. Lalu hitung kalor per gram (46,1 g/mol).'),
        L('From graphite to diamond: which form of carbon holds more energy, and how large is the difference?', 'Dari grafit ke intan: bentuk karbon mana yang menyimpan lebih banyak energi, dan seberapa besar selisihnya?'),
      ],
      columns: [{ ...column('net', L('Your steps together', 'Gabungan langkahmu')), format: String }, { ...column('steps', L('Steps (kJ)', 'Langkah (kJ)')), format: String }, { ...column('total', L('Sum (kJ)', 'Jumlah (kJ)')), format: signed }],
      graph: false,
      measure: (s, r) => !r.used.length ? null : { net: equation(r), steps: r.used.map((q) => signed(q.heat)).join(' '), total: r.total },
      conclude: L('Why does it not matter for the total heat which way a reaction takes? What happens to the sign of ΔH when you reverse a step?', 'Mengapa jumlah kalornya tidak bergantung pada jalan yang ditempuh reaksi? Apa yang terjadi pada tanda ΔH jika suatu langkah dibalik?'),
    },
  });
}
