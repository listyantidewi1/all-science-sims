import { linear, oval } from '../../../lib/apparatus.js';
import { steel, liquid, vessel } from '../bench.js';
import { density, LIQUIDS, START, eggDepth } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const BLOCK = { wood: L('Wood', 'Kayu'), cork: L('Cork', 'Gabus'), ice: L('Ice', 'Es'), plastic: L('Plastic', 'Plastik'), aluminium: L('Aluminium', 'Aluminium'), iron: L('Iron', 'Besi'), gold: L('Gold', 'Emas'), x: L('Unknown X', 'Bahan X'), y: L('Unknown Y', 'Bahan Y') };
const COLOUR = { wood: '#a86f2d', cork: '#d4a373', ice: '#cdeeff', plastic: '#f472b6', aluminium: '#cbd5e1', iron: '#7a889b', gold: '#facc15', x: '#a78bfa', y: '#a78bfa' };
const LAYER = [L('Oil','Minyak'),L('Water','Air'),L('Honey','Madu')];
const PLACE = [L('floats on the oil', 'terapung di minyak'), L('between oil and water', 'di antara minyak dan air'), L('between water and honey', 'di antara air dan madu'), L('at the bottom', 'di dasar')];
function balance({ctx,box,label,line},x,y,width,mass) {
  const left=x-width/2;
  oval(ctx,x,y+73,width*.52,8,'#020913aa');
  box(left+10,y+60,width-20,14,'#435365',5);
  box(left+2,y+9,width-4,58,steel(ctx,left,width),9);
  box(left+7,y+16,width-14,45,'#314359',7);
  box(left+12,y+21,width-24,34,'#062727',5);
  label(fmt(mass,1)+' g',x,y+39,'#92ffcf','center',width<135?16:19);
  box(left,y,width,10,steel(ctx,left,width),4);
  line([[left+3,y+1],[left+width-3,y+1]],ink,1.5);
}

// A constant section through the height keeps the submerged fraction readable.
function block(g,id,x,bottom,a) {
  const {ctx,box,line,label}=g, l=x-a/2, y=bottom-a;
  ctx.save();
  box(l,y,a,a,COLOUR[id],2);
  ctx.clip();
  if(id==='wood') {
    for(let i=0;i<8;i++) {
      const v=y+a*(i+.5)/8;
      ctx.beginPath(); ctx.moveTo(l,v);
      ctx.bezierCurveTo(x,v-a*.2,x,v+a*.17,l+a,v-2);
      ctx.strokeStyle=i%2?'#68340b99':'#ffda8dcc'; ctx.lineWidth=1.4; ctx.stroke();
    }
    oval(ctx,x+a*.16,y+a*.6,a*.13,a*.05,'#6f3f19','#d19650');
  } else if(id==='cork') {
    for(let i=0;i<48;i++) oval(ctx,l+a*(i*.618%1),y+a*(i*.277%1),1.5,.9,i%2?'#805437':'#f0c89b');
  } else if(id==='ice') {
    line([[l,y+a*.35],[x,y+a*.2],[l+a,y+a*.53]],'#ffffffaa',2);
    line([[x,y+a*.2],[x-4,bottom]],'#99bce5',1.5);
  } else if(id==='x'||id==='y') {
    label(id.toUpperCase(),x,y+a/2,'#201933','center',Math.min(21,a*.57));
  }
  const metal=['aluminium','iron','gold'].includes(id);
  box(l,y,a,a,linear(ctx,l,a,metal?
    ['#07122273','#ffffffaa','#ffffff09','#0d19345c','#ffffff50']:
    ['#10214045','#ffffff25','#182f463e']),2);
  ctx.restore();
  line([[l,bottom-1],[l,y],[l+a,y]],'#fff4d9be',1.5);
  line([[l+a,y],[l+a,bottom],[l,bottom]],'#1222318a',2);
}

function measure(g,s,r) {
  const {ctx,w,h,line,box,label}=g;
  const u=w*.255, pan=h*.55, x=w*.716, radius=Math.min(w*.13,h*.14);
  const bottom=h-43, Y=v=>bottom-(bottom-51)*v/100;
  const a=Math.cbrt(r.V)*radius*.335;
  label(T('1  Weigh','1  Timbang'),u,23,ink,'center',15);
  label(T('2  Immerse','2  Celupkan'),x,23,ink,'center',15);
  balance(g,u,pan,Math.min(w*.414,225),r.mass);
  block(g,s.block,u,pan,a);
  label(T('Initial level','Skala awal'),u,h-55,blue,'center',14);
  label(START+' cm³',u,h-32,blue,'center',17);
  box(x-radius-11,bottom+6,2*radius+22,11,steel(ctx,x-radius-11,2*radius+22),5);
  vessel(g,x,radius,39,bottom,(l,e)=>{
    liquid(g,l,e,Y(r.level),bottom);
    const m=x-radius*.15;
    line([[m,35],[m,bottom-a-15]],'#dce9f6',2);
    block(g,s.block,m,bottom-15,a);
    box(l+1,Y(r.level),e-l-2,bottom-Y(r.level),'#1683da26',0);
    line([[l,Y(START)],[e,Y(START)]],'#b1eeff',1.7,[5,4]);
    for(let v=5;v<=100;v+=5) {
      const y=Y(v), major=v%10===0;
      line([[e-(major?15:8),y],[e+3,y]],ink,1.6);
      if(major)label(String(v),e+7,y,v===START?blue:ink,'left',13);
    }
  });
  label('cm³',x,h-12,ink,'center',14);
}

function columnView(g,s,r) {
  const {w,h,label,box}=g, x=w*.295, radius=Math.min(w*.225,h*.24);
  const bottom=h-26, high=(bottom-85)/3;
  const a=Math.cbrt(r.V)*Math.min(high*.19,radius*.24);
  vessel(g,x,radius,21,bottom,(l,e)=>{
    const colours=['#d5b645','#218ac8','#ab511a'];
    LIQUIDS.forEach(([,rho],i)=>{
      const y=85+i*high;
      liquid(g,l,e,y,y+high,colours[i]);
      const name=LAYER[i], u=w*.757;
      label(T(name.en,name.id),u,y+high/2-12,ink,'center',16);
      label(fmt(rho)+' g/cm³',u,y+high/2+11,faint,'center',14);
    });
    const base=r.rest.layer===3?bottom:85+r.rest.layer*high+a*r.rest.part;
    block(g,s.block,x,base,a);
    for(let i=0;i<3;i++) {
      const surface=85+i*high;
      if(surface>=base || surface<=base-a)continue;
      box(x-a/2,surface,a,base-surface,colours[i]+'55',0);
      box(x-a/2-4,surface-1,a+8,2,'#eafaffcd',0);
    }
  });
}

function eggView(g,r) {
  const {ctx,w,h,label,box,line}=g, x=w*.26, radius=Math.min(w*.2,h*.25);
  const b=h-38, top=h*.29, a=radius*.42;
  const y=r.egg.layer?b-a:top+a*(2*eggDepth(r.egg.part)-1);
  vessel(g,x,radius,47,b,(l,e)=>{
    liquid(g,l,e,top,b);
    const shell=new Path2D();
    for(let i=0;i<=100;i++) {
      const t=i*Math.PI/50, z=Math.sin(t);
      shell.lineTo(x+a*(1.38*Math.cos(t)-.25*z*z),y+a*z);
    }
    const shade=ctx.createRadialGradient(x-a*.46,y-a*.55,0,x,y,a*1.48);
    shade.addColorStop(0,'#fff7dc'); shade.addColorStop(.6,'#e9ad76'); shade.addColorStop(1,'#9f5f3d');
    ctx.fillStyle=shade; ctx.fill(shell);
    ctx.save(); ctx.clip(shell);
    for(let i=0;i<58;i++) oval(ctx,x+a*Math.cos(i*13),y+a*Math.sin(i*17),.9,.8,'#823b1838');
    box(l,top,e-l,b-top,'#0069b635',0);
    ctx.restore();
    line([[l+9,top],[e-9,top]],'#dcfaff',1.6);
  });
  const u=w*.744, pan=h*.55, width=Math.min(w*.415,215);
  balance(g,u,pan,width,100*r.water);
  vessel(g,u,width*.245,pan-h*.29,pan-5,(l,e)=>liquid(g,l,e,pan-h*.226,pan-5));
  label('100 cm³',u,pan-h*.29-24,ink);
  label(T('Tared balance','Timbangan ditara'),u,pan+101,faint,'center',14);
}

function draw(g,s,r) {
  if(s.part==='measure') measure(g,s,r);
  else if(s.part==='column') columnView(g,s,r);
  else eggView(g,r);
}

export function mount(root) {
  const only = (...names) => ({ visible: (s) => names.includes(s.part) }), name = (s) => T(BLOCK[s.block].en, BLOCK[s.block].id) + (s.size === '2' ? T(', half', ', setengah') : '');
  const floats = (s, r) => r.egg.layer ? T('sinks', 'tenggelam') : T('floats', 'terapung');
  return experiment(root, {
    id: 'density', model: density, draw,
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { measure: L('Weigh a block and put it in water', 'Timbang balok dan masukkan ke air'), column: L('Drop it into three liquids', 'Jatuhkan ke tiga cairan'), egg: L('Egg in salt water', 'Telur di air garam') }),
      { ...choice('block', L('Block', 'Balok'), BLOCK), ...only('measure', 'column') },
      { ...choice('size', L('Size', 'Ukuran'), { 1: L('Whole block', 'Balok utuh'), 2: L('Cut in half', 'Dipotong setengah') }), ...only('measure', 'column') },
      { ...range('salt', L('Salt in 100 g of water (g)', 'Garam dalam 100 g air (g)'), 0, 30, 1, 0, 'g'), ...only('egg') },
    ],
    describe: (s, r) => s.part === 'measure' ? [[name(s) + ': ' + fmt(r.mass, 1) + ' g', mint], [T('Read the water level on the scale', 'Baca tinggi air pada skala'), blue]]
      : s.part === 'column' ? [[name(s) + ': ' + T(PLACE[r.rest.layer].en, PLACE[r.rest.layer].id), gold]]
        : [[T('100 cm³ of this water', '100 cm³ air ini') + ': ' + fmt(100 * r.water, 1) + ' g', mint], [T('The egg', 'Telurnya') + ' ' + floats(s, r), gold]],
    note: (s) => s.part === 'measure' ? L('Before the block goes in, the cylinder holds 50 cm³ of water. The dashed line marks the start. A thin rod holds the block under water. Read the bottom of the meniscus. For the unknown blocks, in g/cm³: wax 0.95, rubber 1.10, glass 2.50, copper 8.96.', 'Sebelum balok masuk, gelas ukur berisi 50 cm³ air. Garis putus-putus menandai tinggi awal. Batang tipis menahan balok di bawah air. Baca bagian terbawah meniskus. Untuk balok yang belum dikenal, dalam g/cm³: lilin 0,95; karet 1,10; kaca 2,50; tembaga 8,96.')
      : s.part === 'column' ? L('The liquids are shown as if they never mix. Real honey slowly dissolves in water.', 'Cairan digambarkan seolah tidak pernah bercampur. Madu sungguhan perlahan larut dalam air.')
        : L('A fresh egg weighs about 1.08 g for each cm³. The values for salt water are for 20 °C.', 'Telur segar bermassa sekitar 1,08 g untuk setiap cm³. Nilai air garam berlaku pada 20 °C.'),
    lab: {
      title: L('Why do things float?', 'Mengapa benda terapung?'),
      predict: L('Cut a wooden block in half. Does each half float better, worse or the same as the whole block?', 'Potong balok kayu menjadi dua. Apakah tiap potongan terapung lebih baik, lebih buruk, atau sama seperti balok utuh?'),
      procedure: [
        L('Weigh wood, aluminium and iron and read the water level. Volume = level − 50 cm³. Calculate mass ÷ volume for each.', 'Timbang kayu, aluminium, dan besi, lalu baca tinggi airnya. Volume = tinggi air − 50 cm³. Hitung massa ÷ volume untuk masing-masing.'),
        L('Cut each block in half and measure again. What changes and what stays the same?', 'Potong tiap balok menjadi setengah dan ukur lagi. Apa yang berubah dan apa yang tetap?'),
        L('Measure blocks X and Y and find out what they are made of.', 'Ukur balok X dan Y dan cari tahu bahannya.'),
        L('Predict where each block stops in the three liquids. Then drop it and record.', 'Ramalkan di mana tiap balok berhenti di tiga cairan. Lalu jatuhkan dan catat.'),
        L('Egg: add salt one gram at a time. Record the first water in which the egg floats, and what 100 cm³ of it weighs.', 'Telur: tambahkan garam satu gram demi satu gram. Catat air pertama yang membuat telur terapung, dan berapa massa 100 cm³-nya.'),
      ],
      columns: [
        { ...column('what', L('Object', 'Benda')), format: String }, column('mass', L('Mass (g)', 'Massa (g)'), 1), column('level', L('Water level (cm³)', 'Tinggi air (cm³)'), 0),
        { ...column('place', L('Where it stops', 'Tempat berhenti')), format: String }, column('salt', L('Salt (g)', 'Garam (g)'), 0), column('hundred', L('100 cm³ of water (g)', '100 cm³ air (g)'), 1),
      ],
      graph: false,
      measure: (s, r) => {
        const none = { mass: '–', level: '–', place: '–', salt: '–', hundred: '–' };
        return s.part === 'measure' ? { ...none, what: name(s), mass: r.mass, level: r.level } : s.part === 'column' ? { ...none, what: name(s), place: T(PLACE[r.rest.layer].en, PLACE[r.rest.layer].id) } : { ...none, what: T('egg', 'telur'), place: floats(s, r), salt: s.salt, hundred: 100 * r.water };
      },
      conclude: L('Which number tells you whether a block floats: its mass, its volume, or something else? How does the liquid matter?', 'Bilangan mana yang menunjukkan apakah balok terapung: massanya, volumenya, atau yang lain? Apa pengaruh cairannya?'),
    },
  });
}
