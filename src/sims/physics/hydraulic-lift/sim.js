import { lift } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

const LOAD = { box: L('Crate, 500 N', 'Peti, 500 N'), bike: L('Motorbike, 1500 N', 'Sepeda motor, 1500 N'), car: L('Car, 12 000 N', 'Mobil, 12 000 N') };
const REST = 45, TALL = 80; // cm: height of the liquid at rest, and of the cylinders

// Both pistons are drawn with one scale: a square piston of 100 cm² is 10 cm wide.
function layout(w, h, s, r) {
  const k = (w * 0.62) / (Math.sqrt(s.A1) + Math.sqrt(r.A2)), w1 = Math.sqrt(s.A1) * k, w2 = Math.sqrt(r.A2) * k, floor = h * 0.93, cm = (h * 0.56) / TALL;
  const gap = w * 0.12, left = (w - w1 - gap - w2) / 2;
  return { w1, w2, x1: left + w1 / 2, x2: left + w1 + gap + w2 / 2, floor, cm, y1: floor - (REST - r.down) * cm, y2: floor - (REST + r.up) * cm, rest: floor - REST * cm, top: floor - TALL * cm, rod: h * 0.17 };
}

function draw({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const g = layout(w, h, s, r), pipe = 14, plate = 9, water = '#2368b5';
  ctx.fillStyle = water;
  ctx.fillRect(g.x1 - g.w1 / 2, g.y1, g.w1, g.floor - g.y1);
  ctx.fillRect(g.x2 - g.w2 / 2, g.y2, g.w2, g.floor - g.y2);
  ctx.fillRect(g.x1, g.floor - pipe, g.x2 - g.x1, pipe);
  for (const [x, wide] of [[g.x1, g.w1], [g.x2, g.w2]]) for (const side of [-1, 1]) {
    const X = x + (side * wide) / 2, open = (side === 1) === (x === g.x1);
    line([[X, g.top], [X, g.floor - (open ? pipe : 0)]], faint, 3);
  }
  line([[g.x1 - g.w1 / 2, g.floor], [g.x2 + g.w2 / 2, g.floor]], faint, 3);
  line([[g.x1 + g.w1 / 2, g.floor - pipe], [g.x2 - g.w2 / 2, g.floor - pipe]], faint, 3);
  line([[g.x1 - g.w1 / 2 - 14, g.rest], [g.x2 + g.w2 / 2 + 14, g.rest]], ink, 1, [4, 5]);
  box(g.x1 - g.w1 / 2, g.y1 - plate, g.w1, plate, gold, 2);
  box(g.x2 - g.w2 / 2, g.y2 - plate, g.w2, plate, gold, 2);

  // The load stands on the large piston.
  const color = r.lifts ? mint : rose, size = Math.min(g.w2 * 0.9, h * (s.load === 'car' ? 0.3 : 0.17)), base = g.y2 - plate;
  if (s.load === 'box') box(g.x2 - size * 0.4, base - size * 0.7, size * 0.8, size * 0.7, color, 3);
  else {
    const car = s.load === 'car', R = size * (car ? 0.1 : 0.2);
    if (car) { box(g.x2 - size / 2, base - size * 0.3, size, size * 0.22, color, 5); box(g.x2 - size * 0.27, base - size * 0.46, size * 0.52, size * 0.2, color, 5); }
    else line([[g.x2 - size * 0.32, base - R], [g.x2 - size * 0.1, base - size * 0.5], [g.x2 + size * 0.2, base - size * 0.5], [g.x2 + size * 0.32, base - R]], color, 4);
    for (const side of [-1, 1]) dot(g.x2 + side * size * 0.32, base - R, R, '#0b1626', color, 3);
  }
  const under = g.floor + 14;
  label(fmt(s.A1, 0) + ' cm²', g.x1, under, gold, 'center', 14);
  label(fmt(r.A2, 0) + ' cm²', g.x2, under, gold, 'center', 14);

  const knob = g.y1 - plate - g.rod;
  line([[g.x1, g.y1 - plate], [g.x1, knob]], gold, 6);
  arrow(g.x1, knob - 46, g.x1, knob - 12, rose, 4);
  label(s.F1 + ' N', g.x1, knob - 58, rose, 'center', 16);
  dot(g.x1, knob, 9, ink, rose, 3);
}

export function mount(root) {
  return experiment(root, {
    id: 'hydraulic-lift', model: lift, draw,
    fields: [
      { ...range('A1', L('Area of the small piston (cm²)', 'Luas piston kecil (cm²)'), 1, 100, 1, 10, 'cm²'), paramKey: 'a1' },
      { ...range('ratio', L('Large piston: how many times the area', 'Piston besar: berapa kali luasnya'), 1, 100, 1, 10), paramKey: 'ratio', format: (v) => '× ' + v },
      choice('load', L('Load on the large piston', 'Beban di piston besar'), LOAD),
      { ...range('F1', L('Force on the small piston (N)', 'Gaya pada piston kecil (N)'), 10, 1000, 10, 100, 'N'), paramKey: 'f1' },
      { ...range('d1', L('Push the small piston down (cm)', 'Dorong piston kecil turun (cm)'), 0, 30, 0.5, 0, 'cm'), paramKey: 'd1' },
    ],
    drag: {
      handle: (s, r, w, h) => { const g = layout(w, h, s, r); return { x: g.x1, y: g.y1 - 9 - g.rod, label: T('Small piston, push down', 'Piston kecil, dorong ke bawah') }; },
      move: (x, y, s, w, h) => { const g = layout(w, h, s, lift({ ...s, d1: 0 })); return { d1: (y + 9 + g.rod - g.rest) / g.cm }; },
    },
    describe: (s, r) => [
      [T('Small piston', 'Piston kecil') + ': ' + s.A1 + ' cm², ' + T('down', 'turun') + ' ' + fmt(r.down, 1) + ' cm', rose],
      [T('Large piston', 'Piston besar') + ': ' + fmt(r.A2, 0) + ' cm², ' + T('up', 'naik') + ' ' + fmt(r.up * 10, 1) + ' mm', mint],
      r.lifts ? [r.down ? T('The load rises.', 'Beban naik.') : T('This force is enough. Push the small piston down.', 'Gaya ini cukup. Dorong piston kecil ke bawah.'), ink]
        : [T('The load does not move, and neither does the small piston.', 'Beban tidak bergerak, begitu juga piston kecil.'), gold],
    ],
    note: L('Drag the small piston or use the slider. The widths of both pistons are drawn to one scale. The dashed line is the level at the start. Friction and the weight of the pistons are left out.',
      'Seret piston kecil atau gunakan penggeser. Lebar kedua piston digambar dengan satu skala. Garis putus-putus adalah ketinggian awal. Gesekan dan berat piston diabaikan.'),
    lab: {
      title: L('Lift a car with one hand?', 'Mengangkat mobil dengan satu tangan?'),
      predict: L('The large piston has 20 times the area of the small one. What force do you need to lift a car of 12 000 N? If you push the small piston down 20 cm, how far does the car rise?',
        'Luas piston besar 20 kali piston kecil. Berapa gaya yang kamu perlukan untuk mengangkat mobil 12 000 N? Jika piston kecil didorong turun 20 cm, seberapa tinggi mobil naik?'),
      procedure: [
        L('Use the car, 10 cm² and × 20. Find the smallest force that lifts it. Push 20 cm down and record.', 'Gunakan mobil, 10 cm², dan × 20. Cari gaya terkecil yang mengangkatnya. Dorong 20 cm ke bawah lalu catat.'),
        L('Do the same with × 40 and × 60.', 'Lakukan hal yang sama dengan × 40 dan × 60.'),
        L('Go back to × 40 and change the small piston to 20 cm². Does the smallest force change?', 'Kembali ke × 40 dan ubah piston kecil menjadi 20 cm². Apakah gaya terkecilnya berubah?'),
        L('For each row work out force ÷ area for the small piston, and load ÷ area for the large one.', 'Untuk setiap baris, hitung gaya ÷ luas pada piston kecil, dan beban ÷ luas pada piston besar.'),
      ],
      columns: [
        column('load', L('Load (N)', 'Beban (N)'), 0), column('A1', L('Small area (cm²)', 'Luas kecil (cm²)'), 0), column('A2', L('Large area (cm²)', 'Luas besar (cm²)'), 0),
        column('F1', L('Force (N)', 'Gaya (N)'), 0), column('down', L('Small piston down (cm)', 'Piston kecil turun (cm)'), 1), column('up', L('Load up (mm)', 'Beban naik (mm)'), 1),
      ],
      graph: { x: 'A2', y: 'F1' },
      measure: (s, r) => ({ load: r.weight, A1: s.A1, A2: r.A2, F1: s.F1, down: r.down, up: r.up * 10 }),
      conclude: L('What is the same on both sides, and what is different? Multiply force by distance on each side: do you get work for free?',
        'Apa yang sama di kedua sisi, dan apa yang berbeda? Kalikan gaya dengan jarak di tiap sisi: apakah kamu mendapat usaha gratis?'),
    },
  });
}
