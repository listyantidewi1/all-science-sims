import { T, fmt, ink, faint, gold, mint, rose, blue, grid } from '../../../lib/experiment.js';
import { linear, oval } from '../../../lib/apparatus.js';
import { ROOM, FLAME, MATERIALS } from './model.js';

export const temp = t => fmt(t,1)+' °C';
const heat = (t,max) => {
  const f=Math.max(0,Math.min(1,(t-ROOM)/(max-ROOM)));
  return 'hsl('+(210-210*f)+',88%,62%)';
};
const steel=(ctx,x,d)=>linear(ctx,x,d,['#44596e','#dae8ef','#96abbe','#40546a']);

function display({ctx,box,label},x,y,value) {
  box(x-52,y-18,104,36,steel(ctx,x-52,104),7);
  box(x-47,y-14,94,28,'#091e2b',4);
  label(temp(value),x,y,mint,'center',16);
}

export function conduction(g,st,rod) {
  const {w,h,ctx,label,line,box,dot}=g;
  const left=53,right=w-60,y=h*.33,step=(right-left)/(rod.length-1);
  const colors=ctx.createLinearGradient(left,0,right,0);
  rod.forEach((value,i)=>colors.addColorStop(i/(rod.length-1),heat(value,FLAME)));
  label(T('Far end','Ujung jauh'),right,18,ink,'center',13);
  line([[right,54],[right,y]],'#bccfdd',5);
  display(g,right,52,rod.at(-1));
  // Burner and graduated false-colour rod. Both views sample the same 40 cells.
  const bottom=y+70;
  for(const [size,c] of [[1,'#f16433'],[.76,'#ffc048'],[.42,'#fff8ce']]){
    ctx.beginPath();ctx.moveTo(left,bottom-61*size);
    ctx.bezierCurveTo(left+20*size,bottom-31,left+28*size,bottom,left,bottom);
    ctx.bezierCurveTo(left-26*size,bottom,left-13*size,bottom-33,left,bottom-61*size);
    ctx.fillStyle=c;ctx.fill();
  }
  box(left-13,bottom-4,26,15,steel(ctx,left-13,26),2);
  box(left-24,bottom+10,48,6,'#637d92',2);
  label(FLAME+' °C',left+35,bottom-8,gold,'left',13);
  box(left-7,y-16,right-left+14,32,MATERIALS[st.mat].color,8);
  box(left-4,y-12,right-left+8,24,colors,5);
  line([[left,y-9],[right,y-9]],'#ffffff66',2);
  dot(right,y,5,'#071725',ink,2);
  label(T('Temperature along the rod','Suhu sepanjang batang'),w/2,h*.636,ink,'center',13);
  const Y=value=>h-55-(value-ROOM)/(FLAME-ROOM)*(h*.31-55);
  for(const n of [20,160,300]){
    line([[left,Y(n)],[right,Y(n)]],grid,1);
    label(String(n),left-8,Y(n),faint,'right',12);
  }
  label('°C',left-8,Y(300)-18,ink,'right',12);
  line(rod.map((v,i)=>[left+i*step,Y(v)]),colors,3);
  dot(right,Y(rod.at(-1)),4,mint);
  label(T('Heated end','Ujung panas'),left,h-38,faint,'center',12);
  label(T('Far end','Ujung jauh'),right,h-38,mint,'center',12);
}

export function convection(g,st,fluid,mean) {
  const {ctx,w,h,box,line,arrow,dot,label}=g;
  const x=24,y=88,width=w-94,height=h-191,right=x+width,base=y+height;
  const heater=x+width*.32;
  label(T('Top quarter','Seperempat atas'),w-70,17,mint,'center',13);
  display(g,w-70,52,mean);
  box(x,y,width,height,linear(ctx,x,width,['#397796','#0e395e','#183e63','#326486']),0);
  box(x,y,width,height*.25,'#8ffaca21',0);
  line([[x,y+height/4],[right,y+height/4]],mint,1.5,[3,4]);
  line([[right+6,y],[right+17,y],[right+17,y+height/4],[right+6,y+height/4]],mint,2);
  line([[right+17,y],[right+17,73]],mint,1.5);
  ctx.save();
  ctx.beginPath();ctx.rect(x,y,width,height);ctx.clip();
  for(const p of fluid){
    const px=x+p.x*width,py=y+p.y*height, speed=Math.hypot(p.vx*width,p.vy*height);
    if(speed>10 && p.dye>0){
      const k=Math.min(.24,26/speed);
      arrow(px,py,px+p.vx*width*k,py+p.vy*height*k,'#ffeafb',1.8);
    }
    dot(px,py,p.dye>0?5:3.6,heat(p.T,90),p.dye>0?'#ff7fd1':null,2.5);
  }
  ctx.restore();
  line([[x,y-13],[x,base],[right,base],[right,y-13]],'#c9efff',3);
  line([[x,y],[right,y]],'#9bddff',2);
  line([[x+6,y+6],[x+6,base-6]],'#ffffff40',3);
  box(heater,base+6,.36*width,12,st.heater?'#de4c30':'#435670',4);
  if(st.heater) line([[heater+6,base+11],[heater+.36*width-6,base+11]],gold,3);
  label(st.heater?T('Heater on','Pemanas nyala'):T('Heater off','Pemanas mati'),x+width/2,base+34,ink,'center',13);
  for(const [i,name,c] of [[0,T('Cool','Dingin'),blue],[1,T('Warm','Hangat'),rose],[2,T('Dye','Pewarna'),'#ff7fd1']]){
    const u=24+i*(w-15)/3;
    dot(u,h-42,5,i===2?'#152234':c,c,2);
    label(name,u+11,h-42,ink,'left',12);
  }
}

export function radiation(g,st,cans) {
  const {ctx,w,h,box,line,arrow,dot,label}=g;
  const cx=w/2,y=h*.19,power=st.lamp/100,top=h*.46,height=h*.23,r=Math.min(55,w*.105);
  line([[cx,0],[cx,y-18]],'#7e92a5',6);
  box(cx-14,y-33,28,21,steel(ctx,cx-14,28),5);
  if(power){
    const glow=ctx.createRadialGradient(cx,y,2,cx,y,60);
    glow.addColorStop(0,'rgba(255,219,102,'+power+')');glow.addColorStop(1,'#ffe17800');
    dot(cx,y,60,glow);
  }
  dot(cx,y,18,power?'#fff2ab':'#435972','#e2ebf5',2);
  label(st.lamp+'%',cx+31,y,gold,'left',14);
  for(const [key,x,name] of [['black',w*.26,T('Black can','Kaleng hitam')],['shiny',w*.74,T('Shiny can','Kaleng mengilap')]]){
    const dark=key==='black',active=key===st.can;
    if(power){
      ctx.save();ctx.globalAlpha=.35+.65*power;
      for(const k of [-1,0,1]) {
        const u=x+k*r*.56;
        arrow(cx+(u-cx)*.16,y+(top-y)*.16,u,top-7,gold,1.8);
        const ratio=dark ? .09 : .46;
        arrow(u,top-8,u+(u-cx)*ratio,top-8-(top-y)*ratio,blue,1.6);
      }
      ctx.restore();
    }
    const colors=dark?['#03090f','#30383e','#14181e','#050a10']:['#70879a','#e4edf6','#fff','#8da1b8','#dcebf2'];
    oval(ctx,x,top+height,r,8,colors[1],'#8598a9');
    box(x-r,top,2*r,height,linear(ctx,x-r,2*r,colors),0);
    oval(ctx,x,top,r,7,colors[1],'#bfceda');
    line([[x,top+height-12],[x,h-64]],'#a5bbc9',3);
    dot(x,top+height-12,4,mint);
    display(g,x,h-59,cans[key]);
    box(x-69,top+height*.47-14,138,28,'#0b192ae8',6);
    label((active?'✓ ':'')+name,x,top+height*.47,active?mint:ink,'center',12);
  }
  label(T('Incoming','Datang'),15,20,gold,'left',12);
  label(T('Reflected','Dipantulkan'),w-15,20,blue,'right',12);
}
