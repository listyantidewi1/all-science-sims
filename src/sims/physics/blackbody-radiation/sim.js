import { radiation, planck, OBJECTS, VISIBLE } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, ink, faint, grid } from '../../../lib/experiment.js';

const THING = { set: L('Oven, set the temperature', 'Tungku, atur suhunya'), sun: L('Sun', 'Matahari'), bulb: L('Filament of a light bulb', 'Filamen lampu pijar'), earth: L('Ground on Earth', 'Permukaan Bumi'), star: L('Unknown star', 'Bintang tak dikenal') };
const PREFIX = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'μ']];
/** Three figures with a prefix, for example 63.2 MW/m². */
function amount(v, unit) { const [size, letter] = PREFIX.find(([n]) => v >= n * 0.9995) ?? PREFIX[5], n = v / size; return n < 0.0005 ? '0 ' + unit : fmt(n, Math.max(0, 2 - Math.floor(Math.log10(n) + 1e-9))) + ' ' + letter + unit; }
const RAINBOW = ['#7b2ff7', '#3b5bff', '#23b7ff', '#2fdc7a', '#d8e02c', '#ffa52c', '#ff4a34', '#b0160f'];

/** Approximate colour of the glow for the eye; below about 800 K there is nothing to see. */
function glow(T) {
  const t = T / 100, top = (v) => Math.round(Math.max(0, Math.min(255, v))), dim = Math.max(0, Math.min(1, (T - 750) / 700));
  const rgb = t <= 66 ? [255, 99.47 * Math.log(t) - 161.12, t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04] : [329.7 * (t - 60) ** -0.1332, 288.12 * (t - 60) ** -0.0755, 255];
  return 'rgb(' + rgb.map((v) => top(top(v) * dim + 26 * (1 - dim))) + ')';
}
const frame = (w, h, s) => {
  const log = s.log === '1', l = 56, r = w - 18, t0 = h * 0.17, b = h * 0.85, a = log ? Math.log(0.1) : 0, z = log ? Math.log(100) : 3;
  return { l, r, t0, b, X: (wave) => l + (r - l) * ((log ? Math.log(wave) : wave) - a) / (z - a), wave: (x) => { const v = a + (z - a) * (x - l) / (r - l); return log ? Math.exp(v) : v; } };
};

function draw({ ctx, w, h, line, dot, label }, s, r) {
  const f = frame(w, h, s), log = s.log === '1', curve = (T) => Array.from({ length: 241 }, (_, i) => { const u = Math.max(f.l + 0.5, f.l + (f.r - f.l) * i / 240); return [u, planck(f.wave(u), T)]; });
  const own = curve(r.T), sun = s.compare === '1' ? curve(OBJECTS.sun) : [], most = Math.max(...own.map((p) => p[1]), ...sun.map((p) => p[1]), 1e-9);
  const tens = 10 ** Math.floor(Math.log10(most * 1.05)), top = [1, 2, 5, 10].find((n) => n * tens >= most * 1.05) * tens, Y = (v) => f.b - (f.b - f.t0) * v / top;
  const [u, v] = VISIBLE.map(f.X), rainbow = ctx.createLinearGradient(u, 0, v, 0); RAINBOW.forEach((c, i) => rainbow.addColorStop(i / 7, c));
  ctx.globalAlpha = 0.28; ctx.fillStyle = rainbow; ctx.fillRect(u, f.t0, v - u, f.b - f.t0); ctx.globalAlpha = 1;
  const [size, letter] = PREFIX.find(([n]) => top >= n) ?? PREFIX[5];
  const parts = Math.round(top / tens) === 2 ? 4 : 5;
  for (let i = 0; i <= parts; i++) { const at = top * i / parts; line([[f.l, Y(at)], [f.r, Y(at)]], grid, 1); label(fmt(at / size, top / parts / size < 0.99 ? 1 : 0), f.l - 6, Y(at), faint, 'right', 13); }
  for (const x of log ? [0.1, 1, 10, 100] : [0, 0.5, 1, 1.5, 2, 2.5, 3]) { line([[f.X(x || 0), f.t0], [f.X(x || 0), f.b]], grid, 1); label(fmt(x, x % 1 ? 1 : 0), f.X(x), f.b + 14, faint, 'center', 13); }
  label(letter + 'W/m²/μm', f.l - 44, f.t0 - 15, faint, 'left', 13); label(T('wavelength (μm)', 'panjang gelombang (μm)'), f.r, f.b + 33, faint, 'right', 13);
  if (sun.length) line(sun.map(([x, y]) => [x, Y(y)]), faint, 2, [5, 5]);
  line(own.map(([x, y]) => [x, Y(y)]), gold, 3);
  const c = f.X(r.wave); line([[c, f.t0], [c, f.b]], mint, 1.5, [4, 4]); dot(c, Y(r.level), 6, mint);
  dot(w - 40, h * 0.085, 18, glow(r.T), '#47566b', 1.5); label(T('glow', 'pijar'), w - 66, h * 0.085, faint, 'right', 14);
}

export function mount(root) {
  const micro = (v) => fmt(v, v < 3.01 ? 3 : 1) + ' μm';
  return experiment(root, {
    id: 'blackbody-radiation', model: radiation, draw,
    fields: [
      choice('object', L('What glows', 'Yang berpijar'), THING),
      { ...range('temp', L('Temperature (K)', 'Suhu (K)'), 200, 10000, 10, 3000, 'K'), paramKey: 'T', visible: (s) => s.object === 'set' },
      choice('log', L('Wavelengths', 'Panjang gelombang'), { 0: L('0 to 3 μm', '0 sampai 3 μm'), 1: L('0.1 to 100 μm, for cool things', '0,1 sampai 100 μm, untuk benda dingin') }),
      { ...range('short', L('Detector at', 'Detektor pada'), 0.1, 3, 0.005, 1.5), paramKey: 'detector', format: micro, visible: (s) => s.log === '0' },
      { ...range('long', L('Detector at', 'Detektor pada'), 0.5, 40, 0.1, 5), paramKey: 'detector-long', format: micro, visible: (s) => s.log === '1' },
      choice('filter', L('Power meter behind', 'Pengukur daya di belakang'), { none: L('No filter: all wavelengths', 'Tanpa filter: semua panjang gelombang'), visible: L('Filter for visible light', 'Filter cahaya tampak') }),
      choice('compare', L('Curve of the Sun', 'Kurva Matahari'), { 0: L('Hidden', 'Tersembunyi'), 1: L('Shown for comparison', 'Ditampilkan sebagai pembanding') }),
    ],
    drag: { handle: (s, r, w, h) => { const f = frame(w, h, s); return { x: f.X(r.wave), y: f.b, label: L('Move the detector', 'Geser detektor') }; }, move: (x, y, s, w, h) => ({ [s.log === '1' ? 'long' : 'short']: frame(w, h, s).wave(x) }) },
    describe: (s, r) => [[T('Detector', 'Detektor') + ': ' + amount(r.level, 'W/m²/μm'), mint], [T('Power', 'Daya') + (s.filter === 'visible' ? T(', visible light', ', cahaya tampak') : '') + ': ' + amount(r.power, 'W/m²'), gold]],
    note: L('Move the green detector until it shows its largest value: that is the peak. The coloured strip is visible light, 0.38 to 0.75 μm. All objects are treated as perfect black bodies. Some stars: Betelgeuse 3500 K, Arcturus 4290 K, Procyon 6530 K, Sirius 9940 K.', 'Geser detektor hijau sampai menunjukkan nilai terbesarnya: itulah puncaknya. Pita berwarna adalah cahaya tampak, 0,38 sampai 0,75 μm. Semua benda dianggap benda hitam sempurna. Beberapa bintang: Betelgeuse 3500 K, Arcturus 4290 K, Procyon 6530 K, Sirius 9940 K.'),
    lab: {
      title: L('Take the temperature of light', 'Ukur suhu lewat cahaya'),
      predict: L('You make an oven twice as hot, from 3000 K to 6000 K. How does its peak move? And how many times more power does it send out?', 'Tungku kamu buat dua kali lebih panas, dari 3000 K menjadi 6000 K. Bagaimana puncaknya bergeser? Dan berapa kali lebih banyak daya yang dipancarkannya?'),
      procedure: [
        L('Oven at 2000 K. Move the detector to the peak and record. Do the same at 3000, 4000 and 6000 K.', 'Tungku pada 2000 K. Geser detektor ke puncak dan catat. Lakukan hal yang sama pada 3000, 4000, dan 6000 K.'),
        L('Multiply each peak wavelength by its temperature. What do you notice?', 'Kalikan tiap panjang gelombang puncak dengan suhunya. Apa yang kamu lihat?'),
        L('Compare the power at 2000 and 4000 K, and at 3000 and 6000 K. How many times larger is it?', 'Bandingkan daya pada 2000 dan 4000 K, serta pada 3000 dan 6000 K. Berapa kali lebih besar?'),
        L('Light bulb: record the power without a filter and with the filter for visible light. Which part of the power can you see? Do the same for the Sun.', 'Lampu pijar: catat daya tanpa filter dan dengan filter cahaya tampak. Bagian mana dari dayanya yang bisa kamu lihat? Lakukan juga untuk Matahari.'),
        L('Find the peak of the unknown star, calculate its temperature and name the star.', 'Cari puncak bintang tak dikenal, hitung suhunya, dan sebutkan nama bintangnya.'),
      ],
      columns: [
        { ...column('object', L('Object', 'Benda')), format: String }, column('temp', L('Temperature (K)', 'Suhu (K)'), 0), column('wave', L('Detector at (μm)', 'Detektor pada (μm)'), 3), column('level', L('Detector (kW/m²/μm)', 'Detektor (kW/m²/μm)'), 3),
        { ...column('filter', L('Filter', 'Filter')), format: String }, column('power', L('Power (kW/m²)', 'Daya (kW/m²)'), 3),
      ],
      graph: { x: 'temp', y: 'wave' },
      measure: (s, r) => ({ object: s.object === 'set' ? T('oven', 'tungku') : T(THING[s.object].en, THING[s.object].id), temp: s.object === 'star' ? '?' : r.T, wave: r.wave, level: r.level / 1000, filter: s.filter === 'visible' ? T('visible', 'tampak') : T('none', 'tanpa'), power: r.power / 1000 }),
      conclude: L('How can you tell the temperature of a star that nobody can visit? Why does an old light bulb get so hot?', 'Bagaimana kamu bisa mengetahui suhu bintang yang tidak bisa dikunjungi? Mengapa lampu pijar kuno menjadi sangat panas?'),
    },
  });
}
