// Deterministic cloud texture on a unit disk. Cache the completed canvas
// between control changes, so playback only rotates it and draws wind arrows.
const N=512;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=t=>t*t*(3-2*t);
let seed=81;
const field=Float32Array.from({length:256*256},()=>{
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  return seed/4294967296-.5;
});
function noise(x,y) {
  const i=Math.floor(x),j=Math.floor(y),a=smooth(x-i),b=smooth(y-j);
  const row=k=>field[(k&255)*256+(i&255)]*(1-a)+field[(k&255)*256+((i+1)&255)]*a;
  return row(j)*(1-b)+row(j+1)*b;
}
function texture(x,y) {
  let cloud=0,weight=1;
  for(let k=0;k<6;k++) {
    cloud+=weight*noise(x,y);
    const next=1.6*x-1.2*y;
    y=1.2*x+1.6*y;
    x=next;
    weight*=.68;
  }
  return cloud;
}

export function clouds() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=N;
  const ctx=canvas.getContext('2d');
  const heights=new Float32Array(N*N);
  const rough=new Float32Array(N*N);
  for(let y=0;y<N;y++) for(let x=0;x<N;x++) {
    rough[y*N+x]=texture(x/32,y/32);
  }
  function build({sign,strength,category},shear) {
    const eye=.127-.066*strength;
    const image=ctx.createImageData(N,N);
    for(let j=0;j<N;j++) for(let i=0;i<N;i++) {
      const x=2*i/N-1,y=2*j/N-1,k=j*N+i;
      const r=Math.sqrt(x*x+y*y);
      const n=rough[k];
      let value;
      if(!sign) {
        // Scattered convection without a spiral or organised eye.
        value=n+.24*noise(4*x,4*y)-.11-Math.abs(y)*.18;
      } else {
        const a=Math.atan2(y,x);
        // Spiral bands trail the direction of rotation towards the outside.
        const angle=a+sign*(4.6*r+.52*n);
        const bands=.19*Math.cos(3*angle)+.14*Math.cos(5*angle+1.7)+.09*Math.cos(2*angle-.4);
        const core=Math.exp(-r*r/(.045+.12*strength));
        const asymmetry=x*shear/42;
        value=.24+bands+.61*n+core*.85+strength*.4-r*.83+asymmetry;
        if(category) {
          const wall=1-Math.min(1,Math.abs(r-eye-.038)/.065);
          value=(value+.42*wall)*smooth(clamp((r-eye+.018+n*.02)/.042));
        }
      }
      heights[k]=clamp(value)*smooth(clamp((1-r)/.18));
    }
    for(let k=0;k<heights.length;k++) {
      const h=heights[k];
      if(!h) continue;
      const relief=(h-heights[k-N-1])*110+(h-heights[k-3*N-2])*32;
      const light=136+h*112+relief;
      image.data[4*k]=light;
      image.data[4*k+1]=light+9;
      image.data[4*k+2]=light+17;
      image.data[4*k+3]=255*clamp(h*1.65);
    }
    ctx.putImageData(image,0,0);
  }
  return {canvas,build};
}
