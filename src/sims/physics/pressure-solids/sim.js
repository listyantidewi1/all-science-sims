import { press, area, BED } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, ink, rose } from '../../../lib/experiment.js';

const OBJECTS = { shoe: [200, L('Flat shoe', 'Sepatu datar')], pin: [0.01, L('Pin', 'Jarum')], heel: [1, L('Stiletto heel', 'Hak sepatu runcing')], snowshoe: [2500, L('Snowshoe', 'Sepatu salju')] };
const shown = (A) => (A < 1 ? fmt(A * 100, 0) + ' mm²' : fmt(A, A < 10 ? 1 : 0) + ' cm²');
const plain = (A) => (A < 1 ? Math.round(A * 100) + ' mm²' : A.toFixed(A < 10 ? 1 : 0) + ' cm²');

function draw({ ctx, w, h, line, arrow, box, label }, s, r) {
  const cm = Math.min(w / 70, (h * 0.42) / BED), ground = h * 0.52, bed = BED * cm, x = w * 0.52, wide = Math.max(2, Math.sqrt(r.A) * cm), foot = ground + r.depth * cm;
  ctx.fillStyle = '#b8975f'; ctx.fillRect(0, ground, w, bed);
  ctx.fillStyle = '#4a5666'; ctx.fillRect(0, ground + bed, w, h - ground - bed);
  label(T('hard floor', 'dasar keras'), x, ground + bed + 14, ink, 'center', 14);
  // The hole, with the object in it.
  ctx.fillStyle = '#0f2136'; ctx.fillRect(x - wide / 2 - 1, ground - 1, wide + 2, foot - ground + 1);
  const size = 34 + Math.sqrt(s.force) * 1.5, base = Math.min(ground - h * 0.08, foot - 26), stem = Math.min(wide, 12);
  if (s.object === 'pin' && wide < 12) { ctx.beginPath(); ctx.moveTo(x - 7, base); ctx.lineTo(x + 7, base); ctx.lineTo(x + 1, foot); ctx.lineTo(x - 1, foot); ctx.closePath(); ctx.fillStyle = gold; ctx.fill(); }
  else { box(x - Math.max(stem, 4) / 2, base, Math.max(stem, 4), foot - base, gold, 1); box(x - wide / 2, foot - 7, wide, 7, gold, 1); }
  box(x - size * 0.7, base - size, size * 1.4, size, '#7c6bd6', 7);
  label(s.force + ' N', x, base - size / 2, ink, 'center', 16);
  arrow(x + size * 0.7 + 16, base - size, x + size * 0.7 + 16, base - 4, rose, 3.5);

  for (let d = 0; d <= BED; d += 1) line([[0, ground + d * cm], [d % 5 ? 8 : 16, ground + d * cm]], '#22180a', d % 5 ? 1 : 2);
  for (let d = 0; d <= BED; d += 5) label(d + (d ? '' : ' cm'), 21, ground + d * cm + (d === 0 ? 8 : d === BED ? -7 : 0), '#22180a', 'left', 13);
  if (r.depth > 0) line([[18, foot], [x - wide / 2, foot]], '#22180a', 1.5, [5, 4]);
}

export function mount(root) {
  return experiment(root, {
    id: 'pressure-solids', model: press, draw,
    fields: [
      choice('object', L('Object', 'Benda'), Object.fromEntries(Object.entries(OBJECTS).map(([id, [A, name]]) => [id, L(name.en + ' (' + plain(A) + ')', name.id + ' (' + shown(A) + ')')]))),
      range('force', L('Force (N)', 'Gaya (N)'), 5, 1000, 5, 600, 'N'),
      { ...range('power', L('Area that touches the ground', 'Luas yang menyentuh tanah'), -2, 4, 0.02, Math.log10(200)), paramKey: 'area', format: (v) => plain(area(v)) },
      range('firmness', L('Firmness of the ground (kPa per cm)', 'Kekerasan tanah (kPa per cm)'), 0.5, 20, 0.5, 2),
    ],
    limit: (s, key) => (key === 'object' ? { power: Math.log10(OBJECTS[s.object][0]) } : {}),
    describe: (s, r) => [
      [T('Force', 'Gaya') + ': ' + s.force + ' N · ' + T('area', 'luas') + ': ' + shown(r.A), gold],
      r.bottom ? [T('It sinks to the hard floor, 20 cm down.', 'Benda tenggelam sampai dasar keras, 20 cm.'), rose] : [T('Depth', 'Kedalaman') + ': ' + fmt(r.depth, 1) + ' cm', mint],
    ],
    note: L('You see the object from the side. The area is a square, drawn to the same scale as the depth. The ground is a model: it gives way by the same distance for each extra bit of pressure. Real sand and snow become firmer when they are pressed.',
      'Benda terlihat dari samping. Luasnya berbentuk persegi, digambar dengan skala yang sama seperti kedalaman. Tanahnya adalah model: tanah turun dengan jarak yang sama untuk setiap tambahan tekanan. Pasir dan salju sungguhan makin padat saat ditekan.'),
    lab: {
      title: L('What decides how deep you sink?', 'Apa yang menentukan seberapa dalam kamu tenggelam?'),
      predict: L('Two people stand on soft ground. One weighs 800 N and wears snowshoes, the other weighs 400 N and wears flat shoes. Who sinks deeper?',
        'Dua orang berdiri di tanah lunak. Satu beratnya 800 N dan memakai sepatu salju, yang lain 400 N dan memakai sepatu datar. Siapa yang tenggelam lebih dalam?'),
      procedure: [
        L('Use 600 N and a firmness of 2. Record the depth for areas of 200, 400 and 1000 cm².', 'Gunakan 600 N dan kekerasan 2. Catat kedalaman untuk luas 200, 400, dan 1000 cm².'),
        L('Go back to 200 cm². Record with 300 N and with 150 N.', 'Kembali ke 200 cm². Catat dengan 300 N dan 150 N.'),
        L('Test your prediction with 800 N on a snowshoe and 400 N on a flat shoe.', 'Uji dugaanmu dengan 800 N pada sepatu salju dan 400 N pada sepatu datar.'),
        L('For each row, divide force by area. Compare rows with the same depth.', 'Untuk setiap baris, bagi gaya dengan luas. Bandingkan baris dengan kedalaman yang sama.'),
      ],
      columns: [
        column('force', L('Force (N)', 'Gaya (N)'), 0), { ...column('A', L('Area (cm²)', 'Luas (cm²)')), format: String }, column('firmness', L('Firmness (kPa/cm)', 'Kekerasan (kPa/cm)'), 1), column('depth', L('Depth (cm)', 'Kedalaman (cm)'), 1),
      ],
      graph: { x: 'A', y: 'depth' },
      measure: (s, r) => ({ force: s.force, A: r.A, firmness: s.firmness, depth: r.bottom ? T('hard floor', 'dasar keras') : r.depth }),
      conclude: L('Which single number tells you how deep an object sinks into the same ground? Explain with two rows that have different forces but the same depth.',
        'Satu bilangan apa yang menunjukkan seberapa dalam benda tenggelam di tanah yang sama? Jelaskan dengan dua baris yang gayanya berbeda tetapi kedalamannya sama.'),
    },
  });
}
