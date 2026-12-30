import { passing } from './model.js';
import { experiment, L, T, fmt, range, column, blue, gold, mint, ink, rose } from '../../../lib/experiment.js';

function place(w,h,far) {
  const road=(h-104)*.39;
  return {cx:w/2,road,scale:Math.min((w-56)/(2*far),(h-150-road)/400)};
}

function draw({ctx,w,h,line,arrow,dot,label,box},s,r) {
  const {cx,road,scale}=place(w,h,r.far), X=x=>cx+x*scale;
  const sx=X(r.x),ly=road+s.d*scale,end=h-100;
  const bar=[50,100,200,500,1000,2000].findLast(m=>m*scale<w/4) ?? 50;
  ctx.save();
  ctx.beginPath();ctx.rect(0,0,w,end);ctx.clip();
  box(0,0,w,end,'#13383c',0);
  for(let i=-Math.ceil(cx/(bar*scale));i*bar*scale<cx;i++){
    const x=X(i*bar);
    line([[x,0],[x,end]],'#265053',1);
    box(x-2,road-26,4,7,'#dce5d6',1);
    box(x-2,road-23,4,3,'#edb964',0);
  }
  box(0,road-17,w,34,'#283445',0);
  for(const d of [-15,15]) line([[0,road+d],[w,road+d]],'#84949f',1.5);
  line([[0,road],[w,road]],'#fff2b3',1.7,[12,12]);
  line([[cx,road-33],[cx,ly]],mint,1.6,[4,4]);
  // Each ring stays centred at the emission position, even for v >= c.
  for(const {sent,x,heard} of r.crests){
    const radius=Math.max(0,r.time-sent)*s.c*scale;
    const ox=X(x);
    if(radius>Math.hypot(Math.max(ox,w-ox),Math.max(road,end-road))) continue;
    dot(ox,road,radius,null,Math.abs(heard-r.time)<.055?mint:blue,1.6);
    if(ox<=w)dot(ox,road,2.3,blue);
  }
  function tag(str,x,y,color) {
    ctx.font='600 13px system-ui';
    const width=ctx.measureText(str).width+16;
    const u=Math.min(w-width/2-4,Math.max(width/2+4,x));
    box(u-width/2,y-11,width,22,'#081728f2',6);
    label(str,u,y,color,'center',13);
  }
  if (sx<=w-18) {
    for(const j of [-1,1]) for(const k of [-1,1]) box(sx+j*9-4,road+k*9-2,8,4,'#04111c',1);
    box(sx-17,road-9,34,18,'#ea5464',5);
    box(sx-11,road-7,20,14,'#192c40',4);
    box(sx-7,road-7,11,14,'#fa8390',2);
    for(const j of [-1,1]) box(sx+14,road+j*5-2,3,4,'#fff4b7',1);
    dot(sx,road,4,rose,'#fff',1.3);
    if(s.v) arrow(sx-9,road-21,sx+10,road-21,rose,2.6);
    tag(T('Source','Sumber'),sx,road-41,rose);
  } else tag(T('Source →','Sumber →'),w,road-41,rose);
  // Keep the listener at the measurement point when both symbols coincide.
  dot(cx,ly,12,'#0a2e32',mint,2);
  box(cx-3,ly-7,6,10,mint,3);
  line([[cx-6,ly],[cx-6,ly+3],[cx,ly+6],[cx+6,ly+3],[cx+6,ly]],mint,1.4);
  tag(T('Listener','Pendengar')+' · '+fmt(s.d,0)+' m',cx,ly+29,mint);
  box(8,8,bar*scale+72,25,'#0b1a29ed',5);
  line([[17,17],[17,24],[17+bar*scale,24],[17+bar*scale,17]],ink,1.8);
  label(fmt(bar,0)+' m',25+bar*scale,21,ink,'left',12);
  ctx.restore();

  // Fixed two-second window. Only show events that have already occurred.
  const start=Math.max(0,r.time-2), Xtime=t=>100+(w-125)*(t-start)/2;
  const sentY=h-77,heardY=h-49;
  for (const [y,name,color] of [[sentY,T('Sent','Dikirim'),blue],[heardY,T('Arrived','Tiba'),mint]]){
    label(name,12,y,color,'left',13);
    line([[100,y],[w-25,y]],'#3d586d',2);
  }
  for(const {sent,heard} of r.crests) {
    for (const [t,y,color] of [[sent,sentY,blue],[heard,heardY,mint]]){
      if(t>=start && t<=r.time+1e-9) line([[Xtime(t),y-8],[Xtime(t),y+8]],color,3);
    }
  }
  const needle=Xtime(r.time);
  line([[needle,sentY-13],[needle,heardY+13]],gold,1.3,[3,3]);
  label(T('Time','Waktu')+' (s)',12,h-18,ink,'left',12);
  for(let i=0;i<=2;i++) label(fmt(start+i,1),Xtime(start+i),h-18,ink,'center',12);
}

export function mount(root) {
  return experiment(root, {
    id: 'doppler', model: passing, draw,
    timeline: { seconds: (s) => Math.min(20, Math.max(6, passing(s, 0).end)) },
    fields: [
      { ...range('v', L('Source speed (m/s)', 'Kelajuan sumber (m/s)'), 0, 500, 5, 100, 'm/s'), paramKey: 'source-speed' },
      { ...range('c', L('Speed of sound (m/s)', 'Kelajuan bunyi (m/s)'), 100, 400, 10, 340, 'm/s'), paramKey: 'sound-speed-c' },
      { ...range('f', L('Crests sent per second (Hz)', 'Puncak yang dikirim per detik (Hz)'), 0.5, 5, 0.1, 2, 'Hz'), paramKey: 'source-frequency-hz' },
      range('d', L('Listener beside the road (m)', 'Jarak pendengar dari jalan (m)'), 0, 400, 10, 0, 'm'),
    ],
    drag: {
      handle: (s, r, w, h) => { const p = place(w, h, r.far); return { x: p.cx, y: p.road + s.d * p.scale, label: T('Listener', 'Pendengar') }; },
      move: (x, y, s, w, h) => { const p = place(w, h, passing(s, 0).far); return { d: (y - p.road) / p.scale }; },
    },
    describe: (s, r) => [
      ['t = ' + fmt(r.time) + ' s · ' + T('sent by the source', 'dikirim sumber') + ': ' + fmt(s.f, 1) + ' Hz'],
      [T('Crests sent','Puncak dikirim')+' '+r.crests.length+' · '+T('arrived','tiba')+' '+r.arrived+' · '+T('offset','jarak dari jalan')+' '+s.d+' m',blue],
      [T('Latest frequency', 'Frekuensi terakhir') + ': ' + (r.now ? fmt(r.now) + ' Hz'
        : r.arrived===1 ? T('one crest so far','baru satu puncak') : r.arrived ? T('no separate pair yet','belum ada dua puncak terpisah') : T('nothing yet', 'belum ada')), mint],
    ],
    note: L('Each tick marks one crest. Compare the two rows over the same two seconds. The car and microphone mark points on the map. A green ring is near the listener. The pitch heard is found from the time between two crests that arrive. The whole run is shown in 6 to 20 seconds, whatever the clock says.',
      'Setiap garis kecil menandai satu puncak. Bandingkan kedua baris dalam dua detik yang sama. Mobil dan mikrofon menandai titik pada peta. Lingkaran hijau hampir menyentuh atau baru melewati mikrofon. Frekuensi yang didengar diperoleh dari selang waktu antara dua puncak yang tiba. Seluruh percobaan ditampilkan dalam 6 sampai 20 detik, berapa pun waktu pada jam.'),
    lab: {
      title: L('What does the listener hear?', 'Apa yang didengar pendengar?'),
      predict: L('The source sends 2 crests per second and drives straight past the listener. Does the listener hear more or fewer than 2 per second on the way in? And on the way out? Is the change equally large both times?',
        'Sumber mengirim 2 puncak per detik dan melaju lurus melewati pendengar. Apakah pendengar mendengar lebih atau kurang dari 2 per detik saat sumber mendekat? Bagaimana saat menjauh? Apakah perubahannya sama besar?'),
      procedure: [
        L('Use 340 m/s for sound, 2 Hz, and a listener at 0 m. Set the source speed to 0. Play to the end and record.', 'Gunakan kelajuan bunyi 340 m/s, 2 Hz, dan pendengar pada 0 m. Atur kelajuan sumber 0. Putar sampai selesai lalu catat.'),
        L('Repeat at 50, 100, 170 and 255 m/s. Record each time.', 'Ulangi pada 50, 100, 170, dan 255 m/s. Catat setiap kali.'),
        L('Pause while the source is on its way in. Compare the spacing of the circles in front of it and behind it.', 'Jeda saat sumber sedang mendekat. Bandingkan jarak antarlingkaran di depan dan di belakangnya.'),
        L('Set 400 m/s, faster than the sound. Play and record. What does the listener hear before the source passes?', 'Atur 400 m/s, lebih cepat dari bunyi. Putar lalu catat. Apa yang didengar pendengar sebelum sumber lewat?'),
      ],
      columns: [
        column('v', L('Source speed (m/s)', 'Kelajuan sumber (m/s)'), 0), column('c', L('Speed of sound (m/s)', 'Kelajuan bunyi (m/s)'), 0),
        column('f', L('Sent (Hz)', 'Dikirim (Hz)'), 1), column('d', L('Beside the road (m)', 'Dari jalan (m)'), 0),
        column('before', L('Heard on the way in (Hz)', 'Didengar saat mendekat (Hz)')), column('after', L('Heard on the way out (Hz)', 'Didengar saat menjauh (Hz)')),
      ],
      graph: { x: 'v', y: 'before' },
      measure(s, r) {
        if (r.time < r.end) throw new Error(T('Play to the end first', 'Putar sampai selesai dahulu'));
        return { v: s.v, c: s.c, f: s.f, d: s.d, before: r.before, after: r.after };
      },
      conclude: L('How do the circles explain the two frequencies? Use the row at 170 m/s: how far apart are the crests in front of the source and behind it?',
        'Bagaimana lingkaran-lingkaran itu menjelaskan kedua frekuensi? Gunakan baris 170 m/s: berapa jarak antarpuncak di depan dan di belakang sumber?'),
    },
  });
}
