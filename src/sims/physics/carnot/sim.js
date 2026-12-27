import { carnot, R } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const STEPS = [
  L('Step 1: on the hot source', 'Langkah 1: di atas sumber panas'), L('Step 2: insulated, still expanding', 'Langkah 2: terisolasi, terus memuai'),
  L('Step 3: on the cold side', 'Langkah 3: di atas sisi dingin'), L('Step 4: insulated, compressed', 'Langkah 4: terisolasi, dimampatkan'),
];
const nice = (max) => [5, 10, 20, 50, 100, 200, 500, 1000].find((v) => max / v <= 5);

function draw({ ctx, w, h, line, arrow, box, label }, s, r) {
  // Cylinder, lying down. The piston stands at the volume of the gas.
  const x0 = 46, x1 = w - 40, top = h * 0.05, tall = h * 0.13, X = (V) => x0 + (V / r.V3) * (x1 - x0), px = X(r.V);
  const heat = (r.temp - 200) / 700, mix = (cold, hot) => Math.round(cold + (hot - cold) * heat);
  box(x0, top, px - x0, tall, `rgb(${mix(50, 225)},${mix(110, 85)},${mix(200, 90)})`, 0);
  line([[x1 + 8, top], [x0, top], [x0, top + tall], [x1 + 8, top + tall]], faint, 3);
  box(px, top + 2, 8, tall - 4, ink, 1); line([[px + 8, top + tall / 2], [Math.min(w - 4, px + 40), top + tall / 2]], ink, 4);
  const below = top + tall + 26, touching = r.step === 0 ? [rose, T('hot source', 'sumber panas') + ' ' + s.Th + ' K'] : r.step === 2 ? [blue, T('cold side', 'sisi dingin') + ' ' + s.Tc + ' K'] : null;
  if (touching) {
    box(x0, below, x1 - x0, 22, touching[0]); label(touching[1], (x0 + x1) / 2, below + 11, '#0b1626', 'center', 15);
    if (!r.done) for (const k of [0.25, 0.5, 0.75]) { const x = x0 + k * (px - x0); arrow(x, r.step ? top + tall + 3 : below - 2, x, r.step ? below - 2 : top + tall + 3, touching[0]); }
  } else { box(x0, below, x1 - x0, 22, '#33475f'); label(T('insulated: no heat passes', 'terisolasi: tidak ada kalor lewat'), (x0 + x1) / 2, below + 11, ink, 'center', 15); }

  // Pressure against volume, on the same volume scale as the cylinder.
  const t = h * 0.44, b = h * 0.89, maxP = (R * s.Th) / r.V1 * 1.05, Y = (P) => b - (P / maxP) * (b - t), sv = nice(r.V3), sp = nice(maxP);
  for (let V = 0; V <= r.V3; V += sv) { line([[X(V), t], [X(V), b]], grid, 1); label(String(V), X(V), b + 13, faint, 'center', 13); }
  for (let P = 0; P <= maxP; P += sp) { line([[x0, Y(P)], [x1, Y(P)]], grid, 1); label(String(P), x0 - 6, Y(P), faint, 'right', 13); }
  label(T('pressure (kPa)', 'tekanan (kPa)'), x0, t - 14, faint, 'left', 14); label(T('volume (L)', 'volume (L)'), x1, b + 31, faint, 'right', 14);
  const now = r.done ? 1 : (r.step + share(r)) / 4, path = (from, to) => Array.from({ length: 41 }, (_, i) => { const q = carnot(s, from + (to - from) * i / 40); return [X(q.V), Y(q.P)]; });
  if (r.done) {
    ctx.beginPath(); for (let k = 0; k < 4; k++) path(k / 4 + 1e-6, (k + 1) / 4 - 1e-6).forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath(); ctx.fillStyle = 'rgba(101,231,177,0.25)'; ctx.fill();
  }
  [rose, gold, blue, gold].forEach((color, k) => { if (now > k / 4) line(path(k / 4 + 1e-6, Math.min(now, (k + 1) / 4 - 1e-6)), color, 3); });
  line([[px, Y(r.P) - 5], [px, Y(r.P) + 5]], ink, 3); line([[px - 5, Y(r.P)], [px + 5, Y(r.P)]], ink, 3);
}
// How far the present step has gone, from 0 to 1.
function share(r) { const [a, b] = [[r.V1, r.V2], [r.V2, r.V3], [r.V3, r.V4], [r.V4, r.V1]][r.step]; return (r.V - a) / (b - a); }

export function mount(root) {
  return experiment(root, {
    id: 'carnot', model: carnot, draw,
    timeline: { seconds: 12, initial: 0, label: L('Progress of one cycle', 'Kemajuan satu siklus') },
    fields: [
      { ...range('Th', L('Hot source (K)', 'Sumber panas (K)'), 400, 900, 10, 600, 'K'), paramKey: 'hot-reservoir-t-h-k' },
      { ...range('Tc', L('Cold side (K)', 'Sisi dingin (K)'), 200, 500, 10, 300, 'K'), paramKey: 'cold-reservoir-t-c-k' },
      { ...range('V2', L('Volume after step 1 (L)', 'Volume setelah langkah 1 (L)'), 12, 30, 1, 20, 'L'), paramKey: 'expand' },
    ],
    limit: (s) => ({ Tc: Math.min(s.Tc, s.Th - 50) }),
    describe: (s, r) => [
      [r.done ? T('Cycle complete', 'Siklus selesai') : T(STEPS[r.step].en, STEPS[r.step].id), ink],
      [T('Gas', 'Gas') + ': ' + fmt(r.V, 1) + ' L, ' + fmt(r.P, 0) + ' kPa, ' + fmt(r.temp, 0) + ' K', gold],
      [T('Heat taken in', 'Kalor yang diserap') + ': ' + fmt(r.Qin, 0) + ' J', rose],
      [T('Heat given off', 'Kalor yang dibuang') + ': ' + fmt(r.Qout, 0) + ' J', blue],
    ],
    note: L('One mole of helium starts at 10 L. A real cycle would have to run very slowly to follow these curves exactly. The film only shows the order of the steps.',
      'Satu mol helium mulai dari 10 L. Siklus sungguhan harus berjalan sangat lambat supaya tepat mengikuti kurva ini. Film ini hanya menunjukkan urutan langkahnya.'),
    lab: {
      title: L('What becomes of the heat?', 'Ke mana perginya kalor?'),
      predict: L('You let the gas expand further in step 1, with the same two temperatures. Will a larger part of the heat become work?', 'Kamu membiarkan gas memuai lebih jauh pada langkah 1, dengan kedua suhu yang sama. Apakah bagian kalor yang menjadi kerja akan lebih besar?'),
      procedure: [
        L('Use 600 K, 300 K and 20 L. Play the whole cycle, watch when heat goes in and out, and record.', 'Gunakan 600 K, 300 K, dan 20 L. Putar seluruh siklus, amati kapan kalor masuk dan keluar, lalu catat.'),
        L('Change only the volume after step 1 to 15 L and to 30 L. Record each full cycle.', 'Ubah hanya volume setelah langkah 1 menjadi 15 L dan 30 L. Catat setiap siklus penuh.'),
        L('Work = heat in − heat out. Work it out for each row, and divide it by the heat in.', 'Kerja = kalor masuk − kalor keluar. Hitung untuk setiap baris, lalu bagi dengan kalor masuk.'),
        L('Go back to 20 L. Try 900 K with 300 K, and 500 K with 200 K. Record, and work out the same two numbers.', 'Kembali ke 20 L. Coba 900 K dengan 300 K, dan 500 K dengan 200 K. Catat, lalu hitung kedua bilangan yang sama.'),
        L('Compare heat out ÷ heat in with cold temperature ÷ hot temperature.', 'Bandingkan kalor keluar ÷ kalor masuk dengan suhu dingin ÷ suhu panas.'),
      ],
      columns: [
        column('Th', L('Hot (K)', 'Panas (K)'), 0), column('Tc', L('Cold (K)', 'Dingin (K)'), 0), column('V2', L('Volume after step 1 (L)', 'Volume setelah langkah 1 (L)'), 0), column('Qin', L('Heat in (J)', 'Kalor masuk (J)'), 0), column('Qout', L('Heat out (J)', 'Kalor keluar (J)'), 0),
      ],
      graph: { x: 'Qin', y: 'Qout' },
      measure(s, r) {
        if (!r.done) throw new Error(T('Play the cycle to the end first', 'Putar siklus sampai selesai dahulu'));
        return { Th: s.Th, Tc: s.Tc, V2: s.V2, Qin: r.Qin, Qout: r.Qout };
      },
      conclude: L('What decides which part of the heat can become work? Could an engine manage without step 3?', 'Apa yang menentukan bagian kalor yang bisa menjadi kerja? Bisakah mesin bekerja tanpa langkah 3?'),
    },
  });
}
