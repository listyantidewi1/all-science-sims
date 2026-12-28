import { meter, oval, glass, linear } from '../../../lib/apparatus.js';
import { mix, SECONDS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, rose, ink, faint, grid } from '../../../lib/experiment.js';

const SAMPLE = { water: L('Hot water', 'Air panas'), aluminium: L('Aluminium', 'Aluminium'), iron: L('Iron', 'Besi'), copper: L('Copper', 'Tembaga'), lead: L('Lead', 'Timbal'), x: L('Unknown metal X', 'Logam X yang belum dikenal'), oil: L('Hot cooking oil', 'Minyak goreng panas') };
const DENSE = { aluminium: 2.7, iron: 7.9, copper: 8.96, lead: 11.3, x: 7.3 }, FACE = { aluminium: [203, 213, 225], iron: [122, 136, 155], copper: [201, 119, 66], lead: [104, 116, 139], x: [167, 139, 250] };

function block({ctx,line},sample,x,bottom,size,anchor) {
  const a = x-size/2, y = bottom-size, d = size*.22;
  const shade = k => 'rgb('+FACE[sample].map(v=>Math.round(v*k)).join(',')+')';
  line([[x,anchor],[x,y]],'#c7d9e8',1.8);
  ctx.fillStyle = linear(ctx,a,size,[shade(.75),shade(1.2),shade(.9)]);
  ctx.fillRect(a,y,size,size);
  ctx.fillStyle = shade(.6);
  ctx.fill(new Path2D(`M${a+size} ${y} l${d} ${-d} v${size} l${-d} ${d}Z`));
  ctx.fillStyle = shade(1.32);
  ctx.fill(new Path2D(`M${a} ${y} l${d} ${-d} h${size} l${-d} ${d}Z`));
  oval(ctx,x,y-d/2,d*.55,d*.2,'#455b6c');
}

function draw(g,s,r) {
  const {w,h,ctx,line,dot,box,label} = g;
  const top = 76, bottom = h*.48, started = r.time>0;
  const foam = s.cup==='foam', oil = s.sample==='oil';
  const x = w*.65, R = Math.min(w*.19,(bottom-top)*.75);
  const a = x-R, b = x+R, side = w*.22;
  const water = ['#194f93','#60cffe','#1978c4'], amber = ['#ad6513','#ffdc56','#d88e12'];
  const liquid = (l,y,width,depth,colors)=>{
    box(l,y,width,depth,linear(ctx,l,width,colors),0);
    oval(ctx,l+width/2,y,width/2,Math.min(depth/3,4),colors[1],'#ffffff75');
  };
  const sampleSize = r.liquid?0:Math.cbrt(s.m1/DENSE[s.sample])*(bottom-top)*.099;
  if (!started) {
    if (r.liquid) {
      const radius = R*.55, base = bottom-32, depth = (base-top)*s.m1/340;
      liquid(side-radius,base-depth,2*radius,depth,oil?amber:water);
      glass(ctx,new Path2D(`M${side-radius-5} ${top-5} l5 5 V${base} h${radius*2} V${top}`),side,radius);
      oval(ctx,side,top,radius,4,'#c2ecff1a','#c2ecff');
    } else block(g,s.sample,side,bottom-32,sampleSize,48);
    label(s.T1+' °C',side,bottom-12,rose,'center',16);
  } else {
    label(fmt(r.time,0)+' s',side,top+22,ink,'center',20);
    label(T('Water rise','Kenaikan suhu air'),side,top+50,blue,'center',14);
    label(fmt(r.cool-s.T2,1)+' °C',side,top+73,blue,'center',16);
  }
  label(T('Sample ','Sampel ')+s.m1+' g',side,29,rose,'center',14);
  // Cutaway, not to scale. Keep the probe immersed even in the smallest water charge.
  const depth = bottom-top-11, added = !started?0:r.liquid?s.m1/(oil ? .92 : 1):s.m1/DENSE[s.sample];
  const fill = depth*(.23+.77*(s.m2+added)/630);
  const body = new Path2D(`M${a} ${top} V${bottom} H${b} V${top}`);
  oval(ctx,x,bottom+12,R+15,8,'#040b16');
  oval(ctx,x,top,R,7,'#a4daf62b','#c4deee');
  const size = Math.min(sampleSize,R*.68);
  const level = bottom-Math.max(fill,started?size*1.22+10:0);
  const film = started && oil?(bottom-level)*added/(s.m2+added):0;
  liquid(a,level+film,2*R,bottom-level-film,water);
  if (film) liquid(a,level,2*R,film,amber);
  if (started && !r.liquid) block(g,s.sample,x-R*.33,bottom-5,size,top-20);
  meter(g,x+R*.49,9,bottom-3,fmt(r.cool,1)+' °C');
  box(a,level,2*R,bottom-level,'#b4efff30',0);
  if (foam) {
    line([[a-5,top],[a-5,bottom+6],[b+5,bottom+6],[b+5,top]],'#e1edf6',10);
    line([[a,top],[a,bottom],[b,bottom],[b,top]],'#96b1ca',2);
  } else glass(ctx,body,x,R);
  if (started) {
    box(a-14,top-6,2*R+28,12,linear(ctx,a,2*R,['#8aaabd','#e5f2fa','#90acbf']),5);
    oval(ctx,x+R*.49,top-5,7,2,'#40516c');
  }
  label(T('Cutaway · not to scale','Penampang · tanpa skala'),w/2,bottom+34,faint,'center',13);

  const g0 = 46, g1 = w - 18, y0 = h * 0.67, y1 = h * 0.88, low = s.T2 - 2, range10 = Math.max(10, Math.ceil((r.end - low) / 10) * 10), step = range10 > 40 ? 20 : range10 > 20 ? 10 : range10 > 10 ? 5 : 2, X = (t) => g0 + (g1 - g0) * t / SECONDS, Y = (v) => y1 - (y1 - y0) * (v - low) / range10;
  for (let v = Math.ceil(low / step) * step; v <= low + range10; v += step) { line([[g0, Y(v)], [g1, Y(v)]], grid, 1); label(String(v), g0 - 6, Y(v), faint, 'right', 13); }
  for (let t = 0; t <= SECONDS; t += 60) { line([[X(t), y1], [X(t), y1 + 5]], faint, 1.5); label(String(t), X(t), y1 + 14, faint, 'center', 13); } label(T('Water (°C)','Air (°C)'), g0, y0 - 17, blue, 'left', 13); label(T('time (s)', 'waktu (s)'), g1, y1 + 29, faint, 'right', 13);
  if (started) line(Array.from({ length: 201 }, (_, i) => [X(r.time * i / 200), Y(r.at(r.time * i / 200))]), gold, 2.5); dot(X(r.time), Y(r.cool), 5, gold);
}


export function mount(root) {
  const name = (s) => T(SAMPLE[s.sample].en, SAMPLE[s.sample].id), CUP = { foam: L('Foam cup with lid', 'Gelas busa bertutup'), glass: L('Glass beaker (100 g)', 'Gelas kaca (100 g)') };
  return experiment(root, {
    id: 'calorimetry', model: mix, draw,
    fields: [
      choice('sample', L('Hot sample', 'Benda panas'), SAMPLE),
      range('m1', L('Mass of the hot sample (g)', 'Massa benda panas (g)'), 50, 300, 50, 100, 'g'), range('T1', L('Its temperature (°C)', 'Suhunya (°C)'), 40, 100, 5, 100, '°C'),
      range('m2', L('Mass of the cool water (g)', 'Massa air dingin (g)'), 50, 300, 50, 100, 'g'), range('T2', L('Temperature of the cool water (°C)', 'Suhu air dingin (°C)'), 5, 30, 5, 20, '°C'),
      choice('cup', L('Cup', 'Wadah'), CUP),
    ],
    timeline: { seconds: 6, initial: 0 },
    describe: (s, r) => [[r.time ? T('After ', 'Setelah ') + fmt(r.time, 0) + ' s' : name(s) + ': ' + s.m1 + ' g', ink], [T('Water: ', 'Air: ') + fmt(r.cool, 1) + ' °C', gold], ...(r.done ? [] : [[T('Play the film to the end', 'Putar film sampai selesai'), faint]])],
    note: (s) => s.sample === 'x' ? L('One gram of water takes in 4.18 J for each °C. For metals, in J for each gram and °C: magnesium 1.02, titanium 0.52, copper 0.39, tin 0.23, lead 0.13.', 'Satu gram air menyerap 4,18 J untuk setiap °C. Untuk logam, dalam J untuk setiap gram dan °C: magnesium 1,02; titanium 0,52; tembaga 0,39; timah 0,23; timbal 0,13.')
      : s.sample === 'oil' ? L('One gram of water takes in 4.18 J for each °C. Oil and water do not mix, but stirring lets them exchange heat. Real hot oil can burn you.', 'Satu gram air menyerap 4,18 J untuk setiap °C. Minyak dan air tidak bercampur, tetapi pengadukan membuat keduanya bertukar kalor. Minyak panas sungguhan bisa melukai kulitmu.')
        : L('One gram of water takes in 4.18 J for each °C. The cup has a lid and is stirred; heat lost to the room is left out. The foam cup itself takes in almost nothing, and how fast the water warms is only a rough value.', 'Satu gram air menyerap 4,18 J untuk setiap °C. Wadahnya bertutup dan diaduk; kalor yang hilang ke ruangan diabaikan. Gelas busa sendiri hampir tidak menyerap kalor, dan cepatnya air menghangat hanya nilai kasar.'),
    lab: {
      title: L('Who gives off more heat?', 'Mana yang melepas lebih banyak kalor?'),
      predict: L('200 g of iron at 100 °C goes into 100 g of water at 20 °C. Will the water end up closer to 100 °C or to 20 °C?', '200 g besi bersuhu 100 °C masuk ke 100 g air bersuhu 20 °C. Apakah suhu akhir air lebih dekat ke 100 °C atau ke 20 °C?'),
      procedure: [
        L('Hot water first: 100 g at 100 °C into 100 g at 20 °C. Predict the final temperature, play the film to the end and record. Then use 200 g of hot water.', 'Mulai dengan air panas: 100 g pada 100 °C ke 100 g pada 20 °C. Ramalkan suhu akhirnya, putar film sampai selesai, dan catat. Lalu gunakan 200 g air panas.'),
        L('Now 200 g of iron at 100 °C into 100 g of water at 20 °C. Record.', 'Sekarang 200 g besi 100 °C ke 100 g air 20 °C. Catat.'),
        L('Heat taken in by the water = 4.18 × mass of the water × its rise in temperature. Calculate it. How much heat does each gram of iron give off for each °C it cools?', 'Kalor yang diserap air = 4,18 × massa air × kenaikan suhunya. Hitunglah. Berapa kalor yang dilepas tiap gram besi untuk setiap °C penurunan suhunya?'),
        L('Do the same with aluminium, copper and lead, and then with metal X. What is X?', 'Lakukan hal yang sama dengan aluminium, tembaga, dan timbal, lalu dengan logam X. Apa X itu?'),
        L('Repeat iron in the glass beaker. Why does your calculation now give too small a number?', 'Ulangi besi di gelas kaca. Mengapa hitunganmu sekarang menghasilkan angka yang terlalu kecil?'),
      ],
      columns: [{ ...column('what', L('Hot sample', 'Benda panas')), format: String }, column('m1', L('Its mass (g)', 'Massanya (g)'), 0), column('T1', L('Its start (°C)', 'Suhu awalnya (°C)'), 0), column('m2', L('Water (g)', 'Air (g)'), 0), column('T2', L('Water, start (°C)', 'Air, awal (°C)'), 0), column('end', L('Water, end (°C)', 'Air, akhir (°C)'), 1), { ...column('cup', L('Cup', 'Wadah')), format: String }],
      graph: { x: 'm1', y: 'end' },
      measure: (s, r) => !r.done ? null : { what: name(s), m1: s.m1, T1: s.T1, m2: s.m2, T2: s.T2, end: r.cool, cup: T(CUP[s.cup].en, CUP[s.cup].id) },
      conclude: L('Which has to give off more heat to cool by 1 °C: one gram of water or one gram of metal? What does that mean for the final temperature?', 'Mana yang harus melepas lebih banyak kalor untuk turun 1 °C: satu gram air atau satu gram logam? Apa artinya bagi suhu akhir?'),
    },
  });
}
