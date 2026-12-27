import { P, S, WIDE, HIGH, SECONDS, STATIONS, quake, shake } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const none = '–', one = (v) => fmt(v, 1), own = (s) => s.quake === 'own', NAMES = { a: 'A', b: 'B', c: 'C' };
const QUAKES = { own: L('one that you place', 'yang kamu letakkan'), one: L('mystery quake 1', 'gempa misteri 1'), two: L('mystery quake 2', 'gempa misteri 2'), three: L('mystery quake 3', 'gempa misteri 3') };
// Map and seismograms stand side by side on a wide screen and below each other on a phone.
function places(w, h) {
  const wide = w > 560, size = wide ? Math.min((w * 0.53 - 30) / WIDE, (h - 50) / HIGH) : Math.min((w - 34) / WIDE, (h * 0.55 - 26) / HIGH);
  const map = { x: wide ? 28 : (w - WIDE * size) / 2 + 9, y: wide ? (h - HIGH * size) / 2 - 6 : 9, size }, low = map.y + HIGH * size;
  return { map, low, X: (x) => map.x + x * size, Y: (y) => low - y * size, trace: wide ? { left: w * 0.56, right: w - 10, top: 16, low: h - 34 } : { left: 24, right: w - 8, top: low + 22, low: h - 34 } };
}
const time = (trace, t) => trace.left + (trace.right - trace.left) * t / SECONDS;
function draw({ ctx, w, h, line, dot, label }, s, r) {
  const { map, low, X, Y, trace } = places(w, h), color = { a: gold, b: mint, c: '#c7a6ff' };
  ctx.save(); ctx.beginPath(); ctx.rect(map.x, map.y, WIDE * map.size, HIGH * map.size); ctx.fillStyle = '#17324a'; ctx.fill(); ctx.clip();
  for (let x = 0; x <= WIDE; x += 20) line([[X(x), Y(0)], [X(x), Y(HIGH)]], grid, 1); for (let y = 0; y <= HIGH; y += 20) line([[X(0), Y(y)], [X(WIDE), Y(y)]], grid, 1);
  if (r.own) for (const [speed, c] of [[P, blue], [S, rose]]) { const path = speed * r.now; if (path > r.depth) dot(X(r.x), Y(r.y), Math.sqrt(path ** 2 - r.depth ** 2) * map.size, null, c, 3); }
  for (const k of ['a', 'b', 'c']) if (s[k]) dot(X(STATIONS[k][0]), Y(STATIONS[k][1]), s[k] * map.size, null, color[k], 2);
  ctx.restore();
  for (const [k, [x, y]] of Object.entries(STATIONS)) { ctx.beginPath(); ctx.moveTo(X(x), Y(y) - 7); ctx.lineTo(X(x) + 7, Y(y) + 6); ctx.lineTo(X(x) - 7, Y(y) + 6); ctx.fillStyle = color[k]; ctx.fill(); label(NAMES[k], X(x) + 14, Y(y) - 2, color[k], 'center', 14); }
  if (r.own) { dot(X(r.x), Y(r.y), 6, rose, ink, 2); }
  for (let x = 0; x <= WIDE; x += 40) label(String(x), X(x), low + 9, faint, 'center', 11); for (let y = 40; y <= HIGH; y += 40) label(String(y), map.x - 4, Y(y), faint, 'right', 11);
  label('km', map.x - 4, Y(0) - 6, faint, 'right', 11);
  const tall = (trace.low - trace.top) / 3;
  for (let t = 0; t <= SECONDS; t += 1) line([[time(trace, t), trace.low], [time(trace, t), trace.low + (t % 5 ? 3 : 7)]], faint, 1);
  for (let t = 0; t <= SECONDS; t += 5) line([[time(trace, t), trace.top], [time(trace, t), trace.low]], t % 10 ? 'rgba(41,65,94,0.5)' : grid, 1);
  for (let t = 0; t <= SECONDS; t += 10) label(String(t), time(trace, t), trace.low + 15, faint, 'center', 11);
  label(T('clock (s)', 'jam (s)'), trace.right, trace.low + 27, faint, 'right', 11);
  Object.keys(STATIONS).forEach((k, i) => {
    const middle = trace.top + tall * (i + 0.5), points = [], chosen = s.station === k;
    for (let t = 0; t <= r.now + 1e-9; t += 0.1) points.push([time(trace, t), middle - shake(r.arrivals[k], t) * tall * 0.44]);
    if (chosen) { ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(trace.left, trace.top + tall * i, trace.right - trace.left, tall); }
    if (points.length > 1) line(points, color[k], chosen ? 1.8 : 1.2); label(NAMES[k], trace.left - 11, middle, color[k], 'center', 14);
    if (chosen) for (const [t, c, name] of [[s.tp, blue, 'P'], [s.ts, rose, 'S']]) { line([[time(trace, t), trace.top + tall * i], [time(trace, t), trace.top + tall * (i + 1)]], c, 2); label(name, time(trace, t) + (name === 'P' ? -7 : 8), trace.top + tall * i + 8, c, 'center', 12); }
  });
}
const mark = (key) => ({
  sideways: true,
  handle: (s, r, w, h) => { const { trace } = places(w, h), i = 'abc'.indexOf(s.station); return { x: time(trace, s[key]), y: trace.top + (trace.low - trace.top) * (i + (key === 'tp' ? 0.3 : 0.75)) / 3, label: key === 'tp' ? T('P mark', 'Tanda P') : T('S mark', 'Tanda S') }; },
  move: (x, y, s, w, h) => { const { trace } = places(w, h); return { [key]: (x - trace.left) / (trace.right - trace.left) * SECONDS }; },
});
const circle = (k) => ({ ...range(k, L(`Circle around ${NAMES[k]}: radius (km)`, `Lingkaran di sekitar ${NAMES[k]}: jari-jari (km)`), 0, 220, 1, 0), format: String, visible: (s) => s.station === k });

export function mount(root) {
  return experiment(root, {
    id: 'earthquake-waves',
    fields: [
      choice('quake', L('Earthquake', 'Gempa'), QUAKES),
      { ...range('x', L('Quake: km from the left edge', 'Gempa: km dari tepi kiri'), 20, 220, 1, 90), format: String, visible: own },
      { ...range('y', L('Quake: km from the lower edge', 'Gempa: km dari tepi bawah'), 20, 140, 1, 60), format: String, visible: own },
      { ...range('depth', L('Depth of the quake (km)', 'Kedalaman gempa (km)'), 0, 60, 5, 0), format: String, visible: own },
      choice('station', L('Station', 'Stasiun'), { a: L('A', 'A'), b: L('B', 'B'), c: L('C', 'C') }),
      { ...range('tp', L('P mark (s)', 'Tanda P (s)'), 0, SECONDS, 0.2, 3), format: one },
      { ...range('ts', L('S mark (s)', 'Tanda S (s)'), 0, SECONDS, 0.2, 6), format: one },
      circle('a'), circle('b'), circle('c'),
    ],
    timeline: { seconds: 20, initial: 100, keep: ['quake', 'x', 'y', 'depth', 'station', 'tp', 'ts', 'a', 'b', 'c'], label: L('Time', 'Waktu') },
    limit: (s, key) => (s.ts >= s.tp ? {} : key === 'tp' ? { ts: s.tp } : { tp: s.ts }),
    model: quake,
    draw,
    drag: [
      { handle: (s, r, w, h) => (own(s) ? { x: places(w, h).X(s.x), y: places(w, h).Y(s.y), label: T('Earthquake', 'Gempa') } : {}), move: (x, y, s, w, h) => { const { map, low } = places(w, h); return { x: (x - map.x) / map.size, y: (low - y) / map.size }; } },
      mark('tp'), mark('ts'),
    ],
    describe: (s, r) => [[T('Clock: ', 'Jam: ') + one(r.now) + ' s', ink], [T('Station ', 'Stasiun ') + NAMES[s.station] + ': ' + T('P mark ', 'tanda P ') + one(s.tp) + ' s, ' + T('S mark ', 'tanda S ') + one(s.ts) + ' s', blue]],
    note: (s) => (own(s) ? L('The clock starts with the quake. Blue ring: P wave. Red ring: S wave. Drag the red dot on the map and put the two marks where the shaking of the chosen station begins and where it suddenly grows.', 'Jam mulai berjalan saat gempa terjadi. Lingkaran biru: gelombang P. Lingkaran merah: gelombang S. Geser titik merah di peta dan letakkan kedua tanda di tempat getaran stasiun pilihanmu mulai dan di tempat getarannya tiba-tiba membesar.')
      : L('Only the three seismograms are known. The clock was already running when the quake began. Set a circle around each station.', 'Hanya ketiga seismogram yang diketahui. Jam sudah berjalan ketika gempa dimulai. Atur satu lingkaran di sekitar setiap stasiun.')),
    lab: {
      title: L('Where was the earthquake?', 'Di mana gempanya?'),
      predict: L('Thunder comes after lightning. What will change on the seismogram if the quake is twice as far away?', 'Guntur datang setelah kilat. Apa yang berubah pada seismogram jika gempanya dua kali lebih jauh?'),
      procedure: [
        L('Your own quake, depth 0: put the P and S marks for station A and record. Do this for five places at different distances.', 'Gempamu sendiri, kedalaman 0: pasang tanda P dan S untuk stasiun A lalu catat. Lakukan untuk lima tempat dengan jarak berbeda.'),
        L('Look at the graph. How many kilometres belong to each second between P and S? Work out both speeds as well.', 'Lihat grafiknya. Berapa kilometer untuk setiap sekon di antara P dan S? Hitung juga kedua kecepatannya.'),
        L('Mystery quakes 1 and 2: record A, B and C. Turn each time difference into a distance and set the three circles. Read the place from the map.', 'Gempa misteri 1 dan 2: catat A, B, dan C. Ubah setiap selisih waktu menjadi jarak dan atur ketiga lingkaran. Baca tempatnya di peta.'),
        L('When did mystery quake 1 begin on the clock?', 'Pada pukul berapa di jam itu gempa misteri 1 dimulai?'),
        L('Put your own quake right below station A and record depths of 0, 30 and 60 km. What does the time difference really measure?', 'Letakkan gempamu tepat di bawah stasiun A dan catat kedalaman 0, 30, dan 60 km. Apa yang sebenarnya diukur oleh selisih waktu itu?'),
        L('Mystery quake 3: do the circles meet in one point? What does that tell you?', 'Gempa misteri 3: apakah lingkarannya bertemu di satu titik? Apa artinya?'),
      ],
      columns: [['quake', L('Quake', 'Gempa')], ['station', L('Station', 'Stasiun')], ['depth', L('Depth (km)', 'Kedalaman (km)')], ['map', L('Distance on the map (km)', 'Jarak di peta (km)'), (v) => fmt(v, 0)], ['tp', L('P (s)', 'P (s)'), one], ['ts', L('S (s)', 'S (s)'), one], ['gap', L('S − P (s)', 'S − P (s)'), one], ['circle', L('Circle (km)', 'Lingkaran (km)')]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'gap', y: 'map' },
      measure: (s, r) => ({ quake: own(s) ? T('own', 'sendiri') : { one: 1, two: 2, three: 3 }[s.quake], station: NAMES[s.station], depth: own(s) ? s.depth : '?', map: own(s) ? r.at.map : '?', tp: s.tp, ts: s.ts, gap: r.gap, circle: s[s.station] || none }),
      conclude: L('Explain to a friend how three seismograms are enough to find a place nobody has seen. Which of your numbers is the least certain?', 'Jelaskan kepada teman bagaimana tiga seismogram cukup untuk menemukan tempat yang tidak dilihat siapa pun. Angkamu yang mana yang paling tidak pasti?'),
    },
  });
}
