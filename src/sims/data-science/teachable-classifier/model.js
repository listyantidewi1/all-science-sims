// The fruits and the rule of the machine, without any drawing.
// Each fruit: what it really is, its length in cm, its colour number (0 green … 5 yellow … 10 red).
// The fruits are made up for this sim. The sizes are those of real apples (6 to 9 cm) and mangoes (9 to 15 cm).
const fruit = (letter) => ([kind, cm, colour], i) => ({ i, kind, cm, colour, pic: letter + i }); // pic: its name in pictures.js

/** The tray to teach with. */
export const TEACH = [
  ['apple', 7.6, 9], ['mango', 12.6, 2], ['apple', 7.0, 2], ['mango', 10.4, 8],
  ['mango', 11.2, 1], ['apple', 6.6, 8], ['mango', 12.0, 6], ['apple', 8.2, 10],
  ['apple', 7.8, 4], ['mango', 14.4, 3], ['apple', 8.3, 8], ['mango', 9.4, 6],
  ['mango', 13.4, 5], ['apple', 8.0, 1], ['mango', 10.2, 3], ['apple', 6.8, 6],
].map(fruit('t'));

/** Ten new fruits for the test, never used as examples. After them two things that are neither apple nor mango. */
export const COUNTED = 10;
export const NEW = [
  ['apple', 7.4, 3], ['mango', 11.6, 3], ['mango', 11.4, 7], ['apple', 6.9, 9], ['apple', 8.6, 2],
  ['mango', 13.3, 2], ['apple', 7.9, 7], ['mango', 9.0, 8], ['apple', 6.6, 1], ['mango', 10.8, 5],
  ['tomato', 6.2, 10], ['cucumber', 15.5, 1],
].map(fruit('n'));

/** Ready-made sets: numbers of fruits on the tray. A and C: only red apples and green mangoes. B and D: other colours too. */
export const SETS = {
  A: [0, 1, 10, 14],
  B: [1, 6, 10, 15],
  C: [0, 1, 4, 5, 7, 9, 10, 14],
  D: [1, 2, 3, 6, 8, 10, 11, 15],
};

/** On the chart 1 cm counts as much as 1 step of colour. */
export const distance = (p, q) => Math.hypot(p.cm - q.cm, p.colour - q.colour);

/**
 * The whole machine (nearest neighbour): look for the example that is nearest on the chart and give its name.
 * `examples`: [{ cm, colour, name }]. Returns { example, name, distance }, or null without examples.
 * If two examples are equally near, the first one counts (SAME: they differ only in the rounding of the computer).
 */
const SAME = 1e-9;
export function answer(examples, thing) {
  let best = null;
  for (const example of examples) {
    const d = distance(example, thing);
    if (!best || d < best.distance - SAME) best = { example, name: example.name, distance: d };
  }
  return best;
}

/** All examples that are as near as the nearest one. */
export const nearest = (examples, thing) => {
  const best = answer(examples, thing);
  return best ? examples.filter((e) => distance(e, thing) < best.distance + SAME) : [];
};

const STOPS = [[0, 47, 125, 50], [2.5, 147, 184, 46], [5, 242, 207, 47], [7, 240, 134, 30], [8.5, 216, 51, 31], [10, 184, 16, 30]]; // colour number, then red, green, blue
export function rgb(colour) {
  const i = Math.max(1, STOPS.findIndex(([n]) => n >= colour)), [a, ...from] = STOPS[i - 1], [b, ...to] = STOPS[i], t = (colour - a) / (b - a);
  return from.map((v, k) => Math.round(v + (to[k] - v) * t));
}
