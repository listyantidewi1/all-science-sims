export const gamma = 1.4, rodRatio = 3.4;
export const efficiency = r => 1-r**(1-gamma);

// One revolution per two strokes. Pin coordinates are relative to the crankshaft in crank radii.
export function engine(angle, r, heat) {
  const theta = angle*Math.PI/180;
  const x = Math.sin(theta), y = -Math.cos(theta);
  const displacement = (1+y+rodRatio-Math.sqrt(rodRatio**2-x*x))/2;
  const volume = 1/r+(1-1/r)*displacement;
  const stroke = Math.floor(angle/180)%4;
  const pressure = stroke === 1 ? volume**(-gamma) : stroke === 2 ? heat*volume**(-gamma) : 1;
  return {stroke,x,y,displacement,volume,pressure};
}
