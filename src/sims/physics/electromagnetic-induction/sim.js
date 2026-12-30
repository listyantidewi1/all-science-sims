import { induction, voltage, motion, flux, FROM, CLIP, REACH } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const mv = v => {
  const m=Math.abs(v)*1000;
  if(m<1e-8) return '0 mV';
  return (v>0?'+':'−') + fmt(m,m<1?3:m<10?1:0)+' mV';
};
const scaleFor = peak => [0.002,0.005,0.01,0.02,0.05,0.1,0.2,0.5,1,2,5,10,20].find(v=>v>=peak);
const poleName = north => north ? T('N','U') : 'S';

function draw({ctx,w,h,line,arrow,dot,box,label},s,r) {
  const cx=w/2, y=h*.215, rx=Math.min(10,w*.018), ry=h*.091;
  const X=m=>cx+m*(w-42)/.58, mx=X(r.x), length=X(.05)-cx;
  const north=s.front==='north', count=Math.min(15,Math.max(5,Math.floor(w/47)));
  const max=scaleFor(s.turns*flux(0,s.B)*s.speed*14.32);
  const copper=ctx.createLinearGradient(0,y-ry,0,y+ry);
  ['#ac5327','#ffd898','#bf622f','#fbb974','#843512'].forEach((c,i)=>copper.addColorStop(i/4,c));
  const winding=front=>{
    for(let i=0;i<count;i++){
      ctx.beginPath();
      ctx.ellipse(X(-.03+.06*i/(count-1)),y,rx,ry,0,front?-Math.PI/2:Math.PI/2,front?Math.PI/2:1.5*Math.PI);
      ctx.strokeStyle=front?copper:'#834927';ctx.lineWidth=3;ctx.stroke();
    }
  };
  // Distance is measured between centres. Both halves of the winding use this same axis.
  line([[X(-FROM),24],[X(FROM),24]],faint,1);
  for(const cm of [-24,-12,0,12,24]){
    const x=X(cm/100);
    line([[x,21],[x,28]],ink,1.5);
    label(String(cm),x,11,ink,'center',12);
  }
  label('cm',w-7,12,faint,'right',12);
  line([[mx-4,30],[mx,25],[mx+4,30]],mint,2);
  line([[mx,30],[mx,y-14]],mint,1.3,[3,3]);
  const top=h*.393, bottom=h*.571;
  for(const side of [-1,1]){
    const k=X(.03*side), u=cx+side*w*.42;
    line([[k,y+ry],[k,top-14],[u,top-14],[u,top+8]],'#c58051',2.5);
  }
  winding(false);
  for(const side of [-1,1]){
    const n=side>0?north:!north, x=side>0?mx:mx-length;
    const coat=ctx.createLinearGradient(0,y-14,0,y+14);
    const colors=n?['#fc999d','#d63853','#762639']:['#84caff','#286cc1','#133c74'];
    colors.forEach((c,i)=>coat.addColorStop(i/2,c));
    box(x,y-14,length,28,coat,2);
    line([[x+2,y-12],[x+length-2,y-12]],'#ffffff70',1);
  }
  winding(true);
  // Keep pole labels legible when the magnet passes behind the copper.
  for(const side of [-1,1]){
    const n=side>0?north:!north, x=mx+side*length*.56;
    box(x-8,y-9,16,18,n?'#aa2941':'#174887',3);
    label(poleName(n),x,y,'white','center',13);
  }
  if(r.v) arrow(mx,y+22,mx+Math.sign(r.v)*Math.min(mx-8,w-mx-8,12+18*Math.abs(r.v)),y+22,mint,2.5);
  if(s.poles==='shown' && Math.abs(r.emf)>1e-11){
    for(const side of [-1,1]){
      const n=side*r.emf>0, x=X(side*.068);
      dot(x,y-ry+3,11,n?'#cc3754':'#255fba',ink,1);
      label(poleName(n),x,y-ry+3,'white','center',13);
    }
  }

  // Centre-zero meter and voltage recorder have the same range.
  box(w*.045,top,w*.91,bottom-top,'#58718a',9);
  box(w*.045+2,top+2,w*.91-4,bottom-top-4,'#071827',7);
  label(s.turns+' '+T('turns','lilitan'),w*.09,top+16,ink,'left',13);
  label(mv(r.emf),w*.91,top+16,gold,'right',15);
  for(const side of [-1,1])dot(cx+side*w*.42,top+7,3,'#f0af83');
  const meter=k=>cx+k*w*.35, row=top+(bottom-top)*.58;
  line([[meter(-1),row],[meter(1),row]],faint,1);
  for(let i=-10;i<=10;i++){
    const u=meter(i/10);
    line([[u,row-3],[u,row+(i%5?2:6)]],i?faint:ink,1.3);
    if(i%10===0) label(i===0?'0':(i>0?'+':'−')+fmt(max*1000,0),u,row+16,ink,'center',12);
  }
  line([[cx,row],[meter(r.emf/max),row]],gold,4);
  dot(meter(r.emf/max),row,5,gold,'#0a1724',1.5);

  const left=61,right=w-21, t0=h*.67, base=h-29, mid=(t0+base)/2;
  const tx=t=>left+(right-left)*t/CLIP, Y=k=>mid-k*(mid-t0);
  for(let i=0;i<=5;i++){
    const u=tx(i/2);
    line([[u,t0],[u,base]],grid,1);
    label(fmt(i/2,1),u,base+15,ink,'center',12);
  }
  for(const k of [-1,0,1]){
    line([[left,Y(k)],[right,Y(k)]],k?grid:faint,1);
    label(fmt(k*max*1000,0),left-7,Y(k),ink,'right',12);
  }
  label('mV',left-7,t0-17,gold,'right',13);
  label(T('Time (s)','Waktu (s)'),right,t0-17,ink,'right',12);
  const steps=Math.max(1,Math.ceil(r.t*300));
  const times=Array.from({length:steps+1},(_,i)=>i*r.t/steps);
  // Include both exact extrema even for a fast pass between two samples.
  for(const offset of [-REACH/2,0,REACH/2]){
    const t=(FROM+offset)/s.speed;
    if(t<r.t) times.push(t);
  }
  times.sort((a,b)=>a-b);
  if(s.fluxline==='shown'){
    const value=t=>(north?1:-1)*flux(motion(t,s)[0],s.B)/flux(0,s.B);
    line(times.map(t=>[tx(t),Y(value(t))]),blue,2,[5,4]);
    label('Φ / |Φ|max',left+14,t0-17,blue,'left',12);
    for(const k of [-1,1]) label(k>0?'+1':'−1',right+2,Y(k),blue,'left',11);
  }
  line(times.map(t=>[tx(t),Y(voltage(t,s)/max)]),gold,2.4);
  dot(tx(r.t),Y(r.emf/max),4,gold);
}

const peakColumn=(key,name)=>({
  ...column(key,name),
  format:value=>typeof value==='number'?value.toFixed(value && Math.abs(value)<10?1:0):value,
});
const shown = (en, id) => ({ hidden: L('Hidden', 'Tersembunyi'), shown: L(en, id) });
export function mount(root) {
  return experiment(root, {
    id: 'electromagnetic-induction', model: induction, draw,
    timeline: { seconds: 6, initial: 0, keep: ['fluxline', 'poles'], label: L('Progress of 2.5 seconds', 'Kemajuan 2,5 detik') },
    fields: [
      { ...choice('path', L('Movement', 'Gerakan'), { through: L('Straight through the coil', 'Menembus kumparan'), hold: L('In, then hold still', 'Masuk, lalu diam'), back: L('In, then pull out again', 'Masuk, lalu tarik keluar') }), paramKey: 'movement' },
      { ...range('speed', L('Speed of the magnet (m/s)', 'Kelajuan magnet (m/s)'), 0.2, 1.5, 0.05, 0.5, 'm/s'), paramKey: 'speed' },
      { ...range('turns', L('Turns of the coil', 'Jumlah lilitan'), 10, 500, 10, 100), paramKey: 'turns' },
      { ...range('B', L('Magnet strength (T)', 'Kekuatan magnet (T)'), 0.05, 0.5, 0.01, 0.2, 'T'), paramKey: 'b' },
      { ...choice('front', L('Pole in front', 'Kutub di depan'), { north: L('North pole', 'Kutub utara'), south: L('South pole', 'Kutub selatan') }), paramKey: 'pole' },
      { ...choice('fluxline', L('Flux through the coil', 'Fluks melalui kumparan'), shown('Shown as a dashed line', 'Ditampilkan sebagai garis putus-putus')), paramKey: 'flux' },
      { ...choice('poles', L('Poles of the coil', 'Kutub kumparan'), shown('Shown while current flows', 'Ditampilkan saat arus mengalir')), paramKey: 'coil-poles' },
    ],
    describe: (s, r) => [
      [T('Time', 'Waktu') + ': ' + fmt(r.t, 2) + ' s · ' + T('meter', 'alat ukur') + ': ' + mv(r.emf), gold],
      [T('Position','Posisi')+' '+fmt(100*r.x,1)+' cm · '+s.turns+' '+T('turns','lilitan'),mint],
      ...(s.fluxline==='shown'?[[T('Flux per turn','Fluks tiap lilitan')+' '+fmt(r.flux*1e6,2)+' μWb',blue]]:[]),
      ...(s.poles==='shown'?[[T('Coil, left to right','Kumparan, kiri ke kanan')+' · '+(Math.abs(r.emf)<1e-11?'–':poleName(r.emf<0)+' → '+poleName(r.emf>0)),ink]]:[]),
      [T('Largest so far', 'Terbesar sejauh ini') + ': ' + (r.kicks.filter((k) => k !== null).map(mv).join(T(', then ', ', lalu ')) || '–'), rose],
    ],
    note: L('The film runs slowly. The windings are symbolic. The dashed trace uses the right scale and shows flux relative to its maximum magnitude. The needle and the graph change their scale with your settings, so compare the numbers.',
      'Gerakan diperlambat. Lilitan digambar secara skematis. Garis putus-putus memakai skala kanan dan menunjukkan fluks relatif terhadap besar fluks maksimum. Skala jarum dan grafik mengikuti pengaturanmu, jadi bandingkan angkanya.'),
    lab: {
      title: L('Make a voltage with a magnet', 'Membuat tegangan dengan magnet'),
      predict: L('You push a magnet into a coil and then hold it still inside. When does the meter move: only on the way in, only while it is inside, or all the time?', 'Kamu mendorong magnet ke dalam kumparan lalu menahannya diam di dalam. Kapan jarum alat ukur bergerak: hanya saat masuk, hanya saat di dalam, atau terus-menerus?'),
      procedure: [
        L('Choose “In, then hold still”. Play to the end and record. What does the meter show while the magnet rests in the coil?', 'Pilih “Masuk, lalu diam”. Putar sampai akhir dan catat. Apa yang ditunjukkan alat ukur saat magnet diam di dalam kumparan?'),
        L('Choose “Straight through the coil”. Play to the end and record both voltages.', 'Pilih “Menembus kumparan”. Putar sampai akhir dan catat kedua tegangannya.'),
        L('Change one thing at a time and record: 200 turns, then 100 turns with 1 m/s, then 0.5 m/s with a magnet of 0.4 T.', 'Ubah satu hal setiap kali dan catat: 200 lilitan, lalu 100 lilitan dengan 1 m/s, lalu 0,5 m/s dengan magnet 0,4 T.'),
        L('Compare the time between the two peaks for 0.5 m/s and 1 m/s.', 'Bandingkan waktu antara kedua puncak untuk 0,5 m/s dan 1 m/s.'),
        L('Put the south pole in front. Then show the poles of the coil: does the coil help the magnet or work against it?', 'Letakkan kutub selatan di depan. Lalu tampilkan kutub kumparan: apakah kumparan membantu magnet atau melawannya?'),
      ],
      columns: [
        column('turns', L('Turns', 'Lilitan'), 0), column('B', L('Magnet (T)', 'Magnet (T)'), 2), column('speed', L('Speed (m/s)', 'Kelajuan (m/s)'), 2), { ...column('front', L('Front', 'Depan')), format: String },
        peakColumn('first', L('First peak (mV)', 'Puncak pertama (mV)')), peakColumn('second', L('Second peak (mV)', 'Puncak kedua (mV)')), column('gap', L('Time between peaks (s)', 'Waktu antarpuncak (s)'), 3),
      ],
      graph: { x: 'speed', y: 'second' },
      measure: (s, r) => r.t < CLIP - 1e-6 ? null : { turns: s.turns, B: s.B, speed: s.speed, front: T(s.front === 'north' ? 'N' : 'S', s.front === 'north' ? 'U' : 'S'), first: r.kicks[0] * 1000, second: r.kicks[1] === null ? 0 : r.kicks[1] * 1000, gap: r.gap ?? '–' },
      conclude: L('What must happen to the magnet before the coil gives a voltage? Which three changes made the voltage twice as large?', 'Apa yang harus terjadi pada magnet agar kumparan menghasilkan tegangan? Tiga perubahan mana yang membuat tegangannya dua kali lebih besar?'),
    },
  });
}
