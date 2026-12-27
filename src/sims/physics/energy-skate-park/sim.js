import { skater, ramp, leftPlace, SIDES, HEIGHT, SECONDS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

function view(w, h, shape) {
  const [a, b] = SIDES[shape], base = h - 26, scale = Math.min((w - 62) / (a + b), (h * 0.74) / HEIGHT), x0 = (w + 30) / 2 - (b - a) / 2 * scale;
  return { X: (x) => x0 + x * scale, Y: (y) => base - y * scale, scale, base };
}

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const { X, Y, base } = view(w, h, s.shape), [a, b] = SIDES[s.shape];
  for (let y = 0; y <= HEIGHT; y += 2) { line([[36, Y(y)], [w - 10, Y(y)]], grid, 1); label(String(y), 30, Y(y), faint, 'right', 13); }
  label(T('height (m)', 'ketinggian (m)'), 8, Y(HEIGHT) - 14, faint, 'left', 13);
  const track = Array.from({ length: 121 }, (_, i) => -a + (a + b) * i / 120);
  ctx.beginPath(); ctx.moveTo(X(-a), base + 12); for (const x of track) ctx.lineTo(X(x), Y(ramp(x, s.shape)[0])); ctx.lineTo(X(b), base + 12); ctx.fillStyle = '#1c3550'; ctx.fill();
  line(track.map((x) => [X(x), Y(ramp(x, s.shape)[0])]), ink, 3);
  line([[X(leftPlace(s.start, s.shape)), Y(s.start)], [X(b), Y(s.start)]], gold, 1.5, [4, 5]);
  const gx = X(leftPlace(s.gate, s.shape)), gy = Y(s.gate);
  line([[gx, gy + 4], [gx, gy - 38]], rose, 3); box(gx - 7, gy - 48, 14, 12, rose, 3);
  label(T('gate', 'gerbang'), gx + 12, gy - 42, rose, 'left', 13);

  ctx.save(); ctx.translate(X(r.x), Y(r.height)); ctx.rotate(-Math.atan(r.slope));
  dot(-7, -3, 3, faint); dot(7, -3, 3, faint); line([[-13, -7], [13, -7]], mint, 4);
  line([[-5, -8], [0, -17], [5, -8]], gold, 3); line([[0, -17], [0, -28]], gold, 4); line([[-8, -23], [0, -26], [8, -21]], gold, 2.5); dot(0, -34, 5, gold);
  ctx.restore();

  if (s.bars === 'shown') {
    const parts = [[r.kinetic, mint, T('motion', 'kinetik')], [r.potential, blue, T('height', 'potensial')], [r.thermal, rose, T('thermal', 'termal')]], sum = r.kinetic + r.potential + r.thermal, x1 = 14, x2 = w - 14, y = h * 0.09;
    let x = x1;
    for (const [v, color] of parts) { const width = v / sum * (x2 - x1); if (width > 0.5) box(x, y, width, 14, color, 2); x += width; }
    parts.forEach(([, color, name], i) => label(name, [x1, w / 2, x2][i], y - 11, color, ['left', 'center', 'right'][i], 13));
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'energy-skate-park', model: skater, draw,
    timeline: { seconds: SECONDS, initial: 0, keep: ['bars'], label: L('Progress of 12 seconds', 'Kemajuan 12 detik') },
    fields: [
      { ...range('start', L('Start height (m)', 'Ketinggian awal (m)'), 1, 10, 0.1, 8, 'm'), paramKey: 'start' },
      { ...range('gate', L('Height of the speed gate (m)', 'Ketinggian gerbang kelajuan (m)'), 0, 8, 0.1, 0, 'm'), paramKey: 'gate' },
      { ...range('mass', L('Mass (kg)', 'Massa (kg)'), 20, 80, 5, 40, 'kg'), paramKey: 'mass' },
      { ...range('mu', L('Friction coefficient μ', 'Koefisien gesekan μ'), 0, 0.3, 0.01, 0), paramKey: 'friction' },
      { ...choice('shape', L('Shape of the ramp', 'Bentuk lintasan'), { bowl: L('Both sides steep', 'Kedua sisi curam'), gentle: L('Right side gentle', 'Sisi kanan landai') }), paramKey: 'shape' },
      { ...choice('planet', L('Place', 'Tempat'), { earth: L('Earth (9.8 N/kg)', 'Bumi (9,8 N/kg)'), mars: L('Mars (3.7 N/kg)', 'Mars (3,7 N/kg)'), moon: L('Moon (1.6 N/kg)', 'Bulan (1,6 N/kg)') }), paramKey: 'place' },
      { ...choice('bars', L('Energy bar', 'Batang energi'), { hidden: L('Hidden, work it out first', 'Tersembunyi, hitung dahulu'), shown: L('Shown', 'Ditampilkan') }), paramKey: 'bar' },
    ],
    drag: {
      handle: (s, r, w, h) => { const v = view(w, h, s.shape); return r.t === 0 && { x: v.X(r.x), y: v.Y(r.height) - 16, label: T('Skater at the start', 'Pemain di titik awal') }; },
      move: (x, y, s, w, h) => { const v = view(w, h, s.shape); return { start: (v.base - y - 16) / v.scale }; },
    },
    describe: (s, r) => [
      [T('Time', 'Waktu') + ': ' + fmt(r.t, 1) + ' s · ' + T('height', 'ketinggian') + ': ' + fmt(r.height, 1) + ' m', ink],
      [T('Speed at the gate', 'Kelajuan di gerbang') + ': ' + (r.gate === null ? T('not passed yet', 'belum dilewati') : fmt(r.gate, 1) + ' m/s'), rose],
      [T('First turn on the right', 'Titik balik pertama di kanan') + ': ' + (r.turn === null ? T('not yet', 'belum') : fmt(r.turn, 1) + ' m'), gold],
    ],
    note: L('Drag the skater, or use the slider, to choose the start. The skater does not push with the legs, and there is no air resistance. Friction acts between board and ramp.',
      'Seret pemainnya, atau gunakan penggeser, untuk memilih titik awal. Pemain tidak mendorong dengan kaki, dan tidak ada hambatan udara. Gesekan bekerja antara papan dan lintasan.'),
    lab: {
      title: L('Speed from height', 'Kelajuan dari ketinggian'),
      predict: L('A skater starts 4 times higher. How many times faster is the skater at the bottom? And does a heavier skater get there faster?', 'Pemain mulai dari tempat 4 kali lebih tinggi. Berapa kali lebih cepat ia di dasar? Dan apakah pemain yang lebih berat lebih cepat di sana?'),
      procedure: [
        L('Keep the gate at 0 m. Start at 2.5 m, play until the skater has turned on the right, and record. Repeat for 5 m and 10 m.', 'Biarkan gerbang di 0 m. Mulai dari 2,5 m, putar sampai pemain berbalik di sisi kanan, lalu catat. Ulangi untuk 5 m dan 10 m.'),
        L('Start at 10 m and put the gate at 5 m. Compare with the start at 5 m and the gate at 0 m.', 'Mulai dari 10 m dan pasang gerbang di 5 m. Bandingkan dengan awal 5 m dan gerbang 0 m.'),
        L('Change only the mass, then only the shape of the ramp. Record each time.', 'Ubah hanya massanya, lalu hanya bentuk lintasannya. Catat setiap kali.'),
        L('Choose one row. Work out the energy lost in height, m·g·(start − gate), and the energy of motion at the gate, ½·m·v².', 'Pilih satu baris. Hitung energi potensial yang berkurang, m·g·(awal − gerbang), dan energi kinetik di gerbang, ½·m·v².'),
        L('Set friction to 0.1 and record again. Work out how much energy became thermal before the turn. Then show the energy bar.', 'Atur gesekan ke 0,1 dan catat lagi. Hitung berapa energi yang menjadi termal sebelum titik balik. Lalu tampilkan batang energi.'),
      ],
      columns: [
        column('start', L('Start (m)', 'Awal (m)'), 1), column('gate', L('Gate (m)', 'Gerbang (m)'), 1), column('mass', L('Mass (kg)', 'Massa (kg)'), 0), column('mu', L('Friction μ', 'Gesekan μ'), 2), column('g', L('g (N/kg)', 'g (N/kg)'), 1),
        column('speed', L('Speed at gate (m/s)', 'Kelajuan di gerbang (m/s)'), 1), column('turn', L('Turn on the right (m)', 'Titik balik kanan (m)'), 1),
      ],
      graph: { x: 'start', y: 'speed' },
      measure: (s, r) => r.gate === null || r.turn === null ? null : { start: s.start, gate: s.gate, mass: s.mass, mu: s.mu, g: { earth: 9.8, mars: 3.7, moon: 1.6 }[s.planet], speed: r.gate, turn: r.turn },
      conclude: L('What does the speed at the gate depend on, and what does it not depend on? Where did the missing height go when there was friction?', 'Kelajuan di gerbang bergantung pada apa, dan tidak bergantung pada apa? Ke mana ketinggian yang hilang saat ada gesekan?'),
    },
  });
}
