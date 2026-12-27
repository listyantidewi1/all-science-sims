// Molar absorptivity (L/mol cm, rounded) at the peak, peak and width in nm. `unit` turns the number on the slider into mol/L.
const dye = (peak, sigma, epsilon, unit, color, fixed) => ({ peak, sigma, epsilon, unit, color, fixed });
export const SAMPLES = {
  kmno4: dye(525, 28, 2400, 1e-3, [176, 60, 190]), cuso4: dye(810, 85, 12, 1e-3, [70, 170, 235]), yellow: dye(425, 35, 28000, 1e-6, [250, 215, 40]), blue: dye(630, 18, 130000, 1e-6, [30, 120, 240]),
  x: dye(630, 18, 130000, 1e-6, [30, 120, 240], 6.4),
};
export const STRAY = 0.001; // light that reaches the detector without passing through the solution
export const amount = (s) => SAMPLES[s.sample].fixed ?? s[s.sample];
/** What the photometer shows, after it was set to 100% with pure water in the cuvette. */
export function shine(s, _, wave = s.wave) {
  const q = SAMPLES[s.sample], epsilon = q.epsilon * Math.exp(-((wave - q.peak) ** 2) / (2 * q.sigma ** 2)), ideal = epsilon * amount(s) * q.unit * Number(s.path);
  const share = (10 ** -ideal + STRAY) / (1 + STRAY);
  return { ideal, share, A: -Math.log10(share), color: q.color, scan: (at) => shine(s, _, at).A };
}
