export const RHO = 1000;     // kg/m³, water
export const VAPOUR = 2300;  // Pa: water at 20 °C boils below this pressure
export const LENGTH = 8;     // m
const WIDE = 1;              // m², both ends

/** Area of the round pipe at the part u (0 to 1) of its length: wide, a throat from 0.4 to 0.6, wide again. */
export function area(u, narrow) {
  const x = Math.min(1, Math.max(0, (0.5 - Math.abs(u - 0.5) - 0.2) / 0.2));
  return WIDE + (narrow - WIDE) * x * x * (3 - 2 * x);
}

/** Water without friction, all along a horizontal pipe. Speeds in m/s, absolute pressures in Pa. */
export function venturi({ narrow, v1, p1 }) {
  const v2 = (v1 * WIDE) / narrow, inlet = p1 * 1000;
  const p2 = inlet + (RHO * (v1 * v1 - v2 * v2)) / 2;
  return { v2, inlet, p2, boils: p2 < VAPOUR };
}

/** Places (0 to 1) of `n` slices of water that carry equal volumes, `t` seconds after the start. */
export function slices({ narrow, v1 }, t, n) {
  const parts = 400, volume = [0];
  for (let i = 0; i < parts; i++) volume.push(volume[i] + (area((i + 0.5) / parts, narrow) * LENGTH) / parts);
  const full = volume[parts], first = (((v1 * t) / full) * n) % 1, places = [];
  for (let k = 0, i = 0; k < n; k++) {
    const V = ((k + first) / n) * full;
    while (volume[i + 1] < V) i++;
    places.push((i + (V - volume[i]) / (volume[i + 1] - volume[i])) / parts);
  }
  return places;
}
