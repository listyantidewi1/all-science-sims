import { glass, oval, linear } from '../../../lib/apparatus.js';
import { race, barrier, CATALYST, REFERENCE } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const UNITS = [[31557600, 'years', 'tahun'], [86400, 'days', 'hari'], [3600, 'h', 'jam'], [60, 'min', 'menit'], [1, 's', 's'], [0.001, 'ms', 'ms']];
const digits = (v) => v >= 100 ? 0 : v >= 10 ? 1 : 2;
const time = (v) => { if (v === 0) return '0 s'; const [size, en, id] = UNITS.find(([u]) => v >= 2 * u) ?? UNITS.at(-1); return fmt(v / size, digits(v / size)) + ' ' + T(en, id); };
const seconds = (v) => fmt(v, v >= 100 ? 0 : v >= 10 ? 1 : v >= 1 ? 2 : v >= 0.1 ? 3 : 5);

// Reaction progress runs from left to right. Only the flasks run on the clock.
function profile({label,line,arrow,box},width,height,s) {
  const X = f => 16 + (width-32)*f;
  const scale = (height-70)/160, Y = energy => 38 + (100-energy)*scale;
  box(6,6,width-12,height-9,'#061323aa',12);
  label(T('Energy','Energi')+' (kJ/mol)',X(0),21,ink,'left',14);
  label(T('Reactants','Pereaksi'),X(0),Y(0)+15,ink,'left',13);
  if (s.reaction === 'x') {
    line([[X(0),Y(0)],[X(.2),Y(0)]],mint,3);
    label('Eₐ = ?',X(.5),height/2,gold,'center',24);
    return;
  }
  const hill = peak => Array.from({length:101},(_,i)=>{
    const f = i/100;
    const ramp = u => (1-Math.cos(Math.PI*Math.min(1,Math.max(0,u))))/2;
    return [X(f),Y(peak*ramp((f-.2)/.3)+(s.heat-peak)*ramp((f-.5)/.3))];
  });
  const ea = barrier(s);
  if (s.catalyst === 'yes') {
    line(hill(s.barrier),faint,2,[4,4]);
    label(T('– – no catalyst','– – tanpa katalis'),X(1),21,ink,'right',13);
  }
  line(hill(ea),mint,3);
  line([[X(.1),Y(ea)],[X(.5),Y(ea)]],gold,1,[3,4]);
  arrow(X(.1),Y(0),X(.1),Y(ea),gold,2);
  label('Eₐ '+ea,X(.13),(Y(ea)+Y(0))/2,gold,'left',14);
  label('ΔH '+(s.heat>0?'+':'')+s.heat,X(1),Y(s.heat)-14,blue,'right',14);
  label(T('Products','Produk'),X(1),Y(s.heat)+15,ink,'right',13);
}

function flask(ctx,x,y,R,left) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(R,R);
  const outline = new Path2D('M-0.32 -1.75 L-0.32 -0.95 A1 1 0 1 0 0.32 -0.95 L0.32 -1.75');
  oval(ctx,0,1,.86,.08,'#030b18');
  ctx.clip(outline);
  // Always the same volume. Only the concentration of the dye changes.
  ctx.fillStyle = '#aeeaff30';
  ctx.fillRect(-1,-.26,2,1.3);
  ctx.globalAlpha = left;
  ctx.fillStyle = linear(ctx,-1,2,['#5823a3','#d14dfb','#a231de','#53128a']);
  ctx.fillRect(-1,-.26,2,1.3);
  oval(ctx,0,-.26,.97,.14,'#f6a3ff');
  ctx.restore();
  ctx.save();
  ctx.translate(x,y);
  const body = new Path2D();
  body.addPath(outline,new DOMMatrix().scale(R));
  glass(ctx,body,0,R);
  oval(ctx,0,-.26*R,.96*R,.13*R,'#ffffff28','#ffffff72');
  oval(ctx,0,-1.75*R,.39*R,.09*R,'#183456','#ceeaff');
  oval(ctx,-.68*R,.07*R,.08*R,.32*R,'#ffffff73',.19);
  oval(ctx,-.56*R,.51*R,.06*R,.1*R,'#ffffff98',-.4);
  ctx.restore();
}

const remaining = f => (f<.001?'<'+fmt(.1,1):fmt(100*f,1))+'%';

function draw(g,s,r) {
  const {ctx,w,h,label,line,box} = g, wide = w>=620;
  const left = wide?w*.49:0, top = wide?0:Math.round(.44*h);
  profile(g,left||w,top||h,s);
  const width = w-left, slot = width/2;
  const radius = Math.min(slot*.35,(h-top-111)/2.85);
  label(T('Time ','Waktu ')+time(r.clock),left+slot,top+18,blue,'center',16);
  const sample = (x,fraction,name,half)=>{
    flask(ctx,x,(top+31+h-80)/2+radius*.375,radius,fraction);
    label(name,x,h-66,ink,'center',14);
    const span = slot*.76;
    box(x-span/2,h-52,span,7,'#43546e');
    if (fraction>0) box(x-span/2,h-52,span*fraction,7,'#d687ff');
    line([[x,h-55],[x,h-42]],ink,2);
    label(T('Left ','Sisa ')+remaining(fraction),x,h-32,faint,'center',13);
    label('t½  '+(fraction<=.5?time(half):'…'),x,h-13,gold,'center',14);
  };
  sample(left+slot*.5,r.leftReference,REFERENCE+' °C',r.reference);
  sample(left+slot*1.5,r.left,s.temp+' °C'+(s.catalyst==='yes'?T(' + catalyst',' + katalis'):''),r.half);
}

export function mount(root) {
  const own = { visible: (s) => s.reaction === 'own' }, reaction = (s) => s.reaction === 'x' ? 'X' : fmt(s.barrier, 0) + ' kJ/mol';
  return experiment(root, {
    id: 'activation-energy', model: race, draw,
    fields: [
      choice('reaction', L('Reaction', 'Reaksi'), { own: L('I choose the barrier', 'Aku memilih penghalangnya'), x: L('Unknown reaction X', 'Reaksi X yang belum dikenal') }),
      { ...range('barrier', L('Energy barrier Eₐ (kJ/mol)', 'Penghalang energi Eₐ (kJ/mol)'), 75, 100, 5, 85), ...own }, { ...range('heat', L('Energy of the product, ΔH (kJ/mol)', 'Energi produk, ΔH (kJ/mol)'), -60, 40, 10, -30), ...own },
      { ...range('temp', L('Temperature of your flask (°C)', 'Suhu labumu (°C)'), 5, 75, 5, 35), format: (v) => v + ' °C' }, choice('catalyst', L('Catalyst in your flask', 'Katalis di labumu'), { no: L('No', 'Tidak'), yes: L('Yes', 'Ya') }),
    ],
    timeline: { seconds: 5, initial: 0 },
    describe: (s, r) => r.clock && !r.done ? [
      [T('Time ','Waktu ')+time(r.clock),ink],
      [T('Left at 25 °C ','Sisa pada 25 °C ')+remaining(r.leftReference),faint],
      [T('Left in your flask ','Sisa di labumu ')+remaining(r.left),gold],
    ] : r.done ? [[T('Half has reacted after:', 'Separuhnya bereaksi setelah:'), ink], [REFERENCE + ' °C: ' + time(r.reference), faint], [T('your flask: ', 'labumu: ') + time(r.half), gold]] : [[T('Both flasks start with the same violet solution', 'Kedua labu mulai dengan larutan ungu yang sama'), ink], [T('Which one fades first?', 'Mana yang memudar lebih dulu?'), rose]],
    note: (s) => s.reaction === 'x' ? L('The slope of ln(1/t) against 1000/T is −Eₐ ÷ R, with Eₐ in kJ/mol and R = 8.314 J/(mol·K).', 'Kemiringan ln(1/t) terhadap 1000/T adalah −Eₐ ÷ R, dengan Eₐ dalam kJ/mol dan R = 8,314 J/(mol·K).')
      : { en: `The left flask always stays at ${REFERENCE} °C without a catalyst. The catalyst in this sim lowers the barrier by ${CATALYST} kJ/mol. The reactions are made up, with times such as real ones have.`, id: `Labu kiri selalu ${REFERENCE} °C tanpa katalis. Katalis di sim ini menurunkan penghalang sebesar ${CATALYST} kJ/mol. Reaksinya rekaan, dengan waktu seperti pada reaksi sungguhan.` },
    lab: {
      title: L('How high is the barrier?', 'Seberapa tinggi penghalangnya?'),
      predict: L('A solution at 25 °C needs about ten minutes until half of it has faded. How long does it take at 35 °C? And at 45 °C?', 'Suatu larutan pada 25 °C memerlukan sekitar sepuluh menit sampai separuhnya memudar. Berapa lama pada 35 °C? Dan pada 45 °C?'),
      procedure: [
        L('Barrier 85 kJ/mol: play the film at 35, 45 and 55 °C and record. By which factor does the time change for every 10 degrees?', 'Penghalang 85 kJ/mol: putar film pada 35, 45, dan 55 °C dan catat. Dengan faktor berapa waktunya berubah setiap 10 derajat?'),
        L('Stay at 35 °C and change only the energy of the product. Record twice. What happens to the time?', 'Tetap pada 35 °C dan ubah hanya energi produknya. Catat dua kali. Apa yang terjadi pada waktunya?'),
        L('Still at 35 °C: add the catalyst. How many times faster is the reaction? Would 75 °C do as well without the catalyst?', 'Masih pada 35 °C: tambahkan katalis. Berapa kali lebih cepat reaksinya? Apakah 75 °C tanpa katalis bisa menyamainya?'),
        L('Reaction X without catalyst: record at 15, 35, 55 and 75 °C. The points in the graph lie on a line. Work out its slope and from it the barrier.', 'Reaksi X tanpa katalis: catat pada 15, 35, 55, dan 75 °C. Titik-titik di grafik terletak pada satu garis. Hitung kemiringannya dan dari situ penghalangnya.'),
      ],
      columns: [{ ...column('what', L('Reaction', 'Reaksi')), format: String }, { ...column('cat', L('Catalyst', 'Katalis')), format: String }, column('heat', 'ΔH (kJ/mol)', 0), column('T', 'T (K)', 0), { ...column('t', L('Time t for half (s)', 'Waktu t separuhnya (s)')), format: seconds }, column('inverse', '1000/T (1/K)', 3), column('log', 'ln(1/t)', 2)],
      graph: { x: 'inverse', y: 'log' },
      measure: (s, r) => !r.done ? null : { what: reaction(s), cat: s.catalyst === 'yes' ? T('yes', 'ya') : T('no', 'tidak'), heat: s.reaction === 'x' ? null : s.heat, T: r.T, t: r.half, inverse: 1000 / r.T, log: -Math.log(r.half) },
      conclude: L('What makes a reaction fast: a low barrier, a high temperature, or much heat given off? Use your numbers.', 'Apa yang membuat reaksi cepat: penghalang rendah, suhu tinggi, atau banyak kalor yang dilepas? Pakai angkamu.'),
    },
  });
}
