import { oval, linear } from '../apparatus.js';

function path(c,shape,fill,edge,width=1.6) {
  const p = new Path2D(shape);
  if(fill) { c.fillStyle=fill; c.fill(p); }
  if(edge) { c.strokeStyle=edge; c.lineWidth=width; c.stroke(p); }
}

function bee(c,x,y) {
  c.save(); c.translate(x-6,y-13); c.rotate(-.24);
  const dark='#392636';
  for(const dir of [-1,1]) {
    oval(c,dir*6,-13,7,13,'#caefffc9','#eefeff',dir*.72);
    path(c,'M-3 4 l-4 8 M4 3 l4 8',null,dark,2);
  }
  oval(c,-4,0,15,9,'#ffbf33',dark);
  path(c,'M-10 -7 q-3 7 0 14 M-2 -8 q-3 8 0 16',null,dark,4);
  oval(c,10,0,7,7,dark);
  oval(c,12,-2,1.6,1.6,'white');
  path(c,'M13 -5 q3 -9 7 -7',null,'#f8e8c4');
  c.restore();
}

// A single ovule in longitudinal section. Match the stage boundaries in model.js.
export function flower(c,w,h,{progress:p,part,agent}) {
  const k=Math.min(w/352,(h-68)/320);
  const fruit=Math.max(0,(p-.8)/.2);
  c.save(); c.translate(w/2,58+236*k); c.scale(k,k); c.lineCap='round';
  const selected='#fff48d';
  const stem=linear(c,-9,18,['#317449','#a6dc69','#327440']);
  c.fillStyle=stem; c.fillRect(-8,-4,16,100);
  for(const side of [-1,1]) {
    c.save(); c.scale(side,1);
    path(c,'M5 64 Q43 23 110 36 Q65 80 5 64',linear(c,5,105,['#207452','#76cc6d']),'#57ad5c');
    path(c,'M5 64 Q48 49 96 39 M36 54 l8 -13 M58 49 l13 7',null,'#b5df83');
    c.restore();
  }
  // The perianth opens outwards and falls as the ovary enlarges.
  c.save(); c.globalAlpha=1-fruit;
  for(const a of [-.32,.32,-.96,.96]) {
    c.save(); c.rotate(a*(1+fruit*.55));
    const g=c.createLinearGradient(0,-170,0,0);
    ['#ff939c','#e0406f','#811942'].forEach((color,i)=>g.addColorStop(i/2,color));
    path(c,'M0 0 C-12 -42 -74 -143 -28 -161 Q-13 -169 0 -157 Q27 -179 41 -147 C53 -109 19 -59 0 0Z',g,part==='petal'?selected:'#ff8cad',part==='petal'?3:1.3);
    for(const offset of [-25,-12,0,12,25]) {
      path(c,'M0 -18 Q'+offset+' -92 '+offset+' -143',null,'#ffbfbe63',1.2);
    }
    c.restore();
  }
  c.restore();
  for(const dir of [-1,1]) {
    c.save(); c.scale(dir,1);
    path(c,'M0 7 Q67 21 114 -36 Q73 -26 0 -11Z',linear(c,0,110,['#2a8051','#ade65d']),part==='sepal'?selected:'#72c175',part==='sepal'?3:1);
    path(c,'M0 2 Q49 1 99 -29',null,'#cce88b');
    c.globalAlpha=1-fruit;
    const lit=part==='stamen';
    path(c,'M12 -6 Q60 -55 78 -124',null,'#8f3241',9);
    path(c,'M12 -6 Q60 -55 78 -124',null,lit?selected:'#ffe7ae',lit?7:4);
    for(const j of [-1,1]) oval(c,78+j*5,-124,6,15,'#eb982c',lit?'#fff7c1':'#ffc649',.42);
    for(let i=0;i<11;i++) oval(c,78+8*Math.sin(i*5),-124+10*Math.cos(i*4),1.7,1.7,'#fff094');
    c.restore();
  }
  path(c,'M-8 -157 Q-6 -91 -14 -56 L14 -56 Q6 -91 8 -157Z',stem,part==='stigma'?selected:'#85ce7d',3);
  for(const i of [-1,1]) oval(c,9*i,-156,13,7,'#84df93',part==='stigma'?selected:'#c3fda2',i*-.22);
  const rx=34+fruit*34, ry=38+fruit*20, oy=-ry+3;
  oval(c,0,oy,rx,ry,linear(c,-rx,rx*2,fruit>.45?['#b3482c','#ffb645','#dc5d30']:['#448638','#c3ea68','#438c48']),part==='ovary'?selected:'#bada76');
  oval(c,0,oy,rx*.69,ry*.78,fruit>.45?'#ffd178':'#e0f098','#69a453');
  const radius=11+fruit*9;
  oval(c,0,oy+4,radius,radius*1.25,fruit>0?'#98502b':'#fff3cd','#945937',.35);
  oval(c,-2,oy+1,4+fruit*2,6+fruit*2,fruit>0?'#efaf57':'#c68853');
  const t=Math.min(1,p/.28);
  const px=-78+78*t, py=-135-30*t-Math.sin(t*Math.PI)*32;
  if(p<.28 && agent==='bee') bee(c,px,py);
  if(p<.28 && agent==='wind') {
    for(const offset of [-10,4,16]) path(c,'M'+(px-69)+' '+(py+offset)+' q26 -9 55 -2 l-8 -6',null,'#d6f8ff',2);
  }
  if(p<.8) {
    oval(c,px,py,6,6,'#ffcd37','#fff8a2');
    for(let i=0;i<8;i++) oval(c,px+6*Math.cos(i*.785),py+6*Math.sin(i*.785),1.5,1.5,'#fff8a2');
    if(p>=.28) {
      const end=-159+(oy+159)*Math.min(1,(p-.28)/.28);
      for(const [color,width] of [['#985428',6],['#ffe14b',3]]) path(c,'M0 -159 V'+end,null,color,width);
      if(p>=.56) oval(c,0,oy,7,7,'#ffbc34','#fff');
    }
  }
  c.restore();
}

export function landscape(c,w,h,kind,m) {
  const water=kind==='water', animal=kind==='animal', pod=kind==='explosive';
  const floor=h-51, x=40, width=w-x-26;
  // Always include the landing point, even at 12 m/s and 10 m release height.
  const step=[2,5,10,20,40].find(n=>n*4>=m.distance);
  const end=x+width*m.distance/(step*4);
  const top=floor-(floor-100)*m.releaseHeight/10;
  const level=floor-7;
  c.fillStyle=water?'#146293':'#225149'; c.fillRect(0,floor,w,51);
  path(c,'M0 '+floor+' H'+w,null,water?'#83e6ef':'#92cf79',3);
  if(water) for(let i=0;i<18;i++) oval(c,w*(i+.5)/18,floor+6,6,1.3,'#5dadda');
  c.save(); c.translate(x,top); c.fillStyle='#955b3f'; c.fillRect(-5,0,10,floor-top);
  for(const d of [-1,1]) {
    oval(c,d*13,0,18,10,'#4bab62','#78d082',-.52*d);
    oval(c,d*6,-14,12,20,'#7dd56b','#97dd82',.4*d);
  }
  c.restore();
  c.beginPath(); c.moveTo(x,top);
  if(water) { c.lineTo(x,level); c.lineTo(end,level); }
  else if(animal) c.bezierCurveTo(x+24,78,end,84,end,level);
  else if(pod) {
    // Vertical displacement uses the same scale as the release height.
    const vy=m.seed.launchSpeed*Math.sin(40*Math.PI/180);
    for(let i=1;i<=60;i++) {
      const t=m.fallTime*i/60;
      const y=m.releaseHeight+vy*t-4.905*t*t;
      c.lineTo(x+(end-x)*i/60,level-(level-top)*y/m.releaseHeight);
    }
  } else c.lineTo(end,level);
  c.setLineDash([6,5]); c.lineWidth=2.5; c.strokeStyle='#ffe27f'; c.stroke(); c.setLineDash([]);
  if(animal) {
    c.save(); c.translate((end+x)/2,80+(top+level-160)/8);
    oval(c,0,0,15,9,'#5ec5e0'); oval(c,10,-5,7,7,'#8adeff');
    path(c,'M16 -8 L25 -4 L16 -2Z','#ffb627');
    path(c,'M3 2 Q-20 2 -19 -20 Q0 -13 3 2','#2198b4');
    oval(c,11,-6,1.5,1.5,'#132331'); c.restore();
  }
  if(kind==='wind') {
    for(let i=-3;i<=3;i++) path(c,'M'+end+' '+level+' l'+i*4+' -25',null,'#f4fdda',1.2);
    oval(c,end,level-25,14,4,'#ffffff92','#f5ffe1');
  }
  oval(c,end,level,water?14:7,water?10:6,water?'#915731':'#f8b548','#fff5b1');
  if(water) path(c,'M'+(end-7)+' '+(level+3)+' q4 -14 13 -9',null,'#e3ac63');
  c.textAlign='center'; c.textBaseline='middle'; c.font='600 12px system-ui';
  for(let i=0;i<=4;i++) {
    const tx=x+width*i/4;
    path(c,'M'+tx+' '+(floor+11)+' v7',null,'#fff');
    c.fillStyle='#fff'; c.fillText(step*i+' m',tx,floor+33);
  }
}
