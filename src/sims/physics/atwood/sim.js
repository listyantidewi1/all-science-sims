import { linear, oval } from '../../../lib/apparatus.js';
import { atwood, G, TRAVEL } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, faint, rose } from '../../../lib/experiment.js';

function draw({ ctx,w,h,line,arrow,dot,label,box }, s, r) {
  const cx=w/2, R=Math.min(90,w*.224,h*.149), cy=29+R;
  const top=cy+R+30, bottom=h-42, mid=(top+bottom)/2, scale=(bottom-top)/(2*TRAVEL);
  const metal=(x,width) => linear(ctx,x,width,['#425871','#c3d6e4','#f4f9fc','#889bae','#394d64']);
  // Rotation follows the string, with positive displacement down on the left.
  box(cx-R-27,7,2*R+54,12,metal(cx-R-27,2*R+54),4);
  for (const side of [-1,1]) dot(cx+side*(R+15),13,3,'#1a2735');
  box(cx-7,15,14,cy-15,metal(cx-7,14),2);
  dot(cx,cy,R+3,metal(cx-R,R*2),'#25394c',2);
  dot(cx,cy,R-6,'#1b324a','#455c73');
  for (let j=0;j<6;j++) {
    const a=-r.y*scale/R+j*Math.PI/3;
    const X=radius=>cx+radius*Math.cos(a), Y=radius=>cy+radius*Math.sin(a);
    line([[cx,cy],[X(R-8),Y(R-8)]],'#7792ab',7);
    line([[cx,cy-1],[X(R-8),Y(R-8)-1]],'#c3d4df',1.5);
    if (!j) dot(X(R-13),Y(R-13),4,gold,'#58482f',1);
  }
  dot(cx,cy,13,metal(cx-13,26),'#2d4253',1);
  dot(cx,cy,6,'#233c51','#d0e5fb',1);

  label('m',cx,top-15,ink,'center',13);
  for (let i=-15;i<=15;i++) {
    const y=mid+i*scale/10, major=i%5===0;
    for (const side of [-1,1]) {
      line([[cx+side*20,y],[cx+side*(major?29:24),y]],major?'#bad0e1':'#516d85',major?1.6:1);
      if (major) line([[cx+side*30,y],[cx+side*(R+34),y]],i?'#344c64':'#879fb8',1,[3,4]);
    }
    if (major) label(i?fmt(Math.abs(i)/10,1):'0',cx,y,ink,'center',12);
  }
  const y1=mid+r.y*scale, y2=mid-r.y*scale;
  ctx.beginPath();
  ctx.moveTo(cx-R,y1-23);
  ctx.lineTo(cx-R,cy);
  ctx.arc(cx,cy,R,Math.PI,2*Math.PI);
  ctx.lineTo(cx+R,y2-23);
  ctx.strokeStyle='#e8d3a2';
  ctx.lineWidth=3;
  ctx.stroke();

  for (const side of [-1,1]) {
    const left=side<0, x=cx+side*R, y=left?y1:y2, m=left?s.m1:s.m2;
    const z=Math.min(R*.89,40+16*Math.cbrt(m/15));
    const color=left?blue:gold;
    const body=linear(ctx,x-z/2,z,left ? ['#145786','#53bada','#adf1ff','#4898cb','#114266'] :
      ['#a35f19','#ffbe4a','#fff3a8','#efac3d','#93521f']);
    line([[x-side*z/2,y],[cx+side*31,y]],color,2.5);
    dot(cx+side*31,y,3.1,color);
    dot(x,y-23,5,'#203950','#c8d5df',2);
    box(x-5,y-20,10,7,metal(x-5,10),1);
    box(x-z/2,y-17,z,36,body,2);
    oval(ctx,x,y+18,z/2,4,body);
    oval(ctx,x,y-17,z/2,4,color,'#263d52');
    box(x-z/2+1,y-11,z-2,24,'#102438',3);
    label(left?'m₁':'m₂',x,y,color,'center',16);
    box(x-28,y+23,56,17,'#091623',4);
    label(fmt(m,1)+' kg',x,y+31,ink,'center',13);
    if (Math.abs(r.v)>.001) {
      const d=Math.sign(-side*r.v), ax=x+side*(z/2+14);
      arrow(ax,y-d*15,ax,y+d*15,d<0?mint:rose,3);
    }
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'atwood', model: atwood, draw,
    timeline: { seconds: (s) => atwood(s, 0).end },
    fields: [
      { ...range('m1', L('Mass m₁ (kg)', 'Massa m₁ (kg)'), 0.5, 15, 0.1, 5, 'kg'), paramKey: 'mass-m1-kg' },
      { ...range('m2', L('Mass m₂ (kg)', 'Massa m₂ (kg)'), 0.5, 15, 0.1, 3, 'kg'), paramKey: 'mass-m2-kg' },
    ],
    describe: (s, r) => [
      [T('Weights', 'Berat') + ': ' + fmt(s.m1 * G) + ' N · ' + fmt(s.m2 * G) + ' N'],
      [T('Force meter in the string', 'Pengukur gaya pada tali') + ': ' + (r.time ? fmt(r.tension) + ' N' : T('let go to read it', 'lepaskan untuk membacanya')), gold],
      ['t = ' + fmt(r.time) + ' s · ' + T('moved', 'berpindah') + ' ' + fmt(Math.abs(r.y)) + ' / ' + fmt(TRAVEL, 1) + ' m · ' + fmt(Math.abs(r.v)) + ' m/s', mint],
    ],
    note: L('The pointers show distance from the starting line in metres. Arrows show direction. Both masses start at rest and can move 1.5 m. The string and pulley are light and there is no friction. g = 9.8 m/s². Playback is in real time.',
      'Penunjuk menunjukkan jarak dari garis awal dalam meter. Panah menunjukkan arah. Kedua massa mulai dari diam dan dapat bergerak 1,5 m. Tali dan katrol ringan dan tidak ada gesekan. g = 9,8 m/s². Gerak ditampilkan dalam waktu nyata.'),
    lab: {
      title: L('Same total, different difference', 'Jumlah sama, selisih berbeda'),
      predict: L('5 kg hangs on each side. You move 1 kg from the right to the left, so 6 kg and 4 kg. Will the heavy side fall almost as fast as a dropped stone? Will the pull in the string be 6 kg’s weight, 4 kg’s weight, or something between?',
        'Di tiap sisi tergantung 5 kg. Kamu memindahkan 1 kg dari kanan ke kiri, menjadi 6 kg dan 4 kg. Apakah sisi yang berat jatuh hampir secepat batu yang dijatuhkan? Apakah tarikan pada tali sebesar berat 6 kg, berat 4 kg, atau di antaranya?'),
      procedure: [
        L('Set 5 kg and 5 kg. Play to the end and record.', 'Atur 5 kg dan 5 kg. Putar sampai selesai lalu catat.'),
        L('Keep the total at 10 kg: try 6 and 4, 7 and 3, 8 and 2, 9 and 1. Record each time.', 'Pertahankan jumlah 10 kg: coba 6 dan 4, 7 dan 3, 8 dan 2, 9 dan 1. Catat setiap kali.'),
        L('Now keep the difference at 2 kg: try 3 and 1, then 13 and 11. Record both.', 'Sekarang pertahankan selisih 2 kg: coba 3 dan 1, lalu 13 dan 11. Catat keduanya.'),
        L('For each row, compare the force in the string with the two weights.', 'Untuk setiap baris, bandingkan gaya pada tali dengan kedua berat.'),
      ],
      columns: [
        column('m1', L('m₁ (kg)', 'm₁ (kg)'), 1), column('m2', L('m₂ (kg)', 'm₂ (kg)'), 1), column('diff', L('m₁ − m₂ (kg)', 'm₁ − m₂ (kg)'), 1), column('total', L('m₁ + m₂ (kg)', 'm₁ + m₂ (kg)'), 1),
        column('time', L('Time for 1.5 m (s)', 'Waktu untuk 1,5 m (s)')), column('a', L('Acceleration 2s/t² (m/s²)', 'Percepatan 2s/t² (m/s²)')), column('tension', L('Force in the string (N)', 'Gaya pada tali (N)')),
      ],
      graph: { x: 'diff', y: 'a' },
      measure(s, r) {
        if (r.time < r.end) throw new Error(T('Play to the end first', 'Putar sampai selesai dahulu'));
        const diff = Number((s.m1 - s.m2).toFixed(1));
        return { m1: s.m1, m2: s.m2, diff, total: Number((s.m1 + s.m2).toFixed(1)), time: diff ? r.time : null, a: diff ? (Math.sign(diff) * 2 * TRAVEL) / r.time ** 2 : 0, tension: r.tension };
      },
      conclude: L('How does the acceleration depend on the difference, and how on the total? Explain why the force in the string lies between the two weights.',
        'Bagaimana percepatan bergantung pada selisih, dan bagaimana pada jumlah massa? Jelaskan mengapa gaya pada tali berada di antara kedua berat.'),
    },
  });
}
