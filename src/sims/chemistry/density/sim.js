import { density, LIQUIDS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const BLOCK = { wood: L('Wood', 'Kayu'), cork: L('Cork', 'Gabus'), ice: L('Ice', 'Es'), plastic: L('Plastic', 'Plastik'), aluminium: L('Aluminium', 'Aluminium'), iron: L('Iron', 'Besi'), gold: L('Gold', 'Emas'), x: L('Unknown X', 'Bahan X'), y: L('Unknown Y', 'Bahan Y') };
const COLOUR = { wood: '#a86f2d', cork: '#d4a373', ice: '#cdeeff', plastic: '#f472b6', aluminium: '#cbd5e1', iron: '#7a889b', gold: '#facc15', x: '#a78bfa', y: '#a78bfa' };
const LAYER = [[L('oil', 'minyak'), 'rgba(250,204,21,.5)'], [L('water', 'air'), 'rgba(56,160,240,.5)'], [L('honey', 'madu'), 'rgba(217,119,6,.75)']];
const PLACE = [L('floats on the oil', 'terapung di minyak'), L('between oil and water', 'di antara minyak dan air'), L('between water and honey', 'di antara air dan madu'), L('at the bottom', 'di dasar')];
const glass = (line, l, t, r, b) => line([[l, t], [l, b], [r, b], [r, t]], '#c9d6e4', 3);

function draw({ w, h, ctx, line, box, label }, s, r) {
  const paint = (x, y, a) => { box(x - a / 2, y - a / 2, a, a, COLOUR[s.block], 3); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.5; ctx.strokeRect(x - a / 2, y - a / 2, a, a); };
  if (s.part === 'measure') {
    const a = Math.cbrt(r.V) * h * 0.034, u = w * 0.27, pan = h * 0.55;
    line([[u - w * 0.18, pan], [u + w * 0.18, pan]], '#aab8c8', 6); box(u - w * 0.14, pan + 8, w * 0.28, h * 0.2, '#24364d', 6); box(u - w * 0.11, pan + 20, w * 0.22, h * 0.11, '#062617', 4);
    label(fmt(r.mass, 1) + ' g', u, pan + 20 + h * 0.055, mint, 'center', 19); label(T('balance', 'timbangan'), u, h * 0.84, faint, 'center', 14); paint(u, pan - 4 - a / 2, a);
    const l = w * 0.62, e = w * 0.8, b = h * 0.9, t = h * 0.06, Y = (v) => b - (b - t) * v / 105;
    box(l, Y(r.level), e - l, b - Y(r.level), 'rgba(56,160,240,.45)', 0); glass(line, l, t, e, b);
    for (let v = 5; v <= 100; v += 5) { const long = v % 10 === 0; line([[e - (long ? 16 : 9), Y(v)], [e, Y(v)]], '#e4efff', 1.5); if (long) label(String(v), e + 7, Y(v), ink, 'left', 14); }
    label('cm³', e + 7, Y(105), faint, 'left', 14); const m = (l + e) / 2 - 5;
    line([[m, t - 8], [m, b - a - 4]], '#9fb0c3', 2); paint(m, b - a / 2 - 3, a); return; // a thin wire keeps floating blocks under water
  }
  if (s.part === 'column') {
    const l = w * 0.12, e = w * 0.58, t = h * 0.12, b = h * 0.92, high = (b - t) * 0.92 / 3, top = b - 3 * high, a = Math.min(high * 0.7, Math.cbrt(r.V) * h * 0.04);
    LIQUIDS.forEach(([, rho], i) => { const y = top + i * high; box(l, y, e - l, high, LAYER[i][1], 0); label(T(LAYER[i][0].en, LAYER[i][0].id), e + 14, y + high / 2 - 10, ink, 'left', 16); label(fmt(rho) + ' g/cm³', e + 14, y + high / 2 + 12, faint, 'left', 14); });
    glass(line, l, t - 10, e, b); paint((l + e) / 2, r.rest.layer === 3 ? b - a / 2 - 3 : top + r.rest.layer * high + a * (r.rest.part - 0.5), a); return;
  }
  const l = w * 0.12, e = w * 0.56, t = h * 0.22, b = h * 0.88, x = (l + e) / 2, a = h * 0.085, y = r.egg.layer ? b - a - 3 : t + a * 2 * (r.egg.part - 0.5) * 0.85;
  box(l, t, e - l, b - t, 'rgba(56,160,240,.45)', 0); glass(line, l, h * 0.12, e, b);
  ctx.beginPath(); ctx.ellipse(x, y, a * 1.3, a, 0, 0, 7); ctx.fillStyle = '#f3d9b8'; ctx.fill(); label(T('egg', 'telur'), x, y, '#5a3d1c', 'center', 15);
  const u = w * 0.8; line([[u - w * 0.14, h * 0.52], [u + w * 0.14, h * 0.52]], '#aab8c8', 6); box(u - w * 0.14, h * 0.545, w * 0.28, h * 0.13, '#062617', 5); label(fmt(100 * r.water, 1) + ' g', u, h * 0.61, mint, 'center', 18);
  box(u - 20, h * 0.36, 40, h * 0.15, 'rgba(56,160,240,.45)', 0); glass(line, u - 20, h * 0.33, u + 20, h * 0.51); label('100 cm³', u, h * 0.28, faint, 'center', 14);
}

export function mount(root) {
  const only = (...names) => ({ visible: (s) => names.includes(s.part) }), name = (s) => T(BLOCK[s.block].en, BLOCK[s.block].id) + (s.size === '2' ? T(', half', ', setengah') : '');
  const floats = (s, r) => r.egg.layer ? T('sinks', 'tenggelam') : T('floats', 'terapung');
  return experiment(root, {
    id: 'density', model: density, draw,
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { measure: L('Weigh a block and put it in water', 'Timbang balok dan masukkan ke air'), column: L('Drop it into three liquids', 'Jatuhkan ke tiga cairan'), egg: L('Egg in salt water', 'Telur di air garam') }),
      { ...choice('block', L('Block', 'Balok'), BLOCK), ...only('measure', 'column') },
      { ...choice('size', L('Size', 'Ukuran'), { 1: L('Whole block', 'Balok utuh'), 2: L('Cut in half', 'Dipotong setengah') }), ...only('measure', 'column') },
      { ...range('salt', L('Salt in 100 g of water (g)', 'Garam dalam 100 g air (g)'), 0, 30, 1, 0, 'g'), ...only('egg') },
    ],
    describe: (s, r) => s.part === 'measure' ? [[name(s) + ': ' + fmt(r.mass, 1) + ' g', mint], [T('Read the water level on the scale', 'Baca tinggi air pada skala'), blue]]
      : s.part === 'column' ? [[name(s) + ': ' + T(PLACE[r.rest.layer].en, PLACE[r.rest.layer].id), gold]]
        : [[T('100 cm³ of this water', '100 cm³ air ini') + ': ' + fmt(100 * r.water, 1) + ' g', mint], [T('The egg', 'Telurnya') + ' ' + floats(s, r), gold]],
    note: (s) => s.part === 'measure' ? L('Before the block goes in, the cylinder holds 50 cm³ of water. A thin wire keeps every block under water. For the unknown blocks, in g/cm³: wax 0.95, rubber 1.10, glass 2.50, copper 8.96.', 'Sebelum balok masuk, gelas ukur berisi 50 cm³ air. Kawat tipis menahan setiap balok di bawah air. Untuk balok yang belum dikenal, dalam g/cm³: lilin 0,95; karet 1,10; kaca 2,50; tembaga 8,96.')
      : s.part === 'column' ? L('The liquids are shown as if they never mix. Real honey slowly dissolves in water.', 'Cairan digambarkan seolah tidak pernah bercampur. Madu sungguhan perlahan larut dalam air.')
        : L('A fresh egg weighs about 1.08 g for each cm³. The values for salt water are for 20 °C.', 'Telur segar bermassa sekitar 1,08 g untuk setiap cm³. Nilai air garam berlaku pada 20 °C.'),
    lab: {
      title: L('Why do things float?', 'Mengapa benda terapung?'),
      predict: L('Cut a wooden block in half. Does each half float better, worse or the same as the whole block?', 'Potong balok kayu menjadi dua. Apakah tiap potongan terapung lebih baik, lebih buruk, atau sama seperti balok utuh?'),
      procedure: [
        L('Weigh wood, aluminium and iron and read the water level. Volume = level − 50 cm³. Calculate mass ÷ volume for each.', 'Timbang kayu, aluminium, dan besi, lalu baca tinggi airnya. Volume = tinggi air − 50 cm³. Hitung massa ÷ volume untuk masing-masing.'),
        L('Cut each block in half and measure again. What changes and what stays the same?', 'Potong tiap balok menjadi setengah dan ukur lagi. Apa yang berubah dan apa yang tetap?'),
        L('Measure blocks X and Y and find out what they are made of.', 'Ukur balok X dan Y dan cari tahu bahannya.'),
        L('Predict where each block stops in the three liquids. Then drop it and record.', 'Ramalkan di mana tiap balok berhenti di tiga cairan. Lalu jatuhkan dan catat.'),
        L('Egg: add salt one gram at a time. Record the first water in which the egg floats, and what 100 cm³ of it weighs.', 'Telur: tambahkan garam satu gram demi satu gram. Catat air pertama yang membuat telur terapung, dan berapa massa 100 cm³-nya.'),
      ],
      columns: [
        { ...column('what', L('Object', 'Benda')), format: String }, column('mass', L('Mass (g)', 'Massa (g)'), 1), column('level', L('Water level (cm³)', 'Tinggi air (cm³)'), 0),
        { ...column('place', L('Where it stops', 'Tempat berhenti')), format: String }, column('salt', L('Salt (g)', 'Garam (g)'), 0), column('hundred', L('100 cm³ of water (g)', '100 cm³ air (g)'), 1),
      ],
      graph: false,
      measure: (s, r) => {
        const none = { mass: '–', level: '–', place: '–', salt: '–', hundred: '–' };
        return s.part === 'measure' ? { ...none, what: name(s), mass: r.mass, level: r.level } : s.part === 'column' ? { ...none, what: name(s), place: T(PLACE[r.rest.layer].en, PLACE[r.rest.layer].id) } : { ...none, what: T('egg', 'telur'), place: floats(s, r), salt: s.salt, hundred: 100 * r.water };
      },
      conclude: L('Which number tells you whether a block floats: its mass, its volume, or something else? How does the liquid matter?', 'Bilangan mana yang menunjukkan apakah balok terapung: massanya, volumenya, atau yang lain? Apa pengaruh cairannya?'),
    },
  });
}
