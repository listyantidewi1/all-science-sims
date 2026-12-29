import { raster } from '../../../lib/raster.js';
import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { hoverProbe, drawCrosshair } from '../../../lib/chart.js';
import { dragHandle } from '../../../lib/handle.js';
import { registerParam } from '../../../lib/params.js';
import { tr, num } from '../../../i18n/index.js';
import { COLS, ROWS, generate } from './terrain.js';

const T=(en,id)=>tr({en,id});
const gold='#ffcf70', ink='#eef6ff', muted='#bbd0e4', mint='#68e7ba';
const profiles={
  mixed:{en:'Mixed coast',id:'Pantai campuran'},
  flat:{en:'Flat delta',id:'Delta datar'},
  mountainous:{en:'Mountainous coast',id:'Pantai bergunung'},
};

// Hill shading comes from neighbouring elevations. The bright water and
// hatching cover exactly the cells that enter the numerator of the graph.
function paint(cells,terrain,level) {
  const z=terrain.elevations;
  cells.paint(COLS,ROWS,(x,y)=>{
    const i=y*COLS+x, e=z[i];
    const dx=z[i+(x<COLS-1?1:0)]-z[i-(x?1:0)];
    const dy=z[i+(y<ROWS-1?COLS:0)]-z[i-(y?COLS:0)];
    const light=35*Math.tanh((dx+dy)*.75);
    if(e<0) {
      const shelf=Math.exp(e/7);
      return [10+12*shelf,48+93*shelf+light*.27,91+81*shelf+light*.27];
    }
    if(e<level) return (x+y)%6===0 ? [213,252,250] : [66,199+light*.35,221];
    if(e<.32) return [235,213,154];
    const high=Math.min(1,e/55), plain=Math.exp(-e/5);
    return [58+plain*94+high*111+light,119+plain*59+high*24+light,74+plain*19+high*46+light];
  });
}

export function mount(root) {
  const stage=document.createElement('div'), controls=document.createElement('div');
  controls.className='sim-controls';
  root.append(stage,controls);
  const cv=createCanvas(stage,{aspect:w=>w<650 ? w/(w*.6+282) : w/(w*.345+143)});
  cv.canvas.setAttribute('role','img');
  const cells=raster();
  let seed=12345, profile='mixed', level=0, terrain, chart;
  let dirty=true, lastResize=-1, lastHover;
  function regenerate() {
    terrain=generate(seed,profile);
    repaint();
  }
  function repaint() {
    paint(cells,terrain,level);
    dirty=true;
  }
  const fraction=e=>terrain.below(e)/terrain.landCount;
  const percentage=e=>num(100*fraction(e),1)+'%';
  const elevation=y=>Math.max(0,Math.min(50,50*(1-(y-chart.y)/chart.h)));
  const yAt=e=>chart.y+chart.h*(1-e/50);
  const xAt=e=>chart.x+chart.w*fraction(e);
  const inside=(x,y)=>chart && x>=chart.x && x<=chart.x+chart.w && y>=chart.y && y<=chart.y+chart.h;
  function draw(probe) {
    const {ctx,width:w,height:h}=cv, narrow=w<650;
    const mapW=narrow ? w-28 : w*.57, mapH=mapW*ROWS/COLS;
    const mx=14, my=64;
    const text=(value,x,y,size=13,col=ink,align='center')=>{
      ctx.textAlign=align;
      ctx.textBaseline='middle';
      ctx.fillStyle=col;
      ctx.font='600 '+size+'px system-ui';
      ctx.fillText(value,x,y);
    };
    ctx.fillStyle='#0c1c30';
    ctx.fillRect(0,0,w,h);
    text(tr(profiles[profile]),14,21,narrow?15:19,ink,'left');
    text('+'+num(level,1)+' m',14,44,16,gold,'left');
    text(percentage(level),w-15,21,20,mint,'right');
    text(T('Land below water','Daratan terendam'),w-15,44,13,muted,'right');
    cells.draw(ctx,mx,my,mapW,mapH);
    ctx.strokeStyle='#91b8c688';
    ctx.strokeRect(mx,my,mapW,mapH);
    const legend=[T('Sea','Laut'),T('Submerged','Terendam'),T('Land','Darat')];
    legend.forEach((name,i)=>{
      const x=mx+mapW*[.1,.43,.79][i], y=my+mapH+22;
      ctx.fillStyle=['#24689d','#42c7dd','#83af58'][i];
      ctx.fillRect(x-15,y-7,14,14);
      if(i===1) {
        ctx.strokeStyle='#dbfffa';
        ctx.beginPath();
        ctx.moveTo(x-15,y+7); ctx.lineTo(x-1,y-7); ctx.stroke();
      }
      text(name,x+5,y,13,ink,'left');
    });

    chart=narrow ? {x:54,y:my+mapH+74,w:w-80,h:h-(my+mapH+74)-48}
      : {x:mx+mapW+60,y:my+34,w:w-mx-mapW-90,h:mapH-39};
    const {x,y,w:cw,h:ch}=chart;
    text(T('Land below each height','Daratan di bawah tiap elevasi'),x+cw/2,y-23,narrow?14:13);
    ctx.fillStyle='#122a42';
    ctx.fillRect(x,y,cw,ch);
    for(let i=0;i<=5;i++) {
      const py=yAt(i*10);
      ctx.fillStyle='#344c62';
      ctx.fillRect(x,py,cw,1);
      text(i*10+' m',x-9,py,12,muted,'right');
    }
    for(let i=0;i<=4;i++) {
      const px=x+i*cw/4;
      ctx.fillStyle='#344c62';
      ctx.fillRect(px,y,1,ch);
      text(i*25+'%',px,y+ch+20,12,muted);
    }
    ctx.beginPath();
    for(let i=0;i<=500;i++) ctx.lineTo(xAt(i/10),yAt(i/10));
    ctx.strokeStyle=mint;
    ctx.lineWidth=2.6;
    ctx.stroke();
    ctx.lineTo(x,y);
    ctx.closePath();
    ctx.fillStyle='#66e7ba18';
    ctx.fill();
    ctx.strokeStyle=gold;
    ctx.lineWidth=2;
    ctx.setLineDash([6,4]);
    ctx.beginPath();
    ctx.moveTo(x,yAt(level));ctx.lineTo(x+cw,yAt(level));ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(xAt(level),yAt(level),6,0,Math.PI*2);
    ctx.fillStyle=gold;
    ctx.fill();
    ctx.strokeStyle='#0b1c30';
    ctx.stroke();
    if(probe) drawCrosshair(ctx,probe,{bounds:chart,color:'#fff',horizontal:true,vertical:false});

    const lines=[
      tr(profiles[profile])+' · +'+num(level,1)+' m · '+T('Land below water','Daratan terendam')+' '+percentage(level),
      num(terrain.below(level),0)+T(' of ',' dari ')+num(terrain.landCount,0)+T(' original land cells',' sel daratan semula'),
    ];
    cv.canvas.setAttribute('aria-label',lines.join('. '));
    cv.readout(0,0,1400,60);
    lines.forEach((v,i)=>text(v,6,18+i*23,14,i?muted:ink,'left'));
  }

  const hover=hoverProbe(cv.canvas,(sx,sy)=>{
    if(!inside(sx,sy)) return null;
    const e=Math.round(elevation(sy)*10)/10;
    return {x:xAt(e),y:yAt(e),label:[num(e,1)+' m · '+percentage(e)]};
  });
  const rise=slider({label:{en:'Sea level rise (m)',id:'Kenaikan muka laut (m)'},min:0,max:50,step:.1,
    value:level,format:v=>num(v,1)+' m',onInput:v=>{ level=v; repaint(); }});
  function move(id,x,y) { rise.apply(Math.round(elevation(y)*10)/10); }
  const drag=dragHandle(cv.canvas,{
    hitTest:(x,y)=>inside(x,y)?'level':null,
    handles:()=>chart?[{id:'level',x:xAt(level),y:yAt(level),label:T('Sea level line','Garis muka laut')}]:[],
    onStart:move,onDrag:move,cursor:'crosshair',hoverCursor:'ns-resize',
  });
  const choose=select({label:{en:'Coastal profile',id:'Bentuk pantai'},value:profile,
    options:Object.entries(profiles).map(([value,label])=>({value,label})),
    onChange:v=>{ profile=v;regenerate(); }});
  registerParam('seed',{initial:seed,get:()=>seed,set:value=>{
    if(!/^\d{1,6}$/.test(value)) return;
    seed=Number(value);
    regenerate();
  }});
  const next=button({label:{en:'New coastline',id:'Garis pantai baru'},primary:true,
    onClick:()=>{seed=Math.floor(Math.random()*1e6);regenerate();}});
  const note=document.createElement('p');
  note.textContent=T('Drag the dashed line or adjust the slider. This fictional map counts all low land, even hollows cut off from the sea. It cannot predict local flooding.',
    'Geser garis putus-putus atau penggeser. Peta rekaan ini menghitung semua daratan rendah, termasuk cekungan yang terpisah dari laut. Peta ini tidak bisa meramalkan banjir setempat.');
  controls.append(rise.el,choose.el,row(next),note);
  regenerate();
  const clock=loop(()=>{
    const probe=hover.get();
    if(!dirty && lastResize===cv.resizes && lastHover===probe?.y) return;
    lastHover=probe?.y;
    lastResize=cv.resizes;
    dirty=false;
    draw(probe);
  });
  clock.start();
  return ()=>{clock.stop();drag.destroy();hover.destroy();cv.destroy();};
}
