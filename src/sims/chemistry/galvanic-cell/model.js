// Standard potentials in V against hydrogen at 25 °C, charge of the ion, g/mol. X is nickel.
export const METALS = {
  mg: { E: -2.37, z: 2, M: 24.31 }, al: { E: -1.66, z: 3, M: 26.98 }, zn: { E: -0.76, z: 2, M: 65.38 }, fe: { E: -0.44, z: 2, M: 55.85 },
  pb: { E: -0.13, z: 2, M: 207.2 }, cu: { E: 0.34, z: 2, M: 63.55 }, ag: { E: 0.8, z: 1, M: 107.87 }, x: { E: -0.26, z: 2, M: 58.69 },
};
export const START = 20, HOURS = 10, CURRENT = 0.1, NEEDS = 0.3; // g of metal; the motor takes 0.1 A and needs 0.3 V
const F = 96485, NERNST = 0.05916;
export const potential = (metal, c) => METALS[metal].E + NERNST / METALS[metal].z * Math.log10(c);
export function cell(s, part) {
  const volts = potential(s.right, Number(s.cr)) - potential(s.left, Number(s.cl)), runs = s.wire === 'motor' && Math.abs(volts) >= NEEDS;
  const electrons = runs ? CURRENT * HOURS * 3600 * part / F : 0, gain = (metal) => electrons * METALS[metal].M / METALS[metal].z;
  const toRight = volts > 0; // electrons leave the metal with the lower potential
  return { volts, runs, toRight, hours: HOURS * part, left: START + (toRight ? -1 : 1) * gain(s.left), right: START + (toRight ? 1 : -1) * gain(s.right), done: part === 1 };
}
