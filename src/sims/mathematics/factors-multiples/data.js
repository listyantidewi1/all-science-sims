/** Factors and Multiples: the arithmetic. */
export const MOST = 36;                               // tiles of one colour
export const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export const lcm = (a, b) => (a * b) / gcd(a, b);
export const factors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
/** The rectangles that n tiles can make, each once: [short side, long side]. */
export const rectangles = (n) => factors(n).filter((d) => d * d <= n).map((d) => [d, n / d]);
