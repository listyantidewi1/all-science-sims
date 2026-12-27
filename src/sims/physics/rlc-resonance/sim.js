import { circuit, SOURCE } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const LOW = 20, HIGH = 2000; // Hz

function draw({ w, h, line, dot, box, label }, s, r, beat) {
  const x0 = 34, x1 = w - 34, top = h * 0.13, base = h * 0.4, mid = (x0 + x1) / 2, at = (k) => x0 + k * (x1 - x0);
  line([[x0, top], [x1, top], [x1, base], [mid + 6, base]], faint, 2);
  line([[mid - 6, base], [x0, base], [x0, top]], faint, 2);
  // The charges only swing to and fro. Their path is drawn longer when the current is larger.
  const swing = Math.min(16, 3 + 130 * r.I) * Math.sin(beat * 2.5);
  for (let k = 0; k < 9; k++) for (const [y, dir] of [[top, 1], [base, -1]]) {
    const x = at((k + 0.5) / 9) + dir * swing;
    if (y !== base || Math.abs(x - mid) > 9) dot(x, y, 2.5, gold);
  }
  const part = (k, text, volts, color) => { label(text, at(k), top - 24, color, 'center', 14); label(fmt(volts, 1) + ' V', at(k), top + 26, color, 'center', 14); };
  box(at(0.3) - 24, top - 8, 48, 16, '#2a1c2a', 2); line([[at(0.3) - 24, top - 8], [at(0.3) + 24, top - 8], [at(0.3) + 24, top + 8], [at(0.3) - 24, top + 8], [at(0.3) - 24, top - 8]], rose);
  part(0.3, s.R + ' Ω', r.VR, rose);
  box(at(0.72) - 28, top - 8, 56, 16, '#102033', 2);
  line(Array.from({ length: 57 }, (_, i) => [at(0.72) - 28 + i, top - 7 * Math.abs(Math.sin(i / 56 * 4 * Math.PI))]), blue, 2.5);
  part(0.72, s.coil + ' mH', r.VL, blue);
  for (const d of [-6, 6]) line([[mid + d, base - 13], [mid + d, base + 13]], mint, 3);
  label(fmt(s.cap, 1) + ' µF', mid - 16, base - 14, mint, 'right', 14); label(fmt(r.VC, 1) + ' V', mid + 16, base - 14, mint, 'left', 14);
  dot(x0, (top + base) / 2, 15, '#0f2136', gold); label('~', x0, (top + base) / 2, gold, 'center', 20); label(SOURCE + ' V', x0 + 22, (top + base) / 2, gold, 'left', 14);
  dot(x1, (top + base) / 2, 15, '#0f2136', ink); label('A', x1, (top + base) / 2, ink, 'center', 15);

  const left = 50, right = w - 14, t = h * 0.56, b = h * 0.9, max = SOURCE / s.R * 1000;
  const X = (f) => left + (Math.log(f / LOW) / Math.log(HIGH / LOW)) * (right - left), Y = (mA) => b - (mA / max) * (b - t);
  for (const f of [20, 50, 100, 200, 500, 1000, 2000]) { line([[X(f), t], [X(f), b]], grid, 1); if (f < HIGH) label(String(f), X(f), b + 13, faint, 'center', 13); }
  for (const k of [0, 0.5, 1]) { line([[left, Y(k * max)], [right, Y(k * max)]], grid, 1); label(fmt(k * max, max < 100 && k ? 1 : 0), left - 6, Y(k * max), faint, 'right', 13); }
  label(T('current (mA)', 'arus (mA)'), left, t - 16, faint, 'left', 14); label(T('frequency (Hz)', 'frekuensi (Hz)'), right, t - 16, faint, 'right', 14);
  if (s.curve === 'shown') line(Array.from({ length: 241 }, (_, i) => { const f = LOW * (HIGH / LOW) ** (i / 240); return [X(f), Y(circuit({ ...s, f }).I * 1000)]; }), mint, 2.5);
  line([[X(s.f), b], [X(s.f), Y(r.I * 1000)]], gold, 1.5, [3, 3]); dot(X(s.f), Y(r.I * 1000), 6, gold);
}

export function mount(root) {
  return experiment(root, {
    id: 'rlc-resonance', model: circuit, draw, live: true,
    fields: [
      { ...range('f', L('Frequency of the source (Hz)', 'Frekuensi sumber (Hz)'), LOW, HIGH, 1, 100, 'Hz'), paramKey: 'drive-frequency-hz' },
      { ...range('R', L('Resistor R (Ω)', 'Resistor R (Ω)'), 5, 200, 5, 50, 'Ω'), paramKey: 'r' },
      { ...range('coil', L('Coil L (mH)', 'Kumparan L (mH)'), 10, 200, 1, 50, 'mH'), paramKey: 'l-mh' },
      { ...range('cap', L('Capacitor C (µF)', 'Kapasitor C (µF)'), 1, 50, 0.5, 10, 'µF'), paramKey: 'c-f' },
      choice('curve', L('Current curve', 'Kurva arus'), { hidden: L('Hidden, measure it first', 'Tersembunyi, ukur dahulu'), shown: L('Shown', 'Ditampilkan') }),
    ],
    describe: (s, r) => [
      [T('Ammeter', 'Amperemeter') + ': ' + fmt(r.I * 1000, 1) + ' mA', gold],
      [T('Voltage on the coil', 'Tegangan kumparan') + ': ' + fmt(r.VL, 1) + ' V', blue],
      [T('Voltage on the capacitor', 'Tegangan kapasitor') + ': ' + fmt(r.VC, 1) + ' V', mint],
    ],
    note: L('The meters show effective values, after the circuit has settled. The moving dots are a slowed picture of charges that swing to and fro. The coil has no resistance of its own here; a real one has a little.',
      'Alat ukur menunjukkan nilai efektif, setelah rangkaian stabil. Titik bergerak adalah gambaran lambat dari muatan yang bergerak bolak-balik. Kumparan di sini tidak punya hambatan; kumparan sungguhan punya sedikit.'),
    lab: {
      title: L('Tune the circuit', 'Setel rangkaiannya'),
      predict: L('You raise the frequency step by step. Will the current keep growing, keep falling, or do something else?', 'Kamu menaikkan frekuensi sedikit demi sedikit. Apakah arusnya terus membesar, terus mengecil, atau berubah dengan cara lain?'),
      procedure: [
        L('Use 50 Ω, 50 mH and 10 µF. Record at 100, 200, 400 and 1000 Hz. Then find the frequency with the largest current, and record.', 'Gunakan 50 Ω, 50 mH, dan 10 µF. Catat pada 100, 200, 400, dan 1000 Hz. Lalu cari frekuensi dengan arus terbesar, dan catat.'),
        L('Find that frequency again for 2.5 µF and for 40 µF. Compare the three values.', 'Cari lagi frekuensi itu untuk 2,5 µF dan untuk 40 µF. Bandingkan ketiga nilainya.'),
        L('Go back to 10 µF and take 200 mH. Predict the frequency first, then find it and record.', 'Kembali ke 10 µF dan gunakan 200 mH. Prediksikan dahulu frekuensinya, lalu cari dan catat.'),
        L('Go back to 50 mH and take 10 Ω. Record at the best frequency and at 400 Hz. Compare both with the values for 50 Ω.', 'Kembali ke 50 mH dan gunakan 10 Ω. Catat pada frekuensi terbaik dan pada 400 Hz. Bandingkan keduanya dengan nilai untuk 50 Ω.'),
        L('Compare the voltages on the coil and the capacitor in the rows with the largest current. Now show the current curve.', 'Bandingkan tegangan kumparan dan kapasitor pada baris dengan arus terbesar. Sekarang tampilkan kurva arusnya.'),
      ],
      columns: [
        column('R', L('R (Ω)', 'R (Ω)'), 0), column('coil', L('L (mH)', 'L (mH)'), 0), column('cap', L('C (µF)', 'C (µF)'), 1), column('f', L('Frequency (Hz)', 'Frekuensi (Hz)'), 0), column('I', L('Current (mA)', 'Arus (mA)'), 1), column('VL', L('Coil (V)', 'Kumparan (V)'), 1), column('VC', L('Capacitor (V)', 'Kapasitor (V)'), 1),
      ],
      graph: { x: 'f', y: 'I' },
      measure: (s, r) => ({ R: s.R, coil: s.coil, cap: s.cap, f: s.f, I: r.I * 1000, VL: r.VL, VC: r.VC }),
      conclude: L('What do the voltages on the coil and the capacitor have in common when the current is largest? Which parts decide the frequency, and what does the resistor decide?', 'Apa persamaan tegangan kumparan dan kapasitor ketika arusnya terbesar? Komponen mana yang menentukan frekuensinya, dan apa yang ditentukan oleh resistor?'),
    },
  });
}
