export const SOURCE = 5; // V, effective value

/** Resistor, coil and capacitor in series. R in Ω, coil in mH, capacitor in µF, f in Hz; effective values in V and A. */
export function circuit({ R, coil, cap, f }) {
  const w = 2 * Math.PI * f, XL = w * coil / 1e3, XC = 1e6 / (w * cap);
  const I = SOURCE / Math.hypot(R, XL - XC);
  return { XL, XC, I, VR: I * R, VL: I * XL, VC: I * XC };
}
