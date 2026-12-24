// The seesaw as sums: who sits where, which side is stronger, and how the board turns.

/** `crown`: how high the head reaches above the seat, in metres; `pic`: place in people.webp. */
export const PEOPLE = [
  { id: 'maya', value: '30', kg: 30, crown: 0.69, pic: 0, name: 'Maya', color: '#ec8ea0' },
  { id: 'sari', value: '20', kg: 20, crown: 0.625, pic: 1, name: 'Sari', color: '#f7ba28' },
  { id: 'adi', value: '60', kg: 60, crown: 0.8, pic: 2, name: { en: 'Mr Adi', id: 'Pak Adi' }, color: '#96703f' },
  { id: 'doni', value: '25', kg: 25, crown: 0.67, pic: 3, name: 'Doni', color: '#3aa058' },
  { id: 'raka', value: '40', kg: 40, crown: 0.75, pic: 4, name: 'Raka', color: '#2c5cbe' },
  { id: 'budi', value: '30b', kg: 30, crown: 0.705, pic: 5, name: 'Budi', color: '#d6382c' },
];
export const person = (id) => PEOPLE.find((p) => p.id === id);

export const MARKS = 5;
export const STEP = 0.4;                      // metres between two marks
export const AXLE = 0.8, SEAT = 0.09;         // height of the axle above the ground, and of the seat above the axle
export const STOP = 0.262;                    // radians (15°): an end of the board rests on its tyre
const G = 9.8, BOARD = 40;                    // N/kg; kg·m², the board alone (25 kg, 4.5 m long)

/** Turning effect of one side in kg × marks: weight times distance from the middle. */
export const effect = (seat) => (seat.who ? person(seat.who).kg * seat.mark : 0);

/**
 * One time step. `state`: { free, angle, speed }, angle > 0 when the right side is down.
 * With a difference the board turns until an end rests on its tyre: turning effect divided by inertia, with some friction.
 * Without one it comes to rest level. On a real seesaw the riders help with their feet; here it does so by itself.
 */
export function turn(state, left, right, dt) {
  const diff = effect(right) - effect(left);
  let pull;
  if (state.free && diff) {
    const inertia = BOARD + [left, right].reduce((sum, s) => sum + (s.who ? person(s.who).kg * (s.mark * STEP) ** 2 : 0), 0);
    const real = (G * STEP * Math.abs(diff)) / inertia;
    pull = Math.sign(diff) * Math.max(0.35, real) - 0.9 * state.speed; // 0.35: nobody has to wait long for a small difference
  } else {
    pull = -16 * state.angle - 7 * state.speed;
  }
  state.speed += pull * dt;
  state.angle += state.speed * dt;
  if (Math.abs(state.angle) >= STOP) {
    state.angle = Math.sign(state.angle) * STOP;
    if (state.angle * state.speed > 0) state.speed = Math.abs(state.speed) > 0.25 ? -0.12 * state.speed : 0;
  }
  if (!(state.free && diff) && Math.abs(state.angle) < 0.002 && Math.abs(state.speed) < 0.01) { state.angle = 0; state.speed = 0; }
}

/** Where the board ends up: −1 left side down, 0 level, 1 right side down. */
export const result = (left, right) => Math.sign(effect(right) - effect(left));
export const atRest = (state, left, right) => state.speed === 0 && state.angle === (state.free ? result(left, right) * STOP : 0);
