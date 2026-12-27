import { probe, sugar, PLACES, STOPS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', whole = (v) => fmt(v, 0), short = (v) => fmt(v, v < 10 ? 1 : 0);
const NAMES = {
  blood: L('blood before the filter', 'darah sebelum penyaring'), filtrate: L('fluid behind the filter', 'cairan di balik penyaring'), first: L('end of the first coil', 'ujung lilitan pertama'),
  bend: L('bend of the loop', 'lekukan lengkung'), loop: L('end of the loop', 'ujung lengkung'), urine: L('urine', 'urine'),
};
const PERSONS = { normal: L('healthy, drinks normally', 'sehat, minum seperti biasa'), dry: L('healthy, hot day, hardly drinks', 'sehat, hari panas, hampir tidak minum'), wet: L('healthy, drinks very much', 'sehat, minum sangat banyak'), sugar: L('untreated diabetes', 'diabetes yang tidak diobati'), x: L('patient X, always thirsty', 'pasien X, selalu haus') };
const SHORT = { normal: L('normal', 'biasa'), dry: L('hot day', 'hari panas'), wet: L('drinks much', 'banyak minum'), sugar: L('diabetes', 'diabetes'), x: 'X' };

// One tubule in units of the picture, from the filter to the end of the duct; `at` gives the place that is reached there.
const WAY = [
  [0.03, 0.17], [0.09, 0.15, 'blood'], [0.13, 0.2], [0.17, 0.12], [0.2, 0.2, 'filtrate'], [0.27, 0.22], [0.3, 0.12], [0.35, 0.25], [0.4, 0.12], [0.44, 0.24, 'first'],
  [0.46, 0.34], [0.46, 0.66], [0.49, 0.71, 'bend'], [0.52, 0.66], [0.52, 0.3, 'loop'], [0.56, 0.16], [0.61, 0.26], [0.66, 0.13], [0.72, 0.22], [0.75, 0.32], [0.75, 0.72, 'urine'],
];
const FILTER = 4; // index of the first point behind the filter

function wayPoint(fraction) {
  const marks = WAY.map(([, , id], i) => [id, i]).filter(([id]) => id).map(([id, i]) => [STOPS[PLACES.indexOf(id)], i]);
  let k = 0;
  while (k < marks.length - 2 && fraction > marks[k + 1][0]) k++;
  const [a, i] = marks[k], [b, j] = marks[k + 1], part = Math.min(1, Math.max(0, (fraction - a) / (b - a)));
  const long = []; let sum = 0;
  for (let n = i; n < j; n++) { const d = Math.hypot(WAY[n + 1][0] - WAY[n][0], WAY[n + 1][1] - WAY[n][1]); long.push(d); sum += d; }
  let rest = part * sum, n = 0;
  while (n < long.length - 1 && rest > long[n]) rest -= long[n++];
  const f = long[n] ? rest / long[n] : 0, p = WAY[i + n], q = WAY[i + n + 1];
  return { x: p[0] + (q[0] - p[0]) * f, y: p[1] + (q[1] - p[1]) * f, index: i + n };
}

function nephron(g, s, r, fraction) {
  const { ctx, w, h, line, dot, box, label } = g, high = h * 1.0, P = ([x, y]) => [x * w * 1.16 + w * 0.02, y * high], phone = w < 480, small = phone ? 12 : 14;
  ctx.fillStyle = 'rgba(150,60,70,0.16)'; ctx.fillRect(0, 0, w, high * 0.36); ctx.fillStyle = 'rgba(150,60,70,0.3)'; ctx.fillRect(0, high * 0.36, w, high * 0.43);
  // blood vessel: into the knot, out again and around the tubule
  const vessel = [[0.0, 0.17], [0.09, 0.15], [0.13, 0.2], [0.17, 0.12], [0.13, 0.09], [0.2, 0.04], [0.42, 0.04], [0.57, 0.06], [0.575, 0.5], [0.4, 0.62], [0.4, 0.42]].map(P);
  line(vessel, '#8f3141', phone ? 7 : 10);
  const [cx, cy] = P([0.15, 0.155]), R = high * 0.095; ctx.beginPath(); ctx.arc(cx, cy, R, 0.5, Math.PI * 2 - 1.2); ctx.strokeStyle = '#d9b45b'; ctx.lineWidth = 4; ctx.stroke();
  const tube = WAY.slice(FILTER).map(P); line(tube, '#d9b45b', phone ? 13 : 18); line(tube, '#2b2413', phone ? 8 : 12);
  const p = wayPoint(fraction), done = [...WAY.slice(FILTER, p.index + 1), [p.x, p.y]].map(P);
  if (p.index >= FILTER) line(done, '#f1d27a', phone ? 7 : 11);
  const names = [[T('filter', 'penyaring'), 0.12, 0.3], [T('first coil', 'lilitan pertama'), 0.33, 0.32], [T('loop', 'lengkung'), 0.49, 0.76], [T('duct', 'saluran'), 0.68, 0.6]]; names.forEach(([t, x, y]) => { const [u, v] = P([x, y]); label(t, u, v, ink, 'center', small); });
  const [x, y] = P([p.x, p.y]); dot(x, y, 9, blue, ink, 3);
  // magnified drop and the amount that flows here
  const top = h * 0.81, size = h * 0.17, mid = w * 0.13; box(w * 0.02, top, w * 0.96, h * 0.18, '#10263c', 8);
  ctx.save(); ctx.beginPath(); ctx.arc(mid, top + size * 0.52, size * 0.47, 0, Math.PI * 2); ctx.fillStyle = r.place === 'blood' ? '#5b2030' : '#2e2a18'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke(); ctx.clip();
  const put = (n, color, radius, seed) => { for (let k = 0; k < n; k++) { const a = 2.4 * (k + seed), d = size * 0.42 * Math.sqrt((k + 0.5 + seed % 1) / Math.max(n, 1)); dot(mid + d * Math.cos(a), top + size * 0.52 + d * Math.sin(a), radius, color); } };
  if (r.place === 'blood') put(5, '#e2566a', 7, 3.1);
  put(Math.min(7, Math.round(r.protein / 14)), '#c59bff', 4.5, 1.7); put(Math.min(30, Math.round(r.glucose * 0.8)), gold, 2.6, 0.4); put(Math.min(30, Math.round(Math.sqrt(r.urea) * 1.4)), mint, 2.2, 5.6);
  ctx.restore();
  const bx = w * 0.27, bw = w * 0.68; box(bx, top + size * 0.62, bw, size * 0.24, '#1c3a57', 5); box(bx, top + size * 0.62, Math.max(2, bw * r.flow / 180), size * 0.24, blue, 5);
  const keys = [[T('protein', 'protein'), '#c59bff'], [T('glucose', 'glukosa'), gold], ['urea', mint]]; keys.forEach(([t, c], i) => { const u = bx + 6 + i * bw / 3; dot(u, top + size * 0.24, 4, c); label(t, u + 9, top + size * 0.24, ink, 'left', small); });
  label(T('fluid per day', 'cairan per hari'), bx, top + size * 0.48, faint, 'left', 12);
}
function jar({ ctx, w, h, line, box, label }, r) {
  const x = w * 0.12, wide = w * 0.32, top = h * 0.1, bottom = h * 0.9, Y = (v) => bottom - (bottom - top) * v / 8, k = (r.solutes - 380) / 220;
  ctx.fillStyle = `rgb(${245 - 20 * k},${226 - 34 * k},${150 - 70 * k})`; ctx.fillRect(x, Y(r.litres), wide, bottom - Y(r.litres)); line([[x, top - 8], [x, bottom], [x + wide, bottom], [x + wide, top - 8]], ink, 3);
  for (let v = 0; v <= 8; v++) { line([[x, Y(v)], [x + (v % 2 ? 7 : 12), Y(v)]], faint, 2); if (v % 2 === 0) label(v + ' L', x - 5, Y(v), faint, 'right', 12); }
  label(T('urine in 24 hours', 'urine dalam 24 jam'), x + wide / 2, h * 0.955, ink, 'center', 13);
  // Test strip for glucose: the pad turns from pale green to brown.
  const u = w * 0.68, v = h * 0.12, colours = ['#a9d8b0', '#93b95c', '#8f8a2e', '#7a5a1e', '#573313'], step = [1, 15, 60, 150, Infinity].findIndex((q) => r.strip < q); box(u, v, w * 0.1, h * 0.72, '#f2f2ea', 4); box(u + w * 0.012, v + h * 0.52, w * 0.076, h * 0.14, colours[step], 3);
  label(T('glucose strip', 'strip glukosa'), u + w * 0.05, h * 0.89, ink, 'center', 13);
  colours.forEach((c, i) => { box(w * 0.83, v + i * h * 0.12, w * 0.08, h * 0.09, c, 3); label(String(i), w * 0.925, v + i * h * 0.12 + h * 0.045, i === step ? gold : faint, 'left', 13); });
}

export function mount(root) {
  const is = (part) => (s) => s.part === part; let now = 0;
  return experiment(root, {
    id: 'nephron-filter',
    fields: [
      choice('part', L('Look at', 'Amati'), { way: L('the way through the kidney', 'perjalanan melalui ginjal'), sugar: L('sugar in blood and urine', 'gula dalam darah dan urine') }),
      { ...choice('person', L('Person', 'Orang'), PERSONS), visible: is('way') },
      { ...range('glucose', L('Glucose in the blood (mmol/L)', 'Glukosa dalam darah (mmol/L)'), 4, 24, 1, 5), format: String, visible: is('sugar') },
    ],
    timeline: { seconds: 18, initial: 0, visible: is('way'), keep: ['person', 'glucose', 'part'], label: L('Way of the fluid', 'Perjalanan cairan') },
    model: (s, f) => { now = f; return s.part === 'way' ? probe(s.person, f) : sugar(s.glucose); },
    draw: (g, s, r) => (s.part === 'way' ? nephron(g, s, r, now) : jar(g, r)),
    describe: (s, r) => (s.part === 'way'
      ? [[T('Probe: ', 'Alat ukur: ') + say(NAMES[r.place]), ink], [T('Fluid: ', 'Cairan: ') + short(r.flow) + T(' L per day', ' L per hari'), blue], [T('Glucose ', 'Glukosa ') + whole(r.glucose) + ' · urea ' + whole(r.urea) + ' mmol/L', gold], ['Protein ' + whole(r.protein) + ' g/L · ' + T('all solutes ', 'semua zat terlarut ') + whole(r.solutes) + ' mOsm/L', mint]]
      : [[T('Urine: ', 'Urine: ') + fmt(r.litres, 1) + T(' L per day', ' L per hari'), blue], [T('Glucose in it: ', 'Glukosa di dalamnya: ') + whole(r.grams) + ' g', gold]]),
    note: (s) => (s.part === 'way'
      ? L('A probe travels with the fluid through one of about a million tubules in each kidney. The amounts are added up for both kidneys and a whole day. The slider and the film take you from the blood through the filter to the urine. mOsm/L counts all dissolved particles; blood has 290.', 'Alat ukur ikut dengan cairan melalui salah satu dari sekitar satu juta saluran di setiap ginjal. Jumlahnya adalah total kedua ginjal selama sehari penuh. Penggeser dan film membawamu dari darah melalui penyaring sampai ke urine. mOsm/L menghitung semua partikel terlarut; darah mengandung 290.')
      : L('Every value stands for one person whose blood has kept this glucose level all day. Before breakfast a healthy person has 4 to 6 mmol/L. The strip is dipped into the urine.', 'Setiap nilai mewakili satu orang yang kadar glukosa darahnya bertahan pada nilai itu sepanjang hari. Sebelum sarapan, orang sehat memiliki 4 sampai 6 mmol/L. Strip dicelupkan ke dalam urine.')),
    lab: {
      title: L('Following the urine to its source', 'Menelusuri asal urine'),
      predict: L('How many litres of fluid do your kidneys filter out of the blood in a day, and how many litres leave as urine?', 'Berapa liter cairan yang disaring ginjalmu dari darah dalam sehari, dan berapa liter yang keluar sebagai urine?'),
      procedure: [
        L('Healthy person who drinks normally: record all six places, from the blood to the urine. Which substance stays behind at the filter?', 'Orang sehat yang minum seperti biasa: catat keenam tempat, dari darah sampai urine. Zat mana yang tertinggal di penyaring?'),
        L('How many litres go back into the blood in the first coil, in the loop and in the duct? What share of the filtered water becomes urine?', 'Berapa liter yang kembali ke darah di lilitan pertama, di lengkung, dan di saluran? Berapa bagian air yang disaring menjadi urine?'),
        L('Record the end of the loop and the urine for a hot day and for much drinking. In which part does the kidney react?', 'Catat ujung lengkung dan urine untuk hari panas dan untuk banyak minum. Di bagian mana ginjal menyesuaikan diri?'),
        L('Sugar in blood and urine: raise the blood glucose from 5 to 20 mmol/L and record at least six values. From which value on does the urine contain glucose? What happens to the amount of urine?', 'Gula dalam darah dan urine: naikkan glukosa darah dari 5 sampai 20 mmol/L dan catat sedikitnya enam nilai. Mulai nilai berapa urine mengandung glukosa? Apa yang terjadi dengan banyaknya urine?'),
        L('Patient X drinks a lot, passes a lot of urine and is afraid of having the sugar disease. Compare X with the person with diabetes and with the healthy one, place by place. What is wrong, and where?', 'Pasien X banyak minum, banyak berkemih, dan takut menderita kencing manis. Bandingkan X dengan penderita diabetes dan dengan orang sehat, tempat demi tempat. Apa yang salah, dan di mana?'),
      ],
      columns: [{ ...column('name', L('Person', 'Orang')), format: String }, { ...column('place', L('Place', 'Tempat')), format: String }, ...[['blood', L('Glucose in blood (mmol/L)', 'Glukosa darah (mmol/L)'), whole], ['flow', L('Fluid (L/day)', 'Cairan (L/hari)'), short], ['glucose', L('Glucose (mmol/L)', 'Glukosa (mmol/L)'), whole], ['grams', L('Glucose (g/day)', 'Glukosa (g/hari)'), whole], ['protein', L('Protein (g/L)', 'Protein (g/L)'), whole], ['urea', L('Urea (mmol/L)', 'Urea (mmol/L)'), whole], ['solutes', L('Solutes (mOsm/L)', 'Zat terlarut (mOsm/L)'), whole]].map(([key, name, show]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) }))],
      graph: { x: 'blood', y: 'grams' },
      measure: (s, r) => (s.part === 'way' ? { name: say(typeof SHORT[s.person] === 'string' ? L('X', 'X') : SHORT[s.person]), place: say(NAMES[r.place]), blood: none, flow: r.flow, glucose: r.glucose, grams: none, protein: r.protein, urea: r.urea, solutes: r.solutes } : { name: none, place: say(NAMES.urine), blood: s.glucose, flow: r.litres, glucose: r.strip, grams: r.grams, protein: 0, urea: none, solutes: r.solutes }),
      conclude: L('Why does the kidney first filter so much and then take almost all of it back? Use the numbers for water and glucose.', 'Mengapa ginjal mula-mula menyaring begitu banyak lalu mengambil hampir semuanya kembali? Gunakan angka untuk air dan glukosa.'),
    },
  });
}
