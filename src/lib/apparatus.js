// Shared illustration primitives for bench experiments, in CSS pixels.
export function linear(ctx,x,width,colors) {
  const g=ctx.createLinearGradient(x,0,x+width,0);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
  return g;
}

export function oval(ctx,x,y,rx,ry,fill,edge,angle=0) {
  ctx.beginPath(); ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);
  ctx.fillStyle=fill; ctx.fill();
  if(edge) { ctx.strokeStyle=edge; ctx.lineWidth=1.4; ctx.stroke(); }
}

export function glass(ctx,path,x,radius) {
  ctx.fillStyle=linear(ctx,x-radius,2*radius,[
    '#86d5fd66','#c9f3ff26','#b2dfff06','#a1dcff12','#407a9a24','#c6f2ff52',
  ]);
  ctx.fill(path);
  ctx.lineWidth=2.5; ctx.strokeStyle='#c9e9ff'; ctx.stroke(path);
}

// A digital meter with a shaded metal probe. Draw liquid in front of the shaft.
export function meter({box,ctx,label},x,y,tip,reading) {
  box(x-5,y+31,10,tip-y-31,linear(ctx,x-5,10,['#536b81','#fff','#8295a9']),5);
  box(x-6,y+30,12,21,'#384c60',3);
  box(x-52,y+3,104,40,'#172738',10);
  box(x-52,y,104,39,linear(ctx,x-52,104,['#718fa3','#d9edf9','#8297ac']),10);
  box(x-46,y+5,92,29,'#092832',6);
  label(reading,x,y+20,'#90ffe0','center',17);
}
