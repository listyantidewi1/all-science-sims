// A 2 m turntable radius keeps travel time independent of the viewport.
// At release the target is directly above the centre. Canvas y runs down.
export const radiusCm=200;
export function position(omega, speed, elapsed, view) {
  const t=Math.min(elapsed,radiusCm/speed);
  const fraction=t*speed/radiusCm;
  const angle=omega*t;
  const disk=view==='rotating' ? 0 : -angle;
  const bearing=view==='rotating' ? angle : 0;
  return {t, disk, angle, x:fraction*Math.sin(bearing), y:-fraction*Math.cos(bearing)};
}
