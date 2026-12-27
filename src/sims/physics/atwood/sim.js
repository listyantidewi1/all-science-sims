import { atwood, G, TRAVEL } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

function draw({ ctx, w, h, line, arrow, dot, label }, s, r) {
  const R = Math.min(62, w * 0.15), cx = w / 2, cy = 40 + R;
  const size = (m) => 28 + 26 * Math.cbrt(m / 15), top = cy + R + 26, low = h - 74;
  const scale = (low - top) / (2 * TRAVEL), mid = (top + low) / 2;
  line([[cx - 80, 16], [cx + 80, 16]], faint, 6);
  line([[cx, 16], [cx, cy]], faint, 5);
  dot(cx, cy, R, '#1b3350', ink, 3);
  dot(cx, cy, 5, ink);
  const masses = [[cx - R, mid + r.y * scale, s.m1, blue, 'm₁'], [cx + R, mid - r.y * scale, s.m2, gold, 'm₂']];
  ctx.beginPath(); ctx.moveTo(masses[0][0], masses[0][1]); ctx.lineTo(cx - R, cy);
  ctx.arc(cx, cy, R, Math.PI, 0); ctx.lineTo(masses[1][0], masses[1][1]);
  ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.stroke();
  masses.forEach(([x, y, m, color, name], i) => {
    const z = size(m), side = i ? 1 : -1;
    ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x - z / 2, y, z, z, 5); ctx.fill();
    label(name, x, y + z / 2, '#091321', 'center', 16);
    label(fmt(m, 1) + ' kg', x + side * 6, y + z + 14, color, 'center', 15);
    line([[x + side * 44, mid], [x + side * 58, mid]], faint, 2);
    if (Math.abs(r.v) > 0.02) { const d = Math.sign(i ? -r.v : r.v); arrow(x + side * 74, mid - d * 18, x + side * 74, mid + d * 18, i ? mint : rose, 3); }
  });
}

export function mount(root) {
  return experiment(root, {
    id: 'atwood', model: atwood, draw,
    timeline: { seconds: (s) => atwood(s, 0).end },
    fields: [
      { ...range('m1', L('Mass m₁ (kg)', 'Massa m₁ (kg)'), 0.5, 15, 0.1, 5, 'kg'), paramKey: 'mass-m1-kg' },
      { ...range('m2', L('Mass m₂ (kg)', 'Massa m₂ (kg)'), 0.5, 15, 0.1, 3, 'kg'), paramKey: 'mass-m2-kg' },
    ],
    describe: (s, r) => [
      [T('Weights', 'Berat') + ': ' + fmt(s.m1 * G) + ' N · ' + fmt(s.m2 * G) + ' N'],
      [T('Force meter in the string', 'Pengukur gaya pada tali') + ': ' + (r.time ? fmt(r.tension) + ' N' : T('let go to read it', 'lepaskan untuk membacanya')), gold],
      ['t = ' + fmt(r.time) + ' s · ' + T('moved', 'berpindah') + ' ' + fmt(Math.abs(r.y)) + ' / ' + fmt(TRAVEL, 1) + ' m · ' + fmt(Math.abs(r.v)) + ' m/s', mint],
    ],
    note: L('Both masses start at rest and can move 1.5 m. The string and pulley are light and there is no friction. g = 9.8 m/s². Playback is in real time.',
      'Kedua massa mulai dari diam dan dapat bergerak 1,5 m. Tali dan katrol ringan dan tidak ada gesekan. g = 9,8 m/s². Gerak ditampilkan dalam waktu nyata.'),
    lab: {
      title: L('Same total, different difference', 'Jumlah sama, selisih berbeda'),
      predict: L('5 kg hangs on each side. You move 1 kg from the right to the left, so 6 kg and 4 kg. Will the heavy side fall almost as fast as a dropped stone? Will the pull in the string be 6 kg’s weight, 4 kg’s weight, or something between?',
        'Di tiap sisi tergantung 5 kg. Kamu memindahkan 1 kg dari kanan ke kiri, menjadi 6 kg dan 4 kg. Apakah sisi yang berat jatuh hampir secepat batu yang dijatuhkan? Apakah tarikan pada tali sebesar berat 6 kg, berat 4 kg, atau di antaranya?'),
      procedure: [
        L('Set 5 kg and 5 kg. Play to the end and record.', 'Atur 5 kg dan 5 kg. Putar sampai selesai lalu catat.'),
        L('Keep the total at 10 kg: try 6 and 4, 7 and 3, 8 and 2, 9 and 1. Record each time.', 'Pertahankan jumlah 10 kg: coba 6 dan 4, 7 dan 3, 8 dan 2, 9 dan 1. Catat setiap kali.'),
        L('Now keep the difference at 2 kg: try 3 and 1, then 13 and 11. Record both.', 'Sekarang pertahankan selisih 2 kg: coba 3 dan 1, lalu 13 dan 11. Catat keduanya.'),
        L('For each row, compare the force in the string with the two weights.', 'Untuk setiap baris, bandingkan gaya pada tali dengan kedua berat.'),
      ],
      columns: [
        column('m1', L('m₁ (kg)', 'm₁ (kg)'), 1), column('m2', L('m₂ (kg)', 'm₂ (kg)'), 1), column('diff', L('m₁ − m₂ (kg)', 'm₁ − m₂ (kg)'), 1), column('total', L('m₁ + m₂ (kg)', 'm₁ + m₂ (kg)'), 1),
        column('time', L('Time for 1.5 m (s)', 'Waktu untuk 1,5 m (s)')), column('a', L('Acceleration 2s/t² (m/s²)', 'Percepatan 2s/t² (m/s²)')), column('tension', L('Force in the string (N)', 'Gaya pada tali (N)')),
      ],
      graph: { x: 'diff', y: 'a' },
      measure(s, r) {
        if (r.time < r.end) throw new Error(T('Play to the end first', 'Putar sampai selesai dahulu'));
        const diff = Number((s.m1 - s.m2).toFixed(1));
        return { m1: s.m1, m2: s.m2, diff, total: Number((s.m1 + s.m2).toFixed(1)), time: diff ? r.time : null, a: diff ? (Math.sign(diff) * 2 * TRAVEL) / r.time ** 2 : 0, tension: r.tension };
      },
      conclude: L('How does the acceleration depend on the difference, and how on the total? Explain why the force in the string lies between the two weights.',
        'Bagaimana percepatan bergantung pada selisih, dan bagaimana pada jumlah massa? Jelaskan mengapa gaya pada tali berada di antara kedua berat.'),
    },
  });
}
