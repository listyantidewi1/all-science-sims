import { linear, oval, meter } from '../../../lib/apparatus.js';
import { liquid, steel, vessel } from '../bench.js';
import { dissolve } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink } from '../../../lib/experiment.js';

const SOLUTE = { KNO3: L('Potassium nitrate (KNO₃)', 'Kalium nitrat (KNO₃)'), NaCl: L('Table salt (NaCl)', 'Garam dapur (NaCl)'), Sugar: L('Sugar', 'Gula'), x: L('Unknown crystals X', 'Kristal X yang belum dikenal') };

// The facets are enlarged. The balance, not a count of shapes, measures mass.
function crystals({ctx}, x, floor, grams, width, height) {
  if (grams <= .05) return;
  const layers = Math.ceil(Math.sqrt(grams)*.55);
  const pitch = Math.min(9, height/11);
  const count = Math.max(1,Math.floor(width/pitch));
  const face = new Path2D('M-4 2 L-3 -3 L1 -5 L4 -2 L4 3 L-1 4 Z');
  const light = new Path2D('M-3 -3 L1 -5 L4 -2 L0 0 Z');
  for (let j=0; j<layers; j++) {
    const n = Math.max(1,Math.round(count*(1-.68*j/layers)*Math.min(1,.18+Math.sqrt(grams)/9)));
    for (let i=0; i<n; i++) {
      ctx.save();
      ctx.translate(x+(i-(n-1)/2)*pitch, floor-pitch*(.55+j*.74));
      ctx.scale(pitch/8,pitch/8);
      ctx.rotate(Math.sin(i*13+j*7)*.65);
      ctx.fillStyle=(i+j)%2 ? '#bdd7eb' : '#d2e7f8';
      ctx.fill(face);
      ctx.strokeStyle='#526f92';
      ctx.lineWidth=.85;
      ctx.stroke(face);
      ctx.fillStyle='#fff';
      ctx.fill(light);
      ctx.restore();
    }
  }
}

function draw(g, s, r) {
  const {ctx,w,h,box,line,label,dot}=g;
  const filtered=s.test==='weigh', x=w*.25, scale=w*.75;
  const floor=h*.79, top=h*.255, radius=Math.min(w*.187,h*.234);
  const depth=(floor-top)*(.29+.55*s.water/200);
  const level=floor-depth;
  const size=w<540 ? 14 : 18;

  // The probe is immersed above any sediment. Water mass is printed separately.
  line([[15,floor+7],[w-15,floor+7]],'#476786',2);
  vessel(g,x,radius,top,floor,(left,right)=>{
    meter(g,x+radius*.12,h*.068,level+depth*.36,s.temp+' °C');
    liquid(g,left,right,level,floor,'#3d99c6');
    if (!filtered) crystals(g,x,floor,r.solid,radius*1.74,depth*.66);
    for(let i=1;i<=8;i++) {
      const y=floor-i*(floor-top)/9;
      line([[right-9,y],[right-(i%2 ? 17 : 24),y]],'#e2f8ffb0',1.5);
    }
  });
  label(filtered ? T('Filtrate','Filtrat') : T('After stirring','Setelah diaduk'),x,floor+30,ink,'center',size);
  label(s.water+T(' g water',' g air'),x,floor+54,blue,'center',size);

  // The two views are snapshots taken at different stages of the same experiment.
  const half=Math.min(w*.198,h*.267), left=scale-half, y=floor-80;
  const grams=filtered ? r.solid : s.added;
  label(filtered ? T('After filtering','Setelah disaring') : T('Before mixing','Sebelum dicampur'),scale,h*.122,gold,'center',size);
  oval(ctx,scale,floor+6,half,7,'#03091599');
  box(left+10,floor-12,2*half-20,17,'#050f20');
  box(left,y+13,2*half,64,steel(ctx,left,2*half),10);
  box(left+5,y+22,2*half-10,46,'#20364b',8);
  box(left+10,y+27,2*half-36,36,'#062b2b',5);
  label(fmt(grams,1)+' g',scale-8,y+45,mint,'center',w<380 ? 17 : 20);
  dot(scale+half-15,y+45,6,'#90b6ca','#0c1e31',2);
  box(scale-half*.6,y,half*1.2,15,'#486680');
  box(left,y-7,2*half,11,linear(ctx,left,2*half,['#526887','#fff','#83a5b9']),4);
  oval(ctx,scale,y-7,half,5,'#b6c9d6','#ecfaff');
  const boat=new Path2D();
  boat.moveTo(left+6,y-26);
  boat.lineTo(left+19,y-7);
  boat.lineTo(scale+half-19,y-7);
  boat.lineTo(scale+half-6,y-26);
  ctx.fillStyle='#eddaa9';
  ctx.fill(boat);
  crystals(g,scale,y-12,grams,2*half-40,h*.25);
  ctx.fillStyle='#fff4cba8';
  ctx.fill(boat);
  ctx.strokeStyle='#fff1cc';
  ctx.lineWidth=1.5;
  ctx.stroke(boat);
  label(filtered ? T('Dry residue','Sisa kering') : T('Crystals added','Kristal awal'),scale,floor+30,ink,'center',size);
  label(T('Tared balance','Neraca ditara'),scale,floor+54,blue,'center',size);
}

export function mount(root) {
  const name = (s) => T(SOLUTE[s.solute].en, SOLUTE[s.solute].id);
  return experiment(root, {
    id: 'solubility', model: dissolve, draw,
    fields: [
      choice('solute', L('Crystals', 'Kristal'), SOLUTE),
      range('temp', L('Temperature (°C)', 'Suhu (°C)'), 0, 90, 5, 20, '°C'),
      range('added', L('Crystals added (g)', 'Kristal yang dimasukkan (g)'), 0, 400, 5, 20, 'g'),
      range('water', L('Water (g)', 'Air (g)'), 50, 200, 50, 100, 'g'),
      choice('test', L('Test', 'Uji'), { look: L('Stir and look', 'Aduk dan amati'), weigh: L('Filter, dry and weigh what is left', 'Saring, keringkan, dan timbang sisanya') }),
    ],
    describe: (s,r) => {
      const observed = r.solid>.05 ? T('Crystals are left at the bottom','Ada kristal tersisa di dasar')
        : s.added ? T('Everything has dissolved','Semuanya larut') : T('Only water so far','Baru air saja');
      const mass = T('Left over: ','Sisa: ')+fmt(r.solid,1)+' g';
      return [[name(s)+' · '+s.temp+' °C',ink],
        [s.water+T(' g water · ',' g air · ')+s.added+T(' g added',' g kristal awal'),blue],
        [s.test==='weigh' ? mass : observed,r.solid>.05 ? gold : blue]];
    },
    note: (s) => {
      const info = s.solute === 'x' ? L('X is one of these. Grams that dissolve in 100 g of water at 20 °C and at 80 °C: table salt 36 and 38, potassium chloride 34 and 51, ammonium chloride 37 and 66.', 'X adalah salah satu dari ini. Gram yang larut dalam 100 g air pada 20 °C dan 80 °C: garam dapur 36 dan 38, kalium klorida 34 dan 51, amonium klorida 37 dan 66.')
      : L('The sim waits until nothing changes any more; real crystals need stirring and time. When a solution cools, the extra crystals appear at once here. Published values are used.', 'Sim menunggu sampai tidak ada lagi yang berubah; kristal sungguhan perlu diaduk dan perlu waktu. Saat larutan mendingin, kristal kelebihannya langsung muncul di sini. Nilainya diambil dari data terbitan.');
      return L(info.en+' The crystals are enlarged. The liquid level only indicates how much water you used.',
        info.id+' Kristal diperbesar. Tinggi cairan hanya menunjukkan banyaknya air yang kamu gunakan.');
    },
    lab: {
      title: L('How much can water dissolve?', 'Berapa banyak yang bisa dilarutkan air?'),
      predict: L('100 g of water at 20 °C. Which dissolves more: table salt or potassium nitrate? And at 60 °C?', '100 g air pada 20 °C. Mana yang larut lebih banyak: garam dapur atau kalium nitrat? Dan pada 60 °C?'),
      procedure: [
        L('Potassium nitrate, 20 °C, 100 g of water: add crystals until some stay at the bottom. Then filter, dry and weigh. Dissolved = added − left over.', 'Kalium nitrat, 20 °C, 100 g air: masukkan kristal sampai ada yang tersisa di dasar. Lalu saring, keringkan, dan timbang. Yang larut = yang dimasukkan − sisanya.'),
        L('Repeat at 0, 40 and 60 °C and draw a curve in your notebook. Add enough each time, so that some crystals are left.', 'Ulangi pada 0, 40, dan 60 °C dan gambar kurvanya di buku. Masukkan cukup banyak setiap kali supaya ada kristal tersisa.'),
        L('Do the same with table salt. How do the two curves differ?', 'Lakukan hal yang sama dengan garam dapur. Apa beda kedua kurvanya?'),
        L('Dissolve 100 g of potassium nitrate at 60 °C, then cool to 20 °C. Predict from your curve how many crystals appear, then weigh them.', 'Larutkan 100 g kalium nitrat pada 60 °C, lalu dinginkan ke 20 °C. Ramalkan dari kurvamu berapa banyak kristal yang muncul, lalu timbang.'),
        L('Double the water. What happens to the amount that dissolves? Then find out what X is.', 'Gandakan airnya. Apa yang terjadi pada jumlah yang larut? Lalu cari tahu apa X itu.'),
      ],
      columns: [{ ...column('what', L('Crystals', 'Kristal')), format: String }, column('temp', L('Temperature (°C)', 'Suhu (°C)'), 0), column('water', L('Water (g)', 'Air (g)'), 0), column('added', L('Added (g)', 'Dimasukkan (g)'), 0), column('left', L('Left over (g)', 'Sisa (g)'), 1)],
      graph: { x: 'temp', y: 'left' },
      measure: (s, r) => ({ what: name(s), temp: s.temp, water: s.water, added: s.added, left: s.test === 'weigh' ? r.solid : r.solid > 0.05 ? T('some', 'ada') : T('none', 'tidak ada') }),
      conclude: L('How do temperature and the amount of water change what can dissolve? Which substance would you choose to grow crystals by cooling, and why?', 'Bagaimana suhu dan jumlah air mengubah yang bisa larut? Zat mana yang kamu pilih untuk menumbuhkan kristal dengan pendinginan, dan mengapa?'),
    },
  });
}
