import { collide, BOX, SIZE } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

function draw({ w, h, ctx, line, dot, box, label }, s, r) {
  const k = Math.min((w - 20) / BOX.w, h * 0.6 / BOX.h), l = (w - BOX.w * k) / 2, t = 8, b = t + BOX.h * k;
  box(l, t, BOX.w * k, BOX.h * k, '#0b1a2c', 0); ctx.strokeStyle = '#c9d6e4'; ctx.lineWidth = 3; ctx.strokeRect(l, t, BOX.w * k, BOX.h * k);
  for (let i = 0; i < s.a + s.b; i++) dot(l + r.place[2 * i] * k, t + r.place[2 * i + 1] * k, Math.max(3, SIZE / 2 * k), i < s.a ? blue : rose);
  // A ring marks each A–B collision for a moment; a green one means that the pair has reacted.
  for (let i = r.past.length - 1; i >= 0 && r.t - r.past[i].t < 4; i--) { const q = r.past[i], age = (r.t - q.t) / 4, good = q.e >= r.Ea; ctx.globalAlpha = 1 - age; dot(l + q.x * k, t + q.y * k, (good ? 9 : 5) + 9 * age, null, good ? mint : faint, good ? 3.5 : 1.5); ctx.globalAlpha = 1; }
  const y0 = b + 34, y1 = h - 38;
  if (s.reaction === 'x') { label(T('The energies are hidden here', 'Energinya disembunyikan di sini'), w / 2, (y0 + y1) / 2, faint, 'center', 15); return; }
  const g0 = 40, g1 = w - 16, top = 20, bins = new Array(top).fill(0), X = (e) => g0 + (g1 - g0) * e / top;
  for (const q of r.past) if (q.e < top) bins[Math.floor(q.e)]++;
  const most = Math.max(10, ...bins), wide = (g1 - g0) / top;
  bins.forEach((n, i) => { const high = (y1 - y0) * n / most; if (n) box(X(i) + 1, y1 - high, wide - 2, high, i >= r.Ea ? mint : '#5b7696', 1); });
  line([[g0, y1], [g1, y1]], faint, 1.5); for (let e = 0; e <= top; e += 5) { line([[X(e), y1], [X(e), y1 + 5]], faint, 1.5); label(String(e), X(e), y1 + 15, faint, 'center', 13); }
  line([[X(r.Ea), y0 - 8], [X(r.Ea), y1]], gold, 2.5, [6, 4]); label(T('barrier', 'penghalang'), X(r.Ea) + (r.Ea > 12 ? -6 : 6), y0 - 6, gold, r.Ea > 12 ? 'right' : 'left', 13);
  label(T('energy of the collisions (kJ/mol)', 'energi tumbukan (kJ/mol)'), g1, y1 + 30, faint, 'right', 13); label(T('how many', 'banyaknya'), 6, b + 13, faint, 'left', 13);
}

export function mount(root) {
  return experiment(root, {
    id: 'collision-theory', model: collide, draw,
    fields: [
      choice('reaction', L('Reaction', 'Reaksi'), { own: L('Choose the barrier yourself', 'Atur sendiri penghalangnya'), x: L('Reaction X with a hidden barrier', 'Reaksi X dengan penghalang tersembunyi') }),
      range('temp', L('Temperature (K)', 'Suhu (K)'), 200, 600, 50, 300, 'K'),
      range('a', L('Number of A (blue)', 'Jumlah A (biru)'), 10, 40, 5, 20), range('b', L('Number of B (red)', 'Jumlah B (merah)'), 10, 40, 5, 20),
      { ...range('Ea', L('Energy barrier (kJ/mol)', 'Penghalang energi (kJ/mol)'), 0, 15, 1, 5, 'kJ/mol'), visible: (s) => s.reaction === 'own' },
      range('trial', L('Run number', 'Percobaan ke-'), 1, 10, 1, 1),
    ],
    timeline: { seconds: 30, initial: 0, keep: ['Ea'] },
    describe: (s, r) => [[T('A–B collisions: ', 'Tumbukan A–B: ') + r.collisions, ink], [T('Pairs that reacted: ', 'Pasangan yang bereaksi: ') + r.reactions, mint], ...(r.done ? [] : [[T('Play the film to the end', 'Putar film sampai selesai'), faint]])],
    note: L('The film shows 300 trillionths of a second. A pair that has reacted is replaced at once by a new A and B, so their numbers stay the same. Real molecules must also hit each other the right way round, and the barriers of most reactions are much higher, about 50 kJ/mol and more.', 'Film ini menunjukkan 300 per satu triliun detik. Pasangan yang sudah bereaksi langsung diganti dengan A dan B baru, jadi jumlahnya tetap. Molekul sungguhan juga harus bertumbukan dengan arah yang tepat, dan penghalang kebanyakan reaksi jauh lebih tinggi, sekitar 50 kJ/mol atau lebih.'),
    lab: {
      title: L('What makes a reaction faster?', 'Apa yang membuat reaksi lebih cepat?'),
      predict: L('You double the temperature from 300 K to 600 K. How will the number of collisions change, and how the number of reactions?', 'Kamu menggandakan suhu dari 300 K menjadi 600 K. Bagaimana perubahan jumlah tumbukan, dan bagaimana jumlah reaksinya?'),
      procedure: [
        L('20 A, 20 B, 300 K, barrier 5 kJ/mol. Play the film to the end and record. Do this for runs 1, 2 and 3 and take the average.', '20 A, 20 B, 300 K, penghalang 5 kJ/mol. Putar film sampai selesai dan catat. Lakukan untuk percobaan 1, 2, dan 3, lalu ambil rata-ratanya.'),
        L('Use 40 A. Again three runs. Then 40 A and 40 B. What happens to collisions and to reactions?', 'Pakai 40 A. Lakukan tiga percobaan lagi. Lalu 40 A dan 40 B. Apa yang terjadi pada tumbukan dan reaksinya?'),
        L('Go back to 20 A and 20 B and use 600 K, three runs. Compare the averages with step 1.', 'Kembali ke 20 A dan 20 B, lalu pakai 600 K, tiga percobaan. Bandingkan rata-ratanya dengan langkah 1.'),
        L('A catalyst opens a way with a lower barrier. At 300 K change the barrier from 10 to 5. Which number changes and which does not?', 'Katalis membuka jalan dengan penghalang lebih rendah. Pada 300 K ubah penghalang dari 10 menjadi 5. Angka mana yang berubah dan mana yang tidak?'),
        L('Reaction X, 600 K, 40 A and 40 B: divide reactions by collisions. Then look for the barrier of your own that gives the same share.', 'Reaksi X, 600 K, 40 A dan 40 B: bagi jumlah reaksi dengan jumlah tumbukan. Lalu cari penghalang buatanmu yang memberi bagian yang sama.'),
      ],
      columns: [column('T', L('Temperature (K)', 'Suhu (K)'), 0), column('a', 'A', 0), column('b', 'B', 0), { ...column('Ea', L('Barrier (kJ/mol)', 'Penghalang (kJ/mol)'), 0) }, column('trial', L('Run', 'Percobaan'), 0), column('hits', L('Collisions', 'Tumbukan'), 0), column('good', L('Reactions', 'Reaksi'), 0)],
      graph: { x: 'T', y: 'good' },
      measure: (s, r) => !r.done ? null : { T: s.temp, a: s.a, b: s.b, Ea: s.reaction === 'x' ? '?' : s.Ea, trial: s.trial, hits: r.collisions, good: r.reactions },
      conclude: L('Name three ways to make this reaction faster. Which of them give more collisions, and which make more of the collisions succeed?', 'Sebutkan tiga cara mempercepat reaksi ini. Mana yang menambah tumbukan, dan mana yang membuat lebih banyak tumbukan berhasil?'),
    },
  });
}
