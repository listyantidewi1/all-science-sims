// Illustrative deviations from a steady state. The pool contains 15 L,
// so 1 mmol/L corresponds to 15 × 0.18 = 2.7 g glucose. Basal fluxes
// cancel. Signals are dimensionless, with deliberately chosen time lags.
export const gramsPerUnit = 2.7;
export function glucose({meal,activity,feedback}, progress) {
  let gut = meal, pool = 5*gramsPerUnit, store = 80, used = 0;
  let insulin = 0, glucagon = 0;
  const points = [];
  for (let minute=0;minute<=180;minute++) {
    const value = pool/gramsPerUnit;
    points.push({minute,value,insulin,glucagon,store,used,gut});
    if (minute===180) break;
    const excess = value-5;
    insulin += ((feedback==='reduced'?0.2:1)*Math.max(0,excess)-insulin)/10;
    glucagon += (Math.max(0,-excess)-glucagon)/5;
    const absorbed = gut*0.025;
    const exercise = activity==='walk' && minute>=30 && minute<60 ? 0.22 : 0;
    const uptake = exercise + 0.06*Math.max(0,excess) + 0.18*insulin;
    const stored = Math.min(120-store,0.12*insulin);
    const released = Math.min(store,0.65*glucagon);
    store += stored-released;
    pool += absorbed+released-stored-uptake;
    used += uptake;
    gut -= absorbed;
  }
  const index = Math.round(progress*180);
  const peak = points.slice(0,index+1).reduce((max,x)=>x.value>max.value?x:max);
  return {points,index,peak,...points[index]};
}
