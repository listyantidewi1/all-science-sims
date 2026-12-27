import { createCanvas } from '../../../lib/canvas.js';
import { slider, select } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';

const T = (en,id) => tr({en,id});

export function mount(root) {
  const stage=document.createElement('div'), controls=document.createElement('div');
  controls.className='sim-controls';
  root.append(stage,controls);
  const cv=createCanvas(stage,{aspect:1});
  cv.canvas.setAttribute('role','img');
  const out=document.createElement('div');
  out.className='sim-readout';
  stage.append(out);
  let current=5, direction='out', radius=1, angle=0;
  // Infinite thin wire in vacuum. μ₀ ≈ 4π × 10⁻⁷ T m/A. Return microtesla.
  const field=r=>0.2*current/r;
  const circulation=()=>!current ? T('No field','Tidak ada medan') : direction==='out'
    ? T('Counterclockwise','Berlawanan arah jarum jam') : T('Clockwise','Searah jarum jam');
  const wire=()=>!current ? T('Off','Mati') : direction==='out' ? T('Out of page','Keluar bidang') : T('Into page','Masuk bidang');
  const scale=()=>cv.width/5;
  const location=(r,a)=>({x:cv.width/2+scale()*r*Math.cos(a),y:cv.height/2+scale()*r*Math.sin(a)});
  function draw() {
    const {ctx,width:W,height:H}=cv;
    ctx.fillStyle='#0b1220';ctx.fillRect(0,0,W,H);
    function arrow(r,a,length,color){
      const {x,y}=location(r,a), sign=direction==='out'?-1:1;
      ctx.save();ctx.translate(x,y);ctx.rotate(a+sign*Math.PI/2);
      ctx.strokeStyle=color;ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(length,0);
      ctx.lineTo(length-5,-3);ctx.moveTo(length,0);ctx.lineTo(length-5,3);ctx.stroke();ctx.restore();
    }
    for(const r of [0.5,1,1.5,2]){
      ctx.beginPath();ctx.arc(W/2,H/2,r*scale(),0,Math.PI*2);
      ctx.strokeStyle='#475569';ctx.lineWidth=1;ctx.stroke();
      if(current) for(let i=0;i<r*12;i++) arrow(r,(i+0.25)*Math.PI*2/(r*12),Math.min(22,7+field(r)*3),'#7dd3fc');
    }
    ctx.fillStyle='#fbbf24';ctx.beginPath();ctx.arc(W/2,H/2,12,0,2*Math.PI);ctx.fill();
    ctx.fillStyle='#0b1220';ctx.font='bold 20px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(!current?'0':direction==='out'?'•':'×',W/2,H/2);
    const {x,y}=location(radius,angle);
    ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fillStyle='#34d399';ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
    if(current) arrow(radius,angle,28,'#34d399');
    const text='I = '+num(current,1)+' A · r = '+num(radius,2)+' m · B = '+num(field(radius),3)+' µT';
    const desc=wire()+' · '+circulation();
    out.replaceChildren(...[text,desc].map(t=>{const el=document.createElement('p');el.textContent=t;return el;}));
    cv.canvas.setAttribute('aria-label',T('Wire seen end-on. ','Kawat dilihat dari ujung. ')+text+'. '+desc);
  }
  const amps=slider({label:{en:'Current I (A)',id:'Arus I (A)'},min:0,max:20,step:0.1,value:current,format:v=>num(v,1),onInput:v=>{current=v;draw();}});
  const dir=select({label:{en:'Current direction',id:'Arah arus'},options:[
    {value:'out',label:{en:'Out of page (toward you)',id:'Keluar bidang (ke arahmu)'}},
    {value:'in',label:{en:'Into page (away)',id:'Masuk bidang (menjauhimu)'}},
  ],value:direction,onChange:v=>{direction=v;draw();}});
  const distance=slider({label:{en:'Probe distance r (m)',id:'Jarak sensor r (m)'},min:0.3,max:2,step:0.05,value:radius,format:v=>num(v,2),onInput:v=>{radius=v;draw();}});
  function move(x,y) {
    const dx=x-cv.width/2, dy=y-cv.height/2;
    angle=Math.atan2(dy,dx);
    distance.apply(Math.hypot(dx,dy)/scale());
  }
  const drag=dragHandle(cv.canvas,{
    hitTest(x,y){const p=location(radius,angle);return Math.hypot(p.x-x,p.y-y)<20?'sensor':null;},
    handles:()=>[{id:'sensor',...location(radius,angle),label:T('Move probe','Geser sensor')}],
    onDrag:(_,x,y)=>move(x,y),keyStep:14,
  });
  cv.canvas.addEventListener('click',e=>{const {x,y}=cv.at(e);move(x,y);});
  const note=document.createElement('p');
  note.textContent=T('Tap or drag the probe outside an ideal long, straight wire. The rings are spaced 0.5 m apart. The dot means current towards you, the cross away. Use the reading for strength. Arrow lengths are illustrative.',
    'Ketuk atau geser sensor di luar kawat lurus panjang ideal. Jarak antarcincin 0,5 m. Titik berarti arus menuju kamu, silang berarti menjauh. Baca angka untuk mengetahui kuat medan. Panjang panah hanya ilustrasi.');
  const lab=labPanel({
    title:{en:'Field around a wire',id:'Medan di sekitar kawat'},
    filename:'wire-probe.csv',
    predict:{en:'Which changes when you reverse the current at a fixed distance, the strength, the circulation or both?',id:'Saat kamu membalik arus pada jarak tetap, apa yang berubah, kuat medan, arah putaran, atau keduanya?'},
    procedure:[
      {en:'Choose current towards you. Keep 5 A. Record at 0.50, 1.00 and 2.00 m.',id:'Pilih arus menuju kamu. Pertahankan 5 A. Catat pada 0,50 m, 1,00 m dan 2,00 m.'},
      {en:'Return to 1 m. Set 10 A and record. Reverse only the current direction and record again.',id:'Kembali ke 1 m. Atur 10 A dan catat. Balik hanya arah arus lalu catat lagi.'},
      {en:'Set 0 A. Record what happens to the arrows.',id:'Atur 0 A. Catat apa yang terjadi pada panah.'},
    ],
    conclude:{en:'Use the two 10 A rows to test your prediction. How does doubling the distance compare with doubling the current?',id:'Gunakan kedua baris 10 A untuk menguji dugaanmu. Bandingkan pengaruh melipatgandakan jarak dan arus.'},
    columns:[
      {key:'i',label:'I (A)'},{key:'r',label:'r (m)'},{key:'b',label:'B (µT)',format:v=>num(v,3)},
      {key:'wire',label:{en:'Current direction',id:'Arah arus'}},{key:'turn',label:{en:'Field direction',id:'Arah medan'}},
    ],
    graph:{x:'r',y:'b'},
    source:()=>({i:current,r:radius,b:field(radius),wire:wire(),turn:circulation()}),
  });
  controls.append(amps.el,dir.el,distance.el,note,lab.el);
  const observer=new ResizeObserver(draw);observer.observe(cv.canvas);draw();
  return ()=>{observer.disconnect();drag.destroy();cv.destroy();};
}
