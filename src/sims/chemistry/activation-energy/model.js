const R = 8.314, HOW_OFTEN = 1e12; // J/(mol·K); 1/s, the same for all reactions in this sim
// Reaction X hides its barrier. A catalyst lowers the barriers by 15 kJ/mol.
const HIDDEN = 92;
export const CATALYST = 15, REFERENCE = 25;
export const barrier = (s) => (s.reaction === 'x' ? HIDDEN : s.barrier) - (s.catalyst === 'yes' ? CATALYST : 0);
export const kelvin = (celsius) => celsius + 273;
/** Seconds until half of the coloured substance has reacted. */
export const halfTime = (Ea, T) => Math.LN2 / (HOW_OFTEN * Math.exp(-Ea * 1000 / (R * T)));
export function race(s, part) {
  const T = kelvin(s.temp), half = halfTime(barrier(s), T), reference = halfTime(barrier({ ...s, catalyst: 'no' }), kelvin(REFERENCE));
  const clock = part * 1.15 * Math.max(half, reference); // both flasks pass the halfway mark before the film ends
  return { T, half, reference, clock, left: 2 ** (-clock / half), leftReference: 2 ** (-clock / reference), done: part === 1 };
}
