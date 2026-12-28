import { cell, NEEDS, HOURS } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const NAME = { mg: L('Magnesium', 'Magnesium'), al: L('Aluminium', 'Aluminium'), zn: L('Zinc', 'Seng'), fe: L('Iron', 'Besi'), pb: L('Lead', 'Timbal'), cu: L('Copper', 'Tembaga'), ag: L('Silver', 'Perak'), x: L('Metal X', 'Logam X') };
const LOOK = { mg: ['#c9d0d8', '#9fb7d2'], al: ['#dfe5ea', '#9fb7d2'], zn: ['#9aa9ba', '#9fb7d2'], fe: ['#737a83', '#9fd2a8'], pb: ['#5f6875', '#9fb7d2'], cu: ['#d9783a', '#3f8ff5'], ag: ['#f3f6f9', '#9fb7d2'], x: ['#b3ab93', '#9fb7d2'] };
const STRENGTH = { 1: L('1 mol/L', '1 mol/L'), 0.1: L('0.1 mol/L', '0,1 mol/L'), 0.01: L('0.01 mol/L', '0,01 mol/L'), 0.001: L('0.001 mol/L', '0,001 mol/L') };
const signed = (v) => (Math.abs(v) < 0.0005 ? '' : v > 0 ? '+' : '−') + fmt(Math.abs(v), 3);

function draw({ ctx, w, h, line, dot, box, label, arrow }, s, r) {
  const mid = w / 2, top = 42, lip = h * .4, water = lip + 30, base = h - 62;
  const radius = w * .175, bridge = h * .32, end = base - 42;
  const meter = s.wire === 'meter', direction = r.toRight ? 1 : -1;
  const glass = '#bdeaff', lilac = '#d6bfff';
  function sheen(x, width, colors) {
    const g = ctx.createLinearGradient(x, 0, x + width, 0);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
  }
  function oval(x, y, fill, edge) {
    ctx.beginPath(); ctx.ellipse(x, y, radius, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = edge; ctx.lineWidth = 1.5; ctx.stroke();
  }
  for (const side of [-1, 1]) {
    const [metal, c, grams] = side < 0 ? [s.left, s.cl, r.left] : [s.right, s.cr, r.right];
    const x = mid + side * w * .255, a = x - radius, b = x + radius;
    const [strip, liquid] = LOOK[metal], tip = x + side * radius * .2;
    const depth = metal === 'cu' ? ['30','52','80','b0'][3 + Math.log10(c)] : '35';
    oval(x, base, '#07101d', '#6892ac');
    box(a, water, 2 * radius, base - water, liquid + depth, 0);
    oval(x, water, liquid + depth, glass + 'aa');
    oval(x, lip, glass + '0d', glass + 'ad');
    const cable = [[tip, lip - 18], [tip, top], [mid, top]];
    line(cable, '#081422', 7);
    line(cable, meter ? (side < 0 ? '#98b3ce' : rose) : faint, 3);
    // Follow both bends of the external circuit. No charge markers in meter mode.
    if (r.runs) {
      const sign = side * direction;
      const shaft = lip - 18 - top, length = shaft + Math.abs(mid - tip) - 25;
      for (let i = 0; i < 5; i++) {
        const d = ((i + 20 - sign * r.hours * 2) % 5) * length / 5;
        dot(tip - side * Math.max(0, d - shaft), top + Math.max(0, shaft - d), 4, '#63dcff', '#082744', 1);
      }
      arrow(tip + side * 15, top + 40 - sign * 12, tip + side * 15, top + 40 + sign * 12, blue, 2);
    }
    const sw = Math.min(radius * .42, 46);
    box(tip - sw/2, lip - 25, sw, base - lip + 3, sheen(tip - sw/2, sw, [
      strip, '#fff4', strip, strip, '#0006'
    ]), 3);
    box(tip - sw/2, lip - 25, sw, base - lip + 3, strip + 'a0', 3);
    line([[tip - sw*.38, lip - 22],[tip - sw*.38, base - 25]], '#ffffff88', 2);
    box(tip - 7, lip - 36, 14, 21, '#314760', 3);
    dot(tip, lip - 21, 3, ink);
    const u = x - side * radius * .64;
    ctx.beginPath(); ctx.moveTo(mid, bridge); ctx.lineTo(u - side*13, bridge);
    ctx.quadraticCurveTo(u, bridge, u, bridge + 13); ctx.lineTo(u, end);
    for (const [width,color] of [[15,lilac],[11,'#513d83'],[6,'#9176c9']]) {
      ctx.lineCap = 'butt'; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); ctx.lineCap = 'round';
    }
    if (r.runs) {
      const iy = bridge + 20 + (end - bridge - 25) * (r.hours % 1);
      dot(u, iy, 9, '#362064', lilac, 1);
      label(side === direction ? '+' : '−', u, iy, ink, 'center', 14);
    }
    // Front wall, graduation marks and the submerged part of the strip.
    box(a, water, b-a, base-water, liquid+'35', 0);
    box(a, lip, b-a, base-lip, sheen(a,b-a,['#d7faff30','#ffffff03','#ffffff05','#d7faff30']), 6);
    line([[a,lip],[a,base],[a+5,base+5],[b-5,base+5],[b,base],[b,lip]], glass, 2);
    const rim = x + side * (radius - 5);
    for(let i = 0; i < 7; i++) line([[rim,water+12+i*12],[rim-side*(i%2?6:12),water+12+i*12]], glass, 1.5);
    if (!meter && (r.done || !r.hours)) {
      box(x-40, base-28, 80, 24, '#0a1c30', 6);
      label(fmt(grams, 2)+' g', x, base-16, gold,'center',14);
    }
    label(T(NAME[metal].en, NAME[metal].id), x, base+25, ink,'center',15);
    label(T(STRENGTH[c].en, STRENGTH[c].id), x, base+46, faint,'center',13);
  }
  label(T('salt bridge','jembatan garam'), mid, bridge-23, lilac,'center',13);
  if (meter) {
    box(mid-60,top-24,120,48,'#648599',9);
    box(mid-57,top-21,114,42,'#05271f',7);
    label(signed(r.volts)+' V',mid,top,mint,'center',18);
    label('−',mid-71,top-14,ink);
    label('+',mid+71,top-14,rose);
  } else {
    dot(mid,top,25,'#253e5b',faint,3);
    const turn = r.runs ? direction*r.hours*5 : 0;
    for(let i=0;i<3;i++) {
      const angle = turn+i*Math.PI*2/3;
      line([[mid,top],[mid+16*Math.cos(angle),top+16*Math.sin(angle)]],r.runs?gold:faint,7);
    }
    dot(mid,top,5,ink);
  }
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
    note: (s) => s.wire === 'motor' ? { en: `Each strip weighs 20.00 g at the start. The motor takes 0.1 A and needs at least ${NEEDS.toFixed(1)} V. The strips are weighed again after ${HOURS} hours. Blue dots show electrons in the wires. In the salt bridge, negative ions move towards the anode and positive ions towards the cathode.`, id: `Setiap lempeng mula-mula 20,00 g. Motor memakai 0,1 A dan memerlukan paling sedikit ${NEEDS.toFixed(1).replace('.', ',')} V. Lempengnya ditimbang lagi setelah ${HOURS} jam. Titik biru menunjukkan elektron di kabel. Di jembatan garam, ion negatif bergerak ke anode dan ion positif ke katode.` }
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
