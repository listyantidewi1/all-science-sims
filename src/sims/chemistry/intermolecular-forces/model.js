// Per mole: molar mass (g/mol), dipole moment (D), melting and boiling point (°C, 1 atm), heat capacity of the liquid and the gas (J/mol K, rounded), heat of vaporisation at the boiling point (kJ/mol).
const liquid = (M, mu, melts, boils, cl, cg, hv) => ({ M, mu, melts, boils, cl, cg, hv });
export const LIQUIDS = {
  ch4: liquid(16.04, 0, -182.5, -161.5, 55, 34, 8.2), h2o: liquid(18.02, 1.85, 0, 100, 75.3, 37, 40.7), c2h6: liquid(30.07, 0, -182.8, -88.6, 70, 44, 14.7), c3h8: liquid(44.1, 0.08, -187.7, -42.1, 90, 66, 19),
  h2s: liquid(34.08, 0.97, -85.5, -60.3, 68, 33, 18.7), hcl: liquid(36.46, 1.08, -114.2, -85.1, 59, 29, 16.2), hbr: liquid(80.91, 0.82, -86.9, -66.7, 60, 29, 17.6), hi: liquid(127.91, 0.44, -50.8, -35.4, 60, 29, 19.8),
  nh3: liquid(17.03, 1.47, -77.7, -33.3, 77, 35, 23.3), methanol: liquid(32.04, 1.7, -97.6, 64.7, 78, 50, 35.2),
  x: liquid(46.07, 1.69, -114.1, 78.4, 105, 76, 38.6), y: liquid(46.07, 1.3, -141.5, -24.8, 102, 63, 21.5),
};
/** One mole is heated at 1 atm, from just molten until all of it is gas and 2 kJ more. */
export function heat({ liquid: id }, f = 1) {
  const q = LIQUIDS[id], start = q.cl * (q.boils - q.melts) / 1000, end = start + q.hv, total = end + 2, now = f * total;
  const at = (kJ) => kJ < start ? q.melts + kJ * 1000 / q.cl : kJ <= end ? q.boils : q.boils + (kJ - end) * 1000 / q.cg;
  return { ...q, start, end, total, heat: now, temp: at(now), at, gas: Math.min(1, Math.max(0, (now - start) / q.hv)), boiling: now >= start && now <= end };
}
