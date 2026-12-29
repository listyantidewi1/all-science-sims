import { glass, linear, oval } from '../../../lib/apparatus.js';
import { steel } from '../bench.js';
import { solution } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const SOLUTE = { nacl: L('Table salt, NaCl', 'Garam dapur, NaCl'), glucose: L('Glucose, C₆H₁₂O₆', 'Glukosa, C₆H₁₂O₆'), cuso4: L('Copper sulfate, CuSO₄', 'Tembaga sulfat, CuSO₄'), x: L('Bottle X, blue and unlabelled', 'Botol X, biru tanpa label') };
const list = (...items) => Object.fromEntries(items.map((v) => [v, v + ' mL']));

// Keep a nonzero reading even for 5 mL of very dilute stock made up to 1 L.
const digits = value => value < 0.0001 ? 6 : 4;
const reading = r => r.over ? T('too strong', 'terlalu pekat') : fmt(r.value, digits(r.value)) + ' mol/L';

function flask(g, s, x, base, volume, concentration, name, solid, selected) {
  const { ctx, w, h, line, dot, box, label } = g;
  const radius = Math.min(w * .183, (base - 90) / 2.93);
  const R = radius * Math.cbrt(volume / 1000);
  const neck = Math.max(9, .18 * R), top = base - 2.93 * R, mark = top + .45 * R;
  const body = new Path2D();
  body.moveTo(x - neck, top);
  body.lineTo(x - neck, top + .86 * R);
  body.bezierCurveTo(x-neck, base-1.62*R, x-R, base-1.58*R, x-R, base-.82*R);
  body.quadraticCurveTo(x-R, base-.29*R, x-.55*R, base);
  body.lineTo(x+.55*R, base);
  body.quadraticCurveTo(x+R, base-.29*R, x+R, base-.82*R);
  body.bezierCurveTo(x+R, base-1.58*R, x+neck, base-1.62*R, x+neck, top+.86*R);
  body.lineTo(x+neck, top);
  oval(ctx,x,base+3,R*.87,6,'#01091799');
  oval(ctx,x,top,neck+2,3,'#214460','#bce8ff');

  if (selected) {
    box(x-4,top-16,8,base-.8*R-top+16,steel(ctx,x-4,8),4);
    box(x-8,top-24,16,20,'#10806e',5);
    box(x-7,top-17,14,4,mint,2);
    box(x-6,base-.98*R,12,.42*R,'#041a29',4);
    dot(x,base-.64*R,4,mint);
  }

  const blue = ['cuso4','x'].includes(s.solute);
  ctx.save();
  ctx.clip(body);
  ctx.fillStyle = blue ? 'rgba(0,118,255,' + (.1+.78*(1-Math.exp(-3*concentration))) + ')' : '#81c6ed33';
  ctx.fillRect(x-R,mark,2*R,base-mark);
  oval(ctx,x,mark-1,neck,2,'#a6e7ff66');
  // Particle density, not the total number drawn, represents concentration.
  if (!blue) {
    const count = Math.ceil(4*R*R*(1-Math.exp(-concentration)) / 26);
    for (let i=1; i<=count; i++) {
      const dx = R*(2*(i*.754878 % 1)-1), y = mark+(base-mark)*(i*.56984 % 1);
      if (!selected || Math.abs(dx)>8 || y>base-.52*R)
        dot(x+dx,y,1.9,s.solute==='nacl' ? '#f3fbff' : '#ffd479');
    }
  }
  if (solid > .05) {
    for (let i=0; i<Math.min(65,8+solid*2); i++) {
      const dx = (i*.618%1-.5)*R*1.15;
      box(x+dx-3,base-5-(i*.37%1)*R*.15,6,5,i%2 ? '#f5fbff' : '#b0d6ef',1);
    }
  }
  ctx.restore();
  glass(ctx,body,x,R);
  oval(ctx,x-.72*R,base-1.08*R,.065*R,.31*R,'#edfcff66',null,.45);
  line([[x-neck+4,top+5],[x-neck+4,top+.81*R]],'#fff9',2);
  line([[x-neck-4,mark],[x+neck+4,mark]],gold,2);
  label(volume+' mL',x+neck+8,mark,gold,'left',14);
  label(name,x,base+22,selected ? mint : ink,'center',w>540 ? 18 : 15);
}

function draw(g, s, r) {
  const { ctx,w,h,box,line,arrow,label } = g;
  const mid = w/2, span = Math.min(w*.2,157), base = h-108;
  const stock = s.probe==='stock';
  label(T('Transfer ','Pindahkan ')+s.v1+' mL',mid,17,ink);
  // Graduated transfer pipette with a rubber bulb.
  box(mid-span,29,span*2,10,'#a0d9fc',5);
  box(mid-span,31,span*2-2,6,['cuso4','x'].includes(s.solute)?'#2174ee':'#4e7990',3);
  box(mid-span-12,24,31,20,linear(ctx,mid-span-12,31,['#9b391c','#ff9868','#cb4f34']),9);
  for (let i=0;i<16;i++) {
    const x = mid-span+23+i*(span*2-30)/16;
    line([[x,29],[x,i%5 ? 33 : 36]],'#e4f8ff',1);
  }
  arrow(mid+span,34,mid+span+23,34,gold);
  label(T('Add water to the mark','Tambah air hingga tanda batas'),mid,56,gold,'center',14);
  line([[12,base+3],[w-12,base+3]],'#3b5874',2);
  flask(g,s,w*.235,base,s.solute==='x'?500:+s.v,r.stock,T('Stock solution','Larutan induk'),r.solid,stock);
  flask(g,s,w*.765,base,+s.v2,r.diluted,T('Diluted solution','Larutan encer'),0,!stock);

  box(mid-106,h-74,212,48,steel(ctx,mid-106,212),11);
  box(mid-100,h-69,200,38,'#042328');
  label(reading(r),mid,h-50,r.over?rose:mint,'center',19);
  label(T('Meter limit','Batas alat ukur')+'  '+fmt(.2,1)+' mol/L',mid,h-12,ink,'center',14);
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
    describe: (s, r) => [[name(s), ink], [s.solute === 'x' ? T('Nobody has written down how strong it is', 'Tidak ada yang mencatat seberapa pekat') : fmt(s.mass, 1) + ' g' + T(' in ', ' dalam ') + s.v + ' mL', gold], [T('Meter: ', 'Alat ukur: ') + reading(r), r.over ? rose : mint], ...(r.solid > 0.05 ? [[T('Some of the solid has not dissolved', 'Sebagian zat padat tidak larut'), rose]] : [])],
    note: L('Molar masses in g/mol: NaCl 58.4, glucose 180.2, CuSO₄ 159.6 (white powder without water). Water is filled up to the yellow mark, so the volume is that of the whole solution. The depth of the blue and the density of the dots show how strong it is.', 'Massa molar dalam g/mol: NaCl 58,4; glukosa 180,2; CuSO₄ 159,6 (serbuk putih tanpa air). Air diisi sampai tanda kuning, jadi volumenya adalah volume seluruh larutan. Pekatnya warna biru dan kerapatan titik menunjukkan kepekatan larutan.'),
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
      columns: [{ ...column('what', L('Solute', 'Zat terlarut')), format: String }, column('mass', L('Mass (g)', 'Massa (g)'), 1), column('v', L('Stock flask (mL)', 'Labu induk (mL)'), 0), column('v1', L('Pipette (mL)', 'Pipet (mL)'), 0), column('v2', L('Dilution flask (mL)', 'Labu pengenceran (mL)'), 0), { ...column('where', L('Meter in', 'Alat ukur di')), format: String }, { ...column('M', L('Reading (mol/L)', 'Bacaan (mol/L)')), format: v => typeof v === 'number' ? v.toFixed(digits(v)) : v }],
      graph: { x: 'mass', y: 'M' },
      measure: (s, r) => { const x = s.solute === 'x', diluted = s.probe === 'diluted'; return { what: name(s), mass: x ? null : s.mass, v: x ? null : Number(s.v), v1: diluted ? Number(s.v1) : null, v2: diluted ? Number(s.v2) : null, where: diluted ? T('diluted', 'encer') : T('stock', 'induk'), M: r.over ? T('too strong', 'terlalu pekat') : r.value }; },
      conclude: L('What stays the same when you dilute, and what changes? How did you find the strength of X with a meter that cannot measure it directly?', 'Apa yang tetap sama saat kamu mengencerkan, dan apa yang berubah? Bagaimana kamu menemukan kepekatan X dengan alat ukur yang tidak bisa mengukurnya langsung?'),
    },
  });
}
