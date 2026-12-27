import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, row, select } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';
import { L, T, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';
import { cycle } from './model.js';

const curves = [
  ['fsh','FSH',blue,[2,4]],['lh','LH',gold,[]],['e2','E₂',rose,[8,4]],['p4','P₄',mint,[9,3,2,3]],
];

export function mount(root) {
  const stage=document.createElement('div'), controls=document.createElement('div');
  controls.className='sim-controls';
  root.append(stage,controls);
  const cv=createCanvas(stage,{aspect:w=>Math.min(w/380,1.6)});
  cv.canvas.setAttribute('role','img');
  let length=28, day=1, playing=false, elapsed=0, implant=false, dirty=true, size=-1;
  const X=v=>33+(v-1)/(length-1)*(cv.width-53);
  const current=()=>cycle(day,length,implant);
  const phase=r=>r.supported ? T('Luteal + hCG','Luteal + hCG')
    : r.d<0 ? T('Follicular','Folikular') : r.d===0 ? T('Ovulation','Ovulasi') : T('Luteal','Luteal');
  function seek(v) {
    playing=false;play.value=false;elapsed=0;
    marker.value=v;
    day=marker.value;dirty=true;
  }
  const marker=slider({key:'day',label:L('Day','Hari'),min:1,max:28,step:0.5,value:1,
    format:v=>num(v,1),onInput:seek});
  const example=select({key:'example',label:L('Observation window','Rentang pengamatan'),value:'28',
    options:[28,32].map(v=>({value:String(v),label:L(v+' days',v+' hari')})),
    onChange:v=>{length=Number(v);marker.el.querySelector('input').max=length;seek(1);}});
  const play=toggle({key:'play',label:L('Play','Putar'),value:false,onChange:v=>{
    if(v && day===length){day=1;marker.value=1;dirty=true;}
    playing=v;
  }});
  const rate=slider({key:'rate',label:L('Days per second','Hari per detik'),min:0.5,max:4,step:0.5,value:1.5});
  const support=toggle({key:'fert',label:L('Example with implantation 7 days after ovulation','Contoh dengan implantasi 7 hari setelah ovulasi'),
    value:false,onChange:v=>{implant=v;seek(day);}});
  const drag=dragHandle(cv.canvas,{
    sideways:true,hitTest:(x,y)=>y<0.55*cv.height?'day':null,
    handles:()=>[{id:'day',x:X(day),y:37,label:T('Day marker','Penanda hari')}],
    onStart:(_,x)=>seek(1+(x-33)*(length-1)/(cv.width-53)),
    onDrag:(_,x)=>seek(1+(x-33)*(length-1)/(cv.width-53)),
    keyStep:9,
  });
  const note=document.createElement('p');
  note.textContent=T('Illustrative cycles. Drawings not to scale. E₂ = oestradiol, P₄ = progesterone. Each curve has its own relative scale from 0 to 1. Compare timing within a curve. The dashed vertical line marks example ovulation. These examples cannot predict fertility or pregnancy.',
    'Contoh siklus. Gambar tidak berskala. E₂ = estradiol, P₄ = progesteron. Tiap kurva memakai skala sendiri dari 0 sampai 1. Bandingkan waktu pada kurva yang sama. Garis vertikal putus-putus menandai contoh ovulasi. Contoh ini tidak dapat memprediksi kesuburan atau kehamilan.');
  const lab=labPanel({
    title:L('Which peak comes first?','Puncak mana yang lebih dahulu?'),filename:'cycle-observations-v2.csv',
    predict:L('Does the LH peak stay on the same day in both examples?','Apakah puncak LH terjadi pada hari yang sama pada kedua contoh?'),
    procedure:[
      L('Use 28 days without implantation. Drag across days 11–15. Record the highest E₂ and LH readings and the ovulation day.','Pilih 28 hari tanpa implantasi. Geser dari hari 11 hingga 15. Catat nilai tertinggi E₂ dan LH serta hari ovulasi.'),
      L('Record days 21.5 and 28. At day 28 switch on implantation and repeat. Compare P₄ and lining thickness.','Catat hari 21,5 dan 28. Pada hari 28 aktifkan implantasi lalu catat lagi. Bandingkan P₄ dan ketebalan lapisan rahim.'),
      L('Switch implantation off and use 32 days. Find the LH peak and ovulation again.','Matikan implantasi dan pilih 32 hari. Temukan lagi puncak LH dan ovulasi.'),
    ],
    conclude:L('Which event moved and which order stayed the same? Why would calendar dates alone be insufficient?', 'Peristiwa mana yang bergeser dan urutan mana yang tetap? Mengapa tanggal saja tidak cukup?'),
    columns:[column('length',L('Window (days)','Rentang (hari)'),0),column('day',L('Day','Hari'),1),
      column('scenario',L('Implantation scenario','Skenario implantasi')),column('phase',L('Ovarian stage','Tahap ovarium')),
      ...curves.map(([k,label])=>column(k,label,3)),column('lining',L('Lining (mm)','Lapisan (mm)'),1)],
    graph:{x:'day',y:'p4'},
    source:()=>{
      const r=current();
      return {length,day,scenario:implant?T('Yes','Ya'):T('No','Tidak'),phase:phase(r),
        fsh:r.fsh,lh:r.lh,e2:r.e2,p4:r.p4,lining:r.lining};
    },
  });
  controls.append(example.el,marker.el,row(button({label:L('Day 1','Hari 1'),onClick:()=>seek(1)}),
    button({label:L('Go to ovulation','Ke ovulasi'),onClick:()=>seek(length-14)})),support.el,play.el,rate.el,note,lab.el);
  function draw() {
    const {ctx:c,width:w,height:h}=cv,r=current(),end=h*0.53;
    const Y=v=>end-v*(end-48);
    const label=(s,x,y,color=ink)=>{
      c.font='600 13px system-ui';c.fillStyle=color;c.textAlign='center';c.fillText(s,x,y);
    };
    const line=(a,b,x,y,color,dash=[])=>{
      c.setLineDash(dash);c.strokeStyle=color;c.lineWidth=1.5;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke();c.setLineDash([]);
    };
    const disk=(x,y,rad,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,rad,0,2*Math.PI);c.fill();};
    c.fillStyle='#0b192b';c.fillRect(0,0,w,h);
    c.fillStyle='#462336';c.fillRect(X(1),48,X(5)-X(1),end-48);
    for(const v of [0,0.5,1]) {
      line(X(1),Y(v),X(length),Y(v),grid);
      label(num(v,Number.isInteger(v)?0:1),15,Y(v)+4,faint);
    }
    for(const t of [1,5,10,15,20,24,length]) label(String(t),X(t),end+19);
    line(X(r.ovulation),42,X(r.ovulation),end,gold,[4,4]);
    line(X(day),37,X(day),end,ink);
    disk(X(day),37,5,ink);
    curves.forEach(([key,name,color,dash],i)=>{
      const x=(i+0.5)*w/4;
      line(x-30,17,x-10,17,color,dash);label(name,x+9,22,color);
      c.strokeStyle=color;c.lineWidth=2.5;c.setLineDash(dash);c.beginPath();
      for(let d=1;d<=length;d+=0.125)c.lineTo(X(d),Y(cycle(d,length,implant)[key]));
      c.stroke();c.setLineDash([]);disk(X(day),Y(r[key]),4,color);
    });
    const y=(end+36+h)/2, x=w/4, u=w*0.75;
    label(T('Ovary','Ovarium'),x,end+48);label(T('Uterine lining','Lapisan rahim'),u,end+48);
    c.fillStyle='#573249';c.beginPath();c.ellipse(x,y,52,34,0,0,2*Math.PI);c.fill();
    if(r.d<0) {
      const radius=6+20*(day-1)/(r.ovulation-1);
      disk(x,y,radius,rose);disk(x+radius/3,y,4,ink);
    } else if(r.d===0) {
      disk(x,y,23,rose);disk(x+10,y,20,'#573249');disk(x+58,y,5,ink);
    } else disk(x,y,24*(r.supported?1:Math.max(0.25,1-Math.max(0,r.d-9)*0.15)),gold);
    c.fillStyle='#7f263d';c.fillRect(u-48,y-36,96,72);
    c.fillStyle=rose;
    const thickness=r.lining*2.5;
    c.fillRect(u-40,y-30,thickness,60);c.fillRect(u+40-thickness,y-30,thickness,60);
    if(r.supported)disk(u-41+thickness,y-12,5,gold);
    label(r.d<0?T('Follicle','Folikel'):r.d===0?T('Release','Pelepasan'):T('Corpus luteum','Korpus luteum'),x,h-11);
    label(num(r.lining,1)+' mm',u,h-11);
    const lines=[T('Day ','Hari ')+num(day,1)+' · '+phase(r)+(day<=5?T(' · Bleeding',' · Menstruasi'):''),
      ...[0,2].map(i=>curves.slice(i,i+2).map(([k,n])=>n+' '+num(r[k],3)).join(' · ')),
      T('Uterine lining ','Lapisan rahim ')+num(r.lining,1)+' mm'];
    cv.canvas.setAttribute('aria-label',lines.join('. '));
    cv.readout(0,0,1500,120);c.textAlign='left';c.font='600 15px system-ui';c.fillStyle=ink;
    lines.forEach((s,i)=>c.fillText(s,4,15+i*24));
  }
  const clock=loop(dt=>{
    if(playing){
      elapsed+=dt*rate.value;
      if(elapsed>=0.5) {
        elapsed-=0.5;day+=0.5;marker.value=day;dirty=true;
        if(day>=length)seek(length);
      }
    }
    if(dirty || cv.resizes!==size){draw();dirty=false;size=cv.resizes;}
  });
  draw();clock.start();
  return ()=>{clock.stop();drag.destroy();cv.destroy();};
}
