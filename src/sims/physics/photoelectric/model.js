export const H = 0.4136;    // eV for each 10¹⁴ Hz, Planck's constant
export const FULL = 10;     // µA at intensity 1 without a stopping voltage

export const WORK = { cesium: 2.14, potassium: 2.3, sodium: 2.36, zinc: 4.33, copper: 4.65, gold: 5.1 }; // eV

/**
 * Light of f · 10¹⁴ Hz on a metal, with a voltage V that pushes the electrons back. The electrons leave with energies
 * spread evenly from 0 to `most` (eV); only those with more than V electronvolts reach the other plate.
 */
export function cell({ metal, f, intensity, V }) {
  const photon = H * f, most = photon - WORK[metal];
  const through = most > 0 ? Math.max(0, 1 - V / most) : 0;
  return { photon, most: Math.max(0, most), current: FULL * intensity * through };
}
