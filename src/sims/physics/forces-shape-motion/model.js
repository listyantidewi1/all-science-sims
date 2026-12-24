/**
 * What a force does to the shape of five things. Forces in N, lengths in mm.
 *
 * Tennis ball: 67 mm across. The rules of tennis (ITF) ask for 5.6 to 7.4 mm of squash under the weight of 8.165 kg (80 N); here 6.4 mm.
 * Sponge: soft foam, 11 × 7 × 4.5 cm. It needs about 4 kPa to lose 40 % of its height (the usual test for foam, ISO 3386).
 * Clay: soft clay that a hand can shape, about 40 kPa. A ball of 60 mm; the amount of clay stays the same when it is pressed.
 * Can and spring: chosen for this sim. A weak push bends the thin wall of the can and it jumps back, a stronger one folds it.
 * The spring gets 1 mm longer for every 1.25 N, and goes back as long as the pull is not more than 60 N.
 */
export const START = { ball: 67, clay: 60, sponge: 45, can: 66, spring: 60 };
export const SPRING_LIMIT = 60, CAN_LIMIT = 34;

const STEPS = { // height at 0, 10, 20 … 100 N
  sponge: [45, 41, 35, 27, 22, 18, 15, 13, 12, 11, 10],
  can: [66, 65, 64, 63, 56, 49, 44, 40, 37, 34, 32],
};
const between = (list, f) => { const i = Math.min(list.length - 2, Math.floor(f / 10)), t = f / 10 - i; return list[i] + (list[i + 1] - list[i]) * t; };

function clay(f) { // the height at which the flat face is large enough to carry the force
  let lo = 15, hi = 60;
  for (let i = 0; i < 30; i++) { const h = (lo + hi) / 2, area = (36000 * Math.PI) / h * (1 - (h / 60) ** 2); if (0.04 * area > f) lo = h; else hi = h; }
  return (lo + hi) / 2;
}
/** How much longer the spring stays after a pull. */
const stays = (f) => Math.max(0, 1.5 * (f - SPRING_LIMIT));

/** The height (spring: length) while the force acts. `rest` is the height it has without a force now. */
export function under(thing, rest, f) {
  if (f <= 0) return rest;
  if (thing === 'ball') return START.ball - 0.08 * f;
  if (thing === 'sponge') return between(STEPS.sponge, f);
  if (thing === 'clay') return Math.min(rest, clay(f));
  if (thing === 'can') {
    if (f < CAN_LIMIT) return rest - f / 10;
    const fresh = f < 40 ? 62.6 - ((f - CAN_LIMIT) / 6) * 6.6 : between(STEPS.can, f);
    return Math.min(rest - 3, fresh);
  }
  return Math.max(rest, START.spring + stays(f)) + f / 1.25;
}
/** The height (length) after the force has gone. */
export function after(thing, rest, f) {
  if (thing === 'clay') return under(thing, rest, f);
  if (thing === 'can') return f < CAN_LIMIT ? rest : Math.min(rest, under(thing, rest, f) + 3);
  if (thing === 'spring') return Math.max(rest, START.spring + stays(f));
  return START[thing];
}

// ---- Motion: a ball and a toy car on a very smooth table. Lengths in cm.
export const PUSH = { gentle: 14, strong: 36 }; // cm/s that one push adds
export const SLOW = { ball: 7, car: 8 }; // cm/s lost in each second by friction
export const TOUCH = 0.22; // s that the finger touches the thing

/** What a push did, from the velocity before and after it. Turning means at least 8 degrees. */
export function effect(before, now) {
  const a = Math.hypot(before.x, before.y), b = Math.hypot(now.x, now.y);
  if (a < 0.8 && b < 0.8) return [];
  if (a < 0.8) return ['start'];
  if (b < 0.8) return ['stop'];
  const angle = Math.acos(Math.max(-1, Math.min(1, (before.x * now.x + before.y * now.y) / (a * b)))) * (180 / Math.PI);
  const out = [];
  if (angle > 150) return ['back'];
  if (b > a * 1.04) out.push('faster'); else if (b < a * 0.96) out.push('slower');
  if (angle > 8) out.push('turn');
  return out;
}
