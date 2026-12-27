/** Brightness (centre = 1) at the angle θ behind `n` slits of width `a` µm, `d` µm apart, for light of `lam` nm. */
export function brightness({ n, a, d, lam }, sin) {
  const beta = (Math.PI * a * 1e3 * sin) / lam, alpha = (Math.PI * d * 1e3 * sin) / lam;
  const one = Math.abs(beta) < 1e-9 ? 1 : (Math.sin(beta) / beta) ** 2;
  if (n < 2) return one;
  const below = Math.sin(alpha);
  return one * (Math.abs(below) < 1e-9 ? 1 : (Math.sin(n * alpha) / (n * below)) ** 2);
}

/** The same at `mm` from the middle of a screen `L` metres away. */
export const onScreen = (s, mm) => brightness(s, mm / Math.hypot(mm, s.L * 1000));

/** The reading of a light meter that is a tenth of a millimetre wide. */
export function meter(s, mm) {
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += onScreen(s, mm + (i - 4) / 90);
  return sum / 9;
}
