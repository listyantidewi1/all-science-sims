import { linear, oval } from '../../../lib/apparatus.js';
import { T, ink, gold, mint, blue } from '../../../lib/experiment.js';

function compass({ctx,dot,line,label},x,y,r,angle) {
  dot(x,y,r+3,linear(ctx,x-r,2*r,['#445665','#eef6fe','#667889']),'#102336');
  dot(x,y,r,'#e7ebdc','#243c51',1);
  for(let i=0;i<24;i++) {
    const a=i*Math.PI/12;
    const at=d=>[x+d*Math.cos(a),y+d*Math.sin(a)];
    line([at(r-1),at(r-(i%6?3:6))],'#33435a',1.4);
  }
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  for(const sign of [-1,1]){
    ctx.fillStyle=sign===1?'#c73738':'#213548';
    ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(sign*(r-5),0);ctx.lineTo(0,5);ctx.fill();
  }
  ctx.restore();
  dot(x,y,3,gold,'#253341',1);
  label(T('N','U'),x,y-r-14,ink,'center',13);
  label(T('Compass','Kompas'),x,y+r+16,ink,'center',12);
}

export function bench(g,s,core,strength,count,phase,needle,clips,dt) {
  const {ctx,w,h,line,arrow,box,dot,label}=g;
  const y=h*.45,left=w*.11,right=w*.72,mid=(left+right)/2,r=21;
  const start=left+w*.08,stop=right-w*.08;
  const cell=Math.min(39,w*.077),bat=w*.13,end=bat+s.cells*cell;
  const sw=w*.57,top=61;
  const bg=ctx.createLinearGradient(0,0,0,h);
  bg.addColorStop(0,'#183149');bg.addColorStop(1,'#07131f');
  box(0,0,w,h,bg,0);
  ctx.lineJoin='round';ctx.lineCap='round';
  label(s.cells+' '+T(s.cells===1?'cell':'cells','sel'),bat+s.cells*cell/2,23,ink,'center',14);
  label(s.on?T('Closed','Tertutup'):T('Open','Terbuka'),sw,20,s.on?mint:ink,'center',14);
  // Conventional current runs from + through the switch into the right lead.
  const paths=[[[start,y+r+4],[start-6,y+r+4],[start-6,top+34],[left-5,top+34],[left-5,top],[bat,top]],
    [[end,top],[sw-18,top]],[[sw+18,top],[right+5,top],[right+5,top+34],[stop+6,top+34],[stop+6,y+r+4],[stop,y+r+4]]];
  for(const path of paths){
    line(path,'#291f20',6);line(path,'#d6864d',3.6);
    if(s.on) for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[u,v]=path[i],length=Math.hypot(u-a,v-b);
      for(let j=phase%24;j<length;j+=24) dot(a+(u-a)*j/length,b+(v-b)*j/length,2.2,'#ffeb97');
    }
  }
  for(let i=0;i<s.cells;i++){
    const x=bat+i*cell;
    box(x,top-10,cell-3,20,'#101f2e',3);
    box(x+cell*.55,top-10,cell*.45-3,20,'#d55b43',2);
    box(x+cell-3,top-5,3,10,'#c1d5de',1);
    line([[x+2,top-7],[x+cell-6,top-7]],'#ffffff66',1.6);
  }
  label('−',bat-10,top-14,ink,'center',16);
  label('+',end+7,top-14,gold,'center',16);
  box(sw-26,top-5,52,14,'#263546',5);
  line([[sw-18,top],[sw+18,s.on?top:top-22]],'#dadfe0',4);
  for(const j of [-18,18]) dot(sw+j,top,4.5,gold,'#4d3930',1.5);
  if(s.on){
    const n=Math.min(4,1+Math.floor(strength/400));
    for(const side of [-1,1]) for(let j=0;j<n;j++){
      const peak=y+side*(43+9*j);
      // Outside the solenoid the field returns from the north to the south end.
      ctx.beginPath();ctx.moveTo(left,y+side*6);
      ctx.bezierCurveTo(left-51,peak,mid-50,peak,mid,peak);
      ctx.bezierCurveTo(mid+50,peak,right+51,peak,right,y+side*6);
      ctx.strokeStyle='#62d9ff9c';ctx.lineWidth=1.5;ctx.stroke();
      arrow(mid-7,peak,mid+7,peak,blue,1.6);
    }
  }
  // Back half of each turn disappears behind the solid core. Viewed from
  // the front, current travels upwards here, so the left end is north.
  const pitch=(stop-start)/s.turns,thickness=Math.min(6,pitch*.78);
  const coilY=y-r-4;
  for(let i=0;i<s.turns;i++){
    const x=stop-i*pitch;
    line([[x-pitch*.5,coilY],[x-pitch,y+r+4]],'#965129',thickness);
  }
  if(core.color) {
    const metal=ctx.createLinearGradient(0,y-r,0,y+r);
    const colors=['#45596c','#c7d6e3',core.color,'#273749'];
    colors.forEach((color,i)=>metal.addColorStop(i/3,color));
    box(left,y-r,right-left,2*r,metal,5);
    oval(ctx,left+2,y,6,r,'#607486','#a9c2d4');
  } else {
    line([[left,y-r],[right,y-r],[right,y+r],[left,y+r],[left,y-r]],'#b7d5e8',1.4,[4,4]);
  }
  const copper=ctx.createLinearGradient(0,coilY,0,y+r+4);
  ['#a55328','#ffd493','#df7d35','#f6ac67','#883e23'].forEach((c,i)=>copper.addColorStop(i/4,c));
  for(let i=0;i<s.turns;i++){
    const x=stop-i*pitch;
    line([[x,y+r+4],[x-pitch*.5,coilY]],copper,thickness);
  }
  if(s.on) {
    for(const [x,p] of [[left+10,T('N','U')],[right-10,'S']]){
      box(x-9,y-11,18,22,'#0b1a2d',4); label(p,x,y,ink,'center',14);
    }
  }
  compass(g,w*.874,y,Math.min(37,w*.079),needle);
  // Ten columns in two rows in the tray, five chains of up to four clips above.
  const dx=Math.min(24,w*.061),tray=h-80;
  box(mid-dx*5-8,tray-7,10*dx+16,53,'#283d50',9);
  box(mid-dx*5-6,tray-5,10*dx+12,45,'#0a1523',7);
  box(mid-dx*5-7,tray+38,10*dx+14,5,'#99adbd',3);
  let moving=false;
  for(const c of clips){
    const lifted=c.i<count;
    const tx=mid+(lifted?(c.i%5-2)*1.6:c.i%10-4.5)*dx;
    const ty=lifted?y+r+12+Math.floor(c.i/5)*16:tray+8+Math.floor(c.i/10)*19;
    const k=Math.min(1,dt*(lifted?8:12));
    if(c.x==null || k===1 || Math.hypot(c.x-tx,c.y-ty)<.25){c.x=tx;c.y=ty;}
    else { c.x+=k*(tx-c.x);c.y+=k*(ty-c.y);moving=true; }
    ctx.save();ctx.translate(c.x,c.y);
    ctx.beginPath();ctx.moveTo(-4,-2);ctx.lineTo(-4,5);ctx.arc(0,5,4,Math.PI,0,true);
    ctx.lineTo(4,-5);ctx.arc(.7,-5,3.3,0,-Math.PI,true);
    ctx.lineTo(-2.6,4);ctx.arc(-.5,4,2.1,Math.PI,0,true);ctx.lineTo(1.6,-3);
    ctx.strokeStyle=lifted?'#fff5cf':'#b7cddd';ctx.lineWidth=1.45;ctx.stroke();ctx.restore();
  }
  label(s.turns+' '+T('turns','lilitan')+' · '+T(core.label.en,core.label.id),12,h-18,ink,'left',13);
  label(T('Lifted','Terangkat')+' '+count+'/20',w-12,h-18,gold,'right',13);
  return moving;
}
