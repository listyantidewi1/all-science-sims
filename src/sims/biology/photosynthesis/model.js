// The original three responses, ordered like the controls and the diagram.
export function responses({light,co2,temp}) {
  return [
    1-Math.exp(-4*light),
    1-Math.exp(-30*co2),
    Math.exp(-(((temp-25)/12)**2))*(temp > 50 ? .05 : 1),
  ];
}

// A steady stream with at most two emissions per second. Describe a snapshot
// analytically, including the last few seconds when the view is paused.
export function stream(rate,time) {
  if (rate<=0) return [];
  const period=.5/rate, lifetime=3;
  const ages=[];
  for(let t=(time+period/2)%period;t<lifetime;t+=period) ages.push(t/lifetime);
  return ages;
}
