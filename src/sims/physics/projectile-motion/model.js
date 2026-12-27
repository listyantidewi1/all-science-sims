// Exact constant-gravity flight with linear drag, starting and landing at y=0.
export function flight({angle,speed,gravity:g,drag:k}) {
  const a=angle*Math.PI/180, u=angle===90?0:speed*Math.cos(a), v=speed*Math.sin(a);
  const apex=k ? Math.log1p(k*v/g)/k : v/g;
  function at(t) {
    const q=k ? -Math.expm1(-k*t)/k : t;
    const y=k ? v*q+g*(q-t)/k : t*(v-0.5*g*t);
    return {x:u*q,y,vx:u*Math.exp(-k*t),vy:v*Math.exp(-k*t)-g*q};
  }
  let low=apex, high=2*v/g;
  if(k && v) {
    for(let i=0;i<48;i++){
      const mid=(low+high)/2;
      if(at(mid).y>0)low=mid;else high=mid;
    }
  }
  return {at,apex,end:high,range:at(high).x,peak:at(apex).y};
}

export function tickStep(metres) {
  const base=10**Math.floor(Math.log10(metres));
  return [1,2,5,10].find(n=>n*base>=metres)*base;
}
