import { cart, track, LENGTH, END, SECONDS } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const place = (w, h) => ({ X: (x) => 44 + (x / LENGTH) * (w - 58), Y: (m) => h * 0.62 - (m / 48) * (h * 0.58) });

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const { X, Y } = place(w, h);
  for (let m = 0; m <= 40; m += 10) { line([[X(0), Y(m)], [X(LENGTH), Y(m)]], grid, 1); label(m + ' m', X(0) - 7, Y(m), faint, 'right', 13); }
  line(Array.from({ length: 201 }, (_, i) => { const x = i / 200 * LENGTH; return [X(x), Y(track(x, s)[0])]; }), faint, 4);
  dot(X(50), Y(s.hill), 7, '#11263e', gold, 2.5);
  // Cart, turned along the track.
  const [m, slope] = track(r.x, s), dx = X(1) - X(0), dy = Y(1) - Y(0);
  ctx.save(); ctx.translate(X(r.x), Y(m)); ctx.rotate(Math.atan2(slope * dy, dx));
  const size = 0.85 + s.mass * 0.09;
  box(-12 * size, -5 - 13 * size, 24 * size, 13 * size, rose, 3); dot(-7, -5, 4, '#0b1626', ink); dot(7, -5, 4, '#0b1626', ink);
  ctx.restore();

  // One bar for all the energy. Its length never changes, only the shares do.
  const left = 14, width = w - 28, y = h * 0.78, parts = [[r.kinetic, blue], [r.potential, mint], [r.thermal, gold]];
  label(T('Shares of the energy', 'Pembagian energi'), left, y - 14, faint, 'left', 14);
  let x = left; for (const [E, color] of parts) { const len = width * Math.max(0, E) / r.total; if (len > 0.3) box(x, y, Math.min(len, left + width - x), 22, color, 0); x += len; }
  line([[left, y], [left + width, y], [left + width, y + 22], [left, y + 22], [left, y]], ink, 1.5);
  [[0.17, T('movement', 'gerak'), blue], [0.5, T('height', 'ketinggian'), mint], [0.83, T('heat', 'panas'), gold]].forEach(([k, text, color]) => { box(left + k * width - 44, y + 34, 12, 12, color, 2); label(text, left + k * width - 27, y + 41, color, 'left', 14); });
}

export function mount(root) {
  return experiment(root, {
    id: 'energy-transfers', draw, model: cart,
    timeline: { seconds: SECONDS, initial: 0, keep: ['mass'], label: L('Time of the ride', 'Waktu perjalanan') },
    fields: [
      { ...range('start', L('Start height (m)', 'Tinggi awal (m)'), 10, 40, 1, 30, 'm'), paramKey: 'height' },
      range('hill', L('Height of the middle hill (m)', 'Tinggi bukit tengah (m)'), 5, 45, 1, 20, 'm'),
      range('mass', L('Mass of the cart (kg)', 'Massa kereta (kg)'), 1, 5, 1, 1, 'kg'),
      { ...range('mu', L('Friction (part of the weight)', 'Gesekan (bagian dari berat)'), 0, 0.3, 0.01, 0), format: (v) => (v ? v.toFixed(2) : '0') },
    ],
    drag: {
      handle: (s, r, w, h) => { const { X, Y } = place(w, h); return { x: X(50), y: Y(s.hill), label: L('Top of the middle hill', 'Puncak bukit tengah') }; },
      move: (x, y, s, w, h) => { const { Y } = place(w, h); return { hill: Math.max(5, Math.min(END, (Y(0) - y) / (Y(0) - Y(1)))) }; },
    },
    describe: (s, r) => [
      [T('Time', 'Waktu') + ': ' + fmt(r.t, 1) + ' s', ink],
      [T('Height of the cart', 'Ketinggian kereta') + ': ' + fmt(r.height, 1) + ' m', mint],
      [T('Speed', 'Kelajuan') + ': ' + fmt(r.speed, 1) + ' m/s', blue],
    ],
    note: L('Drag the time slider to stop the cart exactly where you want to measure. The first dip is 5 m high and the second one 0 m. The wheels have no weight of their own and there is no wind.',
      'Geser waktu untuk menghentikan kereta tepat di tempat yang ingin kamu ukur. Lembah pertama setinggi 5 m dan yang kedua 0 m. Roda dianggap tanpa berat dan tidak ada angin.'),
    lab: {
      title: L('Keep track of the energy', 'Lacak energinya'),
      predict: L('You take a cart with 5 times the mass. Will it be faster in the dip, slower, or just as fast?', 'Kamu memakai kereta dengan massa 5 kali. Apakah di lembah kereta itu lebih cepat, lebih lambat, atau sama cepat?'),
      procedure: [
        L('Start at 30 m, hill 20 m, 1 kg, friction 0. Record in the first dip, on top of the hill and in the second dip.', 'Mulai dari 30 m, bukit 20 m, 1 kg, gesekan 0. Catat di lembah pertama, di puncak bukit, dan di lembah kedua.'),
        L('For each row work out energy of height = mass × 9.8 × height, and energy of movement = ½ × mass × speed². Add them.', 'Untuk setiap baris hitung energi potensial = massa × 9,8 × tinggi, dan energi kinetik = ½ × massa × kelajuan². Jumlahkan.'),
        L('Take 5 kg and record in the first dip again.', 'Gunakan 5 kg dan catat lagi di lembah pertama.'),
        L('Lower the hill to 10 m. Record in the second dip for a start at 15 m and at 30 m. Is the speed twice as large?', 'Turunkan bukit menjadi 10 m. Catat di lembah kedua untuk mulai dari 15 m dan dari 30 m. Apakah kelajuannya dua kali lipat?'),
        L('Back to 1 kg, start 30 m, hill 20 m. Set friction to 0.30, play to the end and record. How much energy of height and movement is missing?', 'Kembali ke 1 kg, mulai 30 m, bukit 20 m. Atur gesekan 0,30, putar sampai selesai, lalu catat. Berapa energi potensial dan kinetik yang tidak ada lagi?'),
      ],
      columns: [
        column('start', L('Start (m)', 'Mulai (m)'), 0), column('hill', L('Hill (m)', 'Bukit (m)'), 0), column('mass', L('Mass (kg)', 'Massa (kg)'), 0), column('mu', L('Friction', 'Gesekan'), 2), column('height', L('Height now (m)', 'Tinggi kini (m)'), 1), column('speed', L('Speed (m/s)', 'Kelajuan (m/s)'), 1),
      ],
      graph: { x: 'height', y: 'speed' },
      measure: (s, r) => ({ start: s.start, hill: s.hill, mass: s.mass, mu: s.mu, height: r.height, speed: r.speed }),
      conclude: L('What stays the same during a ride without friction? Where does the missing energy go when there is friction?', 'Apa yang tetap sama selama perjalanan tanpa gesekan? Ke mana perginya energi yang tidak ada lagi ketika ada gesekan?'),
    },
  });
}
