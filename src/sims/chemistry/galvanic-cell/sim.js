import { cell, NEEDS, HOURS } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const NAME = { mg: L('Magnesium', 'Magnesium'), al: L('Aluminium', 'Aluminium'), zn: L('Zinc', 'Seng'), fe: L('Iron', 'Besi'), pb: L('Lead', 'Timbal'), cu: L('Copper', 'Tembaga'), ag: L('Silver', 'Perak'), x: L('Metal X', 'Logam X') };
const LOOK = { mg: ['#c9d0d8', '#9fb7d2'], al: ['#dfe5ea', '#9fb7d2'], zn: ['#9aa9ba', '#9fb7d2'], fe: ['#737a83', '#9fd2a8'], pb: ['#5f6875', '#9fb7d2'], cu: ['#d9783a', '#3f8ff5'], ag: ['#f3f6f9', '#9fb7d2'], x: ['#b3ab93', '#9fb7d2'] };
const STRENGTH = { 1: L('1 mol/L', '1 mol/L'), 0.1: L('0.1 mol/L', '0,1 mol/L'), 0.01: L('0.01 mol/L', '0,01 mol/L'), 0.001: L('0.001 mol/L', '0,001 mol/L') };
const signed = (v) => (Math.abs(v) < 0.0005 ? '' : v > 0 ? '+' : '−') + fmt(Math.abs(v), 3);

function draw({ w, h, line, dot, box, label }, s, r) {
  const W = w * 0.34, t = h * 0.4, b = h * 0.84, xl = w * 0.06, xr = w - xl - W, ml = xl + W / 2, mr = xr + W / 2, top = h * 0.12;
  line([[ml, h * 0.34], [ml, top], [mr, top], [mr, h * 0.34]], '#c3cfdc', 2.5);
  for (const [x, m, metal, c] of [[xl, ml, s.left, s.cl], [xr, mr, s.right, s.cr]]) {
    box(x, t + 16, W, b - t - 16, LOOK[metal][1] + (metal === 'cu' ? ['28', '40', '70', 'a0'][3 + Math.log10(Number(c))] ?? '40' : '33'), 0); box(m - 13, h * 0.32, 26, h * 0.44, LOOK[metal][0], 3); line([[x, t], [x, b], [x + W, b], [x + W, t]], '#dbe6f2', 3);
    label(T(NAME[metal].en, NAME[metal].id), m, h * 0.89, ink, 'center', 15); label(T(STRENGTH[c].en, STRENGTH[c].id), m, h * 0.955, faint, 'center', 13);
  }
  line([[xl + W - 16, h * 0.68], [xl + W - 16, h * 0.32], [xr + 16, h * 0.32], [xr + 16, h * 0.68]], '#c9a8ff', 9); label(T('salt bridge', 'jembatan garam'), w / 2, h * 0.26, '#c9a8ff', 'center', 13);
  if (s.wire === 'meter') { box(w / 2 - 56, top - 20, 112, 40, '#062617', 8); label(signed(r.volts) + ' V', w / 2, top, mint, 'center', 18); label('−', w / 2 - 68, top - 12, blue, 'center', 18); label('+', w / 2 + 68, top - 12, rose, 'center', 18); return; }
  dot(w / 2, top, 18, r.runs ? '#3c5a78' : '#22344a', '#dbe6f2', 2); const turn = r.runs ? r.hours * 5 : 0.4; line([-1, 1].map((q) => [w / 2 + q * 14 * Math.cos(turn), top + q * 14 * Math.sin(turn)]), gold, 4); label('M', w / 2, top, ink, 'center', 13);
  if (r.runs && r.hours > 0) for (let i = 0; i < 8; i++) { const u = ((i + r.hours * 2) / 8) % 1, x = r.toRight ? ml + (mr - ml) * u : mr - (mr - ml) * u; if (Math.abs(x - w / 2) > 22) dot(x, top, 4, blue); }
  for (const [m, g] of [[ml, r.left], [mr, r.right]]) { box(m - 38, h * 0.55, 76, 26, '#0b1a2c', 6); label(r.done || r.hours === 0 ? fmt(g, 2) + ' g' : '…', m, h * 0.55 + 13, gold, 'center', 15); }
}

export function mount(root) {
  const name = (m) => T(NAME[m].en, NAME[m].id), strength = (c) => T(STRENGTH[c].en, STRENGTH[c].id);
  return experiment(root, {
    id: 'galvanic-cell', model: cell, draw,
    fields: [
      { ...choice('left', L('Metal on the left', 'Logam di kiri'), NAME), value: 'zn' }, { ...choice('right', L('Metal on the right', 'Logam di kanan'), NAME), value: 'cu' },
      { ...choice('cl', L('Its ions on the left', 'Ionnya di kiri'), STRENGTH), value: '1' }, { ...choice('cr', L('Its ions on the right', 'Ionnya di kanan'), STRENGTH), value: '1' },
      choice('wire', L('Between the metals', 'Di antara logam'), { meter: L('Voltmeter', 'Voltmeter'), motor: L('Small motor, 10 hours', 'Motor kecil, 10 jam') }),
    ],
    timeline: { seconds: 8, initial: 0, visible: (s) => s.wire === 'motor' },
    describe: (s, r) => [[name(s.left) + ' | ' + name(s.right), ink], s.wire === 'meter' ? [T('Voltmeter: ', 'Voltmeter: ') + signed(r.volts) + ' V', mint] : !r.runs ? [T('The motor does not turn', 'Motornya tidak berputar'), rose] : [T('Motor: ', 'Motor: ') + fmt(r.hours, 1) + T(' of ', ' dari ') + HOURS + T(' h', ' jam'), gold]],
    note: (s) => s.wire === 'motor' ? { en: `Each strip weighs 20.00 g at the start. The motor takes 0.1 A and needs at least ${NEEDS.toFixed(1)} V. The strips are weighed again after ${HOURS} hours. Blue dots: electrons in the wire.`, id: `Setiap lempeng mula-mula 20,00 g. Motor memakai 0,1 A dan memerlukan paling sedikit ${NEEDS.toFixed(1).replace('.', ',')} V. Lempengnya ditimbang lagi setelah ${HOURS} jam. Titik biru: elektron di kabel.` }
      : [s.left, s.right].includes('x') ? L('Against hydrogen, copper is at +0.34 V. X is one of these: cadmium −0.40 V, nickel −0.26 V, tin −0.14 V.', 'Terhadap hidrogen, tembaga berada di +0,34 V. X adalah salah satu dari ini: kadmium −0,40 V, nikel −0,26 V, timah −0,14 V.')
      : L('Each metal stands in a solution of its own ions. The minus lead of the voltmeter is on the left metal, the plus lead on the right one. 25 °C, clean metals. Real magnesium and aluminium give less, because of their oxide skin.', 'Setiap logam berdiri dalam larutan ionnya sendiri. Kabel minus voltmeter ada di logam kiri, kabel plus di logam kanan. 25 °C, logam bersih. Magnesium dan aluminium sungguhan memberi lebih kecil karena lapisan oksidanya.'),
    lab: {
      title: L('Metals in line', 'Mengurutkan logam'),
      predict: L('Zinc and copper give a voltage. Copper and silver give another. Can you say from these two what zinc and silver will give?', 'Seng dan tembaga memberi suatu tegangan. Tembaga dan perak memberi tegangan lain. Bisakah kamu menentukan dari keduanya berapa tegangan seng dan perak?'),
      procedure: [
        L('Measure zinc | copper and copper | silver. Predict zinc | silver, then measure it.', 'Ukur seng | tembaga dan tembaga | perak. Ramalkan seng | perak, lalu ukur.'),
        L('Keep copper on the right and try every other metal on the left. Put all metals in order of their voltage. What does a minus sign mean?', 'Biarkan tembaga di kanan dan coba semua logam lain di kiri. Urutkan semua logam menurut tegangannya. Apa arti tanda minus?'),
        L('Which two metals give about 2 V? Predict from your list and test.', 'Dua logam mana yang memberi sekitar 2 V? Ramalkan dari daftarmu dan uji.'),
        L('Zinc | copper with the motor: which strip gets lighter, which heavier? Then swap the metals.', 'Seng | tembaga dengan motor: lempeng mana yang menjadi lebih ringan, mana yang lebih berat? Lalu tukar logamnya.'),
        L('Metal X against copper: which metal is it?', 'Logam X dengan tembaga: logam apakah itu?'),
        L('Copper on both sides. Then make the solution on the left ten times weaker, and again. What do you find?', 'Tembaga di kedua sisi. Lalu buat larutan di kiri sepuluh kali lebih encer, dan sekali lagi. Apa yang kamu temukan?'),
      ],
      columns: [{ ...column('left', L('Left', 'Kiri')), format: String }, { ...column('right', L('Right', 'Kanan')), format: String }, { ...column('V', L('Voltage (V)', 'Tegangan (V)')), format: signed }, column('gl', L('Left after 10 h (g)', 'Kiri setelah 10 jam (g)'), 2), column('gr', L('Right after 10 h (g)', 'Kanan setelah 10 jam (g)'), 2)],
      graph: false,
      measure: (s, r) => s.wire === 'motor' && !(r.runs && r.done) ? null : { left: name(s.left) + ', ' + strength(s.cl), right: name(s.right) + ', ' + strength(s.cr), V: s.wire === 'meter' ? r.volts : null, gl: s.wire === 'motor' ? r.left : null, gr: s.wire === 'motor' ? r.right : null },
      conclude: L('How can you work out the voltage of any two metals from your list? Which metal loses mass, and where do its electrons go?', 'Bagaimana kamu menentukan tegangan dua logam mana pun dari daftarmu? Logam mana yang massanya berkurang, dan ke mana elektronnya pergi?'),
    },
  });
}
