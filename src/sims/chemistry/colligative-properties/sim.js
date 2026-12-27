import { run, SOLUTES, FIRST } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const NAMES = { sucrose: L('table sugar, C₁₂H₂₂O₁₁', 'gula pasir, C₁₂H₂₂O₁₁'), glycol: L('antifreeze, C₂H₆O₂', 'antibeku, C₂H₆O₂'), nacl: L('table salt, NaCl', 'garam dapur, NaCl'), cacl2: L('calcium chloride, CaCl₂', 'kalsium klorida, CaCl₂'), x: L('X, does not conduct', 'X, tidak menghantar') };
const TESTS = { freeze: L('cool it until ice forms', 'dinginkan sampai terbentuk es'), boil: L('heat it until it boils', 'panaskan sampai mendidih'), osmosis: L('press until no water flows in', 'tekan sampai air berhenti masuk') };
const HAPPENS = { freeze: L('First ice', 'Es pertama'), boil: L('It boils', 'Mendidih'), osmosis: L('The flow has stopped', 'Alirannya berhenti') };
const SHORT = { sucrose: L('sugar', 'gula'), glycol: L('antifreeze', 'antibeku'), nacl: 'NaCl', cacl2: 'CaCl₂', x: 'X' };
const say = (v) => typeof v === 'string' ? v : T(v.en, v.id), degrees = (v) => fmt(v, 2).replace('-', '−');
const reading = (s, r) => s.test === 'osmosis' ? fmt(r.now, 1) + ' bar' : degrees(r.now) + ' °C', part = (v) => v - Math.floor(v);

function vessel({ line, dot, box, label, ctx }, s, r, x, y, w, h) {
  if (s.test === 'osmosis') {
    const m = x + w / 2, top = y + h * 0.3, bottom = y + h; ctx.fillStyle = 'rgba(109,218,255,0.35)'; ctx.fillRect(x, top, w / 2, bottom - top); ctx.fillStyle = 'rgba(255,212,121,0.3)'; ctx.fillRect(m, top, w / 2, bottom - top);
    line([[x, y + h * 0.15], [x, bottom], [x + w, bottom], [x + w, y + h * 0.15]], ink, 3); line([[m, y + h * 0.15], [m, bottom]], ink, 2, [7, 6]); box(m + 4, top - 9, w / 2 - 8, 9, '#b8c5d6', 2);
    for (let k = 0; k < 2; k++) { const u = m + w * (0.17 + k * 0.17), d = h * 0.05 + h * 0.13 * r.before; line([[u, top - 14 - d], [u, top - 13]], rose, 4); line([[u - 6, top - 20], [u, top - 12], [u + 6, top - 20]], rose, 4); }
    if (!r.done) for (const k of [0.35, 0.6, 0.85]) { const v = top + (bottom - top) * k, d = w * 0.16 * (1 - r.before) + 8; line([[m - d, v], [m + d, v]], blue, 3); line([[m + d - 7, v - 6], [m + d, v], [m + d - 7, v + 6]], blue, 3); }
    label(T('water', 'air'), x + w / 4, bottom + 14, ink, 'center', 13); label(T('solution', 'larutan'), m + w / 4, bottom + 14, ink, 'center', 13); return;
  }
  ctx.fillStyle = 'rgba(109,218,255,0.3)'; ctx.fillRect(x, y + h * 0.25, w, h * 0.75); line([[x, y + h * 0.1], [x, y + h], [x + w, y + h], [x + w, y + h * 0.1]], ink, 3);
  const count = Math.round(r.after * 30) + (r.done ? 6 : 0);
  for (let i = 0; i < count; i++) { const u = x + 10 + part(i * 0.754878 + 0.2) * (w - 20); if (s.test === 'freeze') { const v = y + h * 0.27 + part(i * 0.56984) * h * 0.2; for (const a of [0, 1.05, 2.1]) line([[u - 5 * Math.cos(a), v - 5 * Math.sin(a)], [u + 5 * Math.cos(a), v + 5 * Math.sin(a)]], '#f2f8ff', 1.8); } else dot(u, y + h * 0.3 + part(i * 0.56984 - r.after * 2) * h * 0.66, 4 + i % 3, null, '#e6f4ff', 1.8); }
  line([[x + w * 0.5, y - h * 0.05], [x + w * 0.5, y + h * 0.85]], '#c9d6e4', 6); dot(x + w * 0.5, y + h * 0.86, 7, rose);
}
function curve({ line, dot, label }, s, r, f, x, y, w, h) {
  const [low, high, step] = { freeze: [-20, 5, 5], boil: [95, 106, 2], osmosis: [0, 250, 50] }[s.test], Y = (v) => y + h * (high - v) / (high - low), X = (q) => x + w * q;
  for (let v = Math.ceil(low / step) * step; v <= high; v += step) { line([[x, Y(v)], [x + w, Y(v)]], v === 0 || v === 100 ? faint : grid, 1); label(degrees(v).replace(/[.,]00$/, ''), x - 5, Y(v), faint, 'right', 12); }
  line([[x, y], [x, y + h]], grid, 1); label(s.test === 'osmosis' ? 'bar' : '°C', x, y - 10, faint, 'left', 13); label(T('time', 'waktu'), x + w, y + h + 12, faint, 'right', 13);
  line([[X(0), Y(r.start)], [X(Math.min(f, FIRST)), Y(r.now)], ...(f > FIRST ? [[X(f), Y(r.now)]] : [])], gold, 3); dot(X(f), Y(r.now), 5, gold);
}

export function mount(root) {
  return experiment(root, {
    id: 'colligative-properties',
    model: (s, f) => ({ ...run(s, f), f }),
    draw(g, s, r) { const { w, h } = g; if (w < 480) { vessel(g, s, r, 8, h * 0.12, w * 0.34, h * 0.72); curve(g, s, r, r.f, w * 0.49, h * 0.12, w * 0.48, h * 0.74); } else { vessel(g, s, r, w * 0.06, h * 0.12, w * 0.32, h * 0.74); curve(g, s, r, r.f, w * 0.48, h * 0.1, w * 0.48, h * 0.78); } },
    fields: [
      choice('solute', L('Dissolved in 1 kg of water', 'Dilarutkan dalam 1 kg air'), NAMES),
      { ...range('grams', L('Mass dissolved (g)', 'Massa terlarut (g)'), 0, 250, 1, 58), format: String },
      choice('test', L('Test', 'Uji'), TESTS),
    ],
    timeline: { seconds: 5, initial: 0 },
    describe: (s, r) => [[(s.test === 'osmosis' ? T('Pressure: ', 'Tekanan: ') : T('Thermometer: ', 'Termometer: ')) + reading(s, r), gold], [r.done ? say(HAPPENS[s.test]) : T('Wait and watch', 'Tunggu dan amati'), r.done ? mint : faint]],
    note: L('Record when the first ice or the first bubbles appear, or when the flow has stopped. In the third test a membrane lets only water through; at 25 °C. Molar masses in g/mol: sugar 342.3, antifreeze 62.1, NaCl 58.4, CaCl₂ 111.0. Air pressure 1 atm.', 'Catat saat es pertama atau gelembung pertama muncul, atau saat alirannya berhenti. Pada uji ketiga sebuah membran hanya meloloskan air; pada 25 °C. Massa molar dalam g/mol: gula 342,3, antibeku 62,1, NaCl 58,4, CaCl₂ 111,0. Tekanan udara 1 atm.'),
    lab: {
      title: L('Counting particles with a thermometer', 'Menghitung partikel dengan termometer'),
      predict: L('100 g of sugar or 100 g of salt in 1 kg of water: which lowers the freezing point more, and how many times?', '100 g gula atau 100 g garam dalam 1 kg air: mana yang lebih menurunkan titik beku, dan berapa kali?'),
      procedure: [
        L('Freeze water with 0, 50, 100, 150 and 200 g of antifreeze. Record each. Is the graph a straight line?', 'Bekukan air dengan 0, 50, 100, 150, dan 200 g antibeku. Catat masing-masing. Apakah grafiknya garis lurus?'),
        L('Dissolve half a mole of sugar (171 g), of antifreeze (31 g), of NaCl (29 g) and of CaCl₂ (55 g), one after the other. Compare the freezing points. What do the salts do?', 'Larutkan setengah mol gula (171 g), antibeku (31 g), NaCl (29 g), dan CaCl₂ (55 g), satu per satu. Bandingkan titik bekunya. Apa yang dilakukan garam?'),
        L('Boil water with 29 g and with 58 g of NaCl. Would you notice this in a kitchen?', 'Didihkan air dengan 29 g dan 58 g NaCl. Apakah ini terasa di dapur?'),
        L('Blood needs about 7 bar to stop the flow. How many grams of NaCl per kg of water match this?', 'Darah memerlukan sekitar 7 bar untuk menghentikan alirannya. Berapa gram NaCl per kg air yang sesuai?'),
        L('X does not conduct, so each unit gives one particle. Freeze 100 g and calculate its molar mass. Water: 1.86 °C lower for each mole of particles in 1 kg.', 'X tidak menghantar, jadi setiap satuannya menjadi satu partikel. Bekukan 100 g dan hitung massa molarnya. Air: turun 1,86 °C untuk setiap mol partikel dalam 1 kg.'),
      ],
      columns: [{ ...column('name', L('Dissolved', 'Terlarut')), format: String }, { ...column('grams', L('Mass (g)', 'Massa (g)')), format: String }, ...[['freeze', L('Freezes at (°C)', 'Membeku pada (°C)')], ['boil', L('Boils at (°C)', 'Mendidih pada (°C)')]].map(([key, name]) => ({ ...column(key, name), format: (v) => typeof v === 'number' ? degrees(v) : v })), { ...column('osmosis', L('Pressure (bar)', 'Tekanan (bar)')), format: (v) => typeof v === 'number' ? fmt(v, 1) : v }],
      graph: { x: 'grams', y: 'freeze' },
      measure: (s, r) => !r.done ? null : { name: say(SHORT[s.solute]), grams: s.grams, freeze: '–', boil: '–', osmosis: '–', [s.test]: r.end },
      conclude: L('Which counts for the freezing point: the mass, the kind or the number of dissolved particles? How do your measurements show it?', 'Apa yang menentukan titik beku: massa, jenis, atau jumlah partikel terlarut? Bagaimana pengukuranmu menunjukkannya?'),
    },
  });
}
