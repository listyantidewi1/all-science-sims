import { WIDE, HIGH, MEAN, pressure, wind, rising, weather } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, rose, ink, faint } from '../../../lib/experiment.js';

const none = '–', one = (v) => (v < 999.95 ? fmt(v, 1) : '1' + fmt(v - 1000, 1).padStart(5, '0')), whole = (v) => fmt(v, 0), open = (s) => s.part === 'map';
const STORMS = { one: L('storm 1', 'badai 1'), two: L('storm 2', 'badai 2'), three: L('storm 3', 'badai 3') };
const NAMES = [L('north', 'utara'), L('north-east', 'timur laut'), L('east', 'timur'), L('south-east', 'tenggara'), L('south', 'selatan'), L('south-west', 'barat daya'), L('west', 'barat'), L('north-west', 'barat laut')];
const side = (from) => { const v = NAMES[Math.round(from / 45) % 8]; return T(v.en, v.id); };
const place = (w, h) => { const size = Math.min((w - 12) / WIDE, (h - 12) / HIGH), x = (w - WIDE * size) / 2, low = (h + HIGH * size) / 2; return { size, x, low, X: (u) => x + u * size, Y: (v) => low - v * size }; };
// Marching squares: the pieces of a line of equal pressure in one cell (a top, b right, c bottom, d left).
const PIECES = ['', 'dc', 'cb', 'db', 'ab', 'adcb', 'ac', 'ad', 'ad', 'ac', 'abdc', 'ab', 'db', 'cb', 'dc', ''];
function isobars(ctx, map, { X, Y }, label) {
  const nx = 60, ny = 40, du = WIDE / nx, dv = HIGH / ny, p = Array.from({ length: ny + 1 }, (_, j) => Array.from({ length: nx + 1 }, (_, i) => pressure(map, i * du, HIGH - j * dv)));
  for (let level = 980; level <= 1040; level += 2) {
    const names = []; ctx.strokeStyle = level < MEAN ? 'rgba(109,218,255,0.75)' : 'rgba(255,147,165,0.75)'; ctx.lineWidth = level % 4 ? 0.8 : 1.6; ctx.beginPath();
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const [tl, tr, br, bl] = [p[j][i], p[j][i + 1], p[j + 1][i + 1], p[j + 1][i]], cut = (a, b) => (level - a) / (b - a), u = i * du, v = HIGH - j * dv;
      const at = { a: () => [u + cut(tl, tr) * du, v], b: () => [u + du, v - cut(tr, br) * dv], c: () => [u + cut(bl, br) * du, v - dv], d: () => [u, v - cut(tl, bl) * dv] }, piece = PIECES[(tl > level) * 8 + (tr > level) * 4 + (br > level) * 2 + (bl > level) * 1];
      for (let k = 0; k < piece.length; k += 2) { const [a, b] = [at[piece[k]](), at[piece[k + 1]]()]; ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(b[0]), Y(b[1])); if (level % 4 === 0) names.push(a); }
    }
    ctx.stroke(); const top = names.sort((a, b) => b[1] - a[1])[0]; if (top && top[1] < HIGH - 20) label(String(level), X(top[0]), Y(top[1]), ink, 'center', 11);
  }
}
function draw({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const q = place(w, h), { X, Y, size } = q; ctx.save(); ctx.beginPath(); ctx.rect(q.x, Y(HIGH), WIDE * size, HIGH * size); ctx.fillStyle = '#16364a'; ctx.fill(); ctx.clip();
  if (open(s)) {
    for (let y = 12.5; y < HIGH; y += 25) for (let x = 12.5; x < WIDE; x += 25) { const up = rising(r.map, x, y); if (up > 8 && pressure(r.map, x, y) < MEAN) { ctx.fillStyle = `rgba(214,224,236,${Math.min(0.5, up / 110)})`; ctx.fillRect(X(x - 12.5), Y(y + 12.5), 25 * size + 0.6, 25 * size + 0.6); } }
    isobars(ctx, r.map, q, label);
    for (let y = 100; y < HIGH; y += 133) for (let x = 75; x < WIDE; x += 135) { const a = wind(r.map, x, y), k = 0.9 * size; if (a.speed > 6) arrow(X(x) - a.u * k / 2, Y(y) + a.v * k / 2, X(x) + a.u * k / 2, Y(y) - a.v * k / 2, 'rgba(255,212,121,0.8)', 1.6); }
    r.map.centres.forEach((c) => { if (c.by) label(c.by > 0 ? 'H' : 'L', X(c.x), Y(c.y), c.by > 0 ? rose : '#0d3557', 'center', 26); });
  } else for (let x = 0; x <= WIDE; x += 100) { line([[X(x), Y(0)], [X(x), Y(HIGH)]], 'rgba(142,168,198,0.18)', 1); if (x <= HIGH) line([[X(0), Y(x)], [X(WIDE), Y(x)]], 'rgba(142,168,198,0.18)', 1); }
  const x = X(s.x), y = Y(s.y), k = r.speed ? 46 / Math.max(30, r.speed) * Math.min(1, w / 460) : 0;
  if (r.speed >= 1) arrow(x, y, x + r.u * k, y - r.v * k, gold, 4); dot(x, y, 8, ink, '#16364a', 3); dot(x, y, 3, '#16364a');
  box(q.x + 6, q.low - 26, 200 * size + 12, 20, 'rgba(9,19,33,0.75)', 4); line([[q.x + 12, q.low - 11], [q.x + 12 + 200 * size, q.low - 11]], ink, 2); label('200 km', q.x + 12 + 100 * size, q.low - 19, ink, 'center', 11);
  label(T('N', 'U'), q.x + WIDE * size - 14, Y(HIGH) + 34, ink, 'center', 13); arrow(q.x + WIDE * size - 14, Y(HIGH) + 26, q.x + WIDE * size - 14, Y(HIGH) + 8, ink, 2);
  ctx.restore();
}

export function mount(root) {
  return experiment(root, {
    id: 'air-pressure-weather',
    fields: [
      choice('part', L('Map', 'Peta'), { map: L('a high and a low with isobars', 'pusat tinggi dan rendah dengan isobar'), hidden: L('a hidden storm', 'badai tersembunyi') }),
      { ...choice('storm', L('Storm', 'Badai'), STORMS), visible: (s) => !open(s) },
      { ...range('high', L('High: hPa above 1013', 'Pusat tinggi: hPa di atas 1013'), 0, 20, 1, 10), format: String, visible: open },
      { ...range('low', L('Low: hPa below 1013', 'Pusat rendah: hPa di bawah 1013'), 0, 20, 1, 10), format: String, visible: open },
      { ...range('gap', L('Distance between the centres (km)', 'Jarak antara kedua pusat (km)'), 500, 1200, 50, 900), format: String, visible: open },
      { ...range('lat', L('Latitude (° north; minus = south)', 'Lintang (° utara; minus = selatan)'), -60, 60, 5, 0), format: String, visible: open },
      { ...range('x', L('Ship: km from the left edge', 'Kapal: km dari tepi kiri'), 0, WIDE, 10, 750), format: String },
      { ...range('y', L('Ship: km from the lower edge', 'Kapal: km dari tepi bawah'), 0, HIGH, 10, 500), format: String },
    ],
    model: weather,
    draw,
    drag: { handle: (s, r, w, h) => ({ x: place(w, h).X(s.x), y: place(w, h).Y(s.y), label: T('Ship with barometer', 'Kapal dengan barometer') }), move: (x, y, s, w, h) => { const q = place(w, h); return { x: (x - q.x) / q.size, y: (q.low - y) / q.size }; } },
    describe: (s, r) => [[T('Barometer on the ship: ', 'Barometer di kapal: ') + one(r.p) + ' hPa', ink], [r.speed < 1 ? T('Wind: none', 'Angin: tidak ada') : T('Wind: ', 'Angin: ') + whole(r.speed) + T(' km/h from the ', ' km/jam dari ') + side(r.from) + ' (' + whole(r.from) + '°)', gold]],
    note: (s) => (open(s) ? L('Isobars every 2 hPa. Yellow arrows show the wind near the ground. White patches: near the low, air flows together and must rise. Drag the ship.', 'Isobar tiap 2 hPa. Panah kuning menunjukkan angin di dekat permukaan. Bercak putih: di dekat pusat rendah, udara berkumpul dan harus naik. Geser kapalnya.')
      : L('Somewhere on this map is one low. You have only a ship with a barometer and a wind vane. Try to find the centre with as few records as possible.', 'Di suatu tempat di peta ini ada satu pusat tekanan rendah. Kamu hanya punya kapal dengan barometer dan penunjuk arah angin. Coba temukan pusatnya dengan catatan sesedikit mungkin.')),
    lab: {
      title: L('Reading the wind', 'Membaca angin'),
      predict: L('Air is pushed from high to low pressure. Will the wind blow straight into the low everywhere on Earth?', 'Udara didorong dari tekanan tinggi ke rendah. Apakah angin bertiup lurus ke pusat rendah di mana pun di Bumi?'),
      procedure: [
        L('Latitude 0, ship in the middle: record distances of 1200, 1000, 800 and 600 km between the centres. How do isobars and wind change?', 'Lintang 0, kapal di tengah: catat jarak 1200, 1000, 800, dan 600 km antara kedua pusat. Bagaimana isobar dan anginnya berubah?'),
        L('Distance 900 km: change latitude to 15, 30 and 60, then to −30. Record the direction of the wind. What does the turning Earth do?', 'Jarak 900 km: ubah lintang ke 15, 30, dan 60, lalu ke −30. Catat arah anginnya. Apa yang dilakukan Bumi yang berputar?'),
        L('High 0, latitude 30: sail around the low and sketch the wind on all four sides. Do the same around a high.', 'Pusat tinggi 0, lintang 30: berlayarlah mengelilingi pusat rendah dan buat sketsa angin di keempat sisinya. Lakukan hal yang sama di sekitar pusat tinggi.'),
        L('Where are the white patches, and why there?', 'Di mana bercak putihnya, dan mengapa di sana?'),
        L('Hidden storms 1 and 2: find the centre and its pressure. How many records did you need? Which one is south of the equator?', 'Badai tersembunyi 1 dan 2: temukan pusatnya dan tekanannya. Berapa catatan yang kamu perlukan? Yang mana di selatan khatulistiwa?'),
        L('Storm 3: what is different about the wind, and where on Earth could it be?', 'Badai 3: apa yang berbeda pada anginnya, dan di mana di Bumi badai itu mungkin berada?'),
      ],
      columns: [['map', L('Map', 'Peta')], ['gap', L('Between the centres (km)', 'Antara kedua pusat (km)')], ['lat', L('Latitude (°)', 'Lintang (°)')], ['x', L('Ship: from left (km)', 'Kapal: dari kiri (km)')], ['y', L('Ship: from below (km)', 'Kapal: dari bawah (km)')], ['p', L('Pressure (hPa)', 'Tekanan (hPa)'), one], ['speed', L('Wind (km/h)', 'Angin (km/jam)'), whole], ['from', L('Wind from', 'Angin dari')]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'gap', y: 'speed' },
      measure: (s, r) => ({ map: open(s) ? `H +${s.high}, L −${s.low}` : T(STORMS[s.storm].en, STORMS[s.storm].id), gap: open(s) ? s.gap : none, lat: open(s) ? s.lat : '?', x: s.x, y: s.y, p: r.p, speed: r.speed, from: r.speed < 1 ? none : side(r.from) + ' (' + whole(r.from) + '°)' }),
      conclude: L('Write a rule for a captain: how can the wind alone show where the low is, in the north and in the south?', 'Tulis aturan untuk nakhoda: bagaimana angin saja bisa menunjukkan letak pusat rendah, di utara dan di selatan?'),
    },
  });
}
