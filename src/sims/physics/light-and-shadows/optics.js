// The numbers of the set-up, in cm. Light goes in straight lines, so everything follows from similar triangles.
export const TOY = 10; // height of every toy
export const MIDDLE = 30; // height of the middle of the toy above the table
export const STICK = 0.5; // width of the stick
// How much light goes through: card nothing, clear acrylic about 92 %, frosted plastic set to one half.
export const THROUGH = { solid: 0, frost: 0.5, clear: 0.92 };
export const RANGE = { distance: [20, 60, 5], wall: [20, 40, 5], lamp: [1, 8, 1], height: [-3, 3, 1] };

/** distance: lamp to toy, wall: toy to wall, lamp: width of the lamp, height: lamp above the middle of the toy. */
export function shadow({ distance, wall, lamp, height }) {
  const times = (distance + wall) / distance;
  return {
    times, // how many times as tall as the toy
    size: TOY * times, // from the middle of one blurred edge to the middle of the other
    edge: lamp * (times - 1), // width of the blurred edge
    middle: MIDDLE - height * (times - 1), // height of its middle above the table
  };
}

/** Points spread evenly over the round lamp, in units of its width. */
export const LAMP_POINTS = Array.from({ length: 127 }, (_, i) => {
  const r = Math.sqrt((i + 0.5) / 127) / 2, a = i * 2.399963;
  return [r * Math.cos(a), r * Math.sin(a)];
});
