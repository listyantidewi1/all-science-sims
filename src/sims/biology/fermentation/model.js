// Growth and activity against temperature: cardinal temperature curve of Rosso and others (1993), 1 at the best temperature.
export function warmth([low, best, high], t) {
  if (t <= low || t >= high) return 0;
  return ((t - high) * (t - low) ** 2) / ((best - low) * ((best - low) * (t - best) - (best - high) * (best + low - 2 * t)));
}
export const GAS = 270;          // mL of carbon dioxide at room temperature from 1 g of glucose (2 mol from 180 g)
const YEAST = 5, SPEED = 20.5;   // g of dry yeast; mmol of ethanol, and as much CO2, per gram and hour (van Hoek and others, 1998)
const FULL = YEAST * SPEED * 24.5 / 60 / GAS; // g of sugar a minute at the best temperature
const FEW = 0.1;                 // g of sugar at which the yeast works at half speed
export const FOOD = {
  yeast: { minutes: 20, range: [-4, 36, 50] }, juice: { minutes: 20, range: [-4, 36, 50], sugar: 2.4 },
  yoghurt: { minutes: 600, range: [15, 43, 52] }, tempe: { minutes: 2880, range: [10, 37, 46] },
};

// Sugar left after t minutes when the rate is FULL * f * S / (S + FEW): solved by bisection of the exact time law.
export function left(start, f, t) {
  if (start <= 0 || f <= 0 || t <= 0) return Math.max(0, start);
  const time = (s) => (start - s + FEW * Math.log(start / s)) / (FULL * f);
  let a = 1e-12, b = start;
  for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (time(m) > t) a = m; else b = m; }
  return b;
}
export function run({ food, temp, sugar }, fraction) {
  const { minutes, range, sugar: hidden } = FOOD[food], t = minutes * fraction, f = warmth(range, temp);
  if (food === 'yoghurt') return { t, f, value: 4.3 + 2.3 / (1 + (f * t / 127.5) ** 3) };         // pH, 4.6 after 4 h at 43 °C
  if (food === 'tempe') return { t, f, value: 100 / (1 + 49 * Math.exp(-0.207 * f * t / 60)) };   // % of the beans covered
  const start = hidden ?? sugar;
  return { t, f, value: (start - left(start, f, t)) * GAS };                                       // mL of gas in the balloon
}
