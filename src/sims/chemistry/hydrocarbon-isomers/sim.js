import { build, limit, MOST } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const small = (n) => n === 1 ? '' : String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]), group = (h) => 'C' + (h ? 'H' + small(h) : '');
const formula = (r) => 'C' + small(r.C) + 'H' + small(r.H);
const written = (r) => r.hydrogens.map((h, i) => group(h) + (r.methyls[i] ? '(CH₃)' + small(r.methyls[i]) : '') + (i < r.bonds.length ? ['', '–', '=', '≡'][r.bonds[i]] : '')).join('');

function draw({ w, h, line, box, label }, s, r) {
  const n = r.methyls.length, cell = Math.min(82, (w - 8) / Math.max(4, n)), x = (i) => w / 2 + (i - (n - 1) / 2) * cell, y = h * 0.5, up = Math.min(84, h * 0.26), half = cell * 0.33, size = cell < 55 ? 13 : 16;
  r.bonds.forEach((b, i) => { for (let k = 0; k < b; k++) { const off = (k - (b - 1) / 2) * 7; line([[x(i) + half, y + off], [x(i + 1) - half, y + off]], b === 1 ? ink : b === 2 ? mint : rose, 3); } });
  r.hydrogens.forEach((hydrogen, i) => {
    for (let k = 0; k < r.methyls[i]; k++) { const v = y + (k ? up : -up); line([[x(i), y + (k ? 16 : -16)], [x(i), v + (k ? -16 : 16)]], ink, 3); box(x(i) - half, v - 16, half * 2, 32, gold, 7); label('CH₃', x(i), v + 1, '#0b1624', 'center', size); }
    box(x(i) - half, y - 16, half * 2, 32, blue, 7); label(group(hydrogen), x(i), y + 1, '#0b1624', 'center', size); label(String(i + 1), x(i) + half + 1, y + 23, faint, 'center', 12);
  });
}

export function mount(root) {
  const methyl = (i) => ({ ...range('m' + i, L('CH₃ on carbon ' + i, 'CH₃ pada karbon ' + i), 0, 2, 1, 0), format: String, visible: (s) => s.chain >= i });
  return experiment(root, {
    id: 'hydrocarbon-isomers', model: build, draw, limit,
    fields: [
      { ...range('chain', L('Carbons in the row', 'Karbon dalam barisan'), 1, MOST, 1, 4), format: String },
      ...[1, 2, 3, 4].map(methyl),
      { ...choice('bond', L('One bond is', 'Satu ikatan berupa'), { single: L('single, like all others', 'tunggal, seperti yang lain'), double: L('double', 'rangkap dua'), triple: L('triple', 'rangkap tiga') }), visible: (s) => s.chain > 1 },
      { ...range('place', L('It starts at carbon', 'Mulai dari karbon'), 1, MOST - 1, 1, 1), format: String, visible: (s) => s.bond !== 'single' && s.chain > 2 },
      choice('names', L('Name', 'Nama'), { hide: L('I find it myself', 'aku cari sendiri'), show: L('show it', 'tampilkan') }),
    ],
    describe: (s, r) => [
      [formula(r) + (s.names === 'show' ? ': ' + T(r.name.en, r.name.id) : ''), gold],
      [r.boils === null ? T('No bottle of it in the cupboard', 'Tidak ada botolnya di lemari') : T('Boils at ', 'Mendidih pada ') + fmt(r.boils, 1).replace('-', '−') + ' °C', ink],
    ],
    note: L('Blue: the row of carbons, gold: CH₃ groups. Hydrogen fills all free places, so that every carbon has four bonds. When there is no room, a slider jumps back. The cupboard holds alkanes with up to seven carbons, and substances with a double or triple bond with up to five.', 'Biru: barisan karbon, emas: gugus CH₃. Hidrogen mengisi semua tempat kosong, sehingga setiap karbon memiliki empat ikatan. Jika tidak ada tempat, slider melompat kembali. Lemari berisi alkana sampai tujuh karbon, dan zat berikatan rangkap dua atau tiga sampai lima karbon.'),
    lab: {
      title: L('One formula, several substances', 'Satu rumus, beberapa zat'),
      predict: L('How many different substances have the formula C₅H₁₂? Sketch them first. Which one boils at the lowest temperature?', 'Ada berapa zat berbeda dengan rumus C₅H₁₂? Buat sketsanya dulu. Mana yang mendidih pada suhu paling rendah?'),
      procedure: [
        L('Build the rows with 1 to 7 carbons, single bonds only, no CH₃. Record each. Which rule joins the numbers of C and H?', 'Bangun barisan 1 sampai 7 karbon, hanya ikatan tunggal, tanpa CH₃. Catat masing-masing. Aturan apa yang menghubungkan jumlah C dan H?'),
        L('Find all substances C₅H₁₂. Careful: two drawings that boil at the same temperature may be the same molecule.', 'Temukan semua zat C₅H₁₂. Hati-hati: dua gambar yang mendidih pada suhu yang sama mungkin molekul yang sama.'),
        L('Row of 4, one CH₃ on carbon 1. Then one on carbon 2, then on carbon 3. How many new substances did you get?', 'Barisan 4, satu CH₃ pada karbon 1. Lalu satu pada karbon 2, lalu pada karbon 3. Berapa zat baru yang kamu dapat?'),
        L('Row of 4 without CH₃: make one bond double, then triple. How many H are lost each time? Move the bond along the row.', 'Barisan 4 tanpa CH₃: buat satu ikatan rangkap dua, lalu rangkap tiga. Berapa H yang hilang setiap kali? Geser ikatannya sepanjang barisan.'),
        L('A bottle without a name: C₆H₁₄, boils at 58 °C. Build it and name it, then let the sim show the name.', 'Sebuah botol tanpa nama: C₆H₁₄, mendidih pada 58 °C. Bangun dan beri nama, lalu tampilkan namanya.'),
      ],
      columns: [{ ...column('drawn', L('Your drawing', 'Gambarmu')), format: String }, { ...column('formula', L('Formula', 'Rumus')), format: String }, { ...column('C', L('C atoms', 'Atom C')), format: String }, { ...column('boils', L('Boils at (°C)', 'Mendidih pada (°C)')), format: (v) => fmt(v, 1) }],
      graph: { x: 'C', y: 'boils' },
      measure: (s, r) => r.boils === null ? null : { drawn: written(r), formula: formula(r), C: r.C, boils: r.boils },
      conclude: L('What do isomers have in common, and what is different? What do branches do to the boiling point?', 'Apa yang sama pada isomer, dan apa yang berbeda? Apa pengaruh cabang terhadap titik didih?'),
    },
  });
}
