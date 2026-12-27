// Test tubes with 10 mmol/L of food and a little enzyme. Product after t minutes, with heat destroying the enzyme on the way.
export const FOOD = 10, KM = 4, MINUTES = 10, BODY = 37;
const VMAX = 1.2;   // mmol/L per minute at 37 °C and the best pH, fresh enzyme
// low, high: pH at which half of the enzyme has lost the right charge; half: °C at which half of the enzyme is destroyed in 10 minutes
export const ENZYMES = {
  pepsin: { low: 1, high: 3, half: 54 },
  trypsin: { low: 6.5, high: 9.5, half: 52 },
  amylase: { low: 5.5, high: 8.5, half: 56 },
  x: { low: 7.5, high: 11.5, half: 70 },
};
export const BEFORE = { fresh: [20, 0], ice: [0, 10], hot: [60, 10], boiled: [100, 10] };   // °C and minutes before the test

const charge = ({ low, high }, pH) => 1 / (1 + 10 ** (low - pH) + 10 ** (pH - high));
export const fit = (id, pH) => charge(ENZYMES[id], pH) / charge(ENZYMES[id], (ENZYMES[id].low + ENZYMES[id].high) / 2);
export const speed = (temp) => 2 ** ((temp - BODY) / 10);
// share of the enzyme destroyed per minute; 300 kJ/mol makes the step steep, as for most proteins
export const decay = (id, temp) => Math.LN2 / 10 * Math.exp(36000 * (1 / (ENZYMES[id].half + 273.15) - 1 / (temp + 273.15)));

// Food left after `dose` of Vmax-minutes (exact Michaelis-Menten time law, by bisection)
function left(start, dose) {
  if (dose <= 0) return start;
  const need = (s) => start - s + KM * Math.log(start / s);
  let a = 1e-12, b = start;
  for (let i = 0; i < 70; i++) { const m = (a + b) / 2; if (need(m) > dose) a = m; else b = m; }
  return b;
}
export function tube({ enzyme, temp, pH, before }, fraction) {
  const t = MINUTES * fraction, k = decay(enzyme, temp), [warm, long] = BEFORE[before];
  const start = Math.exp(-decay(enzyme, warm) * long), folded = start * Math.exp(-k * t);
  const dose = VMAX * speed(temp) * fit(enzyme, pH) * start * (k * t > 1e-9 ? -Math.expm1(-k * t) / k : t);
  return { t, folded, share: 100 * (1 - left(FOOD, dose) / FOOD) };
}

// Second experiment: trypsin at 37 °C and pH 8, ten times diluted; product of the first minute in µmol/L
export const POISON = { none: [100, KM], a: [100, 4 * KM], b: [40, KM] };
export function minute({ food, poison }) {
  const [max, half] = POISON[poison];
  return { made: max * food / (half + food), busy: food / (half + food) };
}
