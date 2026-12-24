/**
 * A small pond, 20 m × 20 m and 1.2 m deep (480 m³), in steps of half an hour. Everything that is grown, breathed out or
 * eaten by bacteria is counted in milligrams of oxygen per litre, so that the oxygen of day and night follows from it.
 *
 *   food     nutrients that algae can use, µg of phosphorus per litre
 *   algae    µg of chlorophyll per litre (20 µg are about 1,000 cells in a drop, see CELLS)
 *   plants   share of the bottom that water plants cover, 0–100 %
 *   fleas    water fleas per litre
 *   small, big   small fish and snakeheads in the whole pond
 *   dead     dead remains, mg of oxygen that bacteria need to use them up, per litre
 *   oxygen   mg per litre
 *
 * Sizes and speeds are of the right order for a warm, shallow pond; they are chosen, not measured in one real pond.
 */
export const START = { food: 40, algae: 18.4, plants: 39.3, fleas: 18.2, small: 790, big: 8, dead: 11.5, oxygen: 4.75 };
export const NORMAL = { sun: 100, temp: 28, fert: 0 };
export const CELLS = 50; // algae in one drop (0.05 ml) for 1 µg of chlorophyll per litre
export const STEP = 1 / 48; // of a day
const DEPTH = 1.2, VOLUME = 480; // m, m³

/** Oxygen in fresh water that is in balance with the air, mg/l (Benson and Krause, at sea level). */
export function saturation(temp) {
  const T = temp + 273.15;
  return Math.exp(-139.34411 + 1.575701e5 / T - 6.642308e7 / T ** 2 + 1.2438e10 / T ** 3 - 8.621949e11 / T ** 4);
}
/** Sunlight at an hour of the day, 0–1. The sun rises at 6 and sets at 18, as it nearly does all year in Indonesia. */
export const daylight = (hour) => Math.max(0, Math.sin((Math.PI * (hour - 6)) / 12));

const HALF = 0.15; // light at which photosynthesis runs at half speed
const murky = (algae) => 0.7 + 0.014 * algae; // how fast light fades with the depth, per metre
const lightIn = (algae, light) => { const k = murky(algae) * DEPTH; return Math.log((HALF + light) / (HALF + light * Math.exp(-k))) / k; };
const lightBelow = (algae, light) => { const l = light * Math.exp(-murky(algae) * 0.7); return l / (HALF + l); };

/** One step. `p` = the pond (changed in place), `s` = { sun %, temp °C, fert kg a week }. */
export function step(p, s) {
  const hour = (p.day % 1) * 24, light = (s.sun / 100) * daylight(hour);
  const warm = 1.6 ** ((s.temp - 28) / 10), growth = Math.exp(-(((s.temp - 30) / 14) ** 2)) / Math.exp(-((2 / 14) ** 2));
  const d = {};
  // nutrients: fertiliser (6.5 % phosphorus) comes in, mud and water plants take them out again
  d.food = (s.fert * 65e6) / 7 / (VOLUME * 1000) * 0.55 - 0.09 * (p.food - START.food);
  // algae; a dense bloom is hard to eat for water fleas
  const room = Math.max(0, 1 - p.algae / (1.35 * p.food)), sunny = lightIn(p.algae, light), taste = 1 / (1 + (p.algae / 90) ** 2);
  const made = 0.46 * growth * sunny * p.algae * (0.8 + 0.2 * room); // oxygen made, mg/l a day
  const grown = 2.0 * growth * sunny * room * p.algae, bite = (taste * p.algae) / (p.algae + 22 + 0.6 * p.fleas), lost = 0.08 * warm * p.algae;
  d.algae = grown - 0.98 * p.fleas * bite - lost + 0.02;
  // water plants on the bottom live on the light that is left there
  const below = lightBelow(p.algae, light), madeBelow = 0.17 * growth * below * p.plants;
  d.plants = p.plants * (0.30 * growth * below * (1 - p.plants / 75) - 0.044 * warm);
  // water fleas
  d.fleas = p.fleas * (0.5 * bite - 0.05 * warm - 0.0015 * p.fleas - 0.000132 * p.small) + (p.gone === 'fleas' ? 0 : 0.01);
  // fish: small ones also take insects that fall into the water, snakeheads also take snails and insects
  const catchF = p.fleas / (p.fleas + 20), catchS = p.small / (p.small + 700);
  d.small = p.small * (0.07 * catchF + 0.008 - 0.0107 * warm - 0.0000143 * p.small) - 2.5 * p.big * catchS - 9 * catchS;
  d.big = p.big * (0.0345 * catchS + 0.006 - 0.0045 * warm - 0.0025 * p.big);
  // oxygen
  const breath = warm * (0.036 * p.algae + 0.02 * p.plants + 0.00035 * p.small + 0.004 * p.fleas);
  const air = Math.min(1, p.oxygen / 0.6), rot = 0.24 * warm * p.dead;
  d.oxygen = made + madeBelow - (breath + rot + 0.9 * warm) * air + 0.45 * (saturation(s.temp) - p.oxygen) - 3 * Math.max(0, p.oxygen - 9.5);
  // what was made and not breathed away is dead remains sooner or later
  d.dead = made + madeBelow - warm * (0.036 * p.algae + 0.02 * p.plants + 0.00035 * p.small + 0.004 * p.fleas) - 0.133 * d.algae - 0.05 * d.plants - rot * (0.25 + 0.75 * air);
  // small fish and water fleas suffocate, snakeheads come up and breathe air
  const short = Math.max(0, (2.2 - p.oxygen) / 2.2), shortF = Math.max(0, (0.8 - p.oxygen) / 0.8), dying = 16 * short * short * p.small;
  d.small -= dying; d.fleas -= 6 * shortF * shortF * p.fleas;

  for (const k of Object.keys(d)) p[k] = Math.max(0, p[k] + d[k] * STEP);
  if (p.small < 1) p.small = 0;
  if (p.big < 0.5) p.big = 0;
  p.day = Math.round((p.day + STEP) / STEP) * STEP;
  p.lost = p.lost * (1 - STEP / 1.5) + dying * STEP; // dead fish that still float
  return p;
}
export const pond = () => ({ ...START, day: 8 / 24, lost: 0 });
/** One day; returns the lowest and the highest oxygen. */
export function oneDay(p, s) {
  let low = Infinity, high = 0;
  for (let i = 0; i < 48; i++) { step(p, s); low = Math.min(low, p.oxygen); high = Math.max(high, p.oxygen); }
  return { low, high };
}
