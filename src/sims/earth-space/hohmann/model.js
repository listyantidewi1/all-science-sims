// JPL Solar System Dynamics, Astrodynamic Parameters. km, s, km³/s².
export const AU = 149597870.7;
export const SUN = 132712440041.27942;
export const EARTH = 398600.435507;
const presets = {mars:[1,1.52], venus:[1,0.72], jupiter:[1,5.2], geo:[6678,42164], x:[1,3]};

// Signed eccentricity keeps the departure point on +x even on inward trips.
// E - e sin E is strictly increasing for |e| < 1. Bisection also works for
// the most eccentric allowed orbit, without a frame-rate-dependent time step.
function anomaly(f,e) {
  if (f===0 || f===1) return f*Math.PI;
  const mean=f*Math.PI;
  let low=0, high=Math.PI;
  for(let n=0;n<48;n++) {
    const mid=(low+high)/2;
    if(mid-e*Math.sin(mid)<mean) low=mid;
    else high=mid;
  }
  return (low+high)/2;
}

export function transfer({route,r1,r2}, fraction) {
  const geo=route==='geo', unit=geo?1:AU, mu=geo?EARTH:SUN;
  const [start,end]=route==='custom'?[r1,r2]:presets[route];
  const same=start===end, f=same?0:fraction;
  const a=(start+end)/2, b=Math.sqrt(start*end), e=(end-start)/(start+end);
  const E=anomaly(f,e);
  const x=a*(Math.cos(E)-e), y=b*Math.sin(E), radius=Math.hypot(x,y);
  const circular=r=>Math.sqrt(mu/(r*unit));
  const coast=r=>Math.sqrt(mu/unit*(2/r-1/a));
  const duration=same?0:Math.PI*Math.sqrt((a*unit)**3/mu);
  const speed=coast(radius);
  const before=f===0?circular(start):speed;
  const after=f===1?circular(end):speed;
  return {geo,same,start,end,a,b,e,x,y,E,f,radius,speed,duration,seconds:f*duration,
    before,after,delta:same?0:after-before};
}
