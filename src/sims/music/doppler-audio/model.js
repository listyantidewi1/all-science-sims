export const C = 343, OFFSET = 8, LIMIT = 200; // m/s, m, m

// Distance along a repeated out-and-back route. Negative distances describe earlier passes.
export function source(distance) {
  const period = 4*LIMIT;
  const d = ((distance%period)+period)%period;
  return d < 2*LIMIT ? { x:d-LIMIT, sign:1 } : { x:3*LIMIT-d, sign:-1 };
}

export function received(distance,speed,frequency) {
  // The unique subsonic emission time satisfies c·delay = distance to the listener at emission.
  let lo = 0, hi = Math.hypot(LIMIT,OFFSET)/C;
  for (let i=0; i<36; i++) {
    const delay = (lo+hi)/2;
    const {x} = source(distance-speed*delay);
    if (C*delay < Math.hypot(x,OFFSET)) lo = delay;
    else hi = delay;
  }
  const delay = (lo+hi)/2;
  const {x,sign} = source(distance-speed*delay);
  const radial = -sign*speed*x/Math.hypot(x,OFFSET);
  return { x, delay, radial, heard:frequency*C/(C-radial) };
}
