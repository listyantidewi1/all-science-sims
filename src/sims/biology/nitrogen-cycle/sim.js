import { field, tagged, settings } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, blue, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', whole = (v) => fmt(v, 0), is = (part) => (s) => s.part === part, own = (s) => s.part === 'field' && s.field === 'own';
const YESNO = { no: L('no', 'tidak'), yes: L('yes, on half of the field', 'ya, di separuh lahan') }, SOILS = { airy: L('loose, with air', 'gembur, berudara'), wet: L('under water, no air', 'tergenang, tanpa udara') };
const FROM = { nh4: L('ammonium in the soil', 'amonium di tanah'), no3: L('nitrate in the soil', 'nitrat di tanah'), dead: L('dead leaves', 'daun mati'), plants: L('a plant', 'tumbuhan') };
// centre and size of the boxes, as parts of the picture
const BOXES = {
  air: { at: [0.5, 0.065, 0.96, 0.11], color: '#7cc4f5', name: L('air: nitrogen gas', 'udara: gas nitrogen') },
  plants: { at: [0.39, 0.35, 0.24, 0.12], color: '#5fd68b', name: L('plants', 'tumbuhan') },
  harvest: { at: [0.83, 0.25, 0.26, 0.11], color: '#d6c08a', name: L('harvest', 'panen') },
  animals: { at: [0.83, 0.42, 0.26, 0.11], color: '#f2a0c4', name: L('animals', 'hewan') },
  dead: { at: [0.79, 0.615, 0.34, 0.11], color: '#d39a5c', name: L('dead matter', 'bahan mati') },
  nh4: { at: [0.7, 0.81, 0.32, 0.11], color: '#f5b84c', name: L('ammonium', 'amonium') },
  no3: { at: [0.24, 0.81, 0.27, 0.11], color: '#b79cf7', name: L('nitrate', 'nitrat') },
  river: { at: [0.24, 0.955, 0.4, 0.08], color: '#58a6e8', name: L('river', 'sungai') },
  bag: { at: [0.75, 0.955, 0.42, 0.08], color: '#c3cfdb', name: L('fertiliser', 'pupuk') },
};
// from and to, and the place of the letter along the arrow
const ARROWS = {
  A: [[0.39, 0.12], [0.39, 0.285], 0.5, '#5fd68b'], C: [[0.05, 0.12], [0.13, 0.75], 0.42, '#7cc4f5'], J: [[0.2, 0.75], [0.17, 0.125], 0.55, '#b79cf7'],
  B: [[0.75, 0.913], [0.75, 0.87], 0.5, '#c3cfdb'], D: [[0.54, 0.81], [0.38, 0.81], 0.5, '#f5b84c'], E: [[0.6, 0.75], [0.46, 0.415], 0.5, '#f5b84c'], F: [[0.29, 0.75], [0.35, 0.415], 0.5, '#b79cf7'],
  G: [[0.515, 0.375], [0.695, 0.42], 0.5, '#f2a0c4'], H: [[0.49, 0.415], [0.66, 0.555], 0.55, '#d39a5c'], I: [[0.79, 0.675], [0.76, 0.75], 0.5, '#d39a5c'], K: [[0.24, 0.87], [0.24, 0.913], 0.5, '#58a6e8'], L: [[0.515, 0.32], [0.695, 0.25], 0.5, '#d6c08a'],
};

function draw({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const trip = s.part === 'tag', soil = h * 0.7, set = settings(s); ctx.fillStyle = set.soil === 'wet' && !trip ? '#1d3f5c' : '#33261c'; ctx.fillRect(0, soil, w, h - soil); line([[0, soil], [w, soil]], '#6d5a45', 2);
  if (set.soil === 'wet' && !trip) for (let x = 0; x < w; x += 26) line([[x, soil - 3], [x + 8, soil - 7], [x + 16, soil - 3]], '#58a6e8', 2);
  const P = ([x, y]) => [x * w, y * h], size = Math.min(13, w * 0.034 + 1);
  for (const [key, [a, b, , color]] of Object.entries(ARROWS)) { const flow = r.flows?.[key] ?? 30, thick = flow < 0.5 ? 0 : Math.min('BK'.includes(key) ? 6 : 13, 1.4 + 0.75 * Math.sqrt(flow)); if (thick && !(trip && 'ABC'.includes(key))) { arrow(...P(a), ...P(b), color, trip ? 2.5 : thick); } }
  arrow(...P([0.83, 0.475]), ...P([0.83, 0.56]), '#d39a5c', trip ? 2.5 : Math.min(13, 1.4 + 0.75 * Math.sqrt(r.flows?.G ?? 30)));
  for (const [id, { at: [x, y, bw, bh], color, name }] of Object.entries(BOXES)) {
    if (trip && id === 'bag') continue;
    const cx = x * w, cy = y * h, W = bw * w, H = bh * h, share = trip ? r.pools[id] : 0; box(cx - W / 2, cy - H / 2, W, H, '#0e1c2e', 7);
    if (share > 0.4) { ctx.globalAlpha = 0.15 + 0.6 * Math.min(1, share / 60); box(cx - W / 2, cy - H / 2, W, H, color, 7); ctx.globalAlpha = 1; }
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(cx - W / 2, cy - H / 2, W, H, 7); ctx.stroke();
    const text = trip ? whole(share) + '%' : id === 'bag' ? (s.field === 'x' ? '?' : String(set.fert)) : ['air', 'river', 'harvest'].includes(id) ? '' : whole(r.pools[id]) + ' kg';
    if (id === 'river' || id === 'bag' || id === 'air') label(say(name) + (text ? ': ' + text : ''), cx, cy, ink, 'center', size); else { label(say(name), cx, cy - (text ? H * 0.2 : 0), ink, 'center', size); if (text) label(text, cx, cy + H * 0.24, trip ? ink : color, 'center', size); }
  }
  if (!trip) for (const [key, [a, b, t]] of Object.entries(ARROWS)) { const x = (a[0] + (b[0] - a[0]) * t) * w + (key === 'B' || key === 'K' ? 16 : 0), y = (a[1] + (b[1] - a[1]) * t) * h; dot(x, y, 9, '#f3f7fb', '#12263d', 1.5); label(key, x, y + 0.5, '#12263d', 'center', 12); }
}

export function mount(root) {
  return experiment(root, {
    id: 'nitrogen-cycle',
    fields: [
      choice('part', L('Look at', 'Amati'), { field: L('one hectare for 20 years', 'satu hektare selama 20 tahun'), tag: L('the way of 100 marked atoms', 'perjalanan 100 atom bertanda') }),
      { ...choice('field', L('Field', 'Lahan'), { own: L('your field', 'lahanmu'), x: L('field X, fertiliser unknown', 'lahan X, pupuknya tidak diketahui') }), visible: is('field') },
      { ...range('fert', L('Fertiliser (kg of nitrogen per year)', 'Pupuk (kg nitrogen per tahun)'), 0, 300, 25, 0), format: String, visible: own },
      { ...choice('beans', L('Grow beans', 'Menanam kacang-kacangan'), YESNO), visible: own },
      { ...choice('soil', L('Soil', 'Tanah'), SOILS), visible: own },
      { ...choice('from', L('The marked atoms start in', 'Atom bertanda mulai dari'), FROM), visible: is('tag') },
    ],
    timeline: { seconds: 15, initial: 0, keep: ['field', 'fert', 'beans', 'soil', 'from'], label: L('Time', 'Waktu') },
    model: (s, f) => (s.part === 'tag' ? tagged(s.from, f) : field(s, f)),
    draw,
    describe: (s, r) => (s.part === 'tag' ? [[T('Years: ', 'Tahun: ') + fmt(r.year, 1), ink], [T('Marked atoms in the harvest: ', 'Atom bertanda dalam panen: ') + whole(r.pools.harvest) + '%', gold], [T('in the river: ', 'di sungai: ') + whole(r.pools.river) + '% · ' + T('in the air: ', 'di udara: ') + whole(r.pools.air) + '%', blue]]
      : [[T('Year ', 'Tahun ') + fmt(r.year, 1) + T(', nitrogen per year:', ', nitrogen per tahun:'), ink], [T('Harvest L: ', 'Panen L: ') + whole(r.flows.L) + ' kg', gold], [T('River K: ', 'Sungai K: ') + whole(r.flows.K) + ' kg', blue], [T('To the air J: ', 'Ke udara J: ') + whole(r.flows.J) + ' kg', mint]]),
    note: (s) => (s.part === 'tag' ? L('Scientists can mark nitrogen atoms by using heavy ones (nitrogen-15). Here 100 marked atoms start in one place of a field with 100 kg of fertiliser per year. The film shows where they are during 5 years.', 'Ilmuwan dapat menandai atom nitrogen dengan memakai atom yang lebih berat (nitrogen-15). Di sini 100 atom bertanda mulai dari satu tempat di lahan dengan pupuk 100 kg per tahun. Film menunjukkan letaknya selama 5 tahun.')
      : L('A field that got no help for a long time. From year 0 on it is treated as you choose. Boxes: kg of nitrogen that is there. The thicker an arrow, the more nitrogen flows. The film lasts 20 years.', 'Lahan yang lama tidak diberi bantuan. Mulai tahun 0 lahan dikelola sesuai pilihanmu. Kotak: kg nitrogen yang ada di sana. Makin tebal panah, makin banyak nitrogen yang mengalir. Film berlangsung 20 tahun.')),
    lab: {
      title: L('Nitrogen in a field', 'Nitrogen di lahan pertanian'),
      predict: L('A farmer doubles the fertiliser from 100 to 200 kg. Will the harvest double? Will the loss to the river double?', 'Seorang petani menggandakan pupuk dari 100 menjadi 200 kg. Apakah panennya berlipat dua? Apakah yang hilang ke sungai berlipat dua?'),
      procedure: [
        L('Match the letters A to L with these processes: fixation by bacteria, nitrification, uptake by plants, decomposition, denitrification, washing out. Two letters are uptake.', 'Cocokkan huruf A sampai L dengan proses ini: fiksasi oleh bakteri, nitrifikasi, penyerapan oleh tumbuhan, penguraian, denitrifikasi, pencucian. Dua huruf adalah penyerapan.'),
        L('Year 20 (100%): record 0, 100, 200 and 300 kg of fertiliser. How much more harvest and how much more river nitrogen does each step bring?', 'Tahun ke-20 (100%): catat pupuk 0, 100, 200, dan 300 kg. Berapa tambahan panen dan berapa tambahan nitrogen di sungai pada setiap langkah?'),
        L('Year 20: grow beans without fertiliser. Which amount of fertiliser gives about the same harvest, and which way loses less to the river?', 'Tahun ke-20: tanam kacang-kacangan tanpa pupuk. Pupuk sebanyak apa yang memberi panen hampir sama, dan cara mana yang lebih sedikit kehilangan ke sungai?'),
        L('With 200 kg of fertiliser put the soil under water. Which arrows change, and where does the nitrogen go now?', 'Dengan pupuk 200 kg, genangi tanahnya. Panah mana yang berubah, dan ke mana nitrogennya pergi sekarang?'),
        L('Field X, year 20: use the river and the harvest to find out how much fertiliser this farmer uses.', 'Lahan X, tahun ke-20: gunakan sungai dan panen untuk menemukan berapa pupuk yang dipakai petani ini.'),
        L('Marked atoms: start in dead leaves and stop after 0.5, 1, 2 and 5 years (10, 20, 40 and 100%). Through which boxes must an atom pass before it can be in an animal?', 'Atom bertanda: mulai dari daun mati dan berhentilah setelah 0,5; 1; 2; dan 5 tahun (10, 20, 40, dan 100%). Kotak mana yang harus dilewati atom sebelum bisa berada di dalam hewan?'),
      ],
      columns: [['name', L('Experiment', 'Percobaan')], ['year', L('Year', 'Tahun'), (v) => fmt(v, 1)], ['fert', L('Fertiliser (kg/year)', 'Pupuk (kg/tahun)')], ['beans', L('Beans', 'Kacang')], ['soil', L('Soil', 'Tanah')], ['harvest', L('Harvest (kg/year)', 'Panen (kg/tahun)'), whole], ['river', L('River (kg/year)', 'Sungai (kg/tahun)'), whole], ['air', L('To the air (kg/year)', 'Ke udara (kg/tahun)'), whole], ['animals', L('In animals', 'Di hewan')]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'fert', y: 'river' },
      measure: (s, r) => { const set = settings(s), pc = (v) => whole(v) + '%'; return s.part === 'tag' ? { name: T('marked: ', 'bertanda: ') + say(FROM[s.from]), year: r.year, fert: none, beans: none, soil: none, harvest: pc(r.pools.harvest), river: pc(r.pools.river), air: pc(r.pools.air), animals: pc(r.pools.animals) } : { name: s.field === 'x' ? T('field X', 'lahan X') : T('your field', 'lahanmu'), year: r.year, fert: s.field === 'x' ? '?' : set.fert, beans: s.field === 'x' ? none : s.beans === 'yes' ? T('yes', 'ya') : T('no', 'tidak'), soil: s.field === 'x' ? none : set.soil === 'wet' ? T('wet', 'tergenang') : T('airy', 'gembur'), harvest: r.flows.L, river: r.flows.K, air: r.flows.J, animals: whole(r.pools.animals) + ' kg' }; },
      conclude: L('How much fertiliser would you advise this farmer to use? Weigh the harvest against the river, with numbers from your table.', 'Berapa pupuk yang akan kamu sarankan kepada petani ini? Timbang panen terhadap sungai, dengan angka dari tabelmu.'),
    },
  });
}
