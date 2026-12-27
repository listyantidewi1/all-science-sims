export const F = 96485, MOLAR = 22.414; // C for each mole of electrons; litres for each mole of gas at 0 °C and 1 atm
// Molar mass in g/mol and charge of the metal ion. X is tin.
export const METALS = { Cu: { M: 63.546, z: 2 }, Ag: { M: 107.868, z: 1 }, x: { M: 118.71, z: 2 } };
export function electrolyse(s, part) {
  const time = s.minutes * 60 * part, electrons = s.current * time / F, metal = METALS[s.metal];
  return { time, minus: electrons / 2 * MOLAR * 1000, plus: electrons / 4 * MOLAR * 1000, mass: electrons / metal.z * metal.M, done: part === 1 };
}
