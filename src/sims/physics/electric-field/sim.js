import { createCanvas } from '../../../lib/canvas.js';
import { raster } from '../../../lib/raster.js';
import { slider, select, button, row, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { tr, num } from '../../../i18n/index.js';
import { fieldAt } from './model.js';

const T = (en,id) => tr({en,id});
const fmt = v => num(Math.abs(v)<0.0005 ? 0 : v,3);
const clamp = v => Math.max(-4.5,Math.min(4.5,Math.round(v*10)/10));
const dipole = () => [{x:-2,y:0,q:1},{x:2,y:0,q:-1}];

export function mount(root) {
  const stage=document.createElement('div'), controls=document.createElement('div');
  controls.className='sim-controls';
  root.append(stage,controls);
  const cv=createCanvas(stage,{aspect:1});
  cv.canvas.setAttribute('role','img');
  const out=document.createElement('div');
  out.className='sim-readout';
  stage.append(out);
  const cells=raster();
  let charges=dipole(), mode='lines', sign=1, active=0, visible=true;
  const probe={x:0,y:0};
  const X=x=>(x+5)*cv.width/10, Y=y=>(5-y)*cv.height/10;
  const point=(x,y)=>({x:clamp(x*10/cv.width-5),y:clamp(5-y*10/cv.height)});
  const field=(x,y)=>fieldAt(charges,x,y);
  const address=c=>'('+num(c.x)+' m, '+num(c.y)+' m)';
  const chargeText=c=>num(c.q)+' nC '+address(c);
  const atProbe=()=>field(probe.x,probe.y);
  const singular=()=>T('Move the probe off the point charge. There is no finite field here.','Geser sensor dari muatan titik. Medan di sini tidak terdefinisi.');

  function arrow(x,y,ex,ey,length,color) {
    const r=Math.hypot(ex,ey);
    if (r<1e-10) return;
    const dx=ex/r, dy=-ey/r;
    const {ctx}=cv;
    const tx=x+dx*length, ty=y+dy*length;
    ctx.strokeStyle=color;ctx.lineWidth=1.8;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(tx,ty);
    for (const s of [-1,1]) {
      ctx.moveTo(tx,ty);ctx.lineTo(tx-5*dx+s*3*dy,ty-5*dy-s*3*dx);
    }
    ctx.stroke();
  }

  function drawLines() {
    const {ctx}=cv;
    for(const c of charges) {
      const sign=Math.sign(c.q), count=8*Math.abs(c.q);
      for(let i=0;i<count;i++) {
        const a=i*2*Math.PI/count;
        let x=c.x+0.06*Math.cos(a), y=c.y+0.06*Math.sin(a);
        ctx.beginPath();ctx.moveTo(X(x),Y(y));
        let direction;
        for(let k=0;k<420;k++) {
          const e=field(x,y);
          if (!e || e.magnitude<1e-7) break;
          x+=sign*0.04*e.ex/e.magnitude;
          y+=sign*0.04*e.ey/e.magnitude;
          ctx.lineTo(X(x),Y(y));
          if (k===17) direction={x,y,e};
          if (Math.max(Math.abs(x),Math.abs(y))>5 || charges.some(q=>Math.hypot(q.x-x,q.y-y)<0.055)) break;
        }
        ctx.strokeStyle='#7dd3fc99';ctx.lineWidth=1.2;ctx.stroke();
        if(direction) arrow(X(direction.x),Y(direction.y),direction.e.ex,direction.e.ey,9,'#bae6fd');
      }
    }
  }

  function drawPotential() {
    const n=140;
    const values=new Float64Array(n*n);
    for(let i=0;i<n;i++) for(let j=0;j<n;j++) {
      const f=field((i+0.5)*10/n-5,5-(j+0.5)*10/n);
      values[i+j*n]=f?.potential ?? 0;
    }
    cells.paint(n,n,(i,j)=>{
      const k=i+j*n, v=values[k], hue=Math.tanh(v/8);
      // Equipotential bands every 2 V near zero, with a bounded colour scale.
      if (Math.abs(v)<20 && ((i && Math.floor(values[k-1]/2)!==Math.floor(v/2)) ||
          (j && Math.floor(values[k-n]/2)!==Math.floor(v/2)))) return [210,224,242,0.65];
      return hue>0 ? [248,82,67,hue*0.85] : [58,126,255,-hue*0.85];
    });
    cells.draw(cv.ctx,0,0,cv.width,cv.height);
  }

  function draw() {
    const {ctx,width:W,height:H}=cv;
    ctx.fillStyle='#0b1220';ctx.fillRect(0,0,W,H);
    if (mode==='potential') drawPotential();
    for(let i=-4;i<=4;i++) {
      ctx.fillStyle=i===0?'#94a3b8':'#cbd5e12b';
      ctx.fillRect(X(i),0,1,H);ctx.fillRect(0,Y(i),W,1);
    }
    if (mode==='lines') drawLines();
    if (mode==='vectors') {
      for(let x=-4.5;x<=4.5;x+=0.75) for(let y=-4.5;y<=4.5;y+=0.75) {
        const e=field(x,y);
        if (e) arrow(X(x),Y(y),e.ex,e.ey,Math.min(W*0.055,7+6*Math.log1p(e.magnitude)),'#7dd3fc');
      }
    }
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 13px system-ui';
    charges.forEach((c,i)=>{
      ctx.beginPath();ctx.arc(X(c.x),Y(c.y),15,0,2*Math.PI);
      ctx.fillStyle=c.q>0?'#b91c1c':'#1d4ed8';ctx.fill();
      ctx.strokeStyle=i===active?'#fde68a':'#fff';ctx.lineWidth=i===active?3:1;ctx.stroke();
      ctx.fillStyle='#fff';ctx.fillText((c.q>0?'+':'')+num(c.q),X(c.x),Y(c.y),27);
    });
    const e=atProbe();
    if(visible) {
      const x=X(probe.x), y=Y(probe.y);
      ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);
      ctx.lineWidth=3;ctx.strokeStyle='#fde047';ctx.stroke();
      if(e) arrow(x,y,e.ex,e.ey,Math.min(38,W/10),'#fde047');
    }
    const lines=[T('Probe ','Sensor ')+address(probe)];
    if (e) lines.push('Eₓ = '+fmt(e.ex)+' N/C · Eᵧ = '+fmt(e.ey)+' N/C',
      '|E| = '+fmt(e.magnitude)+' N/C · V = '+fmt(e.potential)+' V');
    else lines.push(singular());
    out.replaceChildren(...lines.map(s=>{const p=document.createElement('p');p.textContent=s;return p;}));
    cv.canvas.setAttribute('aria-label',T('Charges. ','Muatan. ')+charges.map(chargeText).join(', ')+'. '+lines.join('. '));
  }

  function sync() {
    xp.value=probe.x; yp.value=probe.y;
    if (active>=charges.length) active=Math.max(0,charges.length-1);
    const c=charges[active];
    selected.textContent=c ? T('Selected ','Terpilih ')+(active+1)+' / '+charges.length+' · '+chargeText(c) : T('No charges','Tidak ada muatan');
    for (const control of [amount, flip, remove, next]) control.el.disabled=!c;
    amount.el.querySelector('input').disabled=!c;
    if (c) amount.value=Math.abs(c.q);
    draw();
  }
  function setScene(list,x=0) {
    charges=list;active=0;probe.x=x;probe.y=0;visible=true;probeToggle.value=true;sync();
  }
  const view=select({label:{en:'Visualization',id:'Tampilan'},value:mode,options:[
    {value:'lines',label:{en:'Field lines',id:'Garis medan'}},
    {value:'vectors',label:{en:'Vector grid',id:'Kisi vektor'}},
    {value:'potential',label:{en:'Electric potential',id:'Potensial listrik'}},
  ],onChange:v=>{mode=v;draw();}});
  const addSign=select({label:{en:'Add charge',id:'Tambah muatan'},value:'1',options:[
    {value:'1',label:{en:'Positive (+)',id:'Positif (+)'}},
    {value:'-1',label:{en:'Negative (−)',id:'Negatif (−)'}},
  ],onChange:v=>{sign=Number(v);}});
  const coordinate=(axis,label)=>slider({label,key:'probe-'+axis,min:-4.5,max:4.5,step:0.1,value:0,
    format:v=>num(v,1),onInput:v=>{probe[axis]=v;draw();}});
  const xp=coordinate('x',{en:'Probe x (m)',id:'Sensor x (m)'}), yp=coordinate('y',{en:'Probe y (m)',id:'Sensor y (m)'});
  const probeToggle=toggle({key:'show-field-probe-at-cursor',label:{en:'Show probe marker',id:'Tampilkan penanda sensor'},value:true,onChange:v=>{visible=v;draw();}});
  const selected=document.createElement('p');
  const amount=slider({label:{en:'Selected magnitude (nC)',id:'Besar muatan terpilih (nC)'},min:0.5,max:5,step:0.5,value:1,
    format:v=>num(v),onInput:v=>{const c=charges[active];if(c){c.q=Math.sign(c.q)*v;sync();}}});
  const flip=button({label:{en:'Reverse sign',id:'Balik tanda'},onClick(){charges[active].q*=-1;sync();}});
  const next=button({label:{en:'Next charge',id:'Muatan berikutnya'},onClick(){active=(active+1)%charges.length;sync();}});
  const remove=button({label:{en:'Remove',id:'Hapus'},onClick(){charges.splice(active,1);sync();}});
  const preset=row(
    button({label:{en:'Single +1 nC',id:'Tunggal +1 nC'},onClick:()=>setScene([{x:0,y:0,q:1}],1)}),
    button({label:{en:'Equal positives',id:'Dua positif sama'},onClick:()=>setScene([{x:-2,y:0,q:1},{x:2,y:0,q:1}])}),
    button({label:{en:'Reset to dipole',id:'Atur ulang dipol'},onClick:()=>setScene(dipole())}),
  );
  const add=pos=>{charges.push({...pos,q:sign});active=charges.length-1;sync();};
  const find=(x,y)=>charges.findIndex(c=>Math.hypot(X(c.x)-x,Y(c.y)-y)<17);
  const drag=dragHandle(cv.canvas,{
    hitTest(x,y){
      const i=find(x,y);
      if (i>=0) return i;
      return visible && Math.hypot(X(probe.x)-x,Y(probe.y)-y)<15 ? 'probe' : null;
    },
    onStart(i){if(i!=='probe')active=i;sync();},
    onDrag(i,x,y){const target=i==='probe'?probe:charges[i];if(target)Object.assign(target,point(x,y));sync();},
    handles:()=>[
      ...charges.map((c,i)=>({id:i,x:X(c.x),y:Y(c.y),label:T('Move charge ','Geser muatan ')+(i+1)+' · '+chargeText(c)})),
      ...(visible?[{id:'probe',x:X(probe.x),y:Y(probe.y),label:T('Move probe','Geser sensor')}]:[]),
    ],
    keyStep:8,
  });
  cv.canvas.addEventListener('click',e=>{
    const {x,y}=cv.at(e);
    if (find(x,y)<0 && (!visible || Math.hypot(X(probe.x)-x,Y(probe.y)-y)>15)) add(point(x,y));
  });
  cv.canvas.addEventListener('contextmenu',e=>{
    e.preventDefault();
    const {x,y}=cv.at(e),i=find(x,y);
    if(i>=0){charges.splice(i,1);sync();}
  });
  cv.canvas.addEventListener('wheel',e=>{
    const {x,y}=cv.at(e),i=find(x,y);
    if(i<0)return;
    e.preventDefault();active=i;
    amount.apply(Math.abs(charges[i].q)+(e.deltaY>0?-0.5:0.5));
  },{passive:false});
  const note=document.createElement('p');
  note.textContent=T('Grid spacing 1 m. Right is +x, up is +y. Tap empty space to add a charge. Drag the ring or use the probe sliders. Arrows show direction, not a linear scale. Red potential is positive, blue negative.',
    'Jarak kisi 1 m. Kanan +x, atas +y. Ketuk tempat kosong untuk menambah muatan. Geser cincin atau gunakan penggeser sensor. Panah menunjukkan arah tanpa skala linear. Potensial merah positif, biru negatif.');
  controls.append(preset,view.el,xp.el,yp.el,probeToggle.el,note,addSign.el,row(
    button({label:{en:'Add at probe',id:'Tambah di sensor'},onClick:()=>add(probe)}),
    button({label:{en:'Clear',id:'Kosongkan'},onClick:()=>setScene([])})),selected,amount.el,row(next,flip,remove));
  const lab=labPanel({
    title:{en:'A zero field or a zero potential?',id:'Medan nol atau potensial nol?'},
    filename:'electric-field-probe.csv',
    predict:{en:'At the midpoint of two equal positive charges, which readings do you expect to be zero? What if you reverse one charge?',id:'Di titik tengah dua muatan positif sama besar, nilai mana yang menurutmu nol? Bagaimana jika satu tanda muatan dibalik?'},
    procedure:[
      {en:'Choose Equal positives. Leave the probe at the centre and record. Sketch both contributions to the field.',id:'Pilih Dua positif sama. Biarkan sensor di pusat lalu catat. Gambar arah medan dari tiap muatan.'},
      {en:'Choose Reset to dipole. Keep the probe at the centre. Record again and compare Eₓ and V.',id:'Pilih Atur ulang dipol. Pertahankan sensor di pusat. Catat lagi dan bandingkan Eₓ dan V.'},
      {en:'Choose Single +1 nC. Keep y = 0 and record at x = 1, 2 and 4 m. Compare only these three rows for distance.',id:'Pilih Tunggal +1 nC. Pertahankan y = 0 dan catat pada x = 1, 2 dan 4 m. Untuk pengaruh jarak, bandingkan hanya ketiga baris ini.'},
    ],
    conclude:{en:'Use both midpoint rows to explain how fields and potentials add. For a single charge, compare the ratios when distance doubles.',id:'Gunakan kedua baris titik tengah untuk menjelaskan penjumlahan medan dan potensial. Untuk muatan tunggal, bandingkan rasio saat jarak menjadi dua kali lipat.'},
    columns:[
      {key:'sources',label:{en:'Charges and positions',id:'Muatan dan posisi'}},
      {key:'x',label:'x (m)'},{key:'y',label:'y (m)'},
      {key:'ex',label:'Eₓ (N/C)',format:fmt},{key:'ey',label:'Eᵧ (N/C)',format:fmt},
      {key:'magnitude',label:'|E| (N/C)',format:fmt},{key:'potential',label:'V (V)',format:fmt},
    ],
    graph:{x:'x',y:'magnitude'},
    source(){
      const e=atProbe();
      if(!e) throw new Error(singular());
      return {sources:charges.map(chargeText).join(' · ') || T('None','Tidak ada'), ...probe,...e};
    },
  });
  controls.append(lab.el);
  const observer=new ResizeObserver(draw);
  observer.observe(cv.canvas);
  sync();
  return ()=>{observer.disconnect();drag.destroy();cv.destroy();};
}
