// Pictures as numbers. A picture is kept as red, green, blue bytes; `stored` gives what is left of one pixel at a bit depth.
export const DEPTHS = [1, 8, 24];
export const hex = (v) => v.toString(16).toUpperCase().padStart(2, '0');
export const bin = (v) => v.toString(2).padStart(8, '0');
export const grey = ([r, g, b]) => Math.round(0.299 * r + 0.587 * g + 0.114 * b);
export const bytes = (width, height, depth) => (width * height * depth) / 8;

/** One pixel at a bit depth: the bits in the file and the colour on the screen. */
export function stored(rgb, depth) {
  if (depth === 24) return { bits: rgb.map(bin).join(' '), rgb };
  const v = grey(rgb), on = v > 127 ? 1 : 0;
  return depth === 8 ? { bits: bin(v), rgb: [v, v, v] } : { bits: String(on), rgb: Array(3).fill(on * 255) };
}

export const COLOUR_X = [200, 100, 50];

// File X: a picture of 12 by 16 pixels with one bit for each pixel. The file holds the bits only, not the width.
const PICTURE_X = `
.....##.....
.....##.....
....####....
...######...
..########..
....####....
...######...
..########..
.##########.
...######...
..########..
.##########.
############
.....##.....
.....##.....
.....##.....`;
export const FILE_X = [...PICTURE_X.replace(/\n/g, '')].map((c) => (c === '#' ? 1 : 0));
export const rowsOf = (width) => Math.ceil(FILE_X.length / width);

const DARK = [20, 28, 46];
export const blank = (n, rgb = DARK) => Array.from({ length: n * n }, () => rgb);
/** The same picture on another grid: each new pixel takes the colour of the old one at its place. */
export const resample = (img, from, to) => Array.from({ length: to * to }, (_, i) =>
  img[Math.floor((Math.floor(i / to) * from) / to) * from + Math.floor(((i % to) * from) / to)]);
export function smiley(n) {
  const c = (n - 1) / 2, R = n * 0.42;
  return blank(n).map((_, i) => {
    const x = i % n, y = Math.floor(i / n), d = Math.hypot(x - c, y - c), a = Math.atan2(y - c, x - c);
    if (Math.hypot(Math.abs(x - c) - n * 0.18, y - (c - n * 0.12)) <= Math.max(0.8, n * 0.06)) return [20, 24, 40];
    if (Math.abs(d - R * 0.6) <= Math.max(0.5, n * 0.04) && a > 0.45 && a < Math.PI - 0.45) return [200, 40, 40];
    return d <= R ? [255, 215, 0] : DARK;
  });
}
export const blend = (n) => blank(n).map((_, i) => {
  const x = (i % n) / (n - 1), y = Math.floor(i / n) / (n - 1);
  return [255 * x, 255 * y, 255 * (1 - x) * (1 - y)].map(Math.round);
});
