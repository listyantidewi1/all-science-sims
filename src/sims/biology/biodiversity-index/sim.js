import { survey, plants, COLS, ROWS, CELLS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, ink, faint, mint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id);
const PLACES = { forest: L('A: rainforest', 'A: hutan hujan'), palms: L('B: oil-palm plantation', 'B: kebun kelapa sawit'), x: L('X: replanted hill', 'X: bukit yang ditanami kembali') };
const WAYS = { lot: L('drawn by lot', 'dipilih dengan undian'), path: L('along the path', 'di sepanjang jalan setapak') };
const LOOK = {
  meranti: [L('meranti', 'meranti'), '#19b07f', 0], fig: [L('fig', 'ara'), '#f59e0b', 1], rattan: [L('rattan', 'rotan'), '#a583f5', 2], fern: [L('fern', 'pakis'), '#45c0f2', 0], orchid: [L('orchid', 'anggrek'), '#f472b6', 3], jelutung: [L('jelutung', 'jelutung'), '#b5e853', 1],
  ramin: [L('ramin', 'ramin'), '#fb7f3c', 2], ginger: [L('wild ginger', 'jahe hutan'), '#e8edf5', 3], palm: [L('oil palm', 'kelapa sawit'), '#e9c21c', 0], grass: [L('grass', 'rumput'), '#52d87c', 1], acacia: [L('acacia', 'akasia'), '#d0a26a', 2],
};
function mark(ctx, x, y, s, species) {
  const [, color, shape] = LOOK[species]; ctx.fillStyle = color; ctx.beginPath();
  if (shape === 0) ctx.arc(x, y, s, 0, Math.PI * 2); else if (shape === 1) ctx.rect(x - s * 0.9, y - s * 0.9, 1.8 * s, 1.8 * s);
  else if (shape === 2) { ctx.moveTo(x, y - s * 1.2); ctx.lineTo(x + s * 1.1, y + s * 0.8); ctx.lineTo(x - s * 1.1, y + s * 0.8); } else { ctx.moveTo(x, y - s * 1.3); ctx.lineTo(x + s * 1.1, y); ctx.lineTo(x, y + s * 1.3); ctx.lineTo(x - s * 1.1, y); }
  ctx.fill();
}
function draw({ ctx, w, h, line, box, label }, s, r) {
  const x0 = w * 0.03, wide = w * 0.94, y0 = h * 0.02, high = h * 0.5, cw = wide / COLS, ch = high / ROWS;
  for (let c = 0; c < CELLS; c++) { const x = x0 + (c % COLS) * cw, y = y0 + Math.floor(c / COLS) * ch, open = r.cells.has(c); box(x + 1, y + 1, cw - 2, ch - 2, open ? '#0d2219' : '#2b5540', 3); if (open) { ctx.strokeStyle = gold; ctx.lineWidth = 1.5; ctx.strokeRect(x + 1.5, y + 1.5, cw - 3, ch - 3); } }
  const size = Math.max(2.4, Math.min(cw, ch) * 0.1); for (const p of plants(s.place)) if (r.cells.has(p.cell)) mark(ctx, x0 + (p.cell % COLS + p.x) * cw, y0 + (Math.floor(p.cell / COLS) + p.y) * ch, size, p.species);
  box(x0, y0 + high + 2, wide, h * 0.025, '#a58155', 2); label(T('path', 'jalan setapak'), x0 + wide / 2, y0 + high + h * 0.045, faint, 'center', 12);
  // tally
  const top = h * 0.6, row = (h * 0.4 - 4) / 9, most = r.list[0]?.[1] ?? 1, names = Math.min(w * 0.3, 120), full = wide - names - 44;
  if (!r.N) label(T('No square counted yet', 'Belum ada petak yang dihitung'), w / 2, h * 0.75, faint);
  r.list.forEach(([species, n], i) => { const y = top + (i + 0.5) * row; mark(ctx, x0 + 7, y, Math.min(5, row * 0.3), species); label(say(LOOK[species][0]), x0 + 18, y, ink, 'left', 13); box(x0 + names, y - row * 0.32, Math.max(2, full * n / most), row * 0.64, LOOK[species][1], 2); label(String(n), x0 + names + Math.max(2, full * n / most) + 7, y, gold, 'left', 13); });
  if (r.N) line([[x0 + names - 1, top], [x0 + names - 1, top + 9 * row]], faint, 1);
}

export function mount(root) {
  return experiment(root, {
    id: 'biodiversity-index', model: survey, draw,
    fields: [
      choice('place', L('Plot', 'Lahan'), PLACES),
      { ...range('squares', L('Squares of 1 m² counted', 'Petak 1 m² yang dihitung'), 0, CELLS, 1, 1), format: String },
      choice('way', L('The squares are', 'Petaknya'), WAYS),
      { ...choice('repeat', L('Draw number', 'Undian ke'), { 1: '1', 2: '2', 3: '3', 4: '4', 5: '5' }), visible: (s) => s.way === 'lot' },
    ],
    describe: (s, r) => [[T('Plants counted, N: ', 'Tumbuhan yang dihitung, N: ') + r.N, gold], [T('Species found, S: ', 'Spesies yang ditemukan, S: ') + r.S, mint]],
    note: L('Each plot has 60 squares of 1 m². Green squares have not been looked at. The bars show how many plants of each species you have counted. With 60 squares you have counted everything, which nobody can do in a real forest. The table adds up n(n − 1) and −p ln p over all species, so that you can work out the indices.', 'Setiap lahan memiliki 60 petak berukuran 1 m². Petak hijau belum diperiksa. Batang menunjukkan banyaknya tumbuhan tiap spesies yang sudah kamu hitung. Dengan 60 petak kamu sudah menghitung semuanya, hal yang tidak mungkin dilakukan di hutan sungguhan. Tabel menjumlahkan n(n − 1) dan −p ln p untuk semua spesies agar kamu bisa menghitung indeksnya.'),
    lab: {
      title: L('Counting a forest', 'Menghitung isi hutan'),
      predict: L('How many of the 60 squares do you have to count before you know nearly all the species of the plot?', 'Berapa dari 60 petak yang harus kamu hitung sampai kamu mengenal hampir semua spesies di lahan itu?'),
      procedure: [
        L('Rainforest, squares drawn by lot: record 1, 3, 5, 10, 20 and 60 squares. Look at the graph: when does the number of species hardly rise any more?', 'Hutan hujan, petak dipilih dengan undian: catat 1, 3, 5, 10, 20, dan 60 petak. Lihat grafiknya: kapan jumlah spesies hampir tidak bertambah lagi?'),
        L('Work out Simpson’s index D = 1 − Σn(n − 1) ÷ [N(N − 1)] for 10 and for 60 squares. How good was the sample?', 'Hitung indeks Simpson D = 1 − Σn(n − 1) ÷ [N(N − 1)] untuk 10 dan 60 petak. Seberapa baik sampelnya?'),
        L('Count 10 squares along the path instead. Compare species and D with the ten squares drawn by lot. Which sample would you trust?', 'Sekarang hitung 10 petak di sepanjang jalan setapak. Bandingkan spesies dan D dengan sepuluh petak hasil undian. Sampel mana yang kamu percaya?'),
        L('Do the plantation with 20 squares drawn by lot. Compare D, H and the evenness J = H ÷ ln S with the forest.', 'Kerjakan kebun kelapa sawit dengan 20 petak hasil undian. Bandingkan D, H, dan kemerataan J = H ÷ ln S dengan hutan.'),
        L('Hill X was planted by a mining company, which says: “As rich in species as the forest.” Check the claim with 60 squares. Is it true, and what does it leave out?', 'Bukit X ditanami oleh perusahaan tambang yang menyatakan: “Spesiesnya sekaya hutan.” Periksa pernyataan itu dengan 60 petak. Benarkah, dan apa yang tidak disebutkan?'),
      ],
      columns: [{ ...column('name', L('Plot', 'Lahan')), format: String }, { ...column('way', L('Squares chosen', 'Cara memilih')), format: String }, { ...column('squares', L('Squares', 'Petak')), format: String }, { ...column('N', L('Plants N', 'Tumbuhan N')), format: String }, { ...column('S', L('Species S', 'Spesies S')), format: String }, { ...column('pairs', 'Σn(n − 1)'), format: String }, { ...column('H', 'H = Σ −p ln p'), format: (v) => fmt(v, 2) }],
      graph: { x: 'squares', y: 'S' },
      measure: (s, r) => (r.N ? { name: s.place === 'forest' ? 'A' : s.place === 'palms' ? 'B' : 'X', way: s.way === 'lot' ? T('lot ', 'undian ') + s.repeat : T('path', 'jalan setapak'), squares: s.squares, N: r.N, S: r.S, pairs: r.pairs, H: r.H } : null),
      conclude: L('What does a diversity index say that the number of species alone does not say? Use forest A and hill X.', 'Apa yang dikatakan indeks keanekaragaman, tetapi tidak dikatakan oleh jumlah spesies saja? Gunakan hutan A dan bukit X.'),
    },
  });
}
