import { generator, output, flux, TURNS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const digits = (v) => Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : Math.abs(v) >= 1 ? 2 : 3;
const volts = (v) => { const text = fmt(Math.abs(v), digits(v)); return (v < 0 && /[1-9]/.test(text) ? '−' : '') + text + ' V'; };
const round = (max) => { const p = 10 ** Math.floor(Math.log10(max)); return [1, 2, 5, 10].find((k) => k * p >= max * 0.999) * p; };

function draw({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const cx = Math.max(w * 0.3, 96), cy = h * 0.28, half = Math.min(h * 0.14, 62) * (0.55 + 0.45 * Math.sqrt(s.area / 500)), long = 40;
  const P = (x, y, z) => [cx + x + z * 0.45, cy - y + z * 0.25], c = Math.cos(r.angle), n = Math.sin(r.angle);
  box(cx - 66, 8, 132, 22, '#d0455a', 3); label('N', cx, 19, '#fff', 'center', 15); box(cx - 66, h * 0.56 - 30, 132, 22, '#3f7fd0', 3); label('S', cx, h * 0.56 - 19, '#fff', 'center', 15);
  for (const x of [-54, -18, 18, 54]) arrow(cx + x, 33, cx + x, h * 0.56 - 33, 'rgba(142,168,198,.4)', 1.5);
  line([[cx - 80, cy], [w * 0.62, cy]], '#7f93ab', 4);
  const corner = (x, side) => P(x * long, side * half * n, side * half * c), sides = [-1, 1].sort((a, b) => a * c - b * c);
  for (const x of [-1, 1]) line([corner(x, -1), corner(x, 1)], '#c8803a', 4);
  sides.forEach((side, i) => line([corner(-1, side), corner(1, side)], side > 0 ? '#ffb45a' : i ? '#e08a4a' : '#9c5f32', 5)); // one side is bright, so that you can follow it
  // Rings and brushes.
  const rx = w * 0.56;
  for (const x of s.rings === 'slip' ? [rx - 9, rx + 9] : [rx]) { ctx.beginPath(); ctx.ellipse(x, cy, 6, 18, 0, 0, Math.PI * 2); ctx.fillStyle = '#304760'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke(); }
  if (s.rings === 'split') for (const a of [r.angle + Math.PI / 2, r.angle - Math.PI / 2]) line([[rx + 6 * Math.cos(a) * 0.6, cy - 18 * Math.sin(a) * 0.7], [rx + 6 * Math.cos(a), cy - 18 * Math.sin(a)]], '#0b1728', 6);
  const brush = s.rings === 'slip' ? [[rx - 9, cy + 24], [rx + 9, cy + 24]] : [[rx, cy - 24], [rx, cy + 24]];
  brush.forEach(([x, y]) => box(x - 4, y - 5, 8, 10, '#aab8c8', 2));
  label(s.rings === 'slip' ? T('slip rings', 'cincin geser') : T('split ring', 'cincin belah'), rx, cy - 42, faint, 'center', 13);
  // Lamp.
  const lx = w - 34, glow = Math.min(1, Math.abs(r.volts) / r.peak);
  line([[brush[0][0], brush[0][1] + (s.rings === 'slip' ? 4 : -4)], [brush[0][0], s.rings === 'slip' ? cy + 52 : cy - 30], [lx, s.rings === 'slip' ? cy + 52 : cy - 30], [lx, cy + (s.rings === 'slip' ? 15 : -15)]], '#c8803a', 2);
  line([[brush[1][0], brush[1][1] + 4], [brush[1][0], cy + 38], [lx - (s.rings === 'slip' ? 26 : 0), cy + 38], ...(s.rings === 'slip' ? [[lx - 26, cy], [lx - 15, cy]] : [[lx, cy + 15]])], '#c8803a', 2);
  dot(lx, cy, 15 + 12 * glow, `rgba(255,225,110,${0.28 * glow})`); dot(lx, cy, 15, `rgba(255,225,110,${0.08 + 0.92 * glow})`, ink);

  // Recorder.
  const left = 50, right = w - 14, top = h * 0.64, base = h * 0.92, mid = (top + base) / 2, max = round(r.peak), X = (part) => left + part * (right - left), total = TURNS / s.f * 1000;
  for (let q = 0; q <= 8; q++) line([[X(q / 8), top], [X(q / 8), base]], grid, 1);
  for (let q = 0; q <= 4; q++) label(fmt(total * q / 4, total >= 100 ? 0 : 1), Math.min(X(q / 4), w - 20), base + 13, faint, 'center', 13);
  for (const k of [-1, 0, 1]) { line([[left, mid - k * (mid - top)], [right, mid - k * (mid - top)]], k ? grid : faint, 1); label((k < 0 ? '−' : '') + (k ? fmt(max, max < 0.1 ? 3 : max < 1 ? 2 : max < 10 ? 1 : 0) : '0'), left - 6, mid - k * (mid - top), faint, 'right', 13); }
  label('V', left - 14, top - 15, faint, 'center', 13); label(T('time (ms)', 'waktu (ms)'), right, top - 14, faint, 'right', 13);
  const steps = 240, now = r.angle / (TURNS * 2 * Math.PI), count = Math.max(1, Math.round(steps * now)), at = Array.from({ length: count + 1 }, (_, i) => now * i / count);
  if (s.fluxline === 'shown') { line(at.map((q) => [X(q), mid - flux(q * TURNS * 2 * Math.PI, s) / flux(0, s) * (mid - top) * 0.8]), blue, 2, [5, 4]); label(T('flux', 'fluks'), left + 30, top - 14, blue, 'center', 13); }
  line(at.map((q) => [X(q), mid - output(q * TURNS * 2 * Math.PI, s) / max * (mid - top)]), gold, 2.5); dot(X(now), mid - r.volts / max * (mid - top), 4, gold);
}

export function mount(root) {
  return experiment(root, {
    id: 'ac-generator', model: generator, draw,
    timeline: { seconds: 8, initial: 0, keep: ['fluxline', 'rings', 'turns', 'B', 'area', 'f'], label: L('Progress of two turns', 'Kemajuan dua putaran') },
    fields: [
      { ...range('turns', L('Turns of wire', 'Jumlah lilitan'), 1, 500, 1, 100), paramKey: 'turns' },
      { ...range('B', L('Magnetic field (T)', 'Medan magnet (T)'), 0.01, 1, 0.01, 0.1, 'T'), paramKey: 'b-tesla' },
      { ...range('area', L('Area of the coil (cm²)', 'Luas kumparan (cm²)'), 10, 500, 10, 100, 'cm²'), paramKey: 'area-cm2' },
      { ...range('f', L('Turns of the axle per second (Hz)', 'Putaran poros per detik (Hz)'), 0.5, 60, 0.5, 50, 'Hz'), paramKey: 'freq-hz' },
      { ...choice('rings', L('Contact with the coil', 'Kontak dengan kumparan'), { slip: L('Two slip rings', 'Dua cincin geser'), split: L('Split ring (commutator)', 'Cincin belah (komutator)') }), paramKey: 'rings' },
      { ...choice('fluxline', L('Flux through the coil', 'Fluks melalui kumparan'), { hidden: L('Hidden', 'Tersembunyi'), shown: L('Shown as a dashed line', 'Ditampilkan sebagai garis putus-putus') }), paramKey: 'flux' },
    ],
    describe: (s, r) => [
      [T('Turned', 'Sudut putar') + ': ' + fmt(r.degrees, 0) + '° · ' + fmt(r.t * 1000, 1) + ' ms', ink],
      [T('Voltage now', 'Tegangan sekarang') + ': ' + volts(r.volts), gold],
      [T('AC voltmeter', 'Voltmeter AC') + ': ' + volts(r.effective), mint],
    ],
    note: L('At 0° the face of the coil looks at the north pole. The film is slowed down; the clock shows the real time. The lamp draws only a tiny current, so it does not slow the coil. The voltmeter shows the effective value, also with the split ring.',
      'Pada 0° bidang kumparan menghadap kutub utara. Filmnya diperlambat; jam menunjukkan waktu sebenarnya. Lampu hanya menarik arus sangat kecil, jadi tidak memperlambat kumparan. Voltmeter menunjukkan nilai efektif, juga dengan cincin belah.'),
    lab: {
      title: L('One turn of a generator', 'Satu putaran generator'),
      predict: L('Is the voltage largest when the most field lines pass through the coil, or when none do? What will happen to the voltage if you turn the axle twice as fast?', 'Apakah tegangan terbesar ketika paling banyak garis medan menembus kumparan, atau ketika tidak ada? Apa yang terjadi pada tegangan jika poros diputar dua kali lebih cepat?'),
      procedure: [
        L('Use 100 turns, 0.1 T, 100 cm² and 50 Hz. Move through the film and record at 0°, about 45°, 90°, 180° and 270°.', 'Gunakan 100 lilitan, 0,1 T, 100 cm², dan 50 Hz. Geser filmnya dan catat pada 0°, sekitar 45°, 90°, 180°, dan 270°.'),
        L('Stay at 90°, the peak. Change one thing at a time and record: 200 turns, then 0.2 T, then 200 cm², then 25 Hz.', 'Tetap pada 90°, yaitu puncaknya. Ubah satu hal setiap kali dan catat: 200 lilitan, lalu 0,2 T, lalu 200 cm², lalu 25 Hz.'),
        L('Divide the reading of the AC voltmeter by the peak voltage in every row at 90°.', 'Bagilah bacaan voltmeter AC dengan tegangan puncak pada setiap baris 90°.'),
        L('How long does one full turn take at 50 Hz, and at 25 Hz? Use the clock.', 'Berapa lama satu putaran penuh pada 50 Hz, dan pada 25 Hz? Gunakan jamnya.'),
        L('Change to the split ring and record at 90° and 270° again. Then show the flux and compare it with the voltage.', 'Ganti ke cincin belah dan catat lagi pada 90° dan 270°. Lalu tampilkan fluks dan bandingkan dengan tegangannya.'),
      ],
      columns: [
        column('turns', L('Turns', 'Lilitan'), 0), column('B', L('Field (T)', 'Medan (T)'), 2), column('area', L('Area (cm²)', 'Luas (cm²)'), 0), column('f', L('Speed (Hz)', 'Putaran (Hz)'), 1), { ...column('rings', L('Rings', 'Cincin')), format: String },
        column('degrees', L('Angle (°)', 'Sudut (°)'), 0), column('volts', L('Voltage (V)', 'Tegangan (V)'), 2), column('effective', L('AC voltmeter (V)', 'Voltmeter AC (V)'), 2),
      ],
      graph: { x: 'degrees', y: 'volts' },
      measure: (s, r) => ({ turns: s.turns, B: s.B, area: s.area, f: s.f, rings: s.rings === 'slip' ? T('slip', 'geser') : T('split', 'belah'), degrees: r.degrees, volts: Math.abs(r.volts) < 1e-9 ? 0 : r.volts, effective: r.effective }),
      conclude: L('Which four things decide the peak voltage? Why is the voltage zero when the flux is largest?', 'Empat hal apa yang menentukan tegangan puncak? Mengapa tegangannya nol ketika fluksnya terbesar?'),
    },
  });
}
