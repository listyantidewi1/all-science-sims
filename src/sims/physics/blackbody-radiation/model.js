const PLANCK = 6.62607e-34, LIGHT = 2.997925e8, BOLTZMANN = 1.380649e-23, SECOND = PLANCK * LIGHT / BOLTZMANN * 1e6; // the last in μm·K
export const VISIBLE = [0.38, 0.75]; // μm
export const OBJECTS = { sun: 5778, bulb: 2700, earth: 288, star: 4290 }; // K

/** Power that leaves each square metre, for each micrometre of wavelength, in W/m²/μm. Wavelength in μm. */
export const planck = (wave, T) => 2 * Math.PI * PLANCK * LIGHT ** 2 / (wave * 1e-6) ** 5 / Math.expm1(SECOND / (wave * T)) * 1e-6;
/** Share of the power below a wavelength, as the exact series for Planck's law. */
export function below(wave, T) {
  const x = SECOND / (wave * T); let sum = 0;
  for (let n = 1; n < 200; n++) { const e = Math.exp(-n * x); sum += e * (x ** 3 / n + 3 * x ** 2 / n ** 2 + 6 * x / n ** 3 + 6 / n ** 4); if (e < 1e-14) break; }
  return 15 / Math.PI ** 4 * sum;
}
const total = (T) => 2 * Math.PI ** 5 * BOLTZMANN ** 4 / (15 * PLANCK ** 3 * LIGHT ** 2) * T ** 4;
export function radiation({ object, temp, log, short, long, filter }) {
  const T = object === 'set' ? temp : OBJECTS[object], wave = log === '1' ? long : short;
  return { T, wave, level: planck(wave, T), power: total(T) * (filter === 'visible' ? below(VISIBLE[1], T) - below(VISIBLE[0], T) : 1) };
}
