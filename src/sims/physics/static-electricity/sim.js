import { statics, step } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const signed = (v, d = 0) => { const text = fmt(Math.abs(v), d); return /[1-9]/.test(text) ? (v > 0 ? '+' : '−') + text : text; };
const deg = (a) => a * 180 / Math.PI;

function charge({ ctx, dot, line }, x, y, sign, r = 6) { dot(x, y, r, sign < 0 ? '#3f86e0' : '#d8485c'); line([[x - r * 0.55, y], [x + r * 0.55, y]], '#fff', 1.8); if (sign > 0) line([[x, y - r * 0.55], [x, y + r * 0.55]], '#fff', 1.8); }
function thing(g, s, r, x, y) {
  const { ctx, box, line } = g, n = Math.abs(r.q);
  if (s.object === 'balloon') { ctx.beginPath(); ctx.ellipse(x, y, 25, 32, 0, 0, Math.PI * 2); ctx.fillStyle = '#e58ab8'; ctx.fill(); line([[x, y + 32], [x - 4, y + 46], [x + 3, y + 58]], '#e58ab8', 2); }
  else box(x - 11, y - 46, 22, 92, 'rgba(150,225,240,.75)', 8);
  if (s.charges === 'shown') for (let i = 0; i < n; i++) s.object === 'balloon' ? charge(g, x + 15 * Math.cos(i * 0.628), y + 21 * Math.sin(i * 0.628), r.q, 5) : charge(g, x + (i % 2 ? 4 : -4), y - 38 + i * 8.4, r.q, 4);
}
function ruler({ line, label }, x1, x2, y, cm) {
  line([[x1, y], [x2, y]], gold, 1.5); for (const x of [x1, x2]) line([[x, y - 6], [x, y + 6]], gold, 1.5); label(fmt(cm, 0) + ' cm', (x1 + x2) / 2, y + 15, gold, 'center', 14);
}

function draw(g, s, r) {
  const { ctx, w, h, line, dot, box, label } = g, px = Math.min((w - 120) / 30, 11), floor = h * 0.9;
  line([[8, floor], [w - 8, floor]], '#496079', 4);
  if (s.scene === 'scope') {
    const x = Math.max(74, w * 0.24), plate = h * 0.3, pivot = h * 0.47, len = h * 0.27, a = r.leaf;
    box(x - 62, h * 0.4, 124, floor - h * 0.4, 'rgba(150,175,205,.12)', 8); line([[x, plate], [x, pivot]], '#c9d3de', 5); line([[x - 24, plate], [x + 24, plate]], '#c9d3de', 7);
    for (const k of [-1, 1]) line([[x, pivot], [x + k * len * Math.sin(a), pivot + len * Math.cos(a)]], gold, 4);
    if (s.charges === 'shown') { const n = Math.min(4, Math.ceil(deg(a) / 11)); for (let i = 0; i < n; i++) { charge(g, x - 18 + i * 12, plate - 12, -r.q, 5); for (const k of [-1, 1]) charge(g, x + k * (len * Math.sin(a) * (0.4 + 0.18 * i) + 8), pivot + len * Math.cos(a) * (0.4 + 0.18 * i), r.q, 5); } }
    const ox = x + 24 + s.distance * px + 25; thing(g, s, r, ox, plate); ruler(g, x + 24, ox - (s.object === 'balloon' ? 25 : 11), plate + 72, s.distance);
    label(T('electroscope', 'elektroskop'), x, floor + 14, faint, 'center', 14);
  } else if (s.scene === 'ball') {
    const top = h * 0.1, len = h * 0.5, x0 = Math.max(100, w * 0.34), bx = x0 + len * Math.sin(r.swing), by = top + len * Math.cos(r.swing);
    line([[x0 - 40, top], [x0 + 40, top]], faint, 5); line([[x0, top], [x0, top + len + 34]], faint, 1, [4, 5]); line([[x0, top], [bx, by]], ink, 1.5); dot(bx, by, 13, '#d9dfe6');
    if (s.charges === 'shown' && s.ball !== 'neutral') for (const k of [-1, 1]) charge(g, bx + k * 6, by, s.ball === '+' ? 1 : -1, 5);
    if (s.charges === 'shown' && s.ball === 'neutral' && r.q) { charge(g, bx + 7, by, -r.q, 4.5); charge(g, bx - 7, by, r.q, 4.5); }
    const ox = bx + s.distance * px; thing(g, s, r, ox, by); ruler(g, bx, ox, Math.min(by + 74, floor - 26), s.distance);
  } else {
    const x = Math.max(70, w * 0.24), y = h * 0.42, R = Math.max(26, 4 * px), away = !r.near, ox = away ? w - 36 : Math.max(x + R + 29, x + s.distance * px);
    line([[x, y + R], [x, floor]], '#a5772d', 8); dot(x, y, R, '#8d9bad', '#d6dee8');
    if (r.wire) line([[x - R * 0.8, y + R * 0.6], [x - 48, y + R + 40], [x - 48, floor]], mint, 3.5); else line([[x - 48, floor - 30], [x - 48, floor]], faint, 3);
    label(T('ground', 'tanah'), x - 40, floor + 14, r.wire ? mint : faint, 'center', 14);
    thing(g, s, r, ox, y); if (!away) ruler(g, x, ox, y + 78, s.distance);
    if (s.charges === 'shown') {
      const net = Math.round(Math.abs(r.charge)), pairs = r.near && !r.wire && !r.charge ? Math.max(r.moved > 0.2 ? 1 : 0, Math.round(r.moved)) : 0;
      for (let i = 0; i < net; i++) { const a = r.near ? (i - (net - 1) / 2) * 0.34 : i / net * 2 * Math.PI; charge(g, x + (R - 8) * Math.cos(a), y + (R - 8) * Math.sin(a), r.charge, 5); }
      for (let i = 0; i < pairs; i++) { const a = (i - (pairs - 1) / 2) * 0.34; charge(g, x + (R - 8) * Math.cos(a), y + (R - 8) * Math.sin(a), -r.q, 5); charge(g, x - (R - 8) * Math.cos(a), y + (R - 8) * Math.sin(a), r.q, 5); }
    }
  }
}

const OBJECT = { balloon: L('Rubber balloon, rubbed with wool', 'Balon karet, digosok dengan wol'), glass: L('Glass rod, rubbed with silk', 'Batang kaca, digosok dengan sutra') };
const BALL = { '+': L('Ball A', 'Bola A'), '-': L('Ball B', 'Bola B'), neutral: L('Ball C', 'Bola C') };
export function mount(root) {
  const only = (scene) => ({ visible: (s) => s.scene === scene });
  const done = (s) => {
    const [near, wire] = step(s.stage, s.order);
    return [T('nothing done yet', 'belum ada yang dilakukan'), T('object brought near', 'benda didekatkan'), T('wire connected', 'kabel dipasang'), s.order === 'wire' ? T('wire taken off, object still near', 'kabel dilepas, benda masih dekat') : T('object taken away, wire still on', 'benda dijauhkan, kabel masih terpasang'), !near && !wire && T('wire off and object away', 'kabel lepas dan benda jauh')][s.stage - 1];
  };
  return experiment(root, {
    id: 'static-electricity', model: statics, draw,
    fields: [
      { ...choice('scene', L('Experiment', 'Percobaan'), { scope: L('Electroscope', 'Elektroskop'), ball: L('Hanging ball', 'Bola gantung'), sphere: L('Metal sphere on a stand', 'Bola logam di atas penyangga') }), paramKey: 'experiment' },
      { ...choice('object', L('Object', 'Benda'), OBJECT), paramKey: 'object' },
      { ...range('rubs', L('Number of rubs', 'Banyaknya gosokan'), 0, 10, 1, 0), paramKey: 'rubs' },
      { ...range('distance', L('Distance (cm)', 'Jarak (cm)'), 5, 30, 1, 10, 'cm'), paramKey: 'distance' },
      { ...choice('ball', L('Which ball', 'Bola yang mana'), BALL), paramKey: 'ball', ...only('ball') },
      { ...range('stage', L('Step', 'Langkah'), 1, 5, 1, 1), paramKey: 'step', ...only('sphere') },
      { ...choice('order', L('At the end', 'Pada akhirnya'), { wire: L('first take off the wire', 'lepas kabel dahulu'), object: L('first take away the object', 'jauhkan benda dahulu') }), paramKey: 'order', ...only('sphere') },
      { ...choice('charges', L('Charges', 'Muatan'), { hidden: L('Hidden', 'Tersembunyi'), shown: L('Shown as + and −', 'Ditampilkan sebagai + dan −') }), paramKey: 'charges' },
    ],
    describe: (s, r) => s.scene === 'scope' ? [[T('Angle between the leaves', 'Sudut antara kedua daun') + ': ' + fmt(2 * deg(r.leaf), 0) + '°', gold]]
      : s.scene === 'ball' ? [[T('Ball', 'Bola') + ': ' + (Math.abs(deg(r.swing)) < 0.05 ? T('hangs straight', 'menggantung lurus') : fmt(Math.abs(deg(r.swing)), 1) + '° ' + (r.swing > 0 ? T('towards the object', 'mendekati benda') : T('away from the object', 'menjauhi benda'))), gold]]
        : [[T('Step', 'Langkah') + ' ' + s.stage + ': ' + done(s), ink], [T('Charge of the sphere', 'Muatan bola logam') + ': ' + signed(r.charge, 1) + ' ' + T('units', 'satuan'), gold]],
    note: (s) => s.scene === 'scope' ? L('Each rub moves the same amount of charge. The object never touches the plate. The leaves are an idealised model, so real angles differ.', 'Setiap gosokan memindahkan muatan yang sama banyak. Benda tidak pernah menyentuh pelat. Daun elektroskop ini model ideal, jadi sudut sebenarnya berbeda.')
      : s.scene === 'ball' ? L('One ball is positive, one is negative and one is neutral. The distance is measured to the ball after it has swung. Rubber takes electrons from wool; glass gives electrons to silk.', 'Satu bola positif, satu negatif, dan satu netral. Jarak diukur ke bola setelah berayun. Karet mengambil elektron dari wol; kaca memberikan elektron kepada sutra.')
        : L('One unit is the charge of one rub. The sphere has a radius of 4 cm and stands on an insulator. The distance is measured to its middle.', 'Satu satuan adalah muatan satu gosokan. Jari-jari bola 4 cm dan penyangganya isolator. Jarak diukur ke tengah bola.'),
    lab: {
      title: L('Find the hidden charge', 'Temukan muatan tersembunyi'),
      predict: L('A rubbed balloon is negative. Which of these can it attract: a positive ball, a negative ball, a neutral ball?', 'Balon yang digosok bermuatan negatif. Mana yang bisa ditariknya: bola positif, bola negatif, bola netral?'),
      procedure: [
        L('Electroscope, 10 cm. Record for 0, 3, 6 and 9 rubs of the balloon. Then 6 rubs of the glass rod.', 'Elektroskop, 10 cm. Catat untuk 0, 3, 6, dan 9 gosokan balon. Lalu 6 gosokan batang kaca.'),
        L('Keep 6 rubs and record at 5, 10 and 20 cm.', 'Tetap 6 gosokan dan catat pada 5, 10, dan 20 cm.'),
        L('Hanging ball, 10 rubs, 5 cm. Test balls A, B and C with the balloon and with the glass rod. Which ball has which charge?', 'Bola gantung, 10 gosokan, 5 cm. Uji bola A, B, dan C dengan balon dan dengan batang kaca. Bola mana bermuatan apa?'),
        L('Metal sphere, balloon, 10 rubs, 8 cm. Go through steps 1 to 5 and record after step 5. Then change what you do first at the end, and record again.', 'Bola logam, balon, 10 gosokan, 8 cm. Lalui langkah 1 sampai 5 dan catat setelah langkah 5. Lalu ubah apa yang dilakukan dahulu pada akhirnya, dan catat lagi.'),
        L('Show the charges and check your explanations.', 'Tampilkan muatannya dan periksa penjelasanmu.'),
      ],
      columns: [
        { ...column('scene', L('Experiment', 'Percobaan')), format: String }, { ...column('object', L('Object', 'Benda')), format: String }, column('rubs', L('Rubs', 'Gosokan'), 0), column('distance', L('Distance (cm)', 'Jarak (cm)'), 0),
        column('angle', L('Angle (°)', 'Sudut (°)'), 1), { ...column('seen', L('Seen', 'Teramati')), format: String },
      ],
      graph: { x: 'distance', y: 'angle' },
      measure: (s, r) => ({
        scene: s.scene === 'scope' ? T('electroscope', 'elektroskop') : s.scene === 'ball' ? T(BALL[s.ball].en, BALL[s.ball].id) : T('sphere, step ', 'bola logam, langkah ') + s.stage + (s.stage > 3 ? s.order === 'wire' ? T(', wire first', ', kabel dahulu') : T(', object first', ', benda dahulu') : ''),
        object: s.object === 'balloon' ? T('balloon', 'balon') : T('glass', 'kaca'), rubs: s.rubs, distance: s.distance,
        angle: s.scene === 'scope' ? 2 * deg(r.leaf) : s.scene === 'ball' ? Math.abs(deg(r.swing)) : '–',
        seen: s.scene === 'scope' ? (r.leaf ? T('leaves open', 'daun terbuka') : T('leaves closed', 'daun tertutup')) : s.scene === 'ball' ? (Math.abs(deg(r.swing)) < 0.05 ? T('straight', 'lurus') : r.swing > 0 ? T('towards', 'mendekat') : T('away', 'menjauh')) : signed(r.charge, 1) + ' ' + T('units', 'satuan'),
      }),
      conclude: L('Why does attraction not prove that a ball is charged, while repulsion does? Which order leaves a charge on the sphere, and why?', 'Mengapa tarikan tidak membuktikan bahwa bola bermuatan, sedangkan tolakan membuktikannya? Urutan mana yang meninggalkan muatan pada bola logam, dan mengapa?'),
    },
  });
}
