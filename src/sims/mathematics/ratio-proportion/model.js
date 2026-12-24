// The rules of the mixture. No drawing here.
export const MAX = 12;                                  // cups of one kind, at most

/** Compares a : b with the recipe ra : rb without rounding. 0 = the same ratio, above 0 = more of the first kind. */
export const compare = (a, b, ra, rb) => Math.sign(a * rb - b * ra);
export const share = (a, b) => a / (a + b);
export const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// Oklab: a colour space in which equal steps look about equally big. So the same change of the share is equally visible everywhere.
const up = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), down = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
function toLab([r, g, b]) {
  const [x, y, z] = [r, g, b].map((v) => up(v / 255));
  const l = Math.cbrt(0.4122214708 * x + 0.5363325363 * y + 0.0514459929 * z), m = Math.cbrt(0.2119034982 * x + 0.6806995451 * y + 0.1073969566 * z), s = Math.cbrt(0.0883024619 * x + 0.2817188376 * y + 0.6299787005 * z);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function toRgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((v) => Math.round(255 * down(Math.max(0, Math.min(1, v)))));
}
const PAINT = [[0, [250, 206, 20]], [0.25, [142, 188, 52]], [0.5, [48, 142, 66]], [1, [26, 72, 176]]].map(([f, c]) => [f, toLab(c)]); // share of blue, colour

/**
 * The colour of the mixture. It depends only on the share f of the first kind, never on the number of cups.
 * paint: in nearly equal steps from yellow through green to blue. juice: every bit of syrup takes away the same part of the light
 * (Beer-Lambert), hardly any of the red, more of the green and most of the blue.
 */
export function colour(mode, f) {
  if (mode === 'juice') return [0.07, 0.95, 4.6].map((k, i) => Math.round([240, 246, 250][i] * Math.exp(-k * f)));
  const n = Math.max(1, PAINT.findIndex(([at]) => f <= at)), [f0, p] = PAINT[n - 1], [f1, q] = PAINT[n];
  return toRgb(p.map((v, i) => v + ((q[i] - v) * (f - f0)) / (f1 - f0)));
}

/** All orders: a recipe and a number of cups that can be made with whole cups and not more than MAX of each kind. */
export const RECIPES = [[1, 2], [1, 3], [1, 4], [2, 3], [3, 2], [3, 4]];
export const ORDERS = RECIPES.flatMap(([ra, rb]) => Array.from({ length: Math.floor(MAX / Math.max(ra, rb)) - 1 }, (_, i) => ({ ra, rb, total: (i + 2) * (ra + rb) })));
