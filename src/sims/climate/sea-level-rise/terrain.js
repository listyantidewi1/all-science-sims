export const COLS=200, ROWS=120;

// Give each profile the same shore and change only vertical relief on land.
// Smooth seeded noise at several scales produces headlands and a broken upland.
export function generate(seed,profile) {
  function random() {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }
  const relief=new Float32Array(COLS*ROWS);
  const smooth=t=>t*t*(3-2*t);
  for (const step of [64,32,16,8,4,2]) {
    const stride=Math.ceil(COLS/step)+1;
    const grid=Float32Array.from({length:stride*(Math.ceil(ROWS/step)+1)},()=>random()-.5);
    for(let y=0;y<ROWS;y++) for(let x=0;x<COLS;x++) {
      const k=Math.floor(y/step)*stride+Math.floor(x/step);
      const u=smooth(x%step/step), v=smooth(y%step/step);
      const row=i=>grid[i]*(1-u)+grid[i+1]*u;
      relief[y*COLS+x]+=(row(k)*(1-v)+row(k+stride)*v)*step**.82;
    }
  }
  const height={mixed:50,flat:15,mountainous:150}[profile];
  const elevations=new Float32Array(relief.length);
  for(let y=0;y<ROWS;y++) for(let x=0;x<COLS;x++) {
    const i=y*COLS+x;
    const coast=68+14*Math.sin(y*.08)+7*Math.cos(y*.16);
    const d=(x-coast+relief[i]*1.85)/140;
    elevations[i]=d<0 ? d*45 : height*(d<.8 ? d : 1-.2*Math.exp(-5*(d-.8)))**1.48;
  }
  const land=elevations.filter(e=>e>=0).sort();
  // Strictly below the water line. The sea at zero never enters the denominator.
  function below(level) {
    let lo=0, hi=land.length;
    while(lo<hi) {
      const mid=(lo+hi)>>1;
      if(land[mid]<level) lo=mid+1;
      else hi=mid;
    }
    return lo;
  }
  return {elevations,landCount:land.length,below};
}
