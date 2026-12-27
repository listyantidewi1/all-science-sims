export const G = 9.8;       // m/s²
export const LENGTH = 10;   // m, along the ramp

/** A block set down at the top of a ramp, `f` (0 to 1) of the way through the trial. Forces in newtons. */
export function ramp({ angle, mass, muS, muK }, f) {
  const th = (angle * Math.PI) / 180, weight = mass * G;
  const pull = weight * Math.sin(th), normal = weight * Math.cos(th), hold = muS * normal;
  const slides = pull > hold * (1 + 1e-12);
  const a = slides ? (pull - muK * normal) / mass : 0;
  const end = slides ? Math.sqrt((2 * LENGTH) / a) : 3; // a block that stays put is watched for 3 s
  const time = f * end;
  return { weight, pull, normal, hold, slides, a, end, time, s: (a * time * time) / 2, v: a * time, friction: slides ? muK * normal : pull };
}
