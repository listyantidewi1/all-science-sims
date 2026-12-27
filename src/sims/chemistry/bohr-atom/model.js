export const SYMBOLS = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'];
// Measured energies in eV for pulling the first electron off a neutral atom, Z = 1 to 36.
export const FIRST = [0, 13.598, 24.587, 5.392, 9.323, 8.298, 11.260, 14.534, 13.618, 17.423, 21.565, 5.139, 7.646, 5.986, 8.152, 10.487, 10.360, 12.968, 15.760, 4.341, 6.113, 6.562, 6.828, 6.746, 6.767, 7.434, 7.902, 7.881, 7.640, 7.726, 9.394, 5.999, 7.899, 9.789, 9.752, 11.814, 14.000];
// The same for one electron after another. X is aluminium.
export const NEXT = {
  Na: [5.139, 47.286, 71.620, 98.91, 138.40, 172.18, 208.50, 264.25, 299.86, 1465.12, 1648.70],
  Mg: [7.646, 15.035, 80.144, 109.27, 141.27, 186.76, 225.02, 265.96, 328.06, 367.50, 1761.81, 1962.67],
  C: [11.260, 24.383, 47.888, 64.494, 392.09, 489.99],
  x: [5.986, 18.829, 28.448, 119.99, 153.83, 190.49, 241.76, 284.66, 330.13, 398.75, 442.00, 2085.98, 2304.14],
};
const Z = { Na: 11, Mg: 12, C: 6, x: 13 };
const SUBSHELLS = [[1, 2], [2, 2], [2, 6], [3, 2], [3, 6], [4, 2], [3, 10], [4, 6]]; // shell, places; in the order of filling

/** Electrons in each shell of a neutral atom in its ground state, from the inside out. */
export function shells(z) {
  const all = []; let left = z;
  for (const [n, places] of SUBSHELLS) { if (left <= 0) break; const take = Math.min(left, places); all[n - 1] = (all[n - 1] ?? 0) + take; left -= take; }
  if (z === 24 || z === 29) { all[3]--; all[2]++; } // chromium and copper
  return all;
}
/** The atom or ion before the next electron is pulled off, and the energy that this takes. */
export function atom({ part, z, element, pull }) {
  if (part === 'first') return { z, shells: shells(z), charge: 0, energy: FIRST[z] };
  const all = shells(Z[element]); // light elements only: the outermost electron always goes first
  for (let i = 1; i < pull; i++) { all[all.length - 1]--; if (!all[all.length - 1]) all.pop(); }
  return { z: Z[element], shells: all, charge: pull - 1, energy: NEXT[element][pull - 1] };
}
