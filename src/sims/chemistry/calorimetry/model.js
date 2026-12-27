// Specific heats near room temperature in J/(g·°C). X is tin.
export const HEAT = { aluminium: 0.897, iron: 0.449, copper: 0.385, lead: 0.129, x: 0.227, water: 4.18, oil: 2.0 };
export const GLASS = 100, C_GLASS = 0.84; // the glass beaker: g; J/(g·°C)
export const SECONDS = 240;

/** A hot sample goes into cooler water and is stirred. No heat reaches the room. `end` is the common final temperature. */
export function mix({ sample, m1, T1, m2, T2, cup }, part = 0) {
  const liquid = sample === 'water' || sample === 'oil', C1 = m1 * HEAT[sample], C2 = m2 * HEAT.water + (cup === 'glass' ? GLASS * C_GLASS : 0);
  const end = (C1 * T1 + C2 * T2) / (C1 + C2), flow = (liquid ? 60 : 3) * (m1 / 100) ** (2 / 3); // W for each °C of difference; a rough value
  const time = SECONDS * part, left = Math.exp(-time * flow * (1 / C1 + 1 / C2));
  return { liquid, time, C1, C2, end, hot: end + (T1 - end) * left, cool: end + (T2 - end) * left, at: (t) => end + (T2 - end) * Math.exp(-t * flow * (1 / C1 + 1 / C2)), done: part >= 1 };
}
