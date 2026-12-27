import { solution } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const SOLUTE = { nacl: L('Table salt, NaCl', 'Garam dapur, NaCl'), glucose: L('Glucose, C₆H₁₂O₆', 'Glukosa, C₆H₁₂O₆'), cuso4: L('Copper sulfate, CuSO₄', 'Tembaga sulfat, CuSO₄'), x: L('Bottle X, blue and unlabelled', 'Botol X, biru tanpa label') };
const list = (...items) => Object.fromEntries(items.map((v) => [v, v + ' mL']));

function flask({ ctx, w, h, line, dot, label }, s, x, volume, M, name, solid) {
  const R = Math.min(w * 0.19, h * 0.2) * Math.cbrt(volume / 1000), base = h * 0.6, cy = base - R * 0.9, half = R * 0.2, top = cy - R - R * 0.95, mark = cy - R - R * 0.45, a = Math.asin(half / R), floor = Math.asin(0.9);
  const outline = () => { ctx.beginPath(); ctx.moveTo(x - half, top); ctx.arc(x, cy, R, -Math.PI / 2 - a, Math.PI - floor, true); ctx.arc(x, cy, R, floor, -Math.PI / 2 + a, true); ctx.lineTo(x + half, top); };
  ctx.save(); outline(); ctx.closePath(); ctx.clip();
  const blue = s.solute === 'cuso4' || s.solute === 'x'; ctx.fillStyle = blue ? `rgba(30,120,245,${(0.12 + 0.85 * (1 - Math.exp(-3 * M))).toFixed(3)})` : 'rgba(150,195,240,.25)'; ctx.fillRect(x - R, mark, 2 * R, base - mark);
  if (!blue) { const n = Math.min(420, Math.round(500 * Math.min(1, M) * (R / (h * 0.2)) ** 2) + (M > 0 ? 2 : 0)); for (let i = 0; i < n; i++) dot(x - R + 2 * R * ((i * 0.754878) % 1), mark + (base - mark) * ((i * 0.56984 + 0.3) % 1), 2, s.solute === 'nacl' ? '#eef4fb' : '#ffe08a'); }
  if (solid > 0.05) for (let i = 0; i < Math.min(60, 6 + solid * 2); i++) dot(x - R * 0.42 + R * 0.84 * ((i * 0.618) % 1), base - 3 - 5 * ((i * 0.37) % 1), 3.5, blue ? '#2f7df0' : '#f4f8ff');
  ctx.restore(); ctx.strokeStyle = '#dbe6f2'; ctx.lineWidth = 2.5; outline(); ctx.stroke(); line([[x - Math.cos(floor) * R, base], [x + Math.cos(floor) * R, base]], '#dbe6f2', 2.5);
  line([[x - half - 6, mark], [x + half + 6, mark]], gold, 2); label(volume + ' mL', x + half + 11, mark, gold, 'left', 14); label(name, x, base + 18, ink, 'center', 15);
  return { x, base, cy };
}
function draw(d, s, r) {
  const { w, h, line, box, dot, label } = d, own = s.solute !== 'x';
  const from = flask(d, s, w * 0.24, own ? Number(s.v) : 500, r.stock, T('stock solution', 'larutan induk'), r.solid), to = flask(d, s, w * 0.76, Number(s.v2), r.diluted, T('diluted', 'larutan encer'), 0);
  const y = h * 0.1; line([[w * 0.36, y], [w * 0.62, y]], faint, 2); line([[w * 0.62 - 8, y - 5], [w * 0.62, y], [w * 0.62 - 8, y + 5]], faint, 2); label(s.v1 + ' mL', w * 0.49, y - 14, ink, 'center', 15); label(T('+ water', '+ air'), w * 0.49, y + 15, faint, 'center', 13);
  const at = s.probe === 'stock' ? from : to, my = h * 0.8; line([[w / 2, my], [w / 2, h * 0.7], [at.x, h * 0.7], [at.x, at.cy]], mint, 2.5); box(at.x - 4, at.cy - 14, 8, 28, '#0c2b20', 3); dot(at.x, at.cy + 14, 4, mint);
  box(w / 2 - 92, my, 184, 42, '#062617', 6); label(r.over ? T('too strong', 'terlalu pekat') : fmt(r.value, 4) + ' mol/L', w / 2, my + 21, r.over ? rose : mint, 'center', 18); label(T('the meter reads up to 0.2 mol/L', 'alat ukur membaca sampai 0,2 mol/L'), w / 2, my + 58, faint, 'center', 13);
}

export function mount(root) {
  const own = { visible: (s) => s.solute !== 'x' }, name = (s) => T(SOLUTE[s.solute].en, SOLUTE[s.solute].id);
  return experiment(root, {
    id: 'molarity-dilution', model: solution, draw,
    fields: [
      choice('solute', L('Solute', 'Zat terlarut'), SOLUTE),
      { ...range('mass', L('Mass weighed out (g)', 'Massa yang ditimbang (g)'), 0.1, 50, 0.1, 5.8), format: (v) => fmt(v, 1) + ' g', ...own },
      { ...choice('v', L('Flask for the stock solution', 'Labu untuk larutan induk'), list('100', '250', '500', '1000')), value: '1000', ...own },
      { ...choice('v1', L('Pipette', 'Pipet'), list('5', '10', '20', '25', '50')), value: '25' }, { ...choice('v2', L('Flask for the diluted solution', 'Labu untuk larutan encer'), list('100', '250', '500', '1000')), value: '250' },
      choice('probe', L('Meter stands in', 'Alat ukur berada di'), { stock: L('the stock solution', 'larutan induk'), diluted: L('the diluted solution', 'larutan encer') }),
    ],
    describe: (s, r) => [[name(s), ink], [s.solute === 'x' ? T('Nobody has written down how strong it is', 'Tidak ada yang mencatat seberapa pekat') : fmt(s.mass, 1) + ' g' + T(' in ', ' dalam ') + s.v + ' mL', gold], [T('Meter: ', 'Alat ukur: ') + (r.over ? T('too strong', 'terlalu pekat') : fmt(r.value, 4) + ' mol/L'), r.over ? rose : mint], ...(r.solid > 0.05 ? [[T('Some of the solid has not dissolved', 'Sebagian zat padat tidak larut'), rose]] : [])],
    note: L('Molar masses in g/mol: NaCl 58.4, glucose 180.2, CuSO₄ 159.6 (white powder without water). Water is filled up to the yellow mark, so the volume is that of the whole solution. The depth of the blue and the number of dots show how strong it is.', 'Massa molar dalam g/mol: NaCl 58,4; glukosa 180,2; CuSO₄ 159,6 (serbuk putih tanpa air). Air diisi sampai tanda kuning, jadi volumenya adalah volume seluruh larutan. Pekatnya warna biru dan banyaknya titik menunjukkan kepekatan larutan.'),
    lab: {
      title: L('How strong is this solution?', 'Seberapa pekat larutan ini?'),
      predict: L('5.8 g of table salt in 1000 mL gives a certain reading. What happens to the reading if you put the same mass into the 500 mL flask?', '5,8 g garam dapur dalam 1000 mL memberi bacaan tertentu. Apa yang terjadi pada bacaannya jika massa yang sama dimasukkan ke labu 500 mL?'),
      procedure: [
        L('5.8 g of table salt in 1000 mL. Record the reading. Then the same mass in 500 mL.', '5,8 g garam dapur dalam 1000 mL. Catat bacaannya. Lalu massa yang sama dalam 500 mL.'),
        L('Now 5.8 g of glucose in 1000 mL. Why is the reading so different although the mass is the same?', 'Sekarang 5,8 g glukosa dalam 1000 mL. Mengapa bacaannya sangat berbeda padahal massanya sama?'),
        L('Calculate how many grams of copper sulfate you need for 500 mL with 0.100 mol/L. Test your answer with the meter.', 'Hitung berapa gram tembaga sulfat yang kamu perlukan untuk 500 mL dengan 0,100 mol/L. Uji jawabanmu dengan alat ukur.'),
        L('Pipette 25 mL of that solution into the 250 mL flask and fill it up. Predict the reading, move the meter and record.', 'Pipet 25 mL larutan itu ke labu 250 mL dan isi sampai tanda. Ramalkan bacaannya, pindahkan alat ukur, dan catat.'),
        L('Bottle X is too strong for the meter. Dilute it until you can measure it, and calculate back how strong X is.', 'Botol X terlalu pekat untuk alat ukur. Encerkan sampai bisa diukur, lalu hitung balik seberapa pekat X.'),
      ],
      columns: [{ ...column('what', L('Solute', 'Zat terlarut')), format: String }, column('mass', L('Mass (g)', 'Massa (g)'), 1), column('v', L('Stock flask (mL)', 'Labu induk (mL)'), 0), column('v1', L('Pipette (mL)', 'Pipet (mL)'), 0), column('v2', L('Dilution flask (mL)', 'Labu pengenceran (mL)'), 0), { ...column('where', L('Meter in', 'Alat ukur di')), format: String }, column('M', L('Reading (mol/L)', 'Bacaan (mol/L)'), 4)],
      graph: { x: 'mass', y: 'M' },
      measure: (s, r) => { const x = s.solute === 'x', diluted = s.probe === 'diluted'; return { what: name(s), mass: x ? null : s.mass, v: x ? null : Number(s.v), v1: diluted ? Number(s.v1) : null, v2: diluted ? Number(s.v2) : null, where: diluted ? T('diluted', 'encer') : T('stock', 'induk'), M: r.over ? T('too strong', 'terlalu pekat') : r.value }; },
      conclude: L('What stays the same when you dilute, and what changes? How did you find the strength of X with a meter that cannot measure it directly?', 'Apa yang tetap sama saat kamu mengencerkan, dan apa yang berubah? Bagaimana kamu menemukan kepekatan X dengan alat ukur yang tidak bisa mengukurnya langsung?'),
    },
  });
}
