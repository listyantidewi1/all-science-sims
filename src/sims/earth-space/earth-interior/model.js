// What is known about the inside of the Earth, as tables. Between two entries the value runs along a straight line.
//
// Depths of the core, pressure and density: PREM, the standard model of the Earth (Dziewonski & Anderson 1981).
// Crust: 5 km under the oceans to 70 km and more under high mountains (USGS, This Dynamic Earth); the sim uses 7, 35 and 70.
// Temperature (an estimate, ± several hundred degrees in the core): about 25 °C per km near the ground, 1,300 °C under the
// stiff plates, then Katsura et al. 2010 for the mantle, 3,700 °C (about 4,000 K) at the edge of the core and 5,500 K at the
// edge of the inner core (Anzellini et al. 2013: iron melts there at 6,230 K, the lighter elements lower it by about 700 K).
// Melting point: mantle rock from Hirschmann 2000 (to 10 GPa) and Fiquet et al. 2010 (about 4,180 K at the core); the
// metal of the core from Morard et al. 2011 (3,600 to 3,750 K at the mantle) to the 5,500 K at the inner core.
export const RADIUS = 6371, MANTLE_END = 2890, OUTER_END = 5150;

export const PLACES = [
  { id: 'land', crust: 35, name: { en: 'Land', id: 'Daratan' } },
  { id: 'ocean', crust: 7, name: { en: 'Ocean', id: 'Samudra' } },
  { id: 'mountains', crust: 70, name: { en: 'High mountains', id: 'Gunung tinggi' }, short: { en: 'Mountains', id: 'Gunung' } },
];

const DEEP = [[100, 1300], [200, 1450], [410, 1560], [660, 1700], [2700, 2350], [2890, 3700], [5150, 5230], [6371, 5330]];
const TEMPERATURE = {
  land: [[0, 15], [10, 265], [35, 600], ...DEEP],
  ocean: [[0, 2], ...DEEP],
  mountains: [[0, 0], [10, 250], [35, 600], [70, 1000], ...DEEP],
};
const MELT_CRUST = { land: [[0, 950], [35, 1050]], mountains: [[0, 950], [70, 1150]], ocean: [[0, 1100], [7, 1110]] };
const MELT_MANTLE = [[0, 1120], [35, 1250], [70, 1390], [100, 1490], [200, 1770], [410, 2050], [660, 2200], [2890, 3900]];
const MELT_CORE = [[2890, 3400], [5150, 5230], [6371, 5500]];
const PRESSURE_GPA = [[0, 0], [35, 1], [220, 7.1], [400, 13.4], [660, 23.4], [1000, 38.6], [1500, 62.1], [2000, 87], [2500, 113.5],
  [2890, 135.8], [3500, 198.7], [4000, 246], [4500, 287.2], [5150, 329.1], [5700, 353.4], [6371, 364.1]];
const DENSITY = [[220, 3.4], [400, 3.54], [400, 3.72], [660, 3.99], [660, 4.38], [1500, 4.86], [2890, 5.57], [2890, 9.9], [4000, 11.32],
  [5150, 12.17], [5150, 12.76], [6371, 13.09]];

function at(table, depth) {
  let i = table.length - 2;
  while (i > 0 && table[i][0] > depth) i--;
  const [[d0, v0], [d1, v1]] = [table[i], table[i + 1]];
  return v0 + ((v1 - v0) * (depth - d0)) / (d1 - d0);
}

/** 'crust', 'mantle', 'outer' or 'inner' at a depth in km; a border belongs to the lower layer. */
export const layerAt = (depth, place) => (depth < place.crust ? 'crust' : depth < MANTLE_END ? 'mantle' : depth < OUTER_END ? 'outer' : 'inner');
export const tempAt = (depth, place) => at(TEMPERATURE[place.id], depth); // °C
export function meltAt(depth, place) { // °C
  const layer = layerAt(depth, place);
  return at(layer === 'crust' ? MELT_CRUST[place.id] : layer === 'mantle' ? MELT_MANTLE : MELT_CORE, depth);
}
/** In times the pressure of the air on the ground. The sea floor already carries about 4 km of water. */
export const pressureAt = (depth, place) => 1 + (at(PRESSURE_GPA, depth) + (place.id === 'ocean' ? 0.04 : 0)) * 9869;
export function densityAt(depth, place) { // g/cm³
  const top = place.id === 'ocean' ? 2.9 : 2.7;
  if (depth < place.crust) return top + ((2.9 - top) * depth) / place.crust;
  return depth < 220 ? 3.38 + (0.02 * depth) / 220 : at(DENSITY, depth);
}
