import { glass, linear, oval } from '../../lib/apparatus.js';

export const steel = (ctx,x,width) => linear(ctx,x,width,
  ['#526b81','#adc6da','#f7fbff','#9bb0c4','#617b96']);

// Front view. Leave a straight-sided working region between top and bottom.
export function vessel(g,x,r,top,bottom,contents) {
  const {ctx,line}=g;
  const left=x-r, right=x+r;
  const path=new Path2D();
  path.moveTo(left-5,top-3);
  path.lineTo(left,top+6);
  path.lineTo(left,bottom-6);
  path.quadraticCurveTo(left,bottom+4,left+10,bottom+4);
  path.lineTo(right-10,bottom+4);
  path.quadraticCurveTo(right,bottom+4,right,bottom-6);
  path.lineTo(right,top);
  oval(ctx,x,bottom+7,r+7,6,'#030c18a8');
  oval(ctx,x,top,r,5,'#82bfe513','#b9def7');
  contents(left,right);
  glass(ctx,path,x,r);
  line([[left+6,top+13],[left+6,bottom-10]],'#ffffff66',2);
  line([[right-4,top+9],[right-4,bottom-8]],'#ffffff44',1.5);
}

// The low point of the meniscus is the reading, at exactly y.
export function liquid({ctx},left,right,y,bottom,colour='#2b9fec') {
  const top=new Path2D();
  top.moveTo(left,y-4);
  top.quadraticCurveTo(left+4,y,left+10,y);
  top.lineTo(right-10,y);
  top.quadraticCurveTo(right-4,y,right,y-4);
  const path=new Path2D(top);
  path.lineTo(right,bottom);
  path.lineTo(left,bottom);
  path.closePath();
  ctx.save();
  ctx.globalAlpha=.72;
  ctx.fillStyle=colour;
  ctx.fill(path);
  ctx.fillStyle=linear(ctx,left,right-left,['#0e283866','#ecffff35','#10304655']);
  ctx.fill(path);
  ctx.restore();
  ctx.lineWidth=1.6;
  ctx.strokeStyle='#e0fcff';
  ctx.stroke(top);
}

export function bead(g,x,y,r,colour,symbol='',size=12) {
  const {ctx,dot,label}=g;
  dot(x,y,r,colour,'#040c19aa',1);
  const gloss=ctx.createRadialGradient(x-r*.35,y-r*.45,0,x,y,r);
  gloss.addColorStop(0,'#ffffff99');
  gloss.addColorStop(.6,'#ffffff02');
  gloss.addColorStop(1,'#00033455');
  dot(x,y,r,gloss);
  if(symbol) label(symbol,x,y,'#071628','center',size);
}

function lamp(g,x,y,light) {
  const {ctx,dot,line}=g;
  if(light>0) {
    const halo=ctx.createRadialGradient(x,y,4,x,y,24+16*light);
    halo.addColorStop(0,'rgba(255,211,66,'+(.38+.62*light)+')');
    halo.addColorStop(1,'#ffc84100');
    dot(x,y,40,halo);
  }
  dot(x,y,15,'#0a1725','#879db0',2);
  dot(x,y,12,light?'rgba(255,213,69,'+(.28+.72*light)+')':'#384e65');
  line([[x-7,y+5],[x-4,y-3],[x,y+2],[x+4,y-3],[x+7,y+5]],light?'#ffffc8':'#849cb4',2);
  oval(ctx,x-5,y-6,4,2,'#ffffff88',null,-.62);
}

// Two insulated leads connect the source and indicator to a single sample.
// The particle inset moves below the apparatus on a narrow screen.
export function tester(g,inside,{reading,status,light,state,colour},inset) {
  const {ctx,w,h,box,label,line,dot}=g;
  const stacked=inside && w<640;
  const width=inside&&!stacked?w*.48:w, height=stacked?h*.52:h;
  const x=width/2, top=height*.44+10, b=height-38, surface=top+(b-top)*.32;
  const radius=Math.min(width*.345,height*.56), half=Math.min(width*.336,151);
  const cy=stacked?37:height*.19;
  const led=x+half-36;
  for(const side of [-1,1]) {
    const end=x+side*radius*.51, turn=x+side*(half+13);
    const wire=[[x+side*(half-11),cy],[turn,cy],[turn,top-24],[end,top-24],[end,top+14]];
    line(wire,'#081120',7);
    line(wire,'#8cbbe0',3.2);
  }
  box(x-half,cy-31,2*half,64,steel(ctx,x-half,2*half),12);
  box(x-half+5,cy-26,2*half-10,54,'#22364a',9);
  box(x-half+12,cy-20,half*2-78,42,'#05232b',6);
  label(reading,x-27,cy+1,'#8bffda','center',17);
  lamp(g,led,cy+1,light);
  vessel(g,x,radius,top,b,(l,e)=>{
    if(state==='solid') {
      box(l+13,surface,e-l-26,b-surface,colour,4);
      box(l+13,surface,e-l-26,b-surface,linear(ctx,l,e-l,['#0a1e395e','#ffffff23','#20304880']),4);
      // Small facets distinguish a solid face from a free liquid surface.
      for(let i=0;i<42;i++) {
        const u=l+16+(e-l-32)*(i*.618%1), v=surface+4+(b-surface-9)*(i*.347%1);
        line([[u-2,v+1],[u+2,v-1]],i%2?'#ffffff60':'#15284133',1.5);
      }
      line([[l+15,surface],[e-16,surface]],'#f0f8ff',2);
    } else if(state==='gas') {
      for(let i=0;i<24;i++) dot(l+12+(e-l-24)*(i*.618%1),top+11+(b-top-22)*(i*.347%1),2.6,colour);
    } else liquid(g,l,e,surface,b,colour);
    for(const side of [-1,1]) {
      const u=x+side*radius*.51, tip=state==='solid'?surface:b-12;
      box(u-8,top-9,16,tip-top+9,steel(ctx,u-8,16),2);
      box(u-10,top-17,20,13,'#293a4d',4);
      box(u-8,top-14,16,3,'#94afca',2);
    }
    if(state==='liquid') box(l+1,surface,e-l-2,b-surface,'#5da7f129',0);
  });
  label(status,x,height-14,'#e3f1ff','center',15);
  if(inside) {
    const panel=stacked?{x:7,y:height,w:w-14,h:h-height-7}:
      {x:width+6,y:9,w:w-width-14,h:h-18};
    box(panel.x,panel.y,panel.w,panel.h,'#051425',14);
    inset(panel);
  }
}
