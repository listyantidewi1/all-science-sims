import { expansion, ROOM, STRIP, SWITCH, HOLE } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const ZOOM = 100; // the rail's growth and gap, and the change of ball and ring, are drawn this many times larger
const METAL = { steel: ['Steel', 'Baja', '#9fb2c8'], aluminium: ['Aluminium', 'Aluminium', '#d5dee9'], brass: ['Brass', 'Kuningan', '#e0b030'], copper: ['Copper', 'Tembaga', '#e58550'], glass: ['Glass', 'Kaca', '#8fd8f5'], invar: ['Invar (iron and nickel)', 'Invar (besi dan nikel)', '#a5a5ad'], unknown: ['Unknown metal', 'Logam tak dikenal', '#b79ad8'] };
const heat = (temp) => temp >= ROOM ? `rgba(255,70,40,${Math.min(0.6, (temp - ROOM) / 460)})` : 'rgba(80,150,255,.35)';

function rail({ ctx, w, h, line, box, label }, s, r) {
  const x0 = 26, y = h * 0.55, high = h * 0.075, px = Math.min((w - 60) / (s.length + s.gap / 1000 * ZOOM), (w - 60) / 12), end = x0 + s.length * px, stop = end + s.gap / 1000 * ZOOM * px, tip = Math.min(stop, end + r.growth / 1000 * ZOOM * px);
  box(4, y + high, w - 8, 10, '#33465c', 2);
  for (let i = 0; i <= 8; i++) box(x0 - 8 + i * (stop - x0) / 8, y + high, 16, 22, '#5e4128', 2);
  for (const x of [x0 - 16, stop]) box(x, y - high * 1.6, 16, high * 2.6, '#6f8399', 2);
  const shape = (color) => {
    ctx.strokeStyle = color; ctx.lineWidth = high; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x0, y + high / 2);
    if (r.excess > 0.05) ctx.quadraticCurveTo((x0 + stop) / 2, y + high / 2 - Math.min(h * 0.4, 20 + r.excess * 4), stop, y + high / 2); else ctx.lineTo(tip, y + high / 2);
    ctx.stroke(); ctx.lineCap = 'round';
  };
  shape(METAL[s.material][2]); shape(heat(s.temp));
  line([[end, y - high * 1.9], [end, y + high]], gold, 2, [4, 4]);
  label(T('end at 20 °C', 'ujung pada 20 °C'), Math.min(end, w - 58), y - high * 1.9 - 12, gold, 'center', 14);
  label(fmt(s.length, 1) + ' m', (x0 + end) / 2, y + high + 40, ink, 'center', 15);
  label(T('changes of length drawn 100 times larger', 'perubahan panjang digambar 100 kali lebih besar'), w / 2, y + high + 66, faint, 'center', 13);
}

function ringAndBall({ ctx, w, h, line, dot, box, label }, s, r) {
  const cx = w * 0.5, y = h * 0.62, R = Math.min(w, h) * 0.13, hole = R * (1 + (r.hole / HOLE - 1) * ZOOM), ball = R * (1 + (r.ball / HOLE - 1) * ZOOM), thick = 12;
  box(cx - 5, y + hole * 0.35, 10, h * 0.24, '#5d7088', 2); box(cx - 50, h * 0.9, 100, 8, '#5d7088', 3);
  const half = (from) => { ctx.beginPath(); ctx.ellipse(cx, y, hole + thick / 2, (hole + thick / 2) * 0.35, 0, from, from + Math.PI); ctx.strokeStyle = METAL.steel[2]; ctx.lineWidth = thick; ctx.stroke(); if (s.ring === 'hot') { ctx.strokeStyle = heat(s.temp); ctx.stroke(); } };
  half(Math.PI);
  const at = r.event ? y - Math.sqrt(Math.max(0, ball * ball - hole * hole)) - ball * 0.25 : y + ball * 0.55;
  line([[cx, h * 0.12], [cx, at - ball]], faint, 2);
  dot(cx, at, ball, METAL[s.material][2]); dot(cx, at, ball, heat(s.temp));
  half(0);
  label(T('ball', 'bola') + ': 30.00 mm'.replace('.', T('.', ',')), 14, h * 0.17, ink, 'left', 14); label(T('hole', 'lubang') + ': 30.02 mm'.replace('.', T('.', ',')), 14, h * 0.17 + 22, ink, 'left', 14); label(T('both at 20 °C', 'keduanya pada 20 °C'), 14, h * 0.17 + 44, faint, 'left', 14);
}

function strip({ ctx, w, h, line, box, label }, s, r) {
  const px = (w - 96) / STRIP, x0 = 34, y0 = h * 0.62, thick = 7;
  const at = (q, off) => { const a = q * r.bend, x = Math.abs(r.bend) < 1e-9 ? q : Math.sin(a) / r.bend, up = Math.abs(r.bend) < 1e-9 ? 0 : (1 - Math.cos(a)) / r.bend; return [x0 + x * px - off * Math.sin(a), y0 - up * px - off * Math.cos(a)]; };
  box(8, y0 - 34, 26, 68, '#6f8399', 3);
  const tip = at(STRIP, 0), sx = x0 + STRIP * px + 14;
  for (const [off, color] of [[thick / 2, METAL.steel[2]], [-thick / 2, METAL.brass[2]]]) for (const paint of [color, heat(s.temp)]) { ctx.lineCap = 'butt'; line(Array.from({ length: 41 }, (_, i) => at(STRIP * i / 40, off)), paint, thick); }
  ctx.lineCap = 'round';
  label(T('steel', 'baja'), x0 + 34 * px, y0 - 40, METAL.steel[2], 'center', 15); label(T('brass', 'kuningan'), x0 + 34 * px, y0 + 32, METAL.brass[2], 'center', 15);
  // Scale beside the tip, in mm, true to size.
  for (let mm = -2; mm <= 10; mm++) { const y = y0 - mm * px; line([[sx, y], [sx + (mm % 2 ? 6 : 11), y]], ink, 1.5); if (mm % 8 === 0) label(String(mm).replace('-', '−'), sx + 16, y, ink, 'left', 13); }
  label('mm', sx + 8, y0 - 10 * px - 12, ink, 'center', 13); line([[tip[0], tip[1]], [sx - 2, tip[1]]], rose, 1.5, [3, 3]);
  const by = y0 - SWITCH * px - thick; box(x0 + STRIP * px - 30, Math.min(by, tip[1] - thick) - 7, 22, 7, r.event ? rose : mint, 2); box(x0 + STRIP * px - 23, h * 0.2, 8, Math.min(by, tip[1] - thick) - 7 - h * 0.2, '#6f8399', 2);
  label(T('switch', 'sakelar'), x0 + STRIP * px - 32, h * 0.23, faint, 'right', 14);
}

export function mount(root) {
  const seen = (s, r) => s.scene === 'rail' ? (r.event ? T('gap closed', 'celah tertutup') : T('gap open', 'celah terbuka')) : s.scene === 'ring' ? (r.event ? T('stuck', 'tersangkut') : T('falls through', 'lolos')) : r.event ? T('heater off', 'pemanas mati') : T('heater on', 'pemanas hidup');
  const only = (scene) => ({ visible: (s) => s.scene === scene });
  return experiment(root, {
    id: 'thermal-expansion', model: expansion,
    draw(g, s, r) { ({ rail, ring: ringAndBall, bimetal: strip })[s.scene](g, s, r); g.label(fmt(s.temp, 0) + ' °C', g.w - 14, 24, s.temp >= ROOM ? rose : blue, 'right', 20); },
    fields: [
      { ...choice('scene', L('Experiment', 'Percobaan'), { rail: L('Rail with a gap', 'Rel dengan celah'), ring: L('Ball and ring', 'Bola dan cincin'), bimetal: L('Strip of two metals', 'Keping dua logam') }), paramKey: 'scene' },
      { ...choice('material', L('Material', 'Bahan'), Object.fromEntries(Object.entries(METAL).map(([k, [en, id]]) => [k, L(en, id)]))), paramKey: 'material', visible: (s) => s.scene !== 'bimetal' },
      { ...range('temp', L('Temperature (°C)', 'Suhu (°C)'), 0, 300, 1, 20, '°C'), paramKey: 'temp' },
      { ...range('length', L('Length of the rail at 20 °C (m)', 'Panjang rel pada 20 °C (m)'), 1, 30, 0.5, 10, 'm'), paramKey: 'length', ...only('rail') },
      { ...range('gap', L('Gap at 20 °C (mm)', 'Celah pada 20 °C (mm)'), 0, 60, 1, 20, 'mm'), paramKey: 'gap', ...only('rail') },
      { ...choice('ring', L('The steel ring', 'Cincin baja'), { cold: L('stays at 20 °C', 'tetap 20 °C'), hot: L('is heated with the ball', 'dipanaskan bersama bola') }), paramKey: 'ring', ...only('ring') },
    ],
    describe: (s, r) => s.scene === 'rail'
      ? [[T('Gap now', 'Celah sekarang') + ': ' + fmt(r.left, 1) + ' mm', gold], ...(r.event ? [[T('The rail pushes against the stop.', 'Rel mendorong penahannya.'), rose]] : [])]
      : s.scene === 'ring' ? [[T('The ball', 'Bola') + ': ' + seen(s, r), r.event ? rose : mint]]
        : [[T('Height of the tip', 'Ketinggian ujung keping') + ': ' + fmt(r.tip, 1).replace('-', '−') + ' mm', gold], [T('Switch', 'Sakelar') + ': ' + seen(s, r), r.event ? rose : mint]],
    note: (s) => s.scene === 'rail' ? L('The rail lies in a long oven. The gap is measured in millimetres between the rail and the stop.', 'Rel berada di dalam oven panjang. Celah diukur dalam milimeter antara rel dan penahannya.')
      : s.scene === 'ring' ? L('The changes of ball and ring are drawn 100 times larger. In the real experiment you could not see them.', 'Perubahan bola dan cincin digambar 100 kali lebih besar. Pada percobaan sungguhan kamu tidak bisa melihatnya.')
        : L('The strip is 100 mm long and 2 mm thick. Its bend is drawn to scale, its thickness is not. The switch turns the heater off when the tip has risen 4 mm.', 'Keping ini panjangnya 100 mm dan tebalnya 2 mm. Lengkungannya digambar sesuai skala, tebalnya tidak. Sakelar mematikan pemanas saat ujungnya naik 4 mm.'),
    lab: {
      title: L('Hot metal', 'Logam panas'),
      predict: L('You heat a steel rail of 10 m by 100 °C. How much longer will it get: about 0.1 mm, 1 cm or 10 cm? What changes if the rail is twice as long?', 'Kamu memanaskan rel baja 10 m sebesar 100 °C. Berapa pertambahan panjangnya: sekitar 0,1 mm, 1 cm, atau 10 cm? Apa yang berubah jika relnya dua kali lebih panjang?'),
      procedure: [
        L('Rail, steel, 10 m, gap 60 mm. Record at 20, 70, 120 and 220 °C. The growth is the gap at 20 °C minus the gap now.', 'Rel, baja, 10 m, celah 60 mm. Catat pada 20, 70, 120, dan 220 °C. Pertambahan panjang adalah celah pada 20 °C dikurangi celah sekarang.'),
        L('Stay at 120 °C and record for 5 m and 20 m.', 'Tetap pada 120 °C dan catat untuk 5 m dan 20 m.'),
        L('Work out how many millimetres one metre of steel grows for each 100 °C. Then do the same for the unknown metal and find out what it is.', 'Hitung berapa milimeter pertambahan satu meter baja untuk setiap 100 °C. Lalu lakukan hal yang sama untuk logam tak dikenal dan cari tahu logam apa itu.'),
        L('Ball and ring, steel ball. Find the lowest temperature at which it gets stuck, and record. Then heat the ring too. Say first what will happen.', 'Bola dan cincin, bola baja. Cari suhu terendah saat bola tersangkut, lalu catat. Kemudian panaskan juga cincinnya. Katakan dahulu apa yang akan terjadi.'),
        L('Strip of two metals. Find the temperature at which the heater goes off, and record. Then cool the strip to 0 °C.', 'Keping dua logam. Cari suhu saat pemanas mati, lalu catat. Kemudian dinginkan keping sampai 0 °C.'),
      ],
      columns: [
        { ...column('scene', L('Experiment', 'Percobaan')), format: String }, { ...column('material', L('Material', 'Bahan')), format: String }, column('temp', L('Temperature (°C)', 'Suhu (°C)'), 0), column('length', L('Length (m)', 'Panjang (m)'), 1), column('gap', L('Gap at 20 °C (mm)', 'Celah pada 20 °C (mm)'), 0),
        column('reading', L('Gap or tip now (mm)', 'Celah atau ujung sekarang (mm)'), 1), { ...column('seen', L('Seen', 'Teramati')), format: String },
      ],
      graph: { x: 'temp', y: 'reading' },
      measure: (s, r) => ({
        scene: { rail: T('rail', 'rel'), ring: s.ring === 'hot' ? T('ball, hot ring', 'bola, cincin panas') : T('ball, cold ring', 'bola, cincin dingin'), bimetal: T('strip', 'keping') }[s.scene],
        material: s.scene === 'bimetal' ? T('steel and brass', 'baja dan kuningan') : T(...METAL[s.material]).toLowerCase(), temp: s.temp,
        length: s.scene === 'rail' ? s.length : '–', gap: s.scene === 'rail' ? s.gap : '–', reading: s.scene === 'rail' ? r.left : s.scene === 'ring' ? '–' : r.tip, seen: seen(s, r),
      }),
      conclude: L('Which three things decide how much a rail grows? Why does a hole get larger, not smaller, when the ring is heated?', 'Tiga hal apa yang menentukan pertambahan panjang rel? Mengapa lubang membesar, bukan mengecil, saat cincinnya dipanaskan?'),
    },
  });
}
