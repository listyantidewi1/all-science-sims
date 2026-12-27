import { race } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, grid, faint } from '../../../lib/experiment.js';

const shapes=[
  [L('Solid sphere','Bola pejal'),blue],
  [L('Solid cylinder','Silinder pejal'),gold],
  [L('Thin ring','Cincin tipis'),mint],
];
const radius=0.25;
function draw({ctx,w,h,label,dot,line,box,arrow},s,{slope,racers,time,omega}) {
  const run=Math.min(w-74,(h-310)/Math.tan(slope));
  const drop=run*Math.tan(slope), start=(w-run)/2;
  const r=Math.min(15,radius*run/(s.length*Math.cos(slope)));
  label(T('Rolling without slipping','Menggelinding tanpa slip'),16,20,ink,'left');
  label(fmt(time,2)+' s',w-16,20,gold,'right');
  racers.forEach(({distance,k,finish},i)=>{
    const [name,color]=shapes[i];
    const y=69+i*59, end=start+run;
    const x=start+run*distance/s.length, cy=y+drop*distance/s.length;
    line([[start,y],[end,y+drop]],grid,8);
    line([[start,y],[x,cy]],color,3);
    line([[end,y+drop-23],[end,y+drop+5]],ink,2,[3,3]);
    // Along the underside of the track, where neither ball nor neighbouring track can cover it.
    ctx.save(); ctx.translate(start,y); ctx.rotate(slope);
    label(T(name.en,name.id),4,14,color,'left',14);
    ctx.restore();
    const bx=x+r*Math.sin(slope), by=cy-r*Math.cos(slope);
    const gradient=ctx.createRadialGradient(bx-r/3,by-r/2,0,bx,by,r);
    gradient.addColorStop(0,'#fff'); gradient.addColorStop(1,color);
    dot(bx,by,r,k===1?'#0d1d31':gradient,color,3);
    const a=distance/radius;
    line([[bx,by],[bx+Math.cos(a)*r,by+Math.sin(a)*r]],k===1?color:'#183247',2);
    if (time>=finish) label('✓',end+21,y+drop-7,color);
  });
  box(10,h-108,w-20,98,'#182e45',12);
  const x=65,y=h-59,d=s.arm*41;
  dot(x,y,41,null,faint,1);
  const theta=omega*time, dx=d*Math.cos(theta),dy=-d*Math.sin(theta);
  line([[x-dx,y-dy],[x+dx,y+dy]],blue,4);
  for (const sign of [-1,1]) dot(x+sign*dx,y+sign*dy,6,gold);
  dot(x,y,4,ink);
  arrow(x+41,y+8,x+41,y-7,mint);
  label(T('Two rotating masses','Dua massa berputar'),125,h-81,ink,'left',15);
  label('L = Iω',125,h-57,mint,'left',17);
  label(T('No external torque','Tanpa torsi luar'),125,h-32,faint,'left',14);
}

export function mount(root) {
  return experiment(root,{
    id:'rotational-dynamics',model:race,draw,
    timeline:{seconds:s=>race(s,1).time},
    fields:[
      range('angle',L('Incline','Sudut bidang'),5,25,1,15,'°'),
      range('length',L('Track length','Panjang lintasan'),3,7,0.5,5,'m'),
      range('arm',L('Spin radius','Jari-jari putaran'),0.25,1,0.05,0.5,'m'),
    ],
    describe:(s,m)=>[
      ...m.racers.map((r,i)=>[
        T(shapes[i][0].en,shapes[i][0].id)+' · '+(m.time>=r.finish
          ? fmt(r.a)+' m/s² · '+T('finish','waktu tempuh')+' '+fmt(r.finish,3)+' s'
          : fmt(r.distance)+' / '+fmt(s.length)+' m'), shapes[i][1]]),
      ['I = '+fmt(m.inertia,3)+' kg·m² · ω = '+fmt(m.omega)+' rad/s · L = 1 kg·m²/s'],
    ],
    note:L('Race from rest with enough friction to roll. g = 9.81 m/s². Icons are enlarged and freeze at the finish. The separate rotor has two 1 kg points on a light rod. Compare fixed radii at the same angular momentum.',
      'Mulai dari diam dengan gesekan yang cukup agar tidak slip. g = 9,81 m/s². Ikon diperbesar dan berhenti di garis akhir. Rotor terpisah memakai dua massa titik 1 kg pada batang ringan. Bandingkan jari-jari pada momentum sudut yang sama.'),
    lab:{
      title:L('A race down the ramp','Lomba di bidang miring'),
      predict:L('Which shape will finish first? Will the order change on a steeper slope?','Bentuk mana yang tiba lebih dulu? Apakah urutannya berubah jika bidang lebih curam?'),
      procedure:[
        L('Use a 5 m track. Set the angle to 5° and play the race. Record once all three have finished.','Pakai lintasan 5 m. Atur sudut 5° dan putar lomba. Catat setelah ketiganya selesai.'),
        L('Repeat at 10°, 15°, 20° and 25°. Keep the length fixed.','Ulangi pada 10°, 15°, 20° dan 25°. Pertahankan panjang lintasan.'),
      ],
      columns:[column('angle',L('Incline (°)','Sudut (°)'),0),column('length',L('Length (m)','Panjang (m)'),1),...shapes.map(([n],i)=>column('t'+i,L(n.en+' (s)',n.id+' (s)'),3))],
      graph:{x:'angle',y:'t0'},
      measure:(s,m)=>{
        if (m.racers.some(r=>m.time<r.finish)) throw new Error(T('Finish the race first','Selesaikan lomba dahulu'));
        return {angle:s.angle,length:s.length,...Object.fromEntries(m.racers.map((r,i)=>['t'+i,r.finish]))};
      },
      conclude:L('Use two rows to compare the order and time gaps. How does mass distribution help explain them?','Gunakan dua baris untuk membandingkan urutan dan selisih waktu. Bagaimana sebaran massa menjelaskannya?'),
    },
  });
}
