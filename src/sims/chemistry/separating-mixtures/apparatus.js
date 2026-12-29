import { glass, linear, oval } from '../../../lib/apparatus.js';
import { T, fmt, blue, ink, mint, gold } from '../../../lib/experiment.js';
import { liquid, steel, vessel } from '../bench.js';
import { DYES, total } from './model.js';

// Visual solubility limits in grams per gram of water, shared with the readout.
const capacity = {salt:.36,sugar:2};
export function undissolved(m,key) {
  if(key==='dyes' && solvent(m)>.01) return 0;
  return Math.max(0,(m[key]||0)-(m.water||0)*(capacity[key]||0));
}

const colours = { iron:'#8998aa', sand:'#ecb462', salt:'#fff', sugar:'#fff', dyes:'#302540' };
const tint = m => m.dyes ? '#181a29' : '#4db8ee';
const solvent = m => total(m,['water','alcohol']);
const depth = m => Math.min(.83,solvent(m)/150);
const blend = (a,b,t) => Object.fromEntries(
  Object.keys({...a,...b}).map(k=>[k,(a[k]||0)*(1-t)+(b[k]||0)*t]).filter(([,v])=>v>1e-8)
);

// Only depict the undissolved fraction. Grains are enlarged for visibility.
function sediment(g,m,x,y,width) {
  let i=0;
  for (const [key,fill] of Object.entries(colours)) {
    const grams = undissolved(m,key);
    for(let j=0;j<Math.min(65,grams*2);j++,i++) {
      const dx=(i*.61803%1-.5)*width;
      const dy=4+Math.floor(i/13)*4;
      oval(g.ctx,x+dx,y-dy,3.4,key==='iron'?1.6:2.6,fill,'#09182e66',i*1.75);
    }
  }
}

function beaker(g,x,y,r,height,m) {
  vessel(g,x,r,y-height,y,(l,u)=>{
    if(solvent(m)) liquid(g,l,u,y-Math.max(4,height*depth(m)),y,tint(m));
    sediment(g,m,x,y,r*1.75);
    for(let i=1;i<=5;i++) {
      const tick=y-i*height/6;
      g.line([[u-6,tick],[u-(i%2?14:21),tick]],'#d4ebfa99',1.5);
    }
  });
}

function paper(g,before,f,base) {
  const {ctx,w,box,line,label}=g;
  const x=w*.45, r=Math.min(w*.23,126), start=base-43, length=start-75;
  const strip=Math.min(46,r*.43), side=x+r+13;
  vessel(g,x,r,63,base,(l,u)=>{
    box(x-strip,56,2*strip,base-66,'#fffbee',2);
    box(x-strip,start-length*f,2*strip,length*f+33,'#b9dfed',0);
    liquid(g,l,u,base-26,base);
    line([[x-strip,start],[x+strip,start]],'#5e5b55',1);
    if(before.dyes) {
      if(f<.045) oval(ctx,x,start,9,6,'#171625');
      else for(const [c,ratio] of DYES) {
        const y=start-length*f*ratio;
        const dye=ctx.createRadialGradient(x,y,3,x,y,14);
        dye.addColorStop(0,c);
        dye.addColorStop(1,c+'00');
        oval(ctx,x,y,14,12,dye);
      }
    }
    line([[x-strip,start-length*f],[side,start-length*f]],'#2087bc',2,[5,3]);
  });
  box(side,62,54,base-83,'#dceaf0');
  for(let i=0;i<=20;i++) {
    const y=start-length*i/20;
    line([[side,y],[side+(i%2?7:14),y]],'#173551',1.5);
    if(!(i%2)) label(String(i/2),side+22,y,'#173551','left',13);
  }
  label('cm',side+27,base-30,'#173551','center',12);
  label(T('Water front','Batas air')+'  '+fmt(10*f,1)+' cm',w/2,base+48,blue);
}

function pour(g,step,f,x1,x2,base,r,height) {
  const {ctx,h,line,box,dot}=g;
  const {method,before,a,b}=step;
  const filter=method==='filter', stream=filter ? total(before)>0 : solvent(b)>0;
  const t=stream ? Math.min(1,Math.max(0,(f-.16)/.68)) : 0;
  const lift=stream ? Math.min(1,f/.16,(1-f)/.16) : 0;
  const pouring=lift===1;
  const rest=blend(before,filter?{}:a,t);
  const lipX=x1+r+lift**2*(x2-x1-r-r*.42);
  const lipY=base-height+Math.min(1,lift*1.6)*((filter ? .282 : .38)*h-base+height);
  // Tilt around the lip. The free surface stays horizontal in world coordinates.
  const fraction=Math.max(.015,depth(rest));
  const slope=height/(2*r)*(fraction<.5 ? .5/fraction : 2*(1-fraction));
  const angle=lift*Math.atan(slope);
  ctx.save();
  ctx.translate(lipX,lipY);
  ctx.rotate(angle);
  const jar=new Path2D();
  jar.moveTo(-2*r,0);
  jar.lineTo(-2*r,height);
  jar.lineTo(0,height);
  jar.lineTo(0,5);
  jar.lineTo(5,0);
  ctx.save();
  ctx.clip(jar);
  if(solvent(rest)) {
    ctx.save();
    ctx.rotate(-angle);
    const d=3*height;
    liquid(g,-d,d,(1-lift)*height*(1-depth(rest)),d,tint(rest));
    ctx.restore();
  }
  // Grains settle towards the lowest corner as the vessel tilts.
  const span=1.72*r*Math.max(.18,1-.72*lift);
  sediment(g,rest,-span/2-4,height,span);
  ctx.restore();
  glass(ctx,jar,-r,r);
  oval(ctx,-r,0,r+4,4,'#ace5fa22','#d8edff');
  line([[-2*r+7,9],[-2*r+7,height-9]],'#ffffff88',2);
  ctx.restore();

  const receiving=blend({},b,t);
  beaker(g,x2,base,r,height,receiving);
  if(pouring) {
    const target=filter ? h*.39 : base-height*depth(receiving);
    if(solvent(before)) line([[lipX,lipY],[lipX+10,lipY+5],[x2,target]],tint(before),4);
    if(filter) for(let i=0;i<8;i++) {
      const s=(i/8+f*6)%1;
      sediment(g,blend({},before,.02),lipX+(x2-lipX)*s,lipY+(target-lipY)*s+5,5);
    }
  }
  if(!filter) return;

  const rim=h*.335, low=h*.47, k=r*1.17;
  const post=x2+k+7;
  box(post-4,rim-25,8,base-rim+25,steel(ctx,post-4,8),3);
  box(post-18,base,36,7,'#738ba0',3);
  line([[post,rim+16],[x2-k+10,rim+16]],'#8095a3',6);
  const funnel=new Path2D();
  funnel.moveTo(x2-k,rim);
  funnel.lineTo(x2-5,low);
  funnel.lineTo(x2-5,low+35);
  funnel.lineTo(x2+5,low+35);
  funnel.lineTo(x2+5,low);
  funnel.lineTo(x2+k,rim);
  glass(ctx,funnel,x2,k);
  oval(ctx,x2,rim,k,5,'#b2d4f233','#b9d6ed');
  const cone=new Path2D();
  cone.moveTo(x2-k+5,rim-6);
  cone.lineTo(x2,low-3);
  cone.lineTo(x2+k-5,rim-6);
  ctx.save();
  ctx.fillStyle='#fff4d5';
  ctx.fill(cone);
  ctx.clip(cone);
  if(pouring) {
    if(solvent(before)) liquid(g,x2-k,x2+k,rim+19,low,tint(before));
    else sediment(g,before,x2,rim+15,7);
  }
  if(solvent(a) && t>0) box(x2-k,low-24,2*k,24,'#96bfd9',0);
  sediment(g,blend({},a,t),x2,low-10,k*.65);
  ctx.restore();
  if(pouring && solvent(b)) {
    const y=low+35+(f*14%1)*(base-height*depth(receiving)-low-35);
    oval(ctx,x2,y,3.7,5,tint(b),'#a6dfff');
  }
  if(f===1) {
    // Guide the eye from the left readout to the paper above the receiver.
    line([[x1,base+10],[x1+r+17,base+10],[x1+r+17,low-22],[x2-24,low-22]],mint,1.5,[4,4]);
    dot(x2-24,low-22,3,mint);
  }
}

function heat(g,step,f,x1,x2,r,base) {
  const {ctx,w,h,box,line,dot}=g;
  const {method,before,a,b,lost}=step;
  const distil=method==='distil', x=distil ? x1 : w/2;
  const hot=f>0 && f<1 && total(distil?b:lost)>0;
  const m=blend(before,a,f), floor=base-37, R=distil ? r*1.24 : r*2.1;
  const path=new Path2D();
  if(distil) {
    const top=h*.21;
    path.moveTo(x-12,top);
    path.lineTo(x-12,floor-2*R);
    path.bezierCurveTo(x-12,floor-1.52*R,x-R,floor-1.54*R,x-R,floor-.77*R);
    path.quadraticCurveTo(x-R,floor-.24*R,x-R*.55,floor);
    path.lineTo(x+R*.55,floor);
    path.quadraticCurveTo(x+R,floor-.24*R,x+R,floor-.77*R);
    path.bezierCurveTo(x+R,floor-1.54*R,x+12,floor-1.52*R,x+12,floor-2*R);
    path.lineTo(x+12,top);
    // The cooling jacket surrounds a sloping passage that drains into an open receiver.
    box(x-15,top-6,30,16,'#93a4b0',4);
    const y=top+22, dy=h*.15, dx=x2-x;
    const angle=Math.atan2(dy,dx), length=Math.hypot(dx,dy);
    const stand=x+dx*.55;
    box(stand-4,y,8,base-y,steel(ctx,stand-4,8),4);
    box(stand-30,base,60,7,'#7991a5',3);
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    for(const u of [36,length-36]) {
      line([[u,0],[u,u<length/2?-31:31]],'#b4edfc',10);
      line([[u,0],[u,u<length/2?-31:31]],'#3098ce',6);
    }
    box(23,-16,length-46,32,'#c2f4ff',5);
    box(25,-14,length-50,28,'#2d86b0',4);
    for (const edge of [-1,1]) {
      box(length*.55-9,edge*14-5,18,10,'#354d65',3);
      box(length*.55-6,edge*14-2,12,4,'#abc0cd',2);
    }
    line([[10,0],[length,0]],'#cbe6f5',12);
    line([[10,0],[length,0]],'#465e70',8);
    if(hot) {
      for(let i=0;i<6;i++) {
        const u=(i/6+3*f)%1;
        dot(12+(length-12)*u,0,2.5,u>.5?blue:'#e1f1fa');
      }
    }
    ctx.restore();
    line([[x2,y+dy-4],[x2,y+dy+32]],'#ceebf8',11);
    line([[x2,y+dy-4],[x2,y+dy+32]],'#516c84',6);
    const collected=blend({},b,f);
    beaker(g,x2,base,r,h*.29,collected);
    if(hot) oval(ctx,x2,y+dy+34+(f*10%1)*(base-h*.29*depth(collected)-y-dy-34),4,6,blue);
  } else {
    path.moveTo(x-R,floor-R*.6);
    path.quadraticCurveTo(x-R*.92,floor,x-R*.44,floor);
    path.lineTo(x+R*.44,floor);
    path.quadraticCurveTo(x+R*.92,floor,x+R,floor-R*.6);
    oval(ctx,x,floor-R*.6,R,7,'#b8dbef33','#d7edfa');
  }

  box(x-R*.8,floor,1.6*R,8,hot?'#ff8948':'#627d93',3);
  box(x-R*.83,floor+8,1.66*R,29,steel(ctx,x-R*.83,1.66*R),6);
  dot(x-R*.4,floor+22,5,hot?'#ed3821':'#515762');
  dot(x+R*.36,floor+22,9,'#24384d');
  line([[x+R*.36,floor+22],[x+R*.36+(hot?5:-5),floor+16]],ink,2);
  const level=floor-R*depth(m)*(distil?1.6:.62);
  ctx.save();
  ctx.clip(path);
  if(solvent(m)) liquid(g,x-R,x+R,level,floor,tint(m));
  sediment(g,m,x,floor,R);
  if(hot && distil) for(let i=0;i<10;i++) {
    const u=(i*.61+f*5)%1;
    dot(x+R*.68*Math.sin(i*81),floor-u*(floor-level),2+u,null,'#ceeffb',1);
  }
  ctx.restore();
  glass(ctx,path,x,R);
  if(hot && !distil) for(let i=-2;i<=2;i++) {
    const u=(i*.63+f*5+2)%1;
    oval(ctx,x+i*R*.3+Math.sin(7*u)*6,level-u*h*.29,5+u*6,9+u*7,'rgba(207,234,249,'+(.55*(1-u))+')');
  }
}

export function apparatus(g,step,f) {
  const {ctx,w,h,box,label,line}=g;
  const {method,before,a,b}=step;
  const base=h-87, x1=w*.245, x2=w*.735;
  const r=Math.min(w*.126,h*(method==='filter' || method==='decant' ? .084 : .109)), height=h*.30;
  line([[14,base+7],[w-14,base+7]],'#476383',2);
  if(method==='paper') paper(g,before,f,base);
  else if(method==='filter'||method==='decant') pour(g,step,f,x1,x2,base,r,height);
  else if(method==='distil'||method==='evaporate') heat(g,step,f,x1,x2,r,base);
  else if(method==='magnet') {
    const t=Math.max(0,Math.min(1,(f-.58)/.42));
    const x=x1+(x2-x1)*t;
    const y=base-height-49+Math.max(0,1-Math.abs(f-.29)/.29)*height;
    beaker(g,x1,base,r,height,f<.29?before:a);
    if(f>=.29) sediment(g,b,x,y+26,r*1.4);
    box(x-r*.8,y-15,r*.85,30,'#d53a41',4);
    box(x,y-15,r*.8,30,'#2869c4',4);
    box(x-r*.8,y-14,r*1.6,5,'#ffffff48',2);
    label('N',x-r*.4,y+1);
    label('S',x+r*.4,y+1);
  } else {
    const x=w/2;
    const m=blend(before,a,Math.min(1,f*2));
    beaker(g,x,base,r*1.55,h*.45,m);
    if(f<.5) {
      box(x-4,h*.19,8,Math.max(0,(base-h*.45*depth(m)-h*.19)*Math.min(1,f*12)),blue,4);
      box(x-57,h*.16,65,14,steel(ctx,x-57,65));
    } else {
      const end=x+r*.76*Math.sin((f-.5)*Math.PI*12);
      line([[x+r,h*.17],[end,base-10]],'#94bcd6',9);
      line([[x+r-2,h*.17],[end-2,base-10]],'#dbeffa',2);
    }
  }
  return [x1,x2,base];
}
