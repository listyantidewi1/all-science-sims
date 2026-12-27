import { YEARS, planet } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const one = (v) => fmt(v, 1), whole = (v) => fmt(v, 0), none = '–';
const AIRS = { known: L('air with CO₂ that you choose', 'udara dengan CO₂ pilihanmu'), none: L('no greenhouse gases at all', 'tanpa gas rumah kaca sama sekali'), x: L('air X', 'udara X') };

function draw({ ctx, w, h, line, box, label }, s, r) {
  const ground = h * 0.56, air = h * 0.25, thick = h * 0.07, wide = (v) => v / 340 * Math.min(w * 0.055, 34);
  const beam = (x, y, u, v, c, power, tx, ty) => { if (power < 0.5) return; const long = Math.hypot(u - x, v - y), half = wide(power) / 2, head = Math.min(long / 2, half * 1.8 + 5), side = half + 5;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(v - y, u - x)); ctx.beginPath(); for (const p of [[0, -half], [long - head, -half], [long - head, -side], [long, 0], [long - head, side], [long - head, half], [0, half]]) ctx.lineTo(...p); ctx.fillStyle = c; ctx.fill(); ctx.restore();
    label(whole(power), tx, ty, c, 'center', 13); };
  ctx.fillStyle = `hsl(${Math.max(0, Math.min(215, 150 - r.T * 3))} 42% 30%)`; ctx.fillRect(0, ground, w, h * 0.045);
  ctx.fillStyle = `rgba(101,231,177,${0.08 + 0.4 * r.share})`; if (r.share) ctx.fillRect(0, air, w, thick);
  label(T('space', 'angkasa'), w - 6, 10, faint, 'right', 12); if (r.share) label(T('greenhouse gases', 'gas rumah kaca'), w - 6, air - 9, mint, 'right', 12);
  beam(w * 0.05, 20, w * 0.16, ground - 3, gold, r.sun, w * 0.19, h * 0.17);
  beam(w * 0.22, ground - 3, w * 0.3, 24, '#fff0c2', r.back, w * 0.33, h * 0.15);
  beam(w * 0.5, ground - 3, w * 0.5, r.share ? air + thick : 24, rose, r.up, w * 0.43, h * 0.44);
  if (r.share) { beam(w * 0.72, air + thick, w * 0.72, ground - 3, rose, r.down, w * 0.79, h * 0.44); beam(w * 0.6, air, w * 0.6, 24, rose, r.space, w * 0.68, h * 0.12); }
  // Temperature so far.
  const left = 40, right = w - 12, top = h * 0.68, low = h - 28, X = (t) => left + (right - left) * t / YEARS, Y = (v) => low - (low - top) * (v + 40) / 90;
  for (const v of [-40, -20, 0, 20, 40]) { line([[left, Y(v)], [right, Y(v)]], v ? grid : faint, 1); label(String(v), left - 5, Y(v), faint, 'right', 11); }
  for (let t = 0; t <= YEARS; t += 5) label(String(t), X(t), low + 11, faint, t === YEARS ? 'right' : 'center', 11);
  label('°C', left - 5, top - 7, faint, 'right', 11); label(T('years', 'tahun'), right, h - 6, faint, 'right', 11);
  const seen = r.path.filter(([t]) => t <= r.now).concat([[r.now, r.T]]); line(seen.map(([t, v]) => [X(t), Y(v)]), blue, 2.5); box(X(r.now) - 4, Y(r.T) - 4, 8, 8, gold, 4);
}

export function mount(root) {
  return experiment(root, {
    id: 'greenhouse',
    fields: [
      choice('air', L('Air', 'Udara'), AIRS),
      { ...range('co2', L('Carbon dioxide (ppm)', 'Karbon dioksida (ppm)'), 140, 2240, 10, 280), format: String, visible: (s) => s.air === 'known' },
      { ...range('bright', L('Sunlight reflected (%)', 'Sinar Matahari yang dipantulkan (%)'), 10, 60, 1, 30), format: String },
      { ...range('sun', L('Strength of the Sun (% of today)', 'Kekuatan Matahari (% dari sekarang)'), 70, 130, 1, 100), format: String },
      { ...range('start', L('Temperature at the start (°C)', 'Suhu pada awalnya (°C)'), -30, 40, 1, 0), format: String },
    ],
    timeline: { seconds: 14, initial: 0, keep: ['air', 'co2', 'bright', 'sun', 'start'], label: L('Years', 'Tahun') },
    model: planet,
    draw,
    describe: (s, r) => [[T('Year ', 'Tahun ') + one(r.now) + ' · ' + T('surface: ', 'permukaan: ') + one(r.T) + ' °C', ink], [T('Sunlight absorbed: ', 'Sinar Matahari diserap: ') + one(r.taken) + ' W/m²', gold], [T('Infrared to space: ', 'Inframerah ke angkasa: ') + one(r.space) + ' W/m²', rose]],
    note: L('Numbers beside the arrows: watts for each square metre of the planet. Yellow: sunlight. Red: infrared. The ground shows its temperature by its colour. Only the upper 70 m of the sea are heated here.', 'Angka di samping panah: watt untuk setiap meter persegi planet. Kuning: sinar Matahari. Merah: inframerah. Warna tanah menunjukkan suhunya. Di sini hanya 70 m teratas laut yang dipanaskan.'),
    lab: {
      title: L('When does a planet stop warming?', 'Kapan sebuah planet berhenti memanas?'),
      predict: L('The Sun shines all the time. Why does the Earth not get hotter and hotter?', 'Matahari bersinar terus. Mengapa Bumi tidak menjadi makin lama makin panas?'),
      procedure: [
        L('280 ppm: start at −30, 0 and 40 °C. Record the years 0, 2, 5 and 20. Compare sunlight absorbed with infrared to space.', '280 ppm: mulai dari −30, 0, dan 40 °C. Catat tahun ke-0, 2, 5, dan 20. Bandingkan sinar Matahari yang diserap dengan inframerah ke angkasa.'),
        L('Year 20: record air without greenhouse gases, then 280 ppm. What do these gases do for us?', 'Tahun ke-20: catat udara tanpa gas rumah kaca, lalu 280 ppm. Apa gunanya gas-gas ini bagi kita?'),
        L('Year 20: record 140, 280, 560, 1120 and 2240 ppm. How much does each doubling add?', 'Tahun ke-20: catat 140, 280, 560, 1120, dan 2240 ppm. Berapa tambahan untuk setiap penggandaan?'),
        L('Find out how much CO₂ air X contains.', 'Cari tahu berapa CO₂ dalam udara X.'),
        L('280 ppm: change the sunlight reflected by 1%, then the Sun by 1%. Which matters more?', '280 ppm: ubah sinar Matahari yang dipantulkan sebesar 1%, lalu Matahari sebesar 1%. Mana yang lebih berpengaruh?'),
        L('560 ppm, start at 15 °C: which arrow is too small in year 0, and how does the planet repair it?', '560 ppm, mulai dari 15 °C: panah mana yang terlalu kecil pada tahun ke-0, dan bagaimana planet memperbaikinya?'),
      ],
      columns: [['air', L('CO₂ (ppm)', 'CO₂ (ppm)')], ['bright', L('Reflected (%)', 'Dipantulkan (%)')], ['sun', L('Sun (%)', 'Matahari (%)')], ['year', L('Year', 'Tahun'), one], ['T', L('Surface (°C)', 'Permukaan (°C)'), one], ['taken', L('Sunlight absorbed (W/m²)', 'Sinar Matahari diserap (W/m²)'), one], ['space', L('Infrared to space (W/m²)', 'Inframerah ke angkasa (W/m²)'), one]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'year', y: 'T' },
      measure: (s, r) => ({ air: s.air === 'known' ? s.co2 : s.air === 'x' ? 'X' : none, bright: s.bright, sun: s.sun, year: r.now, T: r.T, taken: r.taken, space: r.space }),
      conclude: L('Explain with your numbers why more CO₂ gives a warmer planet but not one that warms for ever.', 'Jelaskan dengan angkamu mengapa CO₂ yang lebih banyak membuat planet lebih hangat, tetapi tidak memanas selamanya.'),
    },
  });
}
