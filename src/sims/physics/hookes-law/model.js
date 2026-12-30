export const g=9.8, limit=.6, yieldFraction=.3;

// This is a reversible illustration of a softer response beyond the model
// limit. It cannot predict permanent deformation or the breaking load.
export function forceOf({k},x) {
  return k*(Math.min(x,limit)+yieldFraction*Math.max(0,x-limit));
}

export function stretchOf({k},force) {
  return Math.min(force/k,limit)+Math.max(0,force/k-limit)/yieldFraction;
}

export function scales(x,force) {
  return {
    xmax:[1.2,2.4,4,8,16,32].find(end=>x<=end),
    ymax:force<=60?60:force<=120?120:200,
  };
}
