import { venturi, area, slices } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

const GAUGES = [0.1, 0.5, 0.9];

function draw({ ctx, w, h, line, arrow, dot, label }, s, r, t) {
  const x0 = 14, wide = w - 28, axis = h * 0.68, half = (u) => (Math.sqrt(area(u, s.narrow)) * h * 0.4) / 2;
  const X = (u) => x0 + u * wide, us = Array.from({ length: 101 }, (_, i) => i / 100);
  const top = us.map((u) => [X(u), axis - half(u)]), low = us.map((u) => [X(u), axis + half(u)]);
  ctx.beginPath(); [...top, ...low.toReversed()].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = '#17395c'; ctx.fill();
  for (const u of slices(s, t, 22)) for (let k = -2; k <= 2; k++) dot(X(u), axis + (k / 2.6) * half(u), 3, blue);
  line(top, ink, 3); line(low, ink, 3);
  GAUGES.forEach((u, i) => {
    const x = X(u), y = h * 0.24, narrow = i === 1, p = narrow ? r.p2 : r.inlet, R = Math.min(34, w * 0.085);
    line([[x, axis - half(u)], [x, y + R]], faint, 3);
    dot(x, y, R, '#0d1d31', gold, 3);
    // The hand runs from 0 (lower left) over 100 kPa (straight up) to 200 kPa (lower right).
    const a = -Math.PI / 2 + ((Math.max(0, Math.min(200000, p)) - 100000) / 100000) * 2.2;
    line([[x, y], [x + Math.cos(a) * R * 0.75, y + Math.sin(a) * R * 0.75]], narrow && r.boils ? rose : gold, 3);
    label('ABC'[i], x, y - R - 13, ink, 'center', 16);
    arrow(x - 18, axis + half(u) + 16, x + 18, axis + half(u) + 16, mint, 2.5);
  });
}

const kPa = (p) => fmt(p / 1000, 1) + ' kPa';

export function mount(root) {
  return experiment(root, {
    id: 'bernoulli', model: venturi, draw, live: true,
    fields: [
      { ...range('narrow', L('Area at B (m²)', 'Luas di B (m²)'), 0.05, 1, 0.01, 0.4, 'm²'), paramKey: 'narrow-section-a2-m2' },
      { ...range('v1', L('Speed at A (m/s)', 'Kelajuan di A (m/s)'), 0.1, 5, 0.05, 1, 'm/s'), paramKey: 'inlet-speed-v1-m-s' },
      { ...range('p1', L('Pressure at A (kPa)', 'Tekanan di A (kPa)'), 50, 200, 1, 100, 'kPa'), paramKey: 'inlet-pressure-p1-kpa' },
    ],
    describe: (s, r) => [
      [T('A and C', 'A dan C') + ': 1 m² · ' + fmt(s.v1) + ' m/s · ' + kPa(r.inlet), gold],
      ['B: ' + fmt(s.narrow) + ' m² · ' + (r.boils ? T('no reading', 'tidak terbaca') : fmt(r.v2) + ' m/s · ' + kPa(r.p2)), mint],
      ...(r.boils ? [[T('The water would boil at B: the pressure there would fall below 2.3 kPa. Widen the pipe, slow the flow or raise the pressure at A.',
        'Air akan mendidih di B: tekanan di sana turun di bawah 2,3 kPa. Lebarkan pipa, perlambat aliran, atau naikkan tekanan di A.'), rose]] : []),
    ],
    note: L('Water flows through a round, horizontal pipe, 8 m long. Each column of dots stands for the same volume of water. The gauges show absolute pressure from 0 to 200 kPa. There is no friction in this model.',
      'Air mengalir melalui pipa bundar mendatar sepanjang 8 m. Setiap kolom titik mewakili volume air yang sama. Alat ukur menunjukkan tekanan mutlak dari 0 sampai 200 kPa. Model ini tidak memasukkan gesekan.'),
    lab: {
      title: L('Fast water, high or low pressure?', 'Air cepat, tekanan tinggi atau rendah?'),
      predict: L('Water flows from a wide pipe into a narrow part. Which gauge will show the lowest pressure: A, B or C? If you make the narrow part half as wide in area, how do the speed and the pressure there change?',
        'Air mengalir dari pipa lebar ke bagian sempit. Alat ukur mana yang menunjukkan tekanan terendah: A, B, atau C? Jika luas bagian sempit dibuat setengahnya, bagaimana kelajuan dan tekanan di sana berubah?'),
      procedure: [
        L('Set 1 m/s and 100 kPa at A. Record with an area at B of 1.00, 0.50, 0.25 and 0.20 m².', 'Atur 1 m/s dan 100 kPa di A. Catat dengan luas di B sebesar 1,00; 0,50; 0,25; dan 0,20 m².'),
        L('For each row, multiply area and speed at B. Compare with A.', 'Untuk setiap baris, kalikan luas dan kelajuan di B. Bandingkan dengan A.'),
        L('Keep 0.50 m² and raise the speed at A to 2 m/s, then 4 m/s. Record both.', 'Tetap gunakan 0,50 m² dan naikkan kelajuan di A menjadi 2 m/s, lalu 4 m/s. Catat keduanya.'),
        L('Compare the pressure drops of the rows with 1, 2 and 4 m/s.', 'Bandingkan penurunan tekanan pada baris 1, 2, dan 4 m/s.'),
      ],
      columns: [
        column('narrow', L('Area at B (m²)', 'Luas di B (m²)')), column('v1', L('Speed at A (m/s)', 'Kelajuan di A (m/s)')), column('v2', L('Speed at B (m/s)', 'Kelajuan di B (m/s)')),
        column('p1', L('Pressure at A (kPa)', 'Tekanan di A (kPa)'), 1), column('p2', L('Pressure at B (kPa)', 'Tekanan di B (kPa)'), 1), column('drop', L('Drop (kPa)', 'Penurunan (kPa)'), 1),
      ],
      graph: { x: 'v2', y: 'drop' },
      measure(s, r) {
        if (r.boils) throw new Error(T('The water would boil at B', 'Air akan mendidih di B'));
        return { narrow: s.narrow, v1: s.v1, v2: r.v2, p1: s.p1, p2: r.p2 / 1000, drop: s.p1 - r.p2 / 1000 };
      },
      conclude: L('Water speeds up on its way from A to B. What pushes it forward? Use the two pressures in your answer.',
        'Air bertambah cepat dari A ke B. Apa yang mendorongnya maju? Gunakan kedua tekanan dalam jawabanmu.'),
    },
  });
}
