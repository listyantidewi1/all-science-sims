import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row, toggle } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';
import { storm, inflow } from './model.js';
import { clouds } from './clouds.js';

const T=(en,id)=>tr({en,id});
const gold='#ffe187', ink='#f4fbff';
const limits={
  cold:{en:'Cool surface water',id:'Permukaan laut dingin'},
  equator:{en:'Too close to the equator',id:'Terlalu dekat khatulistiwa'},
  shear:{en:'Strong wind shear',id:'Geseran angin kuat'},
};

function arrows(ctx,sign,time,R) {
  for(let i=0;i<9;i++) {
    const phase=(i/9+time*.18)%1, arm=i*2*Math.PI/3;
    const [x,y]=inflow(sign,phase,arm);
    const [u,v]=inflow(sign,phase+.002,arm);
    ctx.save();
    ctx.translate(R*x,R*y);
    ctx.rotate(Math.atan2(v-y,u-x));
    const len=Math.min(15,R*.065);
    ctx.beginPath();
    ctx.moveTo(len,0);
    ctx.lineTo(-len,-len*.52);
    ctx.lineTo(-len*.58,0);
    ctx.lineTo(-len,len*.52);
    ctx.closePath();
    ctx.lineJoin='round';
    ctx.strokeStyle='#0a2d42';
    ctx.lineWidth=2.5;
    ctx.stroke();
    ctx.fillStyle=gold;
    ctx.fill();
    ctx.restore();
  }
}

export function mount(root) {
  const stage=document.createElement('div'), controls=document.createElement('div');
  controls.className='sim-controls';
  root.append(stage,controls);
  const cv=createCanvas(stage,{aspect:w=>w/Math.min(616,w+75)});
  cv.canvas.setAttribute('role','img');
  const params={sst:28,latitude:15,shear:5};
  const layer=clouds();
  let state=storm(params), time=0, playing=false, winds=true, dirty=true, lastResize=-1;
  function refresh() {
    state=storm(params);
    time=0;
    dirty=true;
    sync();
  }
  function sync() {
    play.el.disabled=Boolean(state.blocked);
    play.label=playing && !state.blocked ? T('Pause','Jeda') : T('Play','Putar');
  }
  function draw() {
    const {ctx,width:w,height:h}=cv;
    const {category,wind,kmh,sign,blocked}=state;
    const R=Math.min(w*.52,(h-60)/2), cx=w/2, cy=h/2+6;
    const sea=ctx.createRadialGradient(cx,cy,0,cx,cy,R*1.35);
    sea.addColorStop(0,'#177693');
    sea.addColorStop(.65,'#084267');
    sea.addColorStop(1,'#061e3d');
    ctx.fillStyle=sea;
    ctx.fillRect(0,0,w,h);
    ctx.lineWidth=1;
    ctx.strokeStyle='#92d4fb22';
    const spacing=R*.32;
    ctx.beginPath();
    for(let i=-4;i<=4;i++) {
      ctx.moveTo(0,cy+spacing*i);
      ctx.lineTo(w,cy+spacing*i);
      ctx.moveTo(cx+spacing*i,0);
      ctx.lineTo(cx+spacing*i,h);
    }
    ctx.stroke();
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(sign*time*.125);
    ctx.drawImage(layer.canvas,-R,-R,2*R,2*R);
    ctx.restore();

    if(winds && sign) {
      ctx.save();
      ctx.translate(cx,cy);
      arrows(ctx,sign,time,Math.min(w*.445,(h-139)/2));
      ctx.restore();
    }
    // North arrow and fixed graticule stay put as the cloud field turns.
    ctx.fillStyle=ink;
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.font='700 13px system-ui';
    ctx.fillText(T('N','U'),22,80);
    ctx.beginPath();
    ctx.moveTo(22,90);ctx.lineTo(16,109);ctx.lineTo(22,105);ctx.lineTo(28,109);
    ctx.fill();

    const name=blocked ? T('Tropical disturbance','Gangguan tropis')
      : category ? T('Category ','Kategori ')+category
      : kmh<63 ? T('Tropical depression','Depresi tropis') : T('Tropical storm','Badai tropis');
    const direction=blocked ? tr(limits[blocked]) : sign<0 ? T('Counterclockwise','Berlawanan arah jarum jam') : T('Clockwise','Searah jarum jam');
    const speed=num(wind,1)+' m/s · '+num(kmh,0)+T(' km/h',' km/jam');
    const lat=num(Math.abs(params.latitude),1)+'°'+(params.latitude>0 ? T(' N',' LU') : params.latitude<0 ? T(' S',' LS') : '');
    const line=blocked ? T('No organised spin','Tanpa pusaran teratur') : T('Surface winds','Angin permukaan')+' · '+lat;
    ctx.fillStyle='#051933e6';
    ctx.fillRect(0,0,w,60);
    ctx.fillRect(0,h-40,w,40);
    ctx.fillStyle=ink;
    ctx.font='700 18px system-ui';
    ctx.fillText(name,cx,19);
    ctx.font='600 14px system-ui';
    ctx.fillText(blocked ? line : speed,cx,43);
    ctx.fillStyle=gold;
    ctx.font='700 15px system-ui';
    ctx.fillText(direction,cx,h-20);

    if(!dirty && lastResize===cv.resizes) return;
    const lines=[
      name+' · '+(blocked ? line : speed),
      T('Sea surface ','Permukaan laut ')+num(params.sst,1)+' °C · '+lat+' · '+T('Shear ','Geseran ')+num(params.shear,1)+' m/s',
      blocked ? direction : line+' · '+direction,
    ];
    const description=lines.join('. ');
    if(cv.canvas.getAttribute('aria-label')!==description) cv.canvas.setAttribute('aria-label',description);
    cv.readout(0,0,1400,100);
    ctx.textAlign='left';
    ctx.font='600 14px system-ui';
    lines.forEach((v,i)=>{ctx.fillStyle=i===2 ? gold : ink;ctx.fillText(v,6,18+i*24);});
  }

  function control(key,label,min,max) {
    return slider({label,min,max,step:.5,value:params[key],format:v=>num(v,1),
      onInput:v=>{params[key]=v;refresh();}});
  }
  const temp=control('sst',{en:'Sea surface temp (°C)',id:'Suhu permukaan laut (°C)'},20,32);
  const lat=control('latitude',{en:'Latitude (°)',id:'Lintang (°)'},-30,30);
  const shear=control('shear',{en:'Wind shear (m/s)',id:'Geseran angin (m/s)'},0,30);
  const presets=row();
  for(const [label,sst,latitude,s] of [
    [{en:'Cat 5',id:'Kategori 5'},30,18,2],
    [{en:'Tropical depression',id:'Depresi tropis'},27,12,12],
    [{en:'Equator',id:'Khatulistiwa'},29,0,5],
    [{en:'Cool water',id:'Air dingin'},24,20,5],
  ]) {
    presets.append(button({label,onClick:()=>{
      temp.value=params.sst=sst;
      lat.value=params.latitude=latitude;
      shear.value=params.shear=s;
      refresh();
    }}).el);
  }
  const play=button({label:'',primary:true,onClick:()=>{playing=!playing;sync();}});
  const show=toggle({label:{en:'Surface wind arrows',id:'Panah angin permukaan'},value:winds,
    onChange:v=>{winds=v;lastResize=-1;}});
  const note=document.createElement('p');
  note.textContent=T('Arrows show wind direction near the surface. Positive latitude is north. This illustration uses simplified thresholds. It cannot forecast a storm.',
    'Panah menunjukkan arah angin dekat permukaan. Lintang positif berarti lintang utara. Ilustrasi ini memakai ambang yang disederhanakan. Kamu tidak dapat memakainya untuk meramalkan badai.');
  controls.append(temp.el,lat.el,shear.el,presets,row(play,show),note);
  const clock=loop(dt=>{
    if(dirty) layer.build(state,params.shear);
    const moving=playing && !state.blocked;
    if(moving) time+=dt*(.4+1.25*state.strength);
    if(moving || dirty || lastResize!==cv.resizes) draw();
    lastResize=cv.resizes;
    dirty=false;
  });
  playing=!clock.reduceMotion;
  sync();
  clock.start();
  return ()=>{clock.stop();cv.destroy();};
}
