// Published solubilities in g for each 100 g of water at 0, 10, … 100 °C. X is potassium chloride.
export const SOLUBILITY = {
  KNO3: [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 110, 138, 169, 202, 246],
  NaCl: [35.7, 35.7, 35.9, 36.1, 36.4, 36.7, 37, 37.5, 37.9, 38.5, 39],
  Sugar: [181.9, 190.6, 201.9, 216.7, 235.6, 259.6, 288.8, 323.7, 365.1, 414.9, 476],
  x: [28, 31.2, 34.2, 37.2, 40.1, 42.6, 45.8, 48.6, 51.3, 53.9, 56.3],
};
export function solubility(name, T) {
  const row = SOLUBILITY[name], i = Math.min(9, Math.floor(T / 10)), u = T / 10 - i;
  return row[i] + (row[i + 1] - row[i]) * u;
}
/** What is dissolved and what stays solid after long stirring, in g. */
export function dissolve({ solute, temp, water, added }) {
  const limit = solubility(solute, temp) * water / 100, dissolved = Math.min(added, limit);
  return { limit, dissolved, solid: added - dissolved };
}
