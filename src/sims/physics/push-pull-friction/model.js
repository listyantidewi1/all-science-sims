/**
 * How far the toy car goes. Units: metres and seconds inside, whole centimetres outside.
 *
 * A push (or a ramp) gives the car a speed v. After that only friction acts, and it is the same all the way:
 * friction = c · weight, so the car loses c · g of its speed in every second and stops after v² / (2 · c · g).
 *
 * `roll`: wheels that turn. Mostly the rubbing at the axles and the wheel pressing into the floor. Measured for a light cart
 *   on carpet: 0.047 (R. Born, PocketLab, "A Study of Rolling Resistance"); a simple toy car has worse axles, so it gets a
 *   little more. Loose sand: 0.2 – 0.4 (Engineering ToolBox, "Rolling Resistance").
 * `slide`: wheels held by tape. The tyres rub over the floor. Hard plastic or rubber on dry surfaces: about 0.2 – 0.8
 *   (Engineering ToolBox, "Friction Coefficients").
 */
export const G = 9.81;
export const FLOORS = {
  carpet: { roll: 0.08, slide: 0.5 },
  tiles: { roll: 0.025, slide: 0.25 },
  sand: { roll: 0.3, slide: 0.6 },
  wood: { roll: 0.03, slide: 0.35 },
  none: { roll: 0, slide: 0 }, // a floor that does not exist
};
/** The speed that the hand gives the car, in metres per second. The hand pushes for the last 14 cm before the line. */
export const PUSHES = { small: 0.5, medium: 0.7, big: 0.9 };
export const PUSH_WAY = 0.14;
/** The ramp: a board on one or two books. On its way down the car goes 25 cm forward and 2.5 or 5 cm down. */
export const RAMPS = { book1: 0.1, book2: 0.2 }; // slope
export const RAMP_WAY = 0.25;

/** The speed at the line, or 0 when the car does not even begin to move on the ramp. */
export function startSpeed(start, taped) {
  if (PUSHES[start]) return PUSHES[start];
  const c = taped ? FLOORS.wood.slide : FLOORS.wood.roll;
  return Math.sqrt(Math.max(0, 2 * G * RAMP_WAY * (RAMPS[start] - c)));
}
export const grip = (floor, taped) => FLOORS[floor][taped ? 'slide' : 'roll'];

/** The place (m behind the line) and the speed t seconds after the car has crossed the line. */
export function motion(v0, c, t) {
  const slow = c * G, end = c ? v0 / slow : Infinity, s = Math.min(t, end);
  return { x: v0 * s - 0.5 * slow * s * s, v: c ? Math.max(0, v0 - slow * s) : v0, done: t >= end };
}
/** The whole way in cm, as the student reads it on the tape measure; Infinity without friction. */
export function wayCm(floor, start, taped) {
  const v = startSpeed(start, taped), c = grip(floor, taped);
  return v === 0 ? 0 : c ? Math.round((100 * v * v) / (2 * c * G)) : Infinity;
}
