import { linear } from '../../../lib/apparatus.js';
import { lift } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

const LOAD = { box: L('Crate, 500 N', 'Peti, 500 N'), bike: L('Motorbike, 1500 N', 'Sepeda motor, 1500 N'), car: L('Car, 12 000 N', 'Mobil, 12 000 N') };
const REST = 45, TALL = 80; // cm: height of the liquid at rest, and of the cylinders

// Both pistons are drawn with one scale: a square piston of 100 cm² is 10 cm wide.
function layout(w, h, s, r) {
  const k = (w * 0.62) / (Math.sqrt(s.A1) + Math.sqrt(r.A2)), w1 = Math.sqrt(s.A1) * k, w2 = Math.sqrt(r.A2) * k, floor = h * 0.93, cm = (h * 0.56) / TALL;
  const gap = w * 0.12, left = (w - w1 - gap - w2) / 2;
  return { w1, w2, x1: left + w1 / 2, x2: left + w1 + gap + w2 / 2, floor, cm, y1: floor - (REST - r.down) * cm, y2: floor - (REST + r.up) * cm, rest: floor - REST * cm, top: floor - TALL * cm, rod: h * 0.17 };
}

function payload({ ctx, box, line, dot }, x, base, size, load) {
  ctx.save();
  ctx.translate(x, base);
  ctx.scale(size / 100, size / 100);
  if (load === 'box') {
    box(-39, -65, 78, 65, '#ffcc81', 3);
    for (let y = -60; y < -5; y += 14) box(-34, y, 68, 13, '#995531', 1);
    line([[-33,-6],[33,-59]], '#efad60', 7);
    for (const a of [-34,34]) for (const b of [-60,-5]) dot(a,b,2,'#573624');
  } else {
    const car = load === 'car', r = car ? 10 : 15;
    if (car) {
      box(-30, -42, 54, 28, '#eb6950', 12);
      box(-24, -38, 42, 18, '#9ad6f1', 6);
      box(-6,-39,4,15,'#173243',0);
      box(-49,-26,98,19,'#ea6044',7);
      box(-47,-24,94,3,'#ffaf79',1);
      box(37,-22,11,6,'#fff7b8',3);
    } else {
      line([[-34,-15],[0,-16],[16,-39],[34,-15]], '#9bb6cc', 6);
      line([[-34,-15],[-18,-35],[14,-35],[5,-17],[-18,-35]], '#ec754e', 7);
      line([[34,-15],[12,-52],[4,-52]], ink, 4);
      box(-33,-42,30,9,'#365471',4);
      box(-7,-46,22,14,'#ffa371',6);
    }
    for (const a of [-34,34]) {
      dot(a,-r,r,'#081322','#536c81',1.5);
      dot(a,-r,r*0.55,faint);
      dot(a,-r,r*0.25,'#182e44');
    }
  }
  ctx.restore();
}

function draw(view, s, r) {
  const { ctx, w, h, line, arrow, dot, box, label } = view;
  const g = layout(w, h, s, r), pipe = 15, plate = 9;
  const metal = (x, width) => linear(ctx, x, width, ['#577899','#e1f6ff','#7896b2','#354e6a']);
  const left = g.x1 - g.w1/2, right = g.x2 + g.w2/2;
  const a = left + g.w1, b = right - g.w2;
  const knob = g.y1 - plate - g.rod;
  const base = g.y2 - plate;
  const accent = r.lifts ? mint : rose;
  const output = fmt(r.up * 10, 2) + ' mm';
  for (const [x, name, value, color] of [
    [w*0.25, T('Push ↓','Dorong ↓'), fmt(r.down,1)+' cm', gold],
    [w*0.75, T('Rise ↑','Kenaikan ↑'), output, accent],
  ]) {
    box(x-w*0.23,9,w*0.46,51,'#081728',9);
    label(name,x,23,color,'center',13);
    label(value,x,44,ink,'center',18);
  }

  box(a-1,g.floor-pipe,b-a+2,pipe,'#107fc1',0);
  line([[a,g.floor-pipe],[b,g.floor-pipe]],faint,3);
  line([[left,g.floor],[right,g.floor]],ink,3);
  for (const [x,width,y,area] of [[left,g.w1,g.y1,s.A1],[b,g.w2,g.y2,r.A2]]) {
    box(x,g.top,width,g.floor-g.top,'#9fdaff10',0);
    box(x,y,width,g.floor-y,linear(ctx,x,width,['#0c5596','#24a9e3','#1783c8','#0c5294']),0);
    for (const X of [x,x+width]) {
      const outer = Math.abs(X-left)<1 || Math.abs(X-right)<1;
      box(X-2,g.top,4,g.floor-g.top-(outer?0:pipe),metal(X-2,4),1);
      box(X-4,g.top-3,8,6,ink,2);
    }
    box(x,y-plate,width,plate,metal(x,width),2);
    box(x,y-3,width,3,gold,1);
    label(fmt(area,0)+' cm²',x+width/2,g.floor+14,gold,'center',14);
  }
  const size = Math.min(g.w2*0.9,h*(s.load==='car'?0.24:0.17));
  payload(view,g.x2,base,size,s.load);
  box(g.x1-4,knob,8,g.rod,metal(g.x1-4,8),1);
  dot(g.x1,knob,10,ink,gold,3);
  arrow(g.x1,knob-43,g.x1,knob-15,gold,3);
  box(g.x1-30,knob-66,60,20,'#102034',5);
  label(s.F1+' N',g.x1,knob-56,gold,'center',14);
  label(fmt(r.weight,0)+' N',g.x2,base-size*(s.load==='car'?0.42:0.65)-13,accent,'center',14);
  line([[left-14,g.rest],[right+14,g.rest]],ink,1,[4,5]);
  // Both tick strips use the same vertical scale, even at a 100:1 area ratio.
  for (const [x,dir,y] of [[left-10,1,g.y1],[right+10,-1,g.y2]]) {
    for (let d=0;d<=30;d+=5) {
      const Y = g.rest+dir*d*g.cm;
      line([[x,Y],[x-dir*(d%10?4:7),Y]],faint,1.5);
    }
    if (Math.abs(y-g.rest)>8) arrow(x-dir*11,g.rest,x-dir*11,y,dir===1?gold:accent,2);
    dot(x,y,3,dir===1?gold:accent);
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'hydraulic-lift', model: lift, draw,
    fields: [
      { ...range('A1', L('Area of the small piston (cm²)', 'Luas piston kecil (cm²)'), 1, 100, 1, 10, 'cm²'), paramKey: 'a1' },
      { ...range('ratio', L('Large piston: how many times the area', 'Piston besar: berapa kali luasnya'), 1, 100, 1, 10), paramKey: 'ratio', format: (v) => '× ' + v },
      choice('load', L('Load on the large piston', 'Beban di piston besar'), LOAD),
      { ...range('F1', L('Force on the small piston (N)', 'Gaya pada piston kecil (N)'), 10, 1000, 10, 100, 'N'), paramKey: 'f1' },
      { ...range('d1', L('Push the small piston down (cm)', 'Dorong piston kecil turun (cm)'), 0, 30, 0.5, 0, 'cm'), paramKey: 'd1' },
    ],
    drag: {
      handle: (s, r, w, h) => { const g = layout(w, h, s, r); return { x: g.x1, y: g.y1 - 9 - g.rod, label: T('Small piston, push down', 'Piston kecil, dorong ke bawah') }; },
      move: (x, y, s, w, h) => { const g = layout(w, h, s, lift({ ...s, d1: 0 })); return { d1: (y + 9 + g.rod - g.rest) / g.cm }; },
    },
    describe: (s, r) => [
      [T('Small piston', 'Piston kecil') + ': ' + s.A1 + ' cm², ' + T('down', 'turun') + ' ' + fmt(r.down, 1) + ' cm', rose],
      [T('Large piston', 'Piston besar') + ': ' + fmt(r.A2, 0) + ' cm², ' + T('up', 'naik') + ' ' + fmt(r.up * 10, 2) + ' mm', mint],
      r.lifts ? [r.down ? T('The load rises.', 'Beban naik.') : T('This force is enough. Push the small piston down.', 'Gaya ini cukup. Dorong piston kecil ke bawah.'), ink]
        : [T('The load does not move, and neither does the small piston.', 'Beban tidak bergerak, begitu juga piston kecil.'), gold],
    ],
    note: L('Drag the small piston or use the slider. Compare the widths of the square pistons. Each tick marks 5 cm from the dashed starting level. Loads and arrows are symbols. The model ignores friction, piston weight and pressure differences due to height.',
      'Seret piston kecil atau gunakan penggeser. Bandingkan lebar kedua piston persegi. Jarak antartanda 5 cm dari garis putus-putus awal. Gambar beban dan panah hanya simbol. Model mengabaikan gesekan, berat piston, dan beda tekanan akibat ketinggian.'),
    lab: {
      title: L('Lift a car with one hand?', 'Mengangkat mobil dengan satu tangan?'),
      predict: L('The large piston has 20 times the area of the small one. What force do you need to lift a car of 12 000 N? If you push the small piston down 20 cm, how far does the car rise?',
        'Luas piston besar 20 kali piston kecil. Berapa gaya yang kamu perlukan untuk mengangkat mobil 12 000 N? Jika piston kecil didorong turun 20 cm, seberapa tinggi mobil naik?'),
      procedure: [
        L('Use the car, 10 cm² and × 20. Find the smallest force that lifts it. Push 20 cm down and record.', 'Gunakan mobil, 10 cm², dan × 20. Cari gaya terkecil yang mengangkatnya. Dorong 20 cm ke bawah lalu catat.'),
        L('Do the same with × 40 and × 60.', 'Lakukan hal yang sama dengan × 40 dan × 60.'),
        L('Go back to × 40 and change the small piston to 20 cm². Does the smallest force change?', 'Kembali ke × 40 dan ubah piston kecil menjadi 20 cm². Apakah gaya terkecilnya berubah?'),
        L('For each row work out force ÷ area for the small piston, and load ÷ area for the large one.', 'Untuk setiap baris, hitung gaya ÷ luas pada piston kecil, dan beban ÷ luas pada piston besar.'),
      ],
      columns: [
        column('load', L('Load (N)', 'Beban (N)'), 0), column('A1', L('Small area (cm²)', 'Luas kecil (cm²)'), 0), column('A2', L('Large area (cm²)', 'Luas besar (cm²)'), 0),
        column('F1', L('Force (N)', 'Gaya (N)'), 0), column('down', L('Small piston down (cm)', 'Piston kecil turun (cm)'), 1), { ...column('up', L('Load up (mm)', 'Beban naik (mm)')), format: v => fmt(v, Number(v.toFixed(1)) !== Number(v.toFixed(2)) ? 2 : 1) },
      ],
      graph: { x: 'A2', y: 'F1' },
      measure: (s, r) => ({ load: r.weight, A1: s.A1, A2: r.A2, F1: s.F1, down: r.down, up: r.up * 10 }),
      conclude: L('What is the same on both sides, and what is different? Multiply force by distance on each side: do you get work for free?',
        'Apa yang sama di kedua sisi, dan apa yang berbeda? Kalikan gaya dengan jarak di tiap sisi: apakah kamu mendapat usaha gratis?'),
    },
  });
}
