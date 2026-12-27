import { impact } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, grid, faint } from '../../../lib/experiment.js';

function draw({w,h,line,label,box,arrow,dot},s,m) {
  const scale=Math.min((w-36)/4.15,(h-98)/2.82);
  const X=x=>w/2+scale*(x-0.13), Y=y=>h/2-scale*y;
  box(12,46,w-24,h-92,'#102e3b',15);
  for(let i=-6;i<=6;i++) line([[X(i/4),Y(-0.9)],[X(i/4),Y(0.9)]],grid,1);
  for(let i=-3;i<=3;i++) line([[X(-1.5),Y(i/4)],[X(1.5),Y(i/4)]],grid,1);
  label(m.t<0?T('A approaches B','A mendekati B'):T('After impact','Setelah tumbukan'),16,23,ink,'left');
  label('t = '+fmt(m.t)+' s',w-16,23,mint,'right');
  const [x,y]=m.start;
  const xy=p=>[X(p[0]),Y(p[1])];
  const start=[X(x-1.2),Y(y)];
  if (m.t>=0) {
    const end=impact(s,1);
    line([xy(m.start),xy(end.A)],blue,2,[5,6]);
    line([[X(0),Y(0)],xy(end.B)],gold,2,[2,5]);
  } else {
    line([start,xy(m.start)],blue,2,[5,6]);
  }
  line([start,...(m.t>=0?[xy(m.start)]:[]),xy(m.A)],blue,3);
  line([[X(0),Y(0)],xy(m.B)],gold,3);
  line([[X(2*x),Y(2*y)],[X(-x),Y(-y)]],faint,1.5,[4,4]);
  for (const [p,text,color,u,v] of [[m.A,'A',blue,m.t<0?s.speed:m.ax,m.t<0?0:m.ay],[m.B,'B',gold,m.t<0?0:m.bx,m.t<0?0:m.by]]) {
    const [a,b]=xy(p), r=scale*0.15;
    dot(a,b,r,color,'#081622',2);
    label(text,a,b,'#091321','center',14);
    const norm=Math.hypot(u,v);
    if (norm>1e-6) {
      const len=r+scale*0.22*norm/s.speed;
      arrow(a+u*r/norm,b-v*r/norm,a+len*u/norm,b-len*v/norm,color);
    }
  }
  arrow(22,h-23,60,h-23); label('+x',67,h-23,ink,'left',14);
  label(T('Up is +y','Atas = +y'),w-16,h-23,ink,'right',14);
  label(T('Contact at 50%','Kontak pada 50%'),w/2,h-23,mint,'center',14);
}

export function mount(root) {
  return experiment(root,{
    id:'collisions-2d',model:impact,draw,timeline:{seconds:s=>9.6/s.speed},
    fields:[
      range('offset',L('Vertical offset of A','Simpangan vertikal A'),-0.27,0.27,0.03,0.18,'m'),
      range('speed',L('Incoming speed of A','Kelajuan awal A'),1,5,0.5,3,'m/s'),
      range('mass',L('Mass of B','Massa B'),0.5,3,0.5,1,'kg'),
      range('e',L('Restitution e','Restitusi e'),0,1,0.1,1),
    ],
    describe:(s,m)=>m.t<0?[
      [T('Before impact','Sebelum tumbukan')+' · (vₓ, vᵧ)'],
      ['A = ('+fmt(s.speed)+'; 0) m/s',blue],
      ['B = (0; 0) m/s',gold],
      [T('Record from 50% onwards','Catat mulai 50%')],
    ]:[
      [T('After impact','Setelah tumbukan')+' · (vₓ, vᵧ)'],
      ['A = ('+fmt(m.ax)+'; '+fmt(m.ay)+') m/s',blue],
      ['B = ('+fmt(m.bx)+'; '+fmt(m.by)+') m/s',gold],
      ['Σp = ('+fmt(m.ax+s.mass*m.bx)+'; '+fmt(m.ay+s.mass*m.by)+') kg·m/s',mint],
      ['Eₖ = '+fmt(s.speed**2/2)+' J → '+fmt(m.energy)+' J'],
    ],
    note:L('Top view at quarter speed. A has mass 1 kg. B starts at rest. Both smooth disks have radius 0.15 m. No friction or spin. Dashed paths predict motion. Arrows compare velocities within one run. Restitution e sets the rebound along the line of centres.',
      'Tampak atas dengan seperempat kecepatan. Massa A 1 kg. B mula-mula diam. Kedua cakram licin berjari-jari 0,15 m. Abaikan gesekan dan putaran. Garis putus-putus memprediksi lintasan. Panah membandingkan kecepatan dalam satu percobaan. Restitusi e mengatur pantulan sepanjang garis pusat.'),
    lab:{
      title:L('Off-centre collisions','Tumbukan tak sepusat'),
      predict:L('How will moving A above or below the centre of B change the vertical velocities?','Bagaimana posisi A di atas atau di bawah pusat B memengaruhi kecepatan vertikal?'),
      procedure:[
        L('Set B to 1 kg, speed to 3 m/s and e to 1. Play at offset 0 m and record.','Atur B ke 1 kg, kelajuan 3 m/s dan e = 1. Putar dengan simpangan 0 m lalu catat.'),
        L('Repeat at +0.09, +0.18, −0.09 and −0.18 m. Record after each impact.','Ulangi pada +0,09; +0,18; −0,09 dan −0,18 m. Catat setelah tiap tumbukan.'),
        L('Keep the offset at −0.18 m. Change only B to 2 kg and repeat.','Pertahankan simpangan −0,18 m. Ubah hanya massa B menjadi 2 kg dan ulangi.'),
      ],
      columns:[column('offset',L('Offset (m)','Simpangan (m)')),column('mass',L('Mass B (kg)','Massa B (kg)')),column('ay','vᵧ A (m/s)'),column('by','vᵧ B (m/s)'),column('energy','Eₖ (J)')],
      graph:{x:'offset',y:'ay'},measure:(s,m)=>{
        if (m.t<0) throw new Error(T('Reach contact at 50% first','Capai titik kontak 50% dahulu'));
        return {offset:s.offset,mass:s.mass,ay:m.ay,by:m.by,energy:m.energy};
      },
      conclude:L('Compare opposite offsets using numbers. Compare mᴀvᵧᴀ + mʙvᵧʙ for both masses of B. Allow for rounding.','Bandingkan simpangan berlawanan dengan angka. Bandingkan mᴀvᵧᴀ + mʙvᵧʙ untuk kedua massa B. Perhatikan pembulatan.'),
    },
  });
}
