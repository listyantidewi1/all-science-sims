import { skater, ramp, leftPlace, SIDES, HEIGHT, SECONDS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

function view(w,h,shape) {
  const [a,b]=SIDES[shape], base=h-40;
  const scale=Math.min((w-72)/(a+b),(h-163)/HEIGHT);
  const origin=14+w/2-(b-a)*scale/2;
  return {X:x=>origin+x*scale,Y:y=>base-y*scale,scale,base};
}

function draw(g,s,r) {
  const {ctx,w,h,line,dot,box,label}=g;
  const {X,Y,base}=view(w,h,s.shape),[a,b]=SIDES[s.shape];
  const sky=ctx.createLinearGradient(0,76,0,base);
  const [upper,lower,ridge]={
    earth:['#112f52','#478499','#1b4c58'],
    moon:['#070f25','#26324c','#333d55'],
    mars:['#412d40','#b66944','#6e3840'],
  }[s.planet];
  sky.addColorStop(0,upper);sky.addColorStop(1,lower);
  box(0,76,w,h-76,sky,0);
  if(s.planet==='moon'){
    for(let i=1;i<=47;i++) dot((i*197)%w,80+(i*71)%(base-90),i % 3 ? .65 : 1.2,'#b6d1e9');
  }
  for(let i=0;i<2;i++){
    ctx.beginPath();ctx.moveTo(0,h);
    for(let x=0;x<=w+5;x+=5)ctx.lineTo(x,base-h*(.22-.09*i+.07*Math.cos(x*.023+i)+.03*Math.sin(x*.06+2*i)));
    ctx.lineTo(w,h);ctx.fillStyle=i?'#101e32a8':ridge;ctx.fill();
  }
  // The track, release, speed gate and turning point all use metres on both axes.
  box(0,76,37,h-76,'#07172aac',0);
  for(let m=0;m<=HEIGHT;m+=2){
    line([[37,Y(m)],[w,Y(m)]],'#e5f5ff42',1,[3,5]);
    label(String(m),28,Y(m),ink,'right',12);
  }
  label('m',22,Y(HEIGHT)-19,ink,'center',13);
  const pts=Array.from({length:201},(_,i)=>{
    const x=-a+(a+b)*i/200;
    return [X(x),Y(ramp(x,s.shape)[0])];
  });
  for(const side of [-1,1]){
    const edge=side<0?-a:b;
    for(let i=1;i<=6;i++){
      const x=edge*i/6, next=edge*(i-1)/6, top=Y(ramp(x,s.shape)[0]);
      line([[X(next),base+16],[X(x),top],[X(x),base+16]],'#6a8499',3);
      line([[X(x)+1,top+3],[X(x)+1,base+16]],'#9eacbb',1);
    }
  }
  line([[39,base+17],[w-9,base+17]],'#698098',5);
  line(pts,'#071526',12);line(pts,'#a0b8c9',7);line(pts,'#eff9ff',2);
  const startX=X(leftPlace(s.start,s.shape)), gy=Y(s.gate),gx=X(leftPlace(s.gate,s.shape));
  line([[37,Y(s.start)],[w-12,Y(s.start)]],gold,1.6,[6,5]);
  dot(startX,Y(s.start),5,gold,'#212633',1.5);
  if(r.turn!==null){
    const tx=X(b*Math.sqrt(r.turn/HEIGHT));
    line([[37,Y(r.turn)],[tx,Y(r.turn)]],mint,1.5,[2,5]);
    dot(tx,Y(r.turn),6,mint,'#071626',2);
  }
  line([[gx,gy-30],[gx,gy+7]],rose,2,[3,3]);
  box(gx-6,gy-35,12,11,'#702440',2);
  dot(gx,gy-30,3,r.gate===null?rose:mint);
  dot(gx,gy,5,rose,'#4f2434',1.5);

  // The board touches the track at the model point. A crouched rider is an enlarged marker.
  ctx.save();ctx.translate(X(r.x),Y(r.height));ctx.rotate(-Math.atan(r.slope));
  ctx.scale(r.direction,1);
  for(const x of [-9,9]) dot(x,-3,3,'#182536','#dddfe4',1.5);
  line([[-16,-9],[-13,-7],[13,-7],[16,-9]],mint,3.5);
  line([[-9,-10],[-11,-17],[-4,-24],[6,-20],[8,-10]],'#101829',6);
  line([[-10,-11],[-11,-17],[-4,-24],[6,-20],[8,-11]],'#719ad0',3);
  for(const x of [-9,8]) line([[x-2,-10],[x+4,-10]],ink,3);
  // Let the rider bend at the hip on the steep sides of the ramp.
  ctx.translate(-3,-24);ctx.rotate(r.direction*Math.atan(r.slope)*.56);ctx.translate(3,24);
  line([[-3,-24],[1,-32]],'#ef7a32',10);
  line([[-12,-25],[-7,-30],[1,-31],[9,-26],[14,-29]],gold,3.5);
  dot(5,-39,6,'#f0b591','#4a3533',1);
  ctx.beginPath();ctx.arc(5,-40,7,Math.PI,Math.PI*2);ctx.fillStyle=mint;ctx.fill();
  line([[0,-39],[12,-39]],'#16334a',2);
  ctx.restore();

  const values=[
    [T('Start','Awal'),fmt(s.start,1)+' m',gold],
    [T('Gate','Gerbang'),r.gate===null?fmt(s.gate,1)+' m':fmt(r.gate,1)+' m/s',rose],
    [T('First turn','Balik pertama'),r.turn===null?'–':fmt(r.turn,1)+' m',mint],
  ];
  values.forEach(([name,value,c],i)=>{
    const u=(i+.5)*w/3;
    label(name,u,16,c,'center',13);label(value,u,39,ink,'center',15);
    if(i)line([[w*i/3,10],[w*i/3,47]],grid,1);
  });
  if(s.bars==='shown'){
    const parts=[[r.kinetic,mint,T('Motion','Kinetik')],[r.potential,blue,T('Height','Potensial')],[r.thermal,rose,T('Thermal','Termal')]];
    let x=10;
    const sum=r.kinetic+r.potential+r.thermal;
    parts.forEach(([value,c,name],i)=>{
      const width=(w-20)*value/sum;
      if(width>0)box(x,55,width,12,c,0);
      x+=width;
      box(w*i/3,76,w/3,22,'#0c1a2d',0);
      label(name,(i+.5)*w/3,87,c,'center',12);
    });
  } else label(T('Height above the bottom','Ketinggian dari dasar'),w/2,62,faint,'center',12);
}

export function mount(root) {
  return experiment(root, {
    id: 'energy-skate-park', model: skater, draw,
    timeline: { seconds: SECONDS, initial: 0, keep: ['bars'], label: L('Progress of 12 seconds', 'Kemajuan 12 detik') },
    fields: [
      { ...range('start', L('Start height (m)', 'Ketinggian awal (m)'), 1, 10, 0.1, 8, 'm'), paramKey: 'start' },
      { ...range('gate', L('Height of the speed gate (m)', 'Ketinggian gerbang kelajuan (m)'), 0, 8, 0.1, 0, 'm'), paramKey: 'gate' },
      { ...range('mass', L('Mass (kg)', 'Massa (kg)'), 20, 80, 5, 40, 'kg'), paramKey: 'mass' },
      { ...range('mu', L('Friction coefficient μ', 'Koefisien gesekan μ'), 0, 0.3, 0.01, 0), paramKey: 'friction' },
      { ...choice('shape', L('Shape of the ramp', 'Bentuk lintasan'), { bowl: L('Both sides steep', 'Kedua sisi curam'), gentle: L('Right side gentle', 'Sisi kanan landai') }), paramKey: 'shape' },
      { ...choice('planet', L('Place', 'Tempat'), { earth: L('Earth (9.8 N/kg)', 'Bumi (9,8 N/kg)'), mars: L('Mars (3.7 N/kg)', 'Mars (3,7 N/kg)'), moon: L('Moon (1.6 N/kg)', 'Bulan (1,6 N/kg)') }), paramKey: 'place' },
      { ...choice('bars', L('Energy bar', 'Batang energi'), { hidden: L('Hidden, work it out first', 'Tersembunyi, hitung dahulu'), shown: L('Shown', 'Ditampilkan') }), paramKey: 'bar' },
    ],
    drag: {
      handle: (s, r, w, h) => { const v = view(w, h, s.shape); return r.t === 0 && { x: v.X(r.x), y: v.Y(r.height) - 16, label: T('Skater at the start', 'Pemain di titik awal') }; },
      move: (x, y, s, w, h) => { const v = view(w, h, s.shape); return { start: (v.base - y - 16) / v.scale }; },
    },
    describe: (s, r) => [
      [T('Time', 'Waktu') + ': ' + fmt(r.t, 1) + ' s · ' + T('height', 'ketinggian') + ': ' + fmt(r.height, 1) + ' m', ink],
      [T('Speed at the gate', 'Kelajuan di gerbang') + ': ' + (s.gate>=s.start ? T('set the gate below the start','atur gerbang di bawah titik awal') : r.gate === null ? T('not passed yet', 'belum dilewati') : fmt(r.gate, 1) + ' m/s'), rose],
      [T('First turn on the right', 'Titik balik pertama di kanan') + ': ' + (r.turn === null ? T('not yet', 'belum') : fmt(r.turn, 1) + ' m'), gold],
      ...(s.bars==='shown'?[[T('Motion','Kinetik')+' '+fmt(r.kinetic,1)+' J · '+T('Height','Potensial')+' '+fmt(r.potential,1)+' J · '+T('Thermal','Termal')+' '+fmt(r.thermal,1)+' J',ink]]:[]),
    ],
    note: L('The skater is enlarged. The gate shows height until the first crossing, then speed. Drag the skater, or use the slider, to choose the start. The skater does not push with the legs, and there is no air resistance. Friction acts between board and ramp.',
      'Gambar pemain diperbesar. Gerbang menunjukkan ketinggian hingga pertama kali dilewati, lalu menunjukkan kelajuan. Seret pemainnya, atau gunakan penggeser, untuk memilih titik awal. Pemain tidak mendorong dengan kaki, dan tidak ada hambatan udara. Gesekan bekerja antara papan dan lintasan.'),
    lab: {
      title: L('Speed from height', 'Kelajuan dari ketinggian'),
      predict: L('A skater starts 4 times higher. How many times faster is the skater at the bottom? And does a heavier skater get there faster?', 'Pemain mulai dari tempat 4 kali lebih tinggi. Berapa kali lebih cepat ia di dasar? Dan apakah pemain yang lebih berat lebih cepat di sana?'),
      procedure: [
        L('Keep the gate at 0 m. Start at 2.5 m, play until the skater has turned on the right, and record. Repeat for 5 m and 10 m.', 'Biarkan gerbang di 0 m. Mulai dari 2,5 m, putar sampai pemain berbalik di sisi kanan, lalu catat. Ulangi untuk 5 m dan 10 m.'),
        L('Start at 10 m and put the gate at 5 m. Compare with the start at 5 m and the gate at 0 m.', 'Mulai dari 10 m dan pasang gerbang di 5 m. Bandingkan dengan awal 5 m dan gerbang 0 m.'),
        L('Change only the mass, then only the shape of the ramp. Record each time.', 'Ubah hanya massanya, lalu hanya bentuk lintasannya. Catat setiap kali.'),
        L('Choose one row. Work out the energy lost in height, m·g·(start − gate), and the energy of motion at the gate, ½·m·v².', 'Pilih satu baris. Hitung energi potensial yang berkurang, m·g·(awal − gerbang), dan energi kinetik di gerbang, ½·m·v².'),
        L('Set friction to 0.1 and record again. Work out how much energy became thermal before the turn. Then show the energy bar.', 'Atur gesekan ke 0,1 dan catat lagi. Hitung berapa energi yang menjadi termal sebelum titik balik. Lalu tampilkan batang energi.'),
      ],
      columns: [
        column('start', L('Start (m)', 'Awal (m)'), 1), column('gate', L('Gate (m)', 'Gerbang (m)'), 1), column('mass', L('Mass (kg)', 'Massa (kg)'), 0), column('mu', L('Friction μ', 'Gesekan μ'), 2), column('g', L('g (N/kg)', 'g (N/kg)'), 1),
        column('speed', L('Speed at gate (m/s)', 'Kelajuan di gerbang (m/s)'), 1), column('turn', L('Turn on the right (m)', 'Titik balik kanan (m)'), 1),
      ],
      graph: { x: 'start', y: 'speed' },
      measure: (s, r) => r.gate === null || r.turn === null ? null : { start: s.start, gate: s.gate, mass: s.mass, mu: s.mu, g: { earth: 9.8, mars: 3.7, moon: 1.6 }[s.planet], speed: r.gate, turn: r.turn },
      conclude: L('What does the speed at the gate depend on, and what does it not depend on? Where did the missing height go when there was friction?', 'Kelajuan di gerbang bergantung pada apa, dan tidak bergantung pada apa? Ke mana ketinggian yang hilang saat ada gesekan?'),
    },
  });
}
