// Illustrative equilibrium, not a forecast. The temperature curve is the
// DeMaria–Kaplan fit. The ramps and cutoffs below are classroom assumptions.
export function storm({sst,latitude,shear}) {
  const lat=Math.abs(latitude);
  const blocked=sst<26.5 ? 'cold' : lat<5 ? 'equator' : shear>=16 ? 'shear' : null;
  const potential=28.2+55.8*Math.exp(.1813*(sst-30));
  const wind=blocked ? 0 : potential*Math.min(1,sst-26)*Math.min(1,lat/15)*(1-shear/16);
  // Use the NHC's whole km/h bands and the same rounding as the display.
  const kmh=Math.round(wind*3.6);
  const category=[119,154,178,209,252].filter(min=>kmh>=min).length;
  const strength=Math.min(1,wind/80);
  // Canvas y is down, so the northern hemisphere turns through negative angles.
  const sign=blocked ? 0 : -Math.sign(latitude);
  return {blocked,wind,kmh,category,strength,sign};
}

// Move towards the centre and accelerate around it. Stop outside the eye.
export function inflow(sign,phase,arm) {
  const r=.98-.72*phase;
  const angle=arm+sign*2.6*Math.log(.98/r);
  return [r*Math.cos(angle),r*Math.sin(angle)];
}
