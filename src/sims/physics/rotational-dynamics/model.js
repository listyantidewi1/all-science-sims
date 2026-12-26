const g=9.81;
export function race({angle,length,arm},progress) {
  const slope=angle*Math.PI/180;
  const racers=[0.4,0.5,1].map(k=>{
    const a=g*Math.sin(slope)/(1+k);
    return {k,a,finish:Math.sqrt(2*length/a)};
  });
  const time=progress*racers[2].finish;
  for (const racer of racers) {
    racer.distance=Math.min(length,0.5*racer.a*time*time);
  }
  // Two point masses of 1 kg, initially 0.5 m from the axle, spinning at 2 rad/s.
  const inertia=2*arm**2, omega=1/inertia;
  return {slope,racers,time,inertia,omega};
}
