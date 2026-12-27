import { wave, shift, places, LENGTH, CLIP, MARK } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const view = (w, h) => ({ X: (m) => 26 + m * (w - 44) / LENGTH, back: (x) => (x - 26) * LENGTH / (w - 44), rope: h * 0.25, ruler: h * 0.5, spring: h * 0.75 });

function draw({ w, h, line, arrow, dot, box, label }, s, r) {
  const v = view(w, h), { X } = v, tall = h * 0.15 / 0.15, coil = h * 0.075, unit = X(1) - X(0);
  for (let m = 0; m <= LENGTH; m++) { line([[X(m), h * 0.07], [X(m), h * 0.88]], grid, 1); label(String(m), X(m), h * 0.915, faint, 'center', 13); }
  label(T('distance (m)', 'jarak (m)'), w - 16, h * 0.965, faint, 'right', 13);
  // Rope: pieces move up and down.
  label(T('rope', 'tali'), 26, h * 0.05, gold, 'left', 14);
  line([[X(0), v.rope], [X(LENGTH), v.rope]], faint, 1, [3, 5]);
  line(Array.from({ length: 301 }, (_, i) => { const x = i / 300 * LENGTH; return [X(x), v.rope - shift(x, r.t, s) * tall]; }), gold, 3.5);
  dot(X(0), v.rope - shift(0, r.t, s) * tall, 7, mint);
  dot(X(MARK), v.rope - r.mark * tall, 6, rose, ink, 1.5);
  // Spring: every coil moves along the spring, drawn at true scale.
  label(T('spring', 'pegas'), 26, h * 0.6, blue, 'left', 14);
  const turns = 96, points = [];
  for (let i = 0; i <= turns * 2; i++) { const x = i / (turns * 2) * LENGTH; points.push([X(x + shift(x, r.t, s)), v.spring + (i % 2 ? coil : -coil)]); }
  line(points, blue, 1.6);
  box(X(shift(0, r.t, s)) - 5, v.spring - coil - 5, 7, 2 * coil + 10, mint, 2);
  const mx = X(MARK + r.mark); line([[mx, v.spring - coil - 3], [mx, v.spring + coil + 3]], rose, 4);

  if (s.names === 'shown') {
    for (const [phase, up, text] of [[0.25, 1, T('crest', 'puncak')], [0.75, -1, T('trough', 'lembah')]]) for (const x of places(phase, r.t, s).filter((q) => q < 5.8).slice(0, 1)) label(text, X(x), v.rope - up * (s.amplitude / 100 * tall + 14), ink, 'center', 13);
    for (const [phase, text, y] of [[0, T('compression', 'rapatan'), -1], [0.5, T('rarefaction', 'renggangan'), 1]]) for (const x of places(phase, r.t, s).filter((q) => q > 0.7 && q < 5.2).slice(0, 1)) { label(text, X(x), v.spring + y * (coil + 12), ink, 'center', 13); }
  }
  // Ruler with two ends that can be moved.
  const a = X(s.from), b = X(s.to), y = v.ruler;
  box(Math.min(a, b), y - 9, Math.abs(b - a), 18, '#c9a24a', 3);
  const from = Math.min(s.from, s.to);
  for (let k = 0; k * 0.1 <= r.ruler + 1e-9; k++) line([[X(from) + k * 0.1 * unit, y - 9], [X(from) + k * 0.1 * unit, y - (k % 5 ? 4 : -1)]], '#3b2c0a', 1);
  for (const x of [a, b]) { line([[x, h * 0.08], [x, h * 0.87]], ink, 1, [3, 4]); dot(x, y, 9, '#0f2136', ink, 2.5); }
}

const end = (key, name) => ({
  handle: (s, r, w, h) => { const v = view(w, h); return { x: v.X(s[key]), y: v.ruler, label: name() }; },
  move: (x, y, s, w, h) => ({ [key]: view(w, h).back(x) }),
});

export function mount(root) {
  return experiment(root, {
    id: 'wave-anatomy', model: wave, draw,
    timeline: { seconds: CLIP * 2, initial: 50, keep: ['from', 'to', 'names'], label: L('Progress of 6 seconds', 'Kemajuan 6 detik') },
    fields: [
      { ...range('f', L('Frequency (Hz)', 'Frekuensi (Hz)'), 0.75, 2, 0.05, 1, 'Hz'), paramKey: 'frequency' },
      { ...range('amplitude', L('Amplitude (cm)', 'Amplitudo (cm)'), 2, 15, 1, 10, 'cm'), paramKey: 'amplitude' },
      { ...choice('rope', L('Rope and spring', 'Tali dan pegas'), { medium: L('Medium', 'Sedang'), loose: L('Loose', 'Kendur'), tight: L('Tight', 'Tegang') }), paramKey: 'medium' },
      { ...range('from', L('Left end of the ruler (m)', 'Ujung kiri penggaris (m)'), 0, LENGTH, 0.02, 0, 'm'), paramKey: 'ruler-a' },
      { ...range('to', L('Right end of the ruler (m)', 'Ujung kanan penggaris (m)'), 0, LENGTH, 0.02, 1, 'm'), paramKey: 'ruler-b' },
      { ...choice('names', L('Names of the parts', 'Nama bagian gelombang'), { hidden: L('Hidden, find them first', 'Tersembunyi, cari dahulu'), shown: L('Shown', 'Ditampilkan') }), paramKey: 'names' },
    ],
    drag: [end('from', () => T('Left end of the ruler', 'Ujung kiri penggaris')), end('to', () => T('Right end of the ruler', 'Ujung kanan penggaris'))],
    describe: (s, r) => [
      [T('Clock', 'Jam') + ': ' + fmt(r.t, 2) + ' s', ink],
      [T('Ruler', 'Penggaris') + ': ' + fmt(r.ruler, 2) + ' m', gold],
    ],
    note: L('The source starts at 0 s. The film runs at half speed; the clock shows the real time. The rope is drawn higher than it is, the spring is drawn to scale. Drag the ends of the ruler.',
      'Sumber mulai bergetar pada 0 s. Filmnya diputar setengah kecepatan; jam menunjukkan waktu sebenarnya. Tali digambar lebih tinggi daripada aslinya, pegas sesuai skala. Seret ujung penggarisnya.'),
    lab: {
      title: L('Measure a wave', 'Ukur gelombang'),
      predict: L('You shake the end of the rope twice as often. Does the wave reach the other end sooner? What happens to the distance between two crests?', 'Kamu menggetarkan ujung tali dua kali lebih sering. Apakah gelombang lebih cepat sampai ke ujung lain? Apa yang terjadi pada jarak antara dua puncak?'),
      procedure: [
        L('Rewind, play, and pause before the wave reaches the end. Put the ruler from the source (0 m) to the front of the wave and record. Distance ÷ time is the speed of the wave.', 'Kembali ke awal, putar, lalu jeda sebelum gelombang sampai ke ujung. Pasang penggaris dari sumber (0 m) ke muka gelombang dan catat. Jarak ÷ waktu adalah cepat rambatnya.'),
        L('Repeat with 2 Hz, and with another amplitude. Does the speed change?', 'Ulangi dengan 2 Hz, dan dengan amplitudo lain. Apakah cepat rambatnya berubah?'),
        L('Play to the end. Put the ruler from one crest to the next and record. This is the wavelength. Check it on the spring, from one compression to the next.', 'Putar sampai akhir. Pasang penggaris dari satu puncak ke puncak berikutnya dan catat. Itulah panjang gelombang. Periksa pada pegas, dari satu rapatan ke rapatan berikutnya.'),
        L('Do this for 1, 1.5 and 2 Hz. Multiply frequency and wavelength each time.', 'Lakukan ini untuk 1; 1,5; dan 2 Hz. Kalikan frekuensi dan panjang gelombang setiap kali.'),
        L('Choose a loose rope. Predict the wavelength at 1 Hz from one speed measurement, then measure it.', 'Pilih tali kendur. Prediksikan panjang gelombang pada 1 Hz dari satu pengukuran cepat rambat, lalu ukur.'),
      ],
      columns: [
        { ...column('rope', L('Rope', 'Tali')), format: String }, column('f', L('Frequency (Hz)', 'Frekuensi (Hz)'), 2), column('amplitude', L('Amplitude (cm)', 'Amplitudo (cm)'), 0), column('t', L('Clock (s)', 'Jam (s)'), 2), column('ruler', L('Ruler (m)', 'Penggaris (m)'), 2),
      ],
      graph: { x: 'f', y: 'ruler' },
      measure: (s, r) => ({ rope: { medium: T('medium', 'sedang'), loose: T('loose', 'kendur'), tight: T('tight', 'tegang') }[s.rope], f: s.f, amplitude: s.amplitude, t: r.t, ruler: r.ruler }),
      conclude: L('What decides the speed of the wave: the frequency, the amplitude or the rope? What do you get when you multiply frequency and wavelength?', 'Apa yang menentukan cepat rambat gelombang: frekuensi, amplitudo, atau talinya? Apa hasilnya jika frekuensi dikalikan panjang gelombang?'),
    },
  });
}
