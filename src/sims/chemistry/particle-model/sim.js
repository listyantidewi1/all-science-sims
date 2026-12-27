import { matter, heated, SUBSTANCES, COUNT } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const NAME = { water: L('Water', 'Air'), ethanol: L('Ethanol (alcohol)', 'Etanol (alkohol)'), iron: L('Iron', 'Besi'), x: L('Unknown substance X', 'Zat X yang belum dikenal') };
const COLOUR = { water: '#55b8ff', ethanol: '#b69bff', iron: '#ff9a52', x: '#65e7b1' };
const state = (r) => r.melted === 0 ? T('solid', 'padat') : r.melted < 1 ? T('solid and liquid', 'padat dan cair') : r.boiled === 0 ? T('liquid', 'cair') : r.boiled < 1 ? T('liquid and gas', 'cair dan gas') : T('gas', 'gas');
const bounce = (v) => { const m = ((v % 2) + 2) % 2; return m < 1 ? m : 2 - m; }; // straight flight between two walls
const fly = (i, way, l, t, r, b) => { const a = i * 2.39996 + 0.4; return [l + (r - l) * bounce(i * 0.618 + way * 0.32 * Math.cos(a)), t + (b - t) * bounce(i * 0.417 + way * 0.32 * Math.sin(a))]; };

function draw({ w, h, line, dot, box, label }, s, r) {
  if (s.part === 'gas') {
    const l = 26, t = h * 0.1, b = h * 0.62, full = w - 60, x = l + full * s.volume / 1000;
    box(l, t, full, b - t, '#0b1a2c', 0); line([[l + full + 8, t], [l, t], [l, b], [l + full + 8, b]], '#c9d6e4', 3);
    for (let i = 0; i < s.count; i++) dot(...fly(i, r.way, l + 7, t + 7, x - 13, b - 7), 5, blue);
    box(x - 7, t + 2, 14, b - t - 4, '#93a5ba', 3); line([[x + 7, (t + b) / 2], [w - 8, (t + b) / 2]], '#93a5ba', 6);
    for (let v = 250; v <= 1000; v += 250) { const u = l + full * v / 1000; line([[u, b], [u, b + 6]], faint, 1.5); label(String(v), u, b + 17, faint, 'center', 13); } label('cm³', l, b + 17, faint, 'center', 13);
    const cx = w / 2, cy = h * 0.93, R = h * 0.17, at = (p) => Math.PI * (1 + Math.min(p, 1200) / 1200); line(Array.from({ length: 31 }, (_, i) => [cx + R * Math.cos(Math.PI * (1 + i / 30)), cy + R * Math.sin(Math.PI * (1 + i / 30))]), '#c9d6e4', 3);
    for (let p = 0; p <= 1200; p += 200) { const a = at(p); line([[cx + (R - 7) * Math.cos(a), cy + (R - 7) * Math.sin(a)], [cx + R * Math.cos(a), cy + R * Math.sin(a)]], ink, 1.5); if (p % 400 === 0) label(String(p), cx + (R + 17) * Math.cos(a), cy + (R + 12) * Math.sin(a), faint, 'center', 13); }
    line([[cx, cy], [cx + (R - 12) * Math.cos(at(r.p)), cy + (R - 12) * Math.sin(at(r.p))]], gold, 3); dot(cx, cy, 5, gold); label('kPa', cx, cy - 18, faint, 'center', 13); return;
  }
  const q = SUBSTANCES[s.substance], l = 14, e = w * 0.78, t = h * 0.03, b = h * 0.46, a = (e - l) / 12, rad = a * 0.42, melted = Math.round(COUNT * r.melted), gone = Math.round(COUNT * r.boiled), warm = (r.T - q.from) / (q.to - q.from);
  box(l, t, e - l, b - t, '#0b1a2c', 0); line([[l, t], [l, b], [e, b], [e, t]], '#c9d6e4', 3);
  // The particles that are left as liquid or solid stay together at the bottom.
  for (let i = 0; i < COUNT; i++) {
    let x, y; const n = COUNT - 1 - i, solid = i >= melted, wob = r.way * 5 + i * 1.7;
    if (i < gone) [x, y] = fly(i, r.way, l + rad, t + rad, e - rad, b - rad);
    else if (solid) { x = l + a * (2 + n % 9) + Math.sin(wob * 3) * a * (0.03 + 0.09 * warm); y = b - a * (0.5 + Math.floor(n / 9)) + Math.cos(wob * 3.3) * a * (0.03 + 0.09 * warm); }
    else { const col = n % 9, row = Math.floor(n / 9); x = l + a * (0.9 + col * 1.27) + Math.sin(wob * 0.7) * a * 0.32; y = b - a * (0.5 + row * 0.95) - Math.abs(Math.cos(wob * 0.9 + i)) * a * 0.3; }
    dot(x, y, rad, COLOUR[s.substance], 'rgba(0,0,0,.35)', 1);
  }
  const u = w * 0.89, base = b - 12, top = h * 0.12; box(u - 6, top, 12, base - top, '#1c2c40', 6); box(u - 4, base - (base - top) * warm, 8, (base - top) * warm + 2, rose, 4); dot(u, base + 4, 9, rose); label(fmt(r.T, 0) + ' °C', u, h * 0.06, ink, 'center', 15);
  const g0 = 50, g1 = w - 16, y0 = h * 0.57, y1 = h * 0.86, X = (m) => g0 + (g1 - g0) * m / r.whole, Y = (T) => y1 - (y1 - y0) * (T - q.from) / (q.to - q.from), step = q.to > 1000 ? 800 : 50, tick = [1, 2, 5, 10].find((n) => r.whole / n <= 6.5);
  for (let v = Math.ceil(q.from / step) * step; v <= q.to; v += step) { line([[g0, Y(v)], [g1, Y(v)]], grid, 1); label(fmt(v, 0), g0 - 6, Y(v), faint, 'right', 13); }
  for (let m = 0; m <= r.whole; m += tick) { line([[X(m), y1], [X(m), y1 + 5]], faint, 1.5); label(String(m), X(m), y1 + 15, faint, 'center', 13); }
  label('°C', g0 - 6, y0 - 15, faint, 'right', 13); label(T('time (min)', 'waktu (menit)'), g1, y1 + 31, faint, 'right', 13);
  if (r.time) line(Array.from({ length: 401 }, (_, i) => [X(r.time * i / 400), Y(heated(s.substance, r.time * i / 400).T)]), gold, 2.5); dot(X(r.time), Y(r.T), 5, gold);
}

export function mount(root) {
  const only = (part) => ({ visible: (s) => s.part === part });
  return experiment(root, {
    id: 'particle-model', model: matter, draw,
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { heat: L('Heat a solid', 'Panaskan zat padat'), gas: L('Squeeze and warm a gas', 'Tekan dan hangatkan gas') }),
      { ...choice('substance', L('Substance', 'Zat'), NAME), ...only('heat') },
      { ...range('volume', L('Volume (cm³)', 'Volume (cm³)'), 250, 1000, 50, 1000, 'cm³'), ...only('gas') },
      { ...range('warm', L('Temperature of the gas (°C)', 'Suhu gas (°C)'), -50, 313, 1, 20, '°C'), ...only('gas') },
      { ...range('count', L('Number of particles', 'Jumlah partikel'), 15, 45, 5, 30), paramKey: 'n', format: String, ...only('gas') },
    ],
    timeline: { seconds: 24, initial: 0, keep: ['volume', 'warm', 'count'] },
    describe: (s, r) => s.part === 'heat' ? [[T('After', 'Setelah') + ' ' + fmt(r.time, 1) + T(' min: ', ' menit: ') + fmt(r.T, 0) + ' °C', gold], [T('It is now', 'Sekarang') + ' ' + state(r), mint]]
      : [[T('Pressure', 'Tekanan') + ': ' + fmt(r.p, 0) + ' kPa', gold], [T('Play the film to see the particles move', 'Putar film untuk melihat gerak partikel'), faint]],
    note: (s) => s.part === 'heat' ? L('A heater of 500 W warms 100 g. The film runs faster than real time. Particles are drawn far too large, and all alike. Melting and boiling points: methanol −98 and 65 °C, acetone −95 and 56 °C, ethanol −114 and 78 °C.', 'Pemanas 500 W menghangatkan 100 g. Film berjalan lebih cepat dari waktu sebenarnya. Partikel digambar jauh terlalu besar, dan semuanya sama. Titik leleh dan titik didih: metanol −98 dan 65 °C, aseton −95 dan 56 °C, etanol −114 dan 78 °C.')
      : L('The gauge shows the pressure of a gas whose particles do not attract each other. The picture shows only a few particles, and they fly through each other.', 'Alat ukur menunjukkan tekanan gas yang partikelnya tidak saling menarik. Gambar hanya menunjukkan sedikit partikel, dan mereka saling menembus.'),
    lab: {
      title: L('What do particles do when you heat them?', 'Apa yang dilakukan partikel saat dipanaskan?'),
      predict: L('You heat ice until it has become steam, always with the same heater. Draw how the temperature changes with time.', 'Kamu memanaskan es sampai menjadi uap, selalu dengan pemanas yang sama. Gambarlah bagaimana suhu berubah terhadap waktu.'),
      procedure: [
        L('Heat the water to the end. Then move the progress bar and record a point while it is solid, liquid and gas, and one in each flat part.', 'Panaskan air sampai selesai. Lalu geser bilah kemajuan dan catat satu titik saat padat, cair, dan gas, serta satu di setiap bagian datar.'),
        L('How many minutes does the melting take, and how many the boiling? What does the heater do in that time?', 'Berapa menit pelelehannya, dan berapa menit pendidihannya? Apa yang dilakukan pemanas selama itu?'),
        L('Heat substance X. Use the two flat parts to find out what it is.', 'Panaskan zat X. Gunakan dua bagian datarnya untuk mengetahui zat apa itu.'),
        L('Gas at 20 °C: record the pressure at 1000, 500 and 250 cm³.', 'Gas pada 20 °C: catat tekanan pada 1000, 500, dan 250 cm³.'),
        L('Back to 1000 cm³. Record at 20 °C, 40 °C and 313 °C. Does twice the number of degrees give twice the pressure?', 'Kembali ke 1000 cm³. Catat pada 20 °C, 40 °C, dan 313 °C. Apakah angka derajat dua kali memberi tekanan dua kali?'),
      ],
      columns: [
        { ...column('what', L('Substance', 'Zat')), format: String }, column('time', L('Time (min)', 'Waktu (menit)'), 1), column('T', L('Temperature (°C)', 'Suhu (°C)'), 0), { ...column('state', L('State', 'Wujud')), format: String },
        column('volume', L('Volume (cm³)', 'Volume (cm³)'), 0), column('count', L('Particles', 'Partikel'), 0), column('p', L('Pressure (kPa)', 'Tekanan (kPa)'), 0),
      ],
      graph: { x: 'time', y: 'T' },
      measure: (s, r) => s.part === 'heat' ? { what: T(NAME[s.substance].en, NAME[s.substance].id), time: r.time, T: r.T, state: state(r), volume: '–', count: '–', p: '–' } : { what: T('gas', 'gas'), time: '–', T: r.T, state: state(r), volume: s.volume, count: s.count, p: r.p },
      conclude: L('What changes for the particles when a solid melts, and why does the temperature stay the same meanwhile?', 'Apa yang berubah pada partikel saat zat padat meleleh, dan mengapa suhunya tetap selama itu?'),
    },
  });
}
