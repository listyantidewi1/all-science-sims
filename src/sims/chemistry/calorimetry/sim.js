import { mix, SECONDS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, rose, ink, faint, grid } from '../../../lib/experiment.js';

const SAMPLE = { water: L('Hot water', 'Air panas'), aluminium: L('Aluminium', 'Aluminium'), iron: L('Iron', 'Besi'), copper: L('Copper', 'Tembaga'), lead: L('Lead', 'Timbal'), x: L('Unknown metal X', 'Logam X yang belum dikenal'), oil: L('Hot cooking oil', 'Minyak goreng panas') };
const DENSE = { aluminium: 2.7, iron: 7.9, copper: 8.96, lead: 11.3, x: 7.3 }, FACE = { aluminium: [203, 213, 225], iron: [122, 136, 155], copper: [201, 119, 66], lead: [104, 116, 139], x: [167, 139, 250] };

function draw({ w, h, ctx, line, dot, box, label }, s, r) {
  const l = w * 0.3, e = w * 0.66, b = h * 0.5, started = r.time > 0, more = started && r.liquid ? s.m1 : 0, level = b - h * (0.09 + 0.24 * (s.m2 + more) / 600), glow = (temp) => Math.max(0, Math.min(1, temp / 100));
  const water = (temp) => `rgba(${Math.round(56 + 170 * glow(temp))},${Math.round(150 - 40 * glow(temp))},${Math.round(240 - 110 * glow(temp))},.5)`;
  if (s.cup === 'foam') line([[l - 7, h * 0.1], [l - 7, b + 7], [e + 7, b + 7], [e + 7, h * 0.1]], '#e8edf3', 11); else line([[l - 2, h * 0.1], [l - 2, b + 2], [e + 2, b + 2], [e + 2, h * 0.1]], '#9cc4e4', 4);
  if (r.liquid && s.sample === 'oil' && started) { const film = (b - level) * (s.m1 / 0.92) / (s.m1 / 0.92 + s.m2); box(l, level, e - l, film, 'rgba(250,204,21,.55)', 0); box(l, level + film, e - l, b - level - film, water(r.cool), 0); }
  else box(l, level, e - l, b - level, water(r.cool), 0);
  if (r.liquid) { if (!started) { const x = w * 0.14, k = h * 0.2 * s.m1 / 300 + h * 0.03; box(x - w * 0.08, h * 0.38 - k, w * 0.16, k, s.sample === 'oil' ? 'rgba(250,204,21,.6)' : water(s.T1), 0); line([[x - w * 0.08, h * 0.1], [x - w * 0.08, h * 0.38], [x + w * 0.08, h * 0.38], [x + w * 0.08, h * 0.1]], '#9cc4e4', 3); label(s.T1 + ' °C', x, h * 0.44, rose, 'center', 15); } }
  else {
    const a = Math.cbrt(s.m1 / DENSE[s.sample]) * h * 0.031, x = started ? (l + e) / 2 - w * 0.05 : w * 0.14, y = started ? b - a / 2 - 4 : h * 0.26, f = FACE[s.sample], k = 0.55 * glow(r.hot);
    line([[x, 0], [x, y - a / 2]], '#9fb0c3', 2); box(x - a / 2, y - a / 2, a, a, `rgb(${Math.round(f[0] + (255 - f[0]) * k)},${Math.round(f[1] + (90 - f[1]) * k)},${Math.round(f[2] + (70 - f[2]) * k)})`, 3); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.5; ctx.strokeRect(x - a / 2, y - a / 2, a, a);
    if (!started) label(s.T1 + ' °C', x, h * 0.44, rose, 'center', 15);
  }
  const u = e - w * 0.045, base = b - 14, top = h * 0.05; box(u - 5, top, 10, base - top, '#1c2c40', 5); box(u - 3, base - (base - top) * glow(r.cool), 6, (base - top) * glow(r.cool) + 2, rose, 3); dot(u, base, 8, rose); label(fmt(r.cool, 1) + ' °C', e + w * 0.05, h * 0.13, gold, 'left', 19); label(T('in the water', 'di dalam air'), e + w * 0.05, h * 0.21, faint, 'left', 13);
  const g0 = 46, g1 = w - 18, y0 = h * 0.6, y1 = h * 0.88, low = s.T2 - 2, range10 = Math.max(10, Math.ceil((r.end - low) / 10) * 10), step = range10 > 40 ? 20 : range10 > 20 ? 10 : range10 > 10 ? 5 : 2, X = (t) => g0 + (g1 - g0) * t / SECONDS, Y = (v) => y1 - (y1 - y0) * (v - low) / range10;
  for (let v = Math.ceil(low / step) * step; v <= low + range10; v += step) { line([[g0, Y(v)], [g1, Y(v)]], grid, 1); label(String(v), g0 - 6, Y(v), faint, 'right', 13); }
  for (let t = 0; t <= SECONDS; t += 60) { line([[X(t), y1], [X(t), y1 + 5]], faint, 1.5); label(String(t), X(t), y1 + 14, faint, 'center', 13); } label('°C', g0 - 6, y0 - 14, faint, 'right', 13); label(T('time (s)', 'waktu (s)'), g1, y1 + 29, faint, 'right', 13);
  if (started) line(Array.from({ length: 201 }, (_, i) => [X(r.time * i / 200), Y(r.at(r.time * i / 200))]), gold, 2.5); dot(X(r.time), Y(r.cool), 5, gold);
}

export function mount(root) {
  const name = (s) => T(SAMPLE[s.sample].en, SAMPLE[s.sample].id), CUP = { foam: L('Foam cup with lid', 'Gelas busa bertutup'), glass: L('Glass beaker (100 g)', 'Gelas kaca (100 g)') };
  return experiment(root, {
    id: 'calorimetry', model: mix, draw,
    fields: [
      choice('sample', L('Hot sample', 'Benda panas'), SAMPLE),
      range('m1', L('Mass of the hot sample (g)', 'Massa benda panas (g)'), 50, 300, 50, 100, 'g'), range('T1', L('Its temperature (°C)', 'Suhunya (°C)'), 40, 100, 5, 100, '°C'),
      range('m2', L('Mass of the cool water (g)', 'Massa air dingin (g)'), 50, 300, 50, 100, 'g'), range('T2', L('Temperature of the cool water (°C)', 'Suhu air dingin (°C)'), 5, 30, 5, 20, '°C'),
      choice('cup', L('Cup', 'Wadah'), CUP),
    ],
    timeline: { seconds: 6, initial: 0 },
    describe: (s, r) => [[r.time ? T('After ', 'Setelah ') + fmt(r.time, 0) + ' s' : name(s) + ': ' + s.m1 + ' g', ink], [T('Water: ', 'Air: ') + fmt(r.cool, 1) + ' °C', gold], ...(r.done ? [] : [[T('Play the film to the end', 'Putar film sampai selesai'), faint]])],
    note: (s) => s.sample === 'x' ? L('One gram of water takes in 4.18 J for each °C. For metals, in J for each gram and °C: magnesium 1.02, titanium 0.52, copper 0.39, tin 0.23, lead 0.13.', 'Satu gram air menyerap 4,18 J untuk setiap °C. Untuk logam, dalam J untuk setiap gram dan °C: magnesium 1,02; titanium 0,52; tembaga 0,39; timah 0,23; timbal 0,13.')
      : s.sample === 'oil' ? L('One gram of water takes in 4.18 J for each °C. Oil and water do not mix, but stirring lets them exchange heat. Real hot oil can burn you.', 'Satu gram air menyerap 4,18 J untuk setiap °C. Minyak dan air tidak bercampur, tetapi pengadukan membuat keduanya bertukar kalor. Minyak panas sungguhan bisa melukai kulitmu.')
        : L('One gram of water takes in 4.18 J for each °C. The cup has a lid and is stirred; heat lost to the room is left out. The foam cup itself takes in almost nothing, and how fast the water warms is only a rough value.', 'Satu gram air menyerap 4,18 J untuk setiap °C. Wadahnya bertutup dan diaduk; kalor yang hilang ke ruangan diabaikan. Gelas busa sendiri hampir tidak menyerap kalor, dan cepatnya air menghangat hanya nilai kasar.'),
    lab: {
      title: L('Who gives off more heat?', 'Mana yang melepas lebih banyak kalor?'),
      predict: L('200 g of iron at 100 °C goes into 100 g of water at 20 °C. Will the water end up closer to 100 °C or to 20 °C?', '200 g besi bersuhu 100 °C masuk ke 100 g air bersuhu 20 °C. Apakah suhu akhir air lebih dekat ke 100 °C atau ke 20 °C?'),
      procedure: [
        L('Hot water first: 100 g at 100 °C into 100 g at 20 °C. Predict the final temperature, play the film to the end and record. Then use 200 g of hot water.', 'Mulai dengan air panas: 100 g pada 100 °C ke 100 g pada 20 °C. Ramalkan suhu akhirnya, putar film sampai selesai, dan catat. Lalu gunakan 200 g air panas.'),
        L('Now 200 g of iron at 100 °C into 100 g of water at 20 °C. Record.', 'Sekarang 200 g besi 100 °C ke 100 g air 20 °C. Catat.'),
        L('Heat taken in by the water = 4.18 × mass of the water × its rise in temperature. Calculate it. How much heat does each gram of iron give off for each °C it cools?', 'Kalor yang diserap air = 4,18 × massa air × kenaikan suhunya. Hitunglah. Berapa kalor yang dilepas tiap gram besi untuk setiap °C penurunan suhunya?'),
        L('Do the same with aluminium, copper and lead, and then with metal X. What is X?', 'Lakukan hal yang sama dengan aluminium, tembaga, dan timbal, lalu dengan logam X. Apa X itu?'),
        L('Repeat iron in the glass beaker. Why does your calculation now give too small a number?', 'Ulangi besi di gelas kaca. Mengapa hitunganmu sekarang menghasilkan angka yang terlalu kecil?'),
      ],
      columns: [{ ...column('what', L('Hot sample', 'Benda panas')), format: String }, column('m1', L('Its mass (g)', 'Massanya (g)'), 0), column('T1', L('Its start (°C)', 'Suhu awalnya (°C)'), 0), column('m2', L('Water (g)', 'Air (g)'), 0), column('T2', L('Water, start (°C)', 'Air, awal (°C)'), 0), column('end', L('Water, end (°C)', 'Air, akhir (°C)'), 1), { ...column('cup', L('Cup', 'Wadah')), format: String }],
      graph: { x: 'm1', y: 'end' },
      measure: (s, r) => !r.done ? null : { what: name(s), m1: s.m1, T1: s.T1, m2: s.m2, T2: s.T2, end: r.cool, cup: T(CUP[s.cup].en, CUP[s.cup].id) },
      conclude: L('Which has to give off more heat to cool by 1 °C: one gram of water or one gram of metal? What does that mean for the final temperature?', 'Mana yang harus melepas lebih banyak kalor untuk turun 1 °C: satu gram air atau satu gram logam? Apa artinya bagi suhu akhir?'),
    },
  });
}
