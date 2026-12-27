// Published molar conductivities in S·cm²/mol at 25 °C for 0.001, 0.01, 0.1 and 1 mol/L. Weak ones: limiting value and constant K.
export const SOLUTIONS = {
  nacl: { values: [123.7, 118.5, 106.7, 85.8], ions: ['Na⁺', 'Cl⁻'], whole: 'NaCl' },
  hcl: { values: [421.4, 412, 391.3, 332.8], ions: ['H⁺', 'Cl⁻'], whole: 'HCl' },
  naoh: { values: [244.7, 238, 221, 181], ions: ['Na⁺', 'OH⁻'], whole: 'NaOH' },
  acetic: { limit: 390.7, K: 1.8e-5, ions: ['H⁺', 'CH₃COO⁻'], whole: 'CH₃COOH' },
  ammonia: { limit: 271.5, K: 1.8e-5, ions: ['NH₄⁺', 'OH⁻'], whole: 'NH₃' },
  sugar: { whole: 'C₁₂H₂₂O₁₁' }, ethanol: { whole: 'C₂H₅OH' },
  pure: { fixed: 5.5e-8, whole: 'H₂O' }, tap: { fixed: 2.5e-4, ions: ['Ca²⁺', 'HCO₃⁻'] },
  x: { limit: 404.4, K: 1.8e-4 }, // formic acid
};
export const STRENGTHS = ['0.001', '0.01', '0.1', '1'], VOLTS = 3; // plates of 1 cm² at a distance of 1 cm
const WATER = 5.5e-8; // S/cm
export function share(solution, c) {
  const { values, K } = SOLUTIONS[solution];
  return values ? 1 : K ? (Math.sqrt(K * K + 4 * K * c) - K) / (2 * c) : 0;
}
export function test(s) {
  const q = SOLUTIONS[s.solution], c = Number(s.c), split = share(s.solution, c);
  const conductivity = q.fixed ?? WATER + (q.values ? q.values[STRENGTHS.indexOf(s.c)] : (q.limit ?? 0) * split) * c / 1000;
  const mA = conductivity * VOLTS * 1000;
  return { mA, split, light: Math.max(0, Math.min(1, (Math.log10(mA) + 1) / 3.5)) }; // the LED is dark below 0.1 mA
}
