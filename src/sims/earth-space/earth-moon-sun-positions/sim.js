import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { L, T, fmt, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';
import { tr } from '../../../i18n/index.js';
import { sky, advance, wrap, RAD } from './model.js';

const phases = [
  L('New Moon','Bulan baru'), L('Waxing crescent','Sabit awal'),
  L('First quarter','Perbani awal'), L('Waxing gibbous','Cembung awal'),
  L('Full Moon','Purnama'), L('Waning gibbous','Cembung akhir'),
  L('Last quarter','Perbani akhir'), L('Waning crescent','Sabit akhir'),
];
const seasons = [L('Winter','Musim dingin'), L('Spring','Musim semi'), L('Summer','Musim panas'), L('Autumn','Musim gugur')];
const sides = {north:L('North','Utara'), south:L('South','Selatan')};
const align = {off:L('Centres offset','Pusat tidak segaris'), solar:L('Solar alignment','Posisi gerhana Matahari'), lunar:L('Lunar alignment','Posisi gerhana Bulan')};

export function mount(root) {
  const picture = document.createElement('div'), controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(picture,controls);
  const cv = createCanvas(picture,{aspect:w=>w/Math.min(540,Math.max(412,w*0.8))});
  cv.canvas.setAttribute('role','img');
  const state = {earth:180, angle:45, node:0, hemi:'north'};
  let playing=false, dirty=true, lastSize=-1;
  const circle = (x,y,d,a)=>[x+d*Math.cos(a*RAD), y-d*Math.sin(a*RAD)];
  function layout() {
    const h=cv.height-105, cx=cv.width/2, cy=h/2;
    const r=Math.max(43,Math.min(60,h*0.137)), R=Math.min(h,cv.width)/2-r-13;
    const earth=circle(cx,cy,R,state.earth);
    const moon=circle(...earth,r,sky(state).moon);
    return {cx,cy,h,R,r,earth,moon};
  }
  function draw() {
    const {ctx:c,width:w,height:h}=cv, g=layout(), d=sky(state);
    const [x,y]=g.earth, [mx,my]=g.moon;
    const dot=(u,v,r,fill,stroke)=>{
      c.beginPath();c.arc(u,v,r,0,2*Math.PI);
      if(fill){c.fillStyle=fill;c.fill();}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=1.4;c.stroke();}
    };
    const line=(p,q,color,dash=[])=>{
      c.strokeStyle=color;c.setLineDash(dash);c.lineWidth=1.5;
      c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke();c.setLineDash([]);
    };
    const text=(label,u,v,color=ink)=>{
      c.fillStyle=color;c.font='600 13px system-ui';c.textAlign='center';c.fillText(label,u,v);
    };
    c.fillStyle='#09182b';c.fillRect(0,0,w,h);
    dot(g.cx,g.cy,g.R,null,'#516988');
    dot(x,y,g.r,null,'#7384a1');
    line([g.cx,g.cy],[x,y],gold,[5,4]);
    line(circle(x,y,g.r,state.node),circle(x,y,g.r,state.node+180),'#d8b4fe',[3,3]);
    for(const a of [state.node,state.node+180])dot(...circle(x,y,g.r,a),3,'#d8b4fe');
    const glow=c.createRadialGradient(g.cx,g.cy,5,g.cx,g.cy,29);
    glow.addColorStop(0,'#ffd571');glow.addColorStop(1,'#ffbd3100');
    dot(g.cx,g.cy,29,glow);dot(g.cx,g.cy,13,'#ffe18d');
    c.fillStyle='#50c9ff59';c.beginPath();c.ellipse(x,y,15+6*d.amplitude,14,-d.direction,0,2*Math.PI);c.fill();
    function globe(u,v,r,color){
      dot(u,v,r,'#203852',faint);
      c.fillStyle=color;c.beginPath();c.arc(u,v,r,-d.sun*RAD-Math.PI/2,-d.sun*RAD+Math.PI/2);c.fill();
    }
    globe(x,y,12,blue);globe(mx,my,7,'#f6edd0');
    line([x,y],[x+22,y],ink);
    line([x+17,y-3],[x+22,y],ink);line([x+17,y+3],[x+22,y],ink);
    line([12,g.h],[w-12,g.h],'#3a506c');
    // Orthographic phase with a curved terminator, north-up convention.
    const px=w*0.22, py=h-61, radius=26;
    dot(px,py,radius,'#22334e',faint);
    const sign=state.angle<180?1:-1;
    c.beginPath();
    for(let i=0;i<=80;i++){
      const a=Math.PI*i/80;
      c.lineTo(px+sign*radius*Math.sin(a),py-radius*Math.cos(a));
    }
    for(let i=80;i>=0;i--){
      const a=Math.PI*i/80;
      c.lineTo(px+sign*radius*(1-d.lit/50)*Math.sin(a),py-radius*Math.cos(a));
    }
    c.fillStyle='#fff0bb';c.fill();
    text(tr(phases[d.index]),px,h-13);
    const gx=w*0.72;
    dot(gx,py,25,'#284765',blue);
    c.beginPath();c.arc(gx,py,25,Math.PI/2,1.5*Math.PI);c.fillStyle=blue;c.fill();
    line(circle(gx,py,32,90+d.declination),circle(gx,py,32,270+d.declination),ink);
    text(T('N','U'),...circle(gx,py,32,90+d.declination).map((v,i)=>v+(i?4:11)));
    text('☀ →',gx-57,py+5,gold);
    text(T('Axis from the side','Sumbu dari samping'),gx,h-13);
    const lines=[
      [T('Angle ','Sudut ')+fmt(state.angle,1)+'° · '+T('Lit ','Terang ')+fmt(d.lit,1)+'%',gold],
      [T('Lunar latitude ','Lintang Bulan ')+fmt(d.latitude,2)+'° · '+tr(align[d.alignment]),ink],
      [T('Tide index ','Indeks pasang ')+fmt(d.amplitude,2),blue],
      [tr(sides[state.hemi])+' · '+tr(seasons[d.season])+' · δ '+fmt(d.declination,2)+'°',mint],
    ];
    cv.canvas.setAttribute('aria-label',[tr(phases[d.index]),...lines.map(a=>a[0])].join('. '));
    cv.readout(0,0,1500,110);c.textAlign='left';c.font='600 15px system-ui';
    lines.forEach(([s,color],i)=>{c.fillStyle=color;c.fillText(s,4,15+i*24);});
  }

  function setPlaying(on) {
    playing=on;
    play.label=on?L('Pause','Jeda'):L('Play','Putar');
  }
  function update(values) {
    setPlaying(false);
    Object.assign(state,values);
    for(const key of ['earth','angle','node']) {
      state[key]=wrap(Math.round(state[key]));
      sliders[key].value=state[key];
    }
    dirty=true;
  }
  const play=button({label:L('Play','Putar'),primary:true,onClick:()=>{
    if(!speed.value)speed.value=1;
    setPlaying(!playing);
  }});
  const speed=slider({key:'speed',label:L('Days per second','Hari per detik'),min:0,max:10,step:0.5,value:1,
    onInput:v=>{if(!v)setPlaying(false);}});
  const degrees=(key,label,max=359)=>slider({key,label,min:0,max,value:state[key],format:v=>v+'°',onInput:v=>update({[key]:v})});
  const sliders={
    earth:degrees('earth',L('Earth from December solstice','Bumi sejak titik balik Desember')),
    angle:degrees('angle',L('Moon angle from Sun','Sudut Bulan dari Matahari')),
    node:degrees('node',L('Node line rotation','Putaran garis simpul'),179),
  };
  const hemi=select({key:'hemi',label:L('Hemisphere for seasons','Belahan Bumi untuk musim'),
    options:Object.entries(sides).map(([value,label])=>({value,label})),value:state.hemi,
    onChange:v=>{state.hemi=v;dirty=true;}});
  const preset=(label,values)=>button({label,onClick:()=>update(values)});
  const drag=dragHandle(cv.canvas,{
    handles:()=>['earth','moon'].map((id,i)=>{
      const [x,y]=layout()[id];
      return {id,x,y,label:i?T('Move Moon','Geser Bulan'):T('Move Earth','Geser Bumi')};
    }),
    hitTest(x,y){
      const g=layout();
      return ['moon','earth'].find(k=>Math.hypot(x-g[k][0],y-g[k][1])<=20)??null;
    },
    onStart:()=>setPlaying(false),
    onDrag(id,x,y){
      const g=layout(), [u,v]=id==='earth'?[g.cx,g.cy]:g.earth;
      const a=Math.atan2(v-y,x-u)/RAD;
      update(id==='earth'?{earth:a}:{angle:a-state.earth-180});
    },
  });
  const note=document.createElement('p');
  note.textContent=T('Drag Earth to change the season while keeping the Moon angle. Drag the Moon to change phase. Purple dots mark crossings of the orbital planes. The arrow marks projected north. δ is the latitude of the overhead Sun. North is positive. The Moon inset uses a northern view. Sizes and distances are schematic.',
    'Geser Bumi untuk mengubah musim sambil mempertahankan sudut Bulan. Geser Bulan untuk mengubah fase. Titik ungu menandai perpotongan bidang orbit. Panah menunjukkan proyeksi arah utara. δ adalah lintang tempat Matahari tepat di atas kepala. Utara positif. Gambar fase memakai pandangan dari utara. Ukuran dan jarak tidak berskala.');
  const lab=labPanel({
    filename:'sky-geometry-v2.csv',title:L('A sky diary','Catatan langit'),
    predict:L('Does a new Moon always put the three centres on one line?','Apakah saat bulan baru ketiga pusat benda langit selalu segaris?'),
    procedure:[
      L('Pause. Choose June and a node line of 0°. Record Moon angles 0°, 45°, 90°, 135° and 180°. Compare the lit fraction and tide index.','Jeda. Pilih Juni dan garis simpul 0°. Catat sudut Bulan 0°, 45°, 90°, 135° dan 180°. Bandingkan bagian terang dan indeks pasang.'),
      L('Return to 0° Moon angle. Rotate just the node line to 90°. Record again. Which reading reveals a missed alignment?','Kembalikan sudut Bulan ke 0°. Putar hanya garis simpul ke 90°. Catat lagi. Nilai mana yang menunjukkan pusat tidak segaris?'),
      L('Keep June. Record the northern and southern seasons. Repeat in December. Compare δ.','Tetap di Juni. Catat musim di utara dan selatan. Ulangi pada Desember. Bandingkan δ.'),
    ],
    conclude:L('Cite two rows with the same Moon angle but different lunar latitudes. What else matters for an eclipse?','Gunakan dua baris dengan sudut Bulan sama tetapi lintang Bulan berbeda. Apa lagi yang berpengaruh pada gerhana?'),
    columns:[column('earth',L('Earth (°)','Bumi (°)'),1),column('angle',L('Moon (°)','Bulan (°)'),1),
      column('node',L('Nodes (°)','Simpul (°)'),0),column('latitude',L('Lunar latitude (°)','Lintang Bulan (°)')),
      column('lit',L('Lit (%)','Terang (%)'),1),column('index',L('Tide index','Indeks pasang')),
      column('side',L('Hemisphere','Belahan')),column('declination','δ (°)'),column('season',L('Season','Musim'))],
    graph:{x:'angle',y:'lit'},
    source:()=>{
      const r=sky(state);
      return {earth:state.earth,angle:state.angle,node:state.node,latitude:r.latitude,lit:r.lit,
        index:r.amplitude,side:tr(sides[state.hemi]),declination:r.declination,season:tr(seasons[r.season])};
    },
  });
  controls.append(row(play),speed.el,sliders.angle.el,row(...[0,2,4,6].map(i=>preset(phases[i],{angle:i*45}))),
    sliders.earth.el,row(...[L('December','Desember'),L('March','Maret'),L('June','Juni'),L('September','September')].map((v,i)=>preset(v,{earth:i*90}))),
    hemi.el,sliders.node.el,row(preset(L('Solar alignment','Posisi gerhana Matahari'),{earth:180,node:0,angle:0}),
      preset(L('Lunar alignment','Posisi gerhana Bulan'),{earth:180,node:0,angle:180})),note,lab.el);
  const clock=loop(dt=>{
    if(playing){
      Object.assign(state,advance(state,dt*speed.value));
      for(const key of ['earth','angle'])sliders[key].value=wrap(Math.round(state[key]));
      dirty=true;
    }
    if(dirty || lastSize!==cv.resizes){draw();dirty=false;lastSize=cv.resizes;}
  });
  draw();clock.start();
  return ()=>{clock.stop();drag.destroy();cv.destroy();};
}
