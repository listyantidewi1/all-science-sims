import { linear } from '../../../lib/apparatus.js';
import { T, fmt, mint, ink, gold } from '../../../lib/experiment.js';

export function tank({ctx,w,h,box,line,label}, fluid, s, bottom, fraction) {
  const surface=h*.38, floor=h-65, left=18, right=w-90, cx=(left+right)/2;
  const grad=ctx.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,'#18324a'); grad.addColorStop(1,'#081321');
  box(0,0,w,h,grad,0);
  label(T(fluid.name.en,fluid.name.id),left,19,ink,'left',14);
  label(fmt(fluid.density,2)+' g/cm³',w-16,19,ink,'right',14);

  // Side cutaway. The waterline is fixed, including while the block is moving.
  const fill=ctx.createLinearGradient(0,surface,0,floor);
  fill.addColorStop(0,fluid.color+'bc'); fill.addColorStop(1,fluid.color+'35');
  box(left,surface,right-left,floor-surface,fill,0);
  for(let i=0;i<10;i++){
    const y=surface+(floor-surface)*i/10;
    line([[left+5,y],[left+(i%5?12:19),y]],'#def4ffab',1.4);
  }
  const glass=new Path2D();
  glass.moveTo(left,42); glass.lineTo(left,floor); glass.lineTo(right,floor); glass.lineTo(right,42);
  ctx.lineJoin='round';ctx.strokeStyle='#7398ae';ctx.lineWidth=7;ctx.stroke(glass);
  ctx.strokeStyle='#d2effa';ctx.lineWidth=2;ctx.stroke(glass);
  for(const x of [left,right]) box(x-6,38,12,6,'#cfeeff',3);
  box(left+5,46,9,floor-50,'#e5feff19',4);
  box(left-7,floor+5,right-left+14,8,'#5d7b8d',4);
  // One uniform test block. The ticks divide its height into tenths.
  const a=s.size,x=cx-a/2,y=bottom-a;
  box(x-1,y-1,a+2,a+2,'#412c1c',3);
  box(x,y,a,a,linear(ctx,x,a,['#df8d38','#ffdb88','#f6b34f','#cf772c']),2);
  line([[x+2,bottom-3],[x+2,y+2],[x+a-2,y+2]],'#ffebbb',1.6);
  if(fraction>0) box(x,bottom-fraction*a,a,fraction*a,'#16335161',0);
  for(let i=1;i<10;i++){
    const t=y+a*i/10;
    line([[x+a-(i===5?9:4),t],[x+a,t]],'#462d1d',1);
  }
  line([[left+2,surface],[right-2,surface]],'#d8fbff',2);
  // A magnified fraction scale follows the actual intersection, from the bottom up.
  const gx=right+20, top=59, height=floor-top;
  box(gx-4,top-4,23,height+8,'#06111e',6);
  box(gx,top,15,height,'#364e63',3);
  if(fraction>0) box(gx,floor-height*fraction,15,height*fraction,mint,2);
  for(let i=0;i<=10;i++){
    const yy=floor-height*i/10;
    line([[gx+16,yy],[gx+(i%5?21:25),yy]],ink,1.2);
    if(i%5===0) label(i*10+'%',gx+28,yy,ink,'left',12);
  }
  const mark=floor-height*fraction;
  line([[gx-5,mark],[gx+17,mark]],gold,3);
  label(T('Submerged','Tercelup'),gx+18,39,mint,'center',12);
  label(T('Block','Balok')+' · '+fmt(s.density,2)+' g/cm³',left-4,h-23,gold,'left',14);
  label(fmt(100*fraction,1)+'%',w-16,h-23,mint,'right',19);
}
