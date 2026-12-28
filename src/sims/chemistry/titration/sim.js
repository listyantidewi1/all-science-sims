import { titrate, pH, FLASK } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, grid } from '../../../lib/experiment.js';

const ACID = { hcl: L('Hydrochloric acid, 0.100 mol/L', 'Asam klorida, 0,100 mol/L'), acetic: L('Acetic acid, 0.100 mol/L', 'Asam asetat, 0,100 mol/L'), vinegar: L('Vinegar, diluted 10 times', 'Cuka, diencerkan 10 kali'), x: L('Unknown weak acid X', 'Asam lemah X yang belum dikenal') };
const DYE = {
  phenolphthalein: { from: [205, 222, 240, 0.22], to: [236, 64, 154, 0.85], words: [L('colourless', 'tak berwarna'), L('turning pink', 'mulai merah muda'), L('deep pink', 'merah muda tua')] },
  bromothymol: { from: [240, 206, 40, 0.85], to: [44, 130, 235, 0.85], words: [L('yellow', 'kuning'), L('greenish', 'kehijauan'), L('blue', 'biru')] },
  orange: { from: [226, 60, 48, 0.85], to: [246, 190, 50, 0.85], words: [L('red', 'merah'), L('orange', 'jingga'), L('yellow', 'kuning')] },
};
const colour = (s, r) => { const d = DYE[s.tool]; return d ? `rgba(${d.from.map((v, i) => { const n = v + (d.to[i] - v) * r.shade; return i < 3 ? Math.round(n) : n.toFixed(2); }).join()})` : 'rgba(150,195,240,.3)'; };
const word = (s, r) => { const [a, b, c] = DYE[s.tool].words, q = r.shade <= 0 ? a : r.shade >= 1 ? c : b; return T(q.en, q.id); };
const frame = (w, h) => ({ g0: w * 0.44 + 8, g1: w - 14, y0: h * 0.1, y1: h * 0.84 });

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const meter=s.tool==='meter', x=meter?w*0.19:w*0.42;
  const top=h*0.065, bottom=h*0.44, Y=v=>top+(bottom-top)*v/50;
  const glass=width=>{
    const g=ctx.createLinearGradient(x-width,0,x+width,0);
    for(const [a,c] of [[0,'#81cde956'],[0.12,'#edfaff88'],[0.22,'#96d5ff1c'],[0.7,'#a2d1ed0d'],[0.95,'#c0efff45'],[1,'#efffff70']])g.addColorStop(a,c);
    return g;
  };
  function ellipse(y,rx,ry,fill,stroke){
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.3;ctx.stroke();}
  }
  const edge='#c1e9ff', half=11;
  // Liquid level is the bottom of the concave meniscus. Zero is at the top.
  const y=Y(s.added);
  ctx.fillStyle='#59add68c';ctx.beginPath();ctx.moveTo(x-half,y-3);
  ctx.quadraticCurveTo(x,y+3,x+half,y-3);ctx.lineTo(x+half,bottom);
  ctx.lineTo(x+2,bottom+10);ctx.lineTo(x-2,bottom+10);ctx.lineTo(x-half,bottom);ctx.fill();
  box(x-half,top-9,2*half,bottom-top+9,glass(half),0);
  for(const side of [-1,1]){
    const u=x+side*half;
    line([[u,top-9],[u,bottom],[x+side*2,bottom+10],[x+side*2,bottom+34]],edge,1.6);
  }
  ellipse(top-9,half,2,'#223e58',edge);
  for(let v=0;v<=50;v++){
    const len=v%10===0?13:v%5===0?8:4;
    line([[x+half-len,Y(v)],[x+half,Y(v)]],v%5?'#b8e3fa99':ink,1);
    if(v%10===0)label(String(v),x+17,Y(v),faint,'left',12);
  }
  label('mL',x+42,top,ink,'left',12);
  label('NaOH',x-half-6,h*0.16,blue,'right',12);
  line([[x-half,y-3],[x,y],[x+half,y-3]],'#e4faff',1.5);
  line([[x-21,y],[x-13,y]],gold,2);
  box(x-17,bottom+11,34,9,'#86aac7',3);
  dot(x,bottom+15,7,'#143251',edge,1.3);
  line([[x-5,bottom+15],[x+5,bottom+15]],blue,3);
  // A drop remains attached to the tip. Only the selected volume enters the flask.
  if(s.added<50){
    ctx.beginPath();ctx.moveTo(x,bottom+33);
    ctx.bezierCurveTo(x-11,bottom+48,x+11,bottom+48,x,bottom+33);
    ctx.fillStyle='#88dcff';ctx.fill();
    dot(x-1,bottom+41,1,'white');
  }
  const lip=bottom+53, base=h*0.89, neck=14;
  const radius=Math.min(w*(meter?0.155:0.22),h*0.205);
  const shoulder=lip+16;
  const at=y=>radius-(radius-neck)*(base-y)/(base-shoulder);
  // In a conical frustum, filled volume is proportional to the difference
  // of cubed radii. Use a nominal 100 mL body below the neck.
  const fluidRadius=Math.cbrt(radius**3-(FLASK+s.added)/100*(radius**3-neck**3));
  const level=base-(base-shoulder)*(radius-fluidRadius)/(radius-neck);
  const shape=new Path2D();
  shape.moveTo(x-neck,lip);shape.lineTo(x-neck,shoulder);
  shape.lineTo(x-radius,base);shape.bezierCurveTo(x-radius,base+10,x+radius,base+10,x+radius,base);
  shape.lineTo(x+neck,shoulder);shape.lineTo(x+neck,lip);
  ellipse(base+7,radius+6,6,'#050c18a0');
  ctx.save();ctx.clip(shape);
  ctx.fillStyle=colour(s,r);ctx.fillRect(x-radius,level,2*radius,base-level+12);
  ellipse(level,at(level),4,colour(s,r),'#b3e6ff9c');
  ctx.fillStyle=glass(radius);ctx.fill(shape);
  for(const sign of [-1,1]){
    line([[x+sign*(neck-4),lip+3],[x+sign*(neck-4),shoulder],[x+sign*(radius-7),base-5]],'#ecfaff83',2.5);
  }
  ctx.restore();
  ctx.strokeStyle=edge;ctx.lineWidth=1.8;ctx.stroke(shape);
  ellipse(lip,neck+2,3,'#2c475b',edge);
  label(fmt(FLASK+s.added,1)+' mL',x,h-13,ink,'center',13);
  if(!meter){
    const cx=w*0.79;
    label(T('Colour','Warna'),cx,h*0.43,ink,'center',14);
    dot(cx,h*0.55,30,colour(s,r),edge,1.5);
    label(word(s,r),cx,h*0.68,ink,'center',12);
    return;
  }
  const { g0, g1, y0, y1 } = frame(w, h), X = (v) => g0 + (g1 - g0) * v / 50, P = (v) => y1 - (y1 - y0) * v / 14;
  for (let v = 0; v <= 14; v += 2) { line([[g0, P(v)], [g1, P(v)]], grid, 1); label(String(v), g0 - 6, P(v), faint, 'right', 13); }
  for (let v = 0; v <= 50; v += 10) { line([[X(v), y1], [X(v), y1 + 5]], faint, 1.5); label(String(v), X(v), y1 + 15, faint, 'center', 13); }
  label('pH', g0 - 6, y0 - 16, faint, 'right', 13); label(T('NaOH added (mL)', 'NaOH ditambahkan (mL)'), g1, y1 + 32, faint, 'right', 13);
  const n = Math.round(s.added * 10); if (n) line(Array.from({ length: n + 1 }, (_, i) => [X(i / 10), P(pH(s.acid, i / 10))]), mint, 2.5); dot(X(s.added), P(r.pH), 6, gold);
}

export function mount(root) {
  const name = (s) => T(ACID[s.acid].en, ACID[s.acid].id);
  return experiment(root, {
    id: 'titration', model: titrate, draw,
    fields: [
      choice('acid', L('Acid in the flask (25 mL)', 'Asam di labu (25 mL)'), ACID),
      { ...range('added', L('NaOH added (mL), 0.100 mol/L', 'NaOH ditambahkan (mL), 0,100 mol/L'), 0, 50, 0.1, 0), format: (v) => fmt(v, 1) + ' mL' },
      choice('tool', L('How you follow it', 'Cara mengikutinya'), { meter: L('pH meter', 'pH meter'), phenolphthalein: L('Phenolphthalein', 'Fenolftalein'), bromothymol: L('Bromothymol blue', 'Bromotimol biru'), orange: L('Methyl orange', 'Metil oranye') }),
    ],
    drag: { sideways: true, handle: (s, r, w, h) => { if (s.tool !== 'meter') return {}; const { g0, g1, y0, y1 } = frame(w, h); return { x: g0 + (g1 - g0) * s.added / 50, y: y1 - (y1 - y0) * r.pH / 14, label: T('NaOH added', 'NaOH ditambahkan') }; }, move: (x, y, s, w, h) => { const { g0, g1 } = frame(w, h); return { added: Math.max(0, Math.min(50, 50 * (x - g0) / (g1 - g0))) }; } },
    describe: (s, r) => [[name(s), ink], [T('Added: ', 'Ditambahkan: ') + fmt(s.added, 1) + ' mL', blue], s.tool === 'meter' ? ['pH ' + fmt(r.pH, 2), gold] : [T('Colour: ', 'Warna: ') + word(s, r), gold]],
    note: (s) => s.acid === 'x' ? L('Halfway to the equivalence point the pH is equal to the pKa. X is one of these: chloroacetic acid 2.87, formic acid 3.75, acetic acid 4.76, hypochlorous acid 7.5.', 'Di tengah jalan menuju titik ekuivalen, pH sama dengan pKa. X adalah salah satu dari ini: asam kloroasetat 2,87; asam format 3,75; asam asetat 4,76; asam hipoklorit 7,5.')
      : L('At the equivalence point exactly as many moles of NaOH have been added as there were moles of acid. Values are for 25 °C. Real NaOH burns skin and eyes: wear goggles.', 'Pada titik ekuivalen, mol NaOH yang ditambahkan tepat sama dengan mol asam semula. Nilainya untuk 25 °C. NaOH sungguhan melukai kulit dan mata: pakai kacamata pelindung.'),
    lab: {
      title: L('How much acid is in the flask?', 'Berapa banyak asam di dalam labu?'),
      predict: L('You add 0.100 mol/L NaOH to 25 mL of 0.100 mol/L hydrochloric acid, 1 mL at a time. Draw how the pH will change. Does it rise evenly?', 'Kamu menambahkan NaOH 0,100 mol/L ke 25 mL asam klorida 0,100 mol/L, 1 mL demi 1 mL. Gambarlah perubahan pH-nya. Apakah naiknya merata?'),
      procedure: [
        L('Hydrochloric acid with the pH meter: record at 0, 10, 20 and 24 mL, then every 0.2 mL up to 26 mL, then at 30 and 40 mL.', 'Asam klorida dengan pH meter: catat pada 0, 10, 20, dan 24 mL, lalu setiap 0,2 mL sampai 26 mL, lalu pada 30 dan 40 mL.'),
        L('Do the same with acetic acid. What is different before, at and after 25 mL?', 'Lakukan hal yang sama dengan asam asetat. Apa bedanya sebelum, pada, dan setelah 25 mL?'),
        L('Acetic acid: at which volume does each indicator begin to change, and when has it finished? Which one shows the equivalence point?', 'Asam asetat: pada volume berapa tiap indikator mulai berubah, dan kapan selesai? Mana yang menunjukkan titik ekuivalen?'),
        L('Vinegar, diluted 10 times: find the equivalence point. How many moles of acid were in 25 mL? How strong is the vinegar itself?', 'Cuka yang diencerkan 10 kali: cari titik ekuivalennya. Berapa mol asam di dalam 25 mL? Seberapa pekat cuka aslinya?'),
        L('Acid X: find the equivalence point, then read the pH at half that volume. Which acid is X?', 'Asam X: cari titik ekuivalennya, lalu baca pH pada separuh volume itu. Asam apakah X?'),
      ],
      columns: [{ ...column('what', L('Acid', 'Asam')), format: String }, column('v', L('NaOH added (mL)', 'NaOH ditambahkan (mL)'), 1), column('pH', 'pH', 2), { ...column('colour', L('Colour', 'Warna')), format: String }],
      graph: { x: 'v', y: 'pH' },
      measure: (s, r) => ({ what: name(s), v: s.added, pH: s.tool === 'meter' ? r.pH : null, colour: s.tool === 'meter' ? null : word(s, r) }),
      conclude: L('How do you recognise the equivalence point? Do a strong and a weak acid of the same concentration need the same amount of base, and why?', 'Bagaimana kamu mengenali titik ekuivalen? Apakah asam kuat dan asam lemah dengan konsentrasi sama memerlukan basa sama banyak, dan mengapa?'),
    },
  });
}
