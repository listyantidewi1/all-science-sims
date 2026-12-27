export const LOADS = { box: 500, bike: 1500, car: 12000 }; // N

/** Two pistons joined by a liquid, without friction. Areas in cm², forces in N, distances in cm. */
export function lift({ A1, ratio, F1, d1, load }) {
  const A2 = A1 * ratio, weight = LOADS[load];
  const lifts = F1 * ratio >= weight - 1e-9;
  const down = lifts ? d1 : 0; // the liquid cannot be squeezed: if the load stays, the small piston stays as well
  return { A2, weight, lifts, down, up: down / ratio };
}
