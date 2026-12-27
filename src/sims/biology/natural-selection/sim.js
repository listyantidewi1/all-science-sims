import { at } from './model.js';
import { experiment, L, T, fmt, choice, column, gold, ink, faint, mint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), whole = (v) => fmt(v, 0);
const PLACES = { sand: L('light sand (darkness 20)', 'pasir terang (kegelapan 20)'), lava: L('dark lava (darkness 85)', 'lava gelap (kegelapan 85)'), change: L('sand, buried by lava in generation 20', 'pasir, tertutup lava pada generasi 20'), nobody: L('no birds, half die by chance', 'tanpa burung, separuh mati karena kebetulan'), x: L('valley X, ground unknown', 'lembah X, tanahnya tidak diketahui') };
const SHORT = { sand: L('sand', 'pasir'), lava: L('lava', 'lava'), change: L('sand, then lava', 'pasir, lalu lava'), nobody: L('no birds', 'tanpa burung'), x: L('X', 'X') };
const YOUNG = { small: L('almost like the parent', 'hampir seperti induknya'), large: L('often different', 'sering berbeda'), none: L('exactly like the parent', 'persis seperti induknya') };
const grey = (dark, blue = 0) => { const v = Math.round(244 - 2.3 * dark); return `rgb(${v},${Math.round(v * 0.96)},${Math.round(Math.min(255, v * 0.88 + blue))})`; };

function beetle(ctx, x, y, r, turn, dark) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(turn); ctx.strokeStyle = 'rgba(20,20,20,0.7)'; ctx.lineWidth = Math.max(0.7, r * 0.12);
  ctx.beginPath(); for (const k of [-0.5, 0, 0.5]) { ctx.moveTo(k * r, -r * 1.05); ctx.lineTo(k * r, r * 1.05); } ctx.stroke();
  ctx.fillStyle = grey(dark); ctx.beginPath(); ctx.ellipse(0, 0, r * 1.15, r * 0.75, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(r * 1.15, 0, r * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 1.1, 0); ctx.lineTo(r * 0.8, 0); ctx.stroke(); ctx.restore();
}
function draw({ ctx, w, h, line, box, label }, s, r) {
  const high = h * 0.62, hidden = s.place === 'x', hash = (k) => ((Math.sin(k * 12.9898) * 43758.5453) % 1 + 1) % 1;
  ctx.fillStyle = hidden ? '#25486b' : grey(r.ground); ctx.fillRect(0, 0, w, high); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, high); ctx.clip();
  if (!hidden) for (let k = 0; k < 260; k++) { ctx.fillStyle = grey(Math.max(0, Math.min(100, r.ground + 12 * (hash(k + 0.3) - 0.5)))); ctx.fillRect(hash(k) * w, hash(k + 700) * high, 4 + 14 * hash(k + 90), 2 + 6 * hash(k + 50)); }
  const n = r.beetles.length, cols = Math.max(1, Math.round(Math.sqrt(n * w / high))), rows = Math.ceil(n / cols), size = Math.min(w / cols, high / rows) * 0.24;
  const seed = r.generation * 977; r.beetles.forEach((dark, i) => { const cx = (i % cols + 0.5 + 0.5 * (hash(i + seed) - 0.5)) * w / cols, cy = (Math.floor(i / cols) + 0.5 + 0.5 * (hash(i + seed + 400) - 0.5)) * high / rows; beetle(ctx, cx, cy, Math.min(12, size), 6.28 * hash(i + seed + 50), dark); });
  ctx.restore();
  if (hidden) box(w / 2 - 135, 3, 270, 22, '#15304c'); if (hidden) label(T('photos of the beetles without the ground', 'foto kumbang tanpa tanahnya'), w / 2, 14, ink, 'center', 13);
  // how many beetles have which darkness
  const x0 = w * 0.05, wide = w * 0.9, base = h * 0.89, top = h * 0.68, bins = Array(20).fill(0); r.beetles.forEach((dark) => bins[Math.min(19, Math.floor(dark / 5))]++);
  const most = Math.max(...bins); bins.forEach((count, i) => { const tall = (base - top) * count / most; box(x0 + i * wide / 20 + 1, base - tall, wide / 20 - 2, tall, gold, 2); });
  for (let i = 0; i < 50; i++) { ctx.fillStyle = grey(i * 2 + 1); ctx.fillRect(x0 + i * wide / 50, base + 2, wide / 50 + 1, h * 0.03); } line([[x0, base + 1], [x0 + wide, base + 1]], faint, 1);
  for (const v of [0, 20, 40, 60, 80, 100]) label(String(v), x0 + wide * v / 100, h * 0.945, faint, 'center', 12); label(T('darkness of the beetles', 'kegelapan kumbang'), w / 2, h * 0.98, ink, 'center', 12);
}

export function mount(root) {
  return experiment(root, {
    id: 'natural-selection', model: at, draw,
    fields: [
      choice('place', L('Where the beetles live', 'Tempat hidup kumbang'), PLACES),
      choice('spread', L('Young beetles are', 'Anak kumbang'), YOUNG),
      { ...choice('size', L('Number of beetles', 'Banyaknya kumbang'), { 20: '20', 200: '200' }), value: '200' },
      choice('repeat', L('Repeat', 'Ulangan'), { 1: '1', 2: '2', 3: '3', 4: '4', 5: '5' }),
    ],
    timeline: { seconds: 20, initial: 0, keep: ['repeat', 'spread', 'size', 'place'], label: L('Generations 0 to 40', 'Generasi 0 sampai 40') },
    describe: (s, r) => [[T('Generation: ', 'Generasi: ') + r.generation, ink], [T('Mean darkness: ', 'Rata-rata kegelapan: ') + fmt(r.mean, 1), gold], [T('Lightest and darkest beetle: ', 'Kumbang paling terang dan paling gelap: ') + whole(r.light) + T(' and ', ' dan ') + whole(r.dark), mint]],
    note: L('0 is white, 100 is black. In every generation birds catch half of the beetles, the most conspicuous ones first of all. Each survivor has two young and dies. No beetle ever changes its colour. The bars show how many beetles have which darkness.', '0 berarti putih, 100 berarti hitam. Pada setiap generasi burung menangkap separuh kumbang, terutama yang paling mencolok. Setiap kumbang yang selamat memiliki dua anak lalu mati. Tidak ada kumbang yang mengubah warnanya. Batang menunjukkan banyaknya kumbang untuk tiap kegelapan.'),
    lab: {
      title: L('Forty generations of beetles', 'Empat puluh generasi kumbang'),
      predict: L('Grey beetles come to live on light sand, where birds hunt them. What will the beetles look like after 5 and after 40 generations?', 'Kumbang abu-abu mulai hidup di pasir terang, tempat burung memburunya. Seperti apa kumbang itu setelah 5 dan setelah 40 generasi?'),
      procedure: [
        L('Light sand, 200 beetles: record the mean darkness in generations 0, 2, 5, 10, 20 and 40. When does it change fastest?', 'Pasir terang, 200 kumbang: catat rata-rata kegelapan pada generasi 0, 2, 5, 10, 20, dan 40. Kapan perubahannya paling cepat?'),
        L('Do the same on dark lava. Did the birds create a new colour, or did they choose?', 'Lakukan hal yang sama di lava gelap. Apakah burung menciptakan warna baru, atau memilih?'),
        L('Sand that is buried by lava in generation 20: record generations 20, 30 and 40 for all three kinds of young. Which beetles cope with the new ground?', 'Pasir yang tertutup lava pada generasi 20: catat generasi 20, 30, dan 40 untuk ketiga macam anak. Kumbang mana yang dapat menyesuaikan diri dengan tanah baru?'),
        L('No birds, young exactly like the parent: record generation 40 for repeats 1 to 5, first with 20 beetles, then with 200. Compare how far the results lie apart.', 'Tanpa burung, anak persis seperti induknya: catat generasi 40 untuk ulangan 1 sampai 5, mula-mula dengan 20 kumbang, lalu dengan 200. Bandingkan seberapa jauh hasilnya berbeda.'),
        L('Valley X: the photos show only the beetles. How dark is the ground there? Use 200 beetles and several repeats.', 'Lembah X: fotonya hanya menunjukkan kumbang. Seberapa gelap tanah di sana? Pakai 200 kumbang dan beberapa ulangan.'),
      ],
      columns: [{ ...column('name', L('Place', 'Tempat')), format: String }, { ...column('young', L('Young', 'Anak')), format: String }, { ...column('size', L('Beetles', 'Kumbang')), format: String }, { ...column('repeat', L('Repeat', 'Ulangan')), format: String }, { ...column('generation', L('Generation', 'Generasi')), format: String }, { ...column('mean', L('Mean darkness', 'Rata-rata kegelapan')), format: (v) => fmt(v, 1) }, { ...column('light', L('Lightest', 'Paling terang')), format: whole }, { ...column('dark', L('Darkest', 'Paling gelap')), format: whole }],
      graph: { x: 'generation', y: 'mean' },
      measure: (s, r) => ({ name: say(SHORT[s.place]), young: say(YOUNG[s.spread]), size: s.size, repeat: s.repeat, generation: r.generation, mean: r.mean, light: r.light, dark: r.dark }),
      conclude: L('Explain without the words “want” and “need” how a population of beetles becomes lighter. Which three things must be given?', 'Jelaskan tanpa kata “ingin” dan “butuh” bagaimana suatu populasi kumbang menjadi lebih terang. Tiga hal apa yang harus ada?'),
    },
  });
}
