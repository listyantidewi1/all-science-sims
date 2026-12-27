import { decay } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, ink, faint, grid } from '../../../lib/experiment.js';

const NAME = { Tc: L('Technetium-99m', 'Teknesium-99m'), I: L('Iodine-131', 'Iodin-131'), Co: L('Cobalt-60', 'Kobalt-60'), C: L('Carbon-14', 'Karbon-14'), x: L('Unknown isotope X', 'Isotop X misterius') };
const unit = (u) => u === 'h' ? T('hours', 'jam') : u === 'd' ? T('days', 'hari') : T('years', 'tahun');
const time = (r) => fmt(r.t, r.span < 100 ? 2 : 0) + ' ' + unit(r.unit);

function draw({ w, h, line, dot, label }, s, r) {
  const wide = w > 480, W = wide ? w * 0.42 : w - 12, H = wide ? h - 16 : h * 0.44, cols = Math.ceil(Math.sqrt(s.count * W / H)), a = Math.min((W - 8) / cols, H / Math.ceil(s.count / cols));
  const x0 = 8 + (W - cols * a) / 2, at = (i) => [x0 + (i % cols + 0.5) * a, 10 + (Math.floor(i / cols) + 0.5) * a];
  // The marked nucleus stands in the middle.
  const middle = Math.floor(Math.ceil(s.count / cols) / 2) * cols + Math.floor(cols / 2), place = (i) => i === 0 ? middle : i === middle ? 0 : i;
  r.each.forEach((m, i) => { if (i) dot(...at(place(i)), a * 0.36, m > r.t ? gold : '#22344b'); });
  const [mx, my] = at(middle); dot(mx, my, Math.max(5, a * 0.4), r.each[0] > r.t ? mint : '#22344b', mint, 2.5);
  const g0 = wide ? w * 0.42 + 62 : 50, g1 = w - 18, y0 = wide ? h * 0.12 : h * 0.55, y1 = wide ? h * 0.82 : h * 0.86, X = (t) => g0 + (g1 - g0) * t / r.span, Y = (n) => y1 - (y1 - y0) * n / s.count;
  for (let i = 0; i <= 4; i++) { line([[g0, Y(s.count * i / 4)], [g1, Y(s.count * i / 4)]], grid, 1); label(fmt(s.count * i / 4, 0), g0 - 6, Y(s.count * i / 4), faint, 'right', 13); }
  for (let i = 0; i <= 5; i++) { const t = r.span * i / 5; line([[X(t), y1], [X(t), y1 + 5]], faint, 1.5); label(fmt(t, 0), X(t) - (i === 5 && r.span > 100 ? 8 : 0), y1 + 15, faint, 'center', 13); }
  label(T('nuclei left', 'inti tersisa'), g0 - 34, y0 - 15, faint, 'left', 13); label(T('time', 'waktu') + ' (' + unit(r.unit) + ')', g1, y1 + 32, faint, 'right', 13);
  if (s.curve === 'both') line(Array.from({ length: 101 }, (_, i) => [X(r.span * i / 100), Y(r.mean(r.span * i / 100))]), '#b69bff', 2, [6, 4]);
  const path = [[X(0), Y(s.count)]]; let n = s.count;
  for (const m of r.sorted) { if (m > r.t) break; path.push([X(m), Y(n)], [X(m), Y(--n)]); }
  path.push([X(r.t), Y(n)]); line(path, gold, 2.5); dot(X(r.t), Y(n), 5, gold);
}

export function mount(root) {
  const name = (s) => T(NAME[s.isotope].en, NAME[s.isotope].id);
  return experiment(root, {
    id: 'radioactive-decay', model: decay, draw,
    fields: [
      choice('isotope', L('Isotope', 'Isotop'), NAME),
      { ...range('count', L('Nuclei at the start', 'Jumlah inti awal'), 100, 1000, 100, 400), paramKey: 'n', format: String },
      range('trial', L('Sample number', 'Sampel ke-'), 1, 10, 1, 1),
      choice('curve', L('Show', 'Tampilkan'), { one: L('Only this sample', 'Sampel ini saja'), both: L('Also the average of very many samples', 'Juga rata-rata dari sangat banyak sampel') }),
    ],
    timeline: { seconds: 20, initial: 0, keep: ['curve', 'trial', 'count'], label: L('Time passed', 'Waktu berlalu') },
    describe: (s, r) => [[name(s) + ', ' + T('after ', 'setelah ') + time(r), ink], [T('Nuclei left: ', 'Inti tersisa: ') + r.left, gold], [r.each[0] > r.t ? T('The marked nucleus is still there', 'Inti yang ditandai masih ada') : T('The marked nucleus has decayed', 'Inti yang ditandai sudah meluruh'), mint]],
    note: (s) => s.isotope === 'x' ? L('X is one of these. Half-lives in days: gold-198 2.7, radon-222 3.8, iodine-131 8.0, phosphorus-32 14.3.', 'X adalah salah satu dari ini. Waktu paruh dalam hari: emas-198 2,7; radon-222 3,8; iodin-131 8,0; fosforus-32 14,3.')
      : L('Nobody can say when one nucleus will decay, so chance decides here too. Each sample number stands for a new set of nuclei. A real gram holds about 10²¹ nuclei or more.', 'Tidak ada yang bisa mengatakan kapan satu inti akan meluruh, jadi di sini pun kebetulan yang menentukan. Setiap nomor sampel berarti kumpulan inti yang baru. Satu gram sungguhan berisi sekitar 10²¹ inti atau lebih.'),
    lab: {
      title: L('How long until half is gone?', 'Berapa lama sampai separuhnya habis?'),
      predict: L('Of 400 nuclei, 200 are left after some time. How many will be left after twice that time: none, 100 or 50?', 'Dari 400 inti, tersisa 200 setelah beberapa waktu. Berapa yang tersisa setelah dua kali waktu itu: tidak ada, 100, atau 50?'),
      procedure: [
        L('Technetium-99m, 400 nuclei. Move the time until 200 are left and record. That time is one half-life. Repeat with samples 2 and 3.', 'Teknesium-99m, 400 inti. Geser waktu sampai tersisa 200 dan catat. Waktu itu adalah satu waktu paruh. Ulangi dengan sampel 2 dan 3.'),
        L('How long does it take from 200 to 100, and from 100 to 50? Record and compare.', 'Berapa lama dari 200 ke 100, dan dari 100 ke 50? Catat dan bandingkan.'),
        L('Watch the marked nucleus in ten samples. At which times does it decay? Can you predict the next one?', 'Amati inti yang ditandai pada sepuluh sampel. Pada waktu berapa inti itu meluruh? Bisakah kamu meramalkan yang berikutnya?'),
        L('Do step 1 with 1000 nuclei (until 500 are left). Do the samples agree better now? Then show the average curve.', 'Lakukan langkah 1 dengan 1000 inti (sampai tersisa 500). Apakah sampel-sampelnya kini lebih sepakat? Lalu tampilkan kurva rata-ratanya.'),
        L('Find the half-life of X with 1000 nuclei and several samples. What is X?', 'Cari waktu paruh X dengan 1000 inti dan beberapa sampel. Apa X itu?'),
      ],
      columns: [{ ...column('what', L('Isotope', 'Isotop')), format: String }, column('trial', L('Sample', 'Sampel'), 0), column('t', L('Time', 'Waktu'), 2), { ...column('unit', L('Unit', 'Satuan')), format: String }, column('start', L('At the start', 'Jumlah awal'), 0), column('left', L('Left', 'Tersisa'), 0)],
      graph: { x: 't', y: 'left' },
      measure: (s, r) => ({ what: name(s), trial: s.trial, t: r.t, unit: unit(r.unit), start: s.count, left: r.left }),
      conclude: L('What is the same in every sample, and what is different each time? Why is a half-life useful although nobody can predict a single nucleus?', 'Apa yang sama pada setiap sampel, dan apa yang selalu berbeda? Mengapa waktu paruh berguna walaupun tidak ada yang bisa meramalkan satu inti?'),
    },
  });
}
