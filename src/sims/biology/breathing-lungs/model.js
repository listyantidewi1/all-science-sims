// Typical round values: breaths per minute and mL per breath. X breathes fast but shallow.
export const PEOPLE = { rest: { rate: 15, tidal: 500 }, walking: { rate: 24, tidal: 1000 }, running: { rate: 40, tidal: 2000 }, x: { rate: 30, tidal: 250 } };
export const SECONDS = 30, LEFT = 2500; // length of the film; mL of air that stays in the lungs after a normal breath out
const RESISTANCE = 2; // hPa for each litre per second through the airways; gives about 1 hPa at rest
/** Air in the lungs (mL) and the pressure in them against the outside air (hPa), `t` seconds after a breath out. */
export function breathe(id, t) {
  const { rate, tidal } = PEOPLE[id], angle = 2 * Math.PI * rate * t / 60;
  const flow = tidal / 1000 * Math.PI * rate / 60 * Math.sin(angle); // L/s, positive when air flows in
  return { t, filled: (1 - Math.cos(angle)) / 2, volume: LEFT + tidal * (1 - Math.cos(angle)) / 2, flow, pressure: -RESISTANCE * flow };
}
const JAR = 2000, PER_MM = 5, OUTSIDE = 1013; // mL of air in jar and balloons, mL gained for each mm the sheet is pulled, hPa
/** The bell jar after the air has come to rest: with an open tube air has flowed in, with a closed one the same air has more room. */
export function pull({ sheet, tube }) {
  const more = PER_MM * sheet, open = tube === 'open';
  return { more, entered: open ? more : 0, pressure: open ? 0 : OUTSIDE * (JAR / (JAR + more) - 1) };
}
/** Gases in the blood (mL in each litre) after a share `way` (0 to 1) of its way past an air sac. Most of the exchange happens in the first third. */
export function exchange(way) {
  const done = (1 - Math.exp(-9 * way)) / (1 - Math.exp(-9));
  return { done, oxygen: 150 + 50 * done, carbon: 520 - 40 * done };
}
