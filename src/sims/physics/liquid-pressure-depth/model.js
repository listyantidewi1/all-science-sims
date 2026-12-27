// Static gauge pressure and ideal horizontal jets, SI units throughout.
// Open reservoir held at constant level. Ignore drag, viscosity and contraction.
export const G = 9.8;
export const P_ATM = 101325;

export function gauge(depth, density) {
  return density * G * Math.max(0, depth);
}

export function jet(level, height) {
  if (height >= level) return null;
  const speed = Math.sqrt(2 * G * (level - height));
  const flight = Math.sqrt(2 * height / G);
  return { speed, flight, range: speed * flight };
}
