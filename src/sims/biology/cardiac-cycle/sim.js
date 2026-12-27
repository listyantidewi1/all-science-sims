import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { T, L, fmt } from '../../../lib/experiment.js';
import { cycle } from './model.js';

const colours=['#57dddc','#ffcd70','#ff8193','#c2abff'];
const names=()=>[T('Filling','Pengisian'),T('Isovolumetric contraction','Kontraksi isovolumetrik'),
  T('Ejection','Ejeksi'),T('Isovolumetric relaxation','Relaksasi isovolumetrik')];

function label(c,s,x,y,size=13,col='#e1ecff',align='center'){
  c.fillStyle=col;c.font='600 '+size+'px system-ui';c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);
}

// Frontal cutaway of the left heart. Only the ventricular cavity varies.
// The inlet and outflow occupy different sides of the basal opening.
function section(c,r,t){
  function paint(path,fill,stroke,width=1){
    const p=new Path2D(path);
    if(fill){c.fillStyle=fill;c.fill(p);}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p);}
  }
  const shade=(x,w,a,b,d)=>{
    const g=c.createLinearGradient(x,0,x+w,0);
    g.addColorStop(0,a);g.addColorStop(0.52,b);g.addColorStop(1,d);return g;
  };
  const tissue=shade(46,177,'#7b2842','#ee7880','#9e304c');
  const blood=shade(70,126,'#70182e','#be2944','#781a31');
  // Ascending aorta and arch with three branches.
  for(const [x,dx] of [[71,-9],[90,-2],[108,8]]){
    const path='M'+x+' 43 l'+dx+' -30';
    paint(path,null,'#893749',14);paint(path,null,'#f48c87',8);
  }
  paint('M74 126 L74 65 Q72 45 54 54 Q36 62 41 93 L13 93 Q3 15 67 21 Q113 23 111 68 L111 128Z',shade(10,100,'#893749','#ff9790','#bc4059'),'#ff9d9d');
  paint('M84 128 V63 Q82 28 49 40 Q22 48 28 88',null,'#8d1c37',16);
  paint('M187 69 L232 54 M189 85 L235 84',null,'#d65b69',18);
  paint('M132 126 C132 102 108 95 119 61 C129 21 193 22 204 63 Q218 98 173 127Z',tissue,'#ff9e9b',2);
  paint('M141 127 C139 103 117 88 130 61 C144 36 189 40 194 68 Q201 97 164 127Z',blood);
  paint('M74 108 C29 140 84 232 177 257 Q208 263 216 212 C232 139 207 109 174 108Z',tissue,'#ff9f98',2);
  const f=(r.volume-50)/80;
  const y=193+34*f;
  paint('M82 105 L104 105 L104 128 Q121 144 137 113 L167 113 C'+(180+28*f)+' 140 '+(179+22*f)+' '+(y-19)+' 177 '+y+' Q'+(110-20*f)+' '+(y-10)+' 87 150 L82 133Z',blood);
  paint('M119 196 Q95 176 89 162 M126 207 Q151 226 173 231 M204 146 Q214 180 202 207',null,'#ffb9a680',3);
  paint('M120 170 L127 149 L141 189 M183 189 L175 149 L165 178',null,'#f49c98',2);
  // Leaflets pivot away from the opening when blood can pass.
  paint(r.phase===0?'M134 113 Q132 132 137 147 M170 113 Q176 128 172 145':'M134 113 Q144 108 152 117 Q159 108 170 113',null,'#ffedd1',5);
  paint(r.phase===2?'M80 111 Q78 100 82 94 M106 111 Q109 100 104 94':'M80 111 Q88 114 93 105 Q100 114 106 111',null,'#ffedd1',4);
  const flow=(x,y,dir)=>{
    c.save();c.translate(x,y);c.scale(1,dir);
    paint('M0 -12 V9 M-5 4 L0 10 L5 4',null,'#fff8ba',3);
    c.restore();
  };
  if(r.phase===0)flow(152,112+42*t*2,1);
  if(r.phase===2)flow(93,125-61*(t-0.55)*4,-1);
  label(c,T('Aorta','Aorta'),46,106,13);
  label(c,T('LA','SK'),158,72,14);
  label(c,T('LV','BK'),144,178,14);
}

function chart(c,w,h,strength,t,r){
  const x=v=>38+(w-54)*(v-30)/120, y=p=>h-36-p*(h-66)/200;
  label(c,T('Pressure','Tekanan')+' (mmHg)',5,12,13,'#cfdbef','left');
  label(c,T('Volume','Volume')+' (mL)',w-9,h-7,13,'#cfdbef','right');
  for(let p=0;p<=200;p+=50){
    c.strokeStyle='#30435c';c.lineWidth=1;c.beginPath();c.moveTo(x(30),y(p));c.lineTo(x(150),y(p));c.stroke();
    label(c,String(p),31,y(p),12,'#b7cae5','right');
  }
  for(const v of [50,90,130])label(c,String(v),x(v),h-23,12,'#becfe1');
  c.lineWidth=3;
  for(const [i,lo,hi] of [[0,0,100],[1,100,110],[2,110,160],[3,160,200]]){
    c.strokeStyle=colours[i];c.beginPath();
    for(let k=lo;k<=hi;k++){const a=cycle(k/200,strength);c.lineTo(x(a.volume),y(a.pressure));}
    c.stroke();
  }
  c.beginPath();c.arc(x(r.volume),y(r.pressure),6,0,Math.PI*2);c.fillStyle='#fff';c.fill();
  c.strokeStyle='#152339';c.lineWidth=2;c.stroke();
}

export function mount(root){
  const wrap=document.createElement('div'), panel=document.createElement('div');
  panel.className='sim-controls';root.append(wrap,panel);
  const cv=createCanvas(wrap,{aspect:w=>w/(w<540?522:370)});
  cv.canvas.setAttribute('role','img');
  let t=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,dirty=true,last=-1;
  const bpm=slider({label:L('Heart rate (bpm)','Denyut jantung (denyut/menit)'),min:30,max:200,value:70,onInput:()=>{dirty=true;}});
  const strength=slider({label:L('Contractility','Kontraktilitas'),min:0.4,max:1.5,step:0.01,value:1,format:v=>fmt(v,2),onInput:()=>{dirty=true;}});
  const playText=()=>playing?L('Pause','Jeda'):L('Play','Putar');
  const play=button({label:playText(),primary:true,onClick:()=>{playing=!playing;play.label=playText();}});
  const time=slider({label:L('Beat position','Posisi dalam siklus'),key:'beat',min:0,max:999,value:0,format:v=>fmt(v/10,1)+'%',
    onInput:v=>{playing=false;play.label=playText();t=v/1000;dirty=true;}});
  const presets=[60,110,180].map(v=>button({label:L(v+' bpm',v+' denyut/menit'),onClick:()=>bpm.apply(v)}));
  const phases=[0.25,0.525,0.675,0.9].map((v,i)=>button({label:L(['Fill','Contract','Eject','Relax'][i],['Isi','Kontraksi','Ejeksi','Relaksasi'][i]),onClick:()=>time.apply(1000*v)}));
  const note=document.createElement('p');
  note.textContent=T('LA = left atrium. LV = left ventricle. This cutaway shows valve timing. Arrows show flow direction. The model varies pressure at a fixed stroke volume of 80 mL.',
    'SK = serambi kiri. BK = bilik kiri. Potongan ini memperlihatkan waktu buka tutup katup. Panah menunjukkan arah aliran. Model mengubah tekanan dengan volume sekuncup tetap 80 mL.');
  panel.append(row(play),time.el,row(...phases),bpm.el,row(...presets),strength.el,note);
  function draw(){
    const {ctx:c,width:w,height:h}=cv,small=w<540,r=cycle(t,strength.value),phase=names()[r.phase];
    c.fillStyle='#0a1729';c.fillRect(0,0,w,h);
    c.lineJoin='round';c.lineCap='round';
    const scale=small?0.81:Math.min(1.08,w/575);
    c.save();c.translate((small?w/2:w*0.23)-scale*122,38);c.scale(scale,scale);section(c,r,t);c.restore();
    c.save();c.translate(small?8:w*0.46,small?295:43);
    chart(c,small?w-16:w*0.54-10,small?218:267,strength.value,t,r);c.restore();
    label(c,phase,w/2,20,16,colours[r.phase]);
    const valve=open=>open?T('open','terbuka'):T('closed','tertutup');
    const status='Mitral '+valve(r.phase===0)+'   ·   '+T('Aortic','Aorta')+' '+valve(r.phase===2);
    label(c,status,w/2,small?273:345,14);
    const stats=fmt(r.pressure,1)+' mmHg   ·   '+fmt(r.volume,1)+' mL   ·   '+fmt(60/bpm.value,2)+' '+T('s per beat','detik per denyut');
    cv.canvas.setAttribute('aria-label',[phase,status,stats].join('. '));
    cv.readout(0,0,600,34);label(c,stats,8,18,14,'#ecf7ff','left');
    dirty=false;last=cv.resizes;
  }
  const clock=loop(dt=>{
    if(playing){t=(t+dt*bpm.value/60)%1;time.value=Math.floor(t*1000);dirty=true;}
    if(dirty||last!==cv.resizes)draw();
  });
  draw();clock.start();
  return ()=>{clock.stop();cv.destroy();};
}
