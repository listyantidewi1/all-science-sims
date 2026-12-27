export const R = 8.314, GAMMA = 5 / 3, START = 10; // J/(mol·K), one-atom gas such as helium, litres

/** One mole of ideal gas taken round the Carnot cycle, from `part` 0 to 1 with a quarter for each step. Volumes in L, pressure in kPa, heat in J. */
export function carnot({ Th, Tc, V2 }, part = 1) {
  const V1 = START, stretch = (Th / Tc) ** (1 / (GAMMA - 1)), V3 = V2 * stretch, V4 = V1 * stretch;
  const step = Math.min(3, Math.floor(part * 4 + 1e-9)), u = Math.min(1, Math.max(0, part * 4 - step));
  const [from, to] = [[V1, V2], [V2, V3], [V3, V4], [V4, V1]][step], V = from + (to - from) * u;
  const temp = step === 0 ? Th : step === 1 ? Th * (V2 / V) ** (GAMMA - 1) : step === 2 ? Tc : Tc * (V4 / V) ** (GAMMA - 1);
  const Qin = R * Th * Math.log((step === 0 ? V : V2) / V1);
  const Qout = step < 2 ? 0 : R * Tc * Math.log(V3 / (step === 2 ? V : V4));
  return { V1, V2, V3, V4, step, V, temp, P: (R * temp) / V, Qin, Qout, done: part >= 1 - 1e-9 };
}
