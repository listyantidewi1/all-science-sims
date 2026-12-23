// minipy — sin, cos, tan, asin, acos, atan, atan2 and cbrt, correctly rounded: the double nearest to the exact value.
//
// Every function first computes its result as an unevaluated sum hi + lo with an error below 2**-68 of the value. If
// that error cannot change the rounding, hi + lo rounded is the answer. Otherwise (about once in 30,000 calls) the
// exact value lies very close to the midpoint of two doubles, and integer arithmetic with enough digits decides on
// which side it is. JavaScript's Math functions only supply first guesses, so all browsers give the same results.
import { fma, toRat } from './fma.js';

// ------------------------------------------------------------------ numbers as sums [hi, lo] of two doubles
const twoSum = (a, b) => { const s = a + b, t = s - a; return [s, (a - (s - t)) + (b - t)]; };
const SPLIT = 2 ** 27 + 1;
/** a * b exactly (no overflow or underflow in the range used here) */
function twoProd(a, b) {
  const p = a * b;
  let t = SPLIT * a; const ah = t - (t - a), al = a - ah;
  t = SPLIT * b; const bh = t - (t - b), bl = b - bh;
  return [p, ((ah * bh - p) + ah * bl + al * bh) + al * bl];
}
function add(a, b) {
  const s = twoSum(a[0], b[0]), t = twoSum(a[1], b[1]);
  const u = twoSum(s[0], s[1] + t[0]);
  return twoSum(u[0], u[1] + t[1]);
}
function mul(a, b) {
  const p = twoProd(a[0], b[0]);
  return twoSum(p[0], p[1] + (a[0] * b[1] + a[1] * b[0]));
}
const neg = (a) => [-a[0], -a[1]];
function div(a, b) {
  const q = a[0] / b[0], r = add(a, neg(mul([q, 0], b)));
  return twoSum(q, (r[0] + r[1]) / b[0]);
}
function sqrt(a) {
  if (a[0] === 0) return [0, 0];
  const s = Math.sqrt(a[0]), r = add(a, neg(twoProd(s, s)));
  return twoSum(s, (r[0] + r[1]) / (2 * s));
}

// ------------------------------------------------------------------ pi and exact sin / cos in integer arithmetic
let PI_DIGITS = 0n, PI_BITS = 0;
/** floor(pi * 2**bits) or one less, by Machin's formula pi = 16 atan(1/5) - 4 atan(1/239) */
function pi(bits) {
  if (bits > PI_BITS) {
    PI_BITS = bits + 64;
    const one = 1n << BigInt(PI_BITS + 32);
    const atanInverse = (n) => {
      let sum = 0n, k = 1n, sign = 1n;
      for (let p = one / n; p > 0n; p /= n * n, k += 2n, sign = -sign) sum += (sign * p) / k;
      return sum;
    };
    PI_DIGITS = (16n * atanInverse(5n) - 4n * atanInverse(239n)) >> 32n;
  }
  return PI_DIGITS >> BigInt(PI_BITS - bits);
}
const shift = (x, n) => (n >= 0 ? x << BigInt(n) : x >> BigInt(-n));
const absBig = (x) => (x < 0n ? -x : x);
const bitLength = (x) => absBig(x).toString(16).length * 4;
/** m * 2**e = n * pi/2 + r with |r| <= pi/4: returns [n mod 4, r * 2**bits] */
function reduceBig(m, e, bits) {
  const extra = bits + 32 + Math.max(0, bitLength(m) + e);
  const x = shift(m, e + extra), p = pi(extra - 1);
  const n = (2n * x + p) / (2n * p) - (2n * x + p < 0n ? 1n : 0n);
  return [Number(((n % 4n) + 4n) % 4n), (x - n * p) >> BigInt(extra - bits)];
}
/** [sin, cos] of m * 2**e, times 2**bits, with an error of a few units */
function sinCosBig(m, e, bits) {
  const [n, r] = reduceBig(m, e, bits), b = BigInt(bits), r2 = (r * r) >> b;
  let s = 0n, c = 0n, t = 1n << b;
  for (let k = 0n; t !== 0n && t !== -1n; k += 2n) {      // t = (-1)**(k/2) * r**k / k!
    c += t;
    const u = ((t * r) >> b) / (k + 1n);
    s += u;
    t = -((t * r2) >> b) / ((k + 1n) * (k + 2n));
  }
  return n === 0 ? [s, c] : n === 1 ? [c, -s] : n === 2 ? [-s, -c] : [-c, s];
}
/** sign of f(bits), an integer with an error below 2**margin(bits), with as many bits as it takes */
function exactSign(f, start = 256) {
  for (let bits = start; ; bits *= 2) {
    const [d, margin] = f(bits);
    if (absBig(d) >> BigInt(margin) > 0n) return d > 0n;
  }
}

/**
 * The double nearest to a value v = h + l with a relative error below `err`. above(m, e) tells whether v > m * 2**e;
 * it is only asked when the error could change the rounding.
 */
function round(h, l, err, above) {
  const d = Math.abs(h) * err, a = h + (l - d), b = h + (l + d);
  if (a === b) return a;
  const [ma, ea] = toRat(a), [mb, eb] = toRat(b), e = Math.min(ea, eb);
  return above(shift(ma, ea - e) + shift(mb, eb - e), e - 1) ? b : a;
}

// ------------------------------------------------------------------ sin, cos, tan
const inverseFactorial = (n) => {
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return [1 / f, -fma(1 / f, f, -1) / f];
};
/** Taylor coefficients of sin (first = 3) and cos (first = 2) without the leading term: four pairs, then doubles */
function taylor(first) {
  const pairs = [], doubles = [];
  for (let i = 0; i < 13; i++) {
    const c = inverseFactorial(first + 2 * i), s = i % 2 ? c : neg(c);
    if (i < 4) pairs.push(s); else doubles.push(s[0]);
  }
  return { pairs, doubles };
}
let SIN, COS, HALF_PI, HALF_PI_PARTS;
function setup() {
  SIN = taylor(3); COS = taylor(2);
  const part = (from, bits) => Number((pi(from + bits) >> 1n) & ((1n << BigInt(bits)) - 1n)) * 2 ** -(from + bits);
  // pi/2 = 1.57...: pieces of 33 bits (their products with integers below 2**20 are exact), the last one of 53
  HALF_PI_PARTS = [Number(pi(33) >> 1n) * 2 ** -33, part(33, 33), part(66, 33), part(99, 33), part(132, 53)];
  HALF_PI = HALF_PI_PARTS.reduceRight((sum, p) => add([p, 0], sum), [0, 0]);
}
function series({ pairs, doubles }, r2) {
  let q = 0;
  for (let i = doubles.length - 1; i >= 0; i--) q = doubles[i] + r2[0] * q;
  let s = twoSum(pairs[3][0], pairs[3][1] + r2[0] * q);
  for (let i = 2; i >= 0; i--) s = add(pairs[i], mul(r2, s));
  return mul(r2, s);
}
/** sin and cos of r = [hi, lo], |r| < 0.8 */
function sinCos(r) {
  if (!SIN) setup();
  const r2 = mul(r, r);
  return [add(r, mul(r, series(SIN, r2))), add([1, 0], series(COS, r2))];
}
/** x = n * pi/2 + r: returns [n mod 4, r] */
function reduce(x) {
  if (!SIN) setup();
  if (Math.abs(x) < 0.785) return [0, [x, 0]];
  if (Math.abs(x) < 1e6) {
    const n = Math.round(x / HALF_PI[0]);
    let r = [x, 0];
    for (const p of HALF_PI_PARTS) r = add(r, p === HALF_PI_PARTS[4] ? twoProd(-n, p) : [-n * p, 0]);
    return [((n % 4) + 4) % 4, r];
  }
  const [m, e] = toRat(x), [n, r] = reduceBig(m, e, 256);
  const h = Number(r), l = Number(r - BigInt(h));
  return [n, [h * 2 ** -256, l * 2 ** -256]];
}
/** round(sin or cos of x): which = 0 for sin, 1 for cos */
function sinOrCos(x, which) {
  const [n, r] = reduce(x), sc = sinCos(r), q = (n + which) % 4;
  const v = q % 2 ? sc[1] : sc[0], [h, l] = q > 1 ? neg(v) : v;
  return round(h, l, 2 ** -68, (m, e) => exactSign((bits) => {
    const [mx, ex] = toRat(x);
    return [sinCosBig(mx, ex, bits)[which] - shift(m, e + bits), 16];
  }, 256 - Math.min(0, e)));
}
export function sin(x) {
  if (Math.abs(x) < 2 ** -27) return x;
  return x - x === 0 ? sinOrCos(x, 0) : NaN;
}
export function cos(x) {
  if (Math.abs(x) < 2 ** -27) return 1;
  return x - x === 0 ? sinOrCos(x, 1) : NaN;
}
export function tan(x) {
  if (Math.abs(x) < 2 ** -27) return x;
  if (x - x !== 0) return NaN;
  const [n, r] = reduce(x), [s, c] = sinCos(r), [h, l] = n % 2 ? neg(div(c, s)) : div(s, c);
  return round(h, l, 2 ** -67, (m, e) => exactSign((bits) => {
    // tan x > t if and only if (sin x - t cos x) / cos x > 0
    const [mx, ex] = toRat(x), [S, C] = sinCosBig(mx, ex, bits);
    const d = shift(S, Math.max(0, -e)) - shift(m, Math.max(0, e)) * C;
    return [C > 0n ? d : -d, 16 + Math.max(0, -e) + bitLength(m) + Math.max(0, e)];
  }));
}

// ------------------------------------------------------------------ asin, acos, atan, atan2
/** the angle of the point (x, y) for x, y >= 0 given as pairs, not both 0 */
function angle(y, x) {
  if (!SIN) setup();
  if (y[0] > x[0]) return add(HALF_PI, neg(angle(x, y)));
  // a first guess g, then the angle between the directions g and (x, y), which is tiny
  const g = Math.atan(y[0] / x[0]), [s, c] = sinCos([g, 0]);
  const d = add(mul(y, c), neg(mul(x, s)));
  return twoSum(g, (d[0] + d[1]) / (x[0] * c[0] + y[0] * s[0]));
}
export function atan2(y, x) {
  if (x !== x || y !== y) return NaN;
  const left = x < 0 || Object.is(x, -0), sign = y < 0 || Object.is(y, -0) ? -1 : 1;
  let ax = Math.abs(x), ay = Math.abs(y);
  if (ax === Infinity || ay === Infinity) { ax = ax === Infinity ? 1 : 0; ay = ay === Infinity ? 1 : 0; }
  if (ay === 0) return sign * (left ? Math.PI : 0);
  if (!left && ay / ax < 2 ** -1000) return sign * (ay / ax);
  // scale both so that the larger one is near 1
  const k = 2 ** -Math.max(-1000, Math.min(1000, Math.floor(Math.log2(Math.max(ax, ay)))));
  const a = angle([ay * k, 0], [ax * k, 0]);
  const [h, l] = left ? add([2 * HALF_PI[0], 2 * HALF_PI[1]], neg(a)) : a;
  return sign * round(h, l, 2 ** -68, (m, e) => {
    // the angle is > t if and only if y cos t - x sin t > 0
    const [my, ey] = toRat(ay), [mx, ex] = toRat(left ? -ax : ax), low = Math.min(ex, ey);
    const Y = shift(my, ey - low), X = shift(mx, ex - low);
    return exactSign((bits) => {
      const [S, C] = sinCosBig(m, e, bits);
      return [Y * C - X * S, 16 + Math.max(bitLength(X), bitLength(Y))];
    }, 256 - Math.min(0, e));
  });
}
export function atan(x) {
  if (Math.abs(x) < 2 ** -27) return x;
  return atan2(x, 1);
}
/** sqrt(1 - x * x) as a pair */
const coside = (x) => sqrt(mul(twoSum(1, -x), twoSum(1, x)));
export function asin(x) {
  const ax = Math.abs(x);
  if (!(ax <= 1)) return NaN;
  if (ax < 2 ** -27) return x;
  if (ax === 1) return x * (Math.PI / 2);
  const [h, l] = angle([ax, 0], coside(ax));
  const r = round(h, l, 2 ** -68, (m, e) => exactSign((bits) => {
    const [mx, ex] = toRat(ax);
    return [shift(mx, ex + bits) - sinCosBig(m, e, bits)[0], 16];
  }));
  return x < 0 ? -r : r;
}
export function acos(x) {
  if (!(Math.abs(x) <= 1)) return NaN;
  if (x === 1) return 0;
  if (x === -1) return Math.PI;
  if (Math.abs(x) < 2 ** -60) return Math.PI / 2;
  const a = angle(coside(x), [Math.abs(x), 0]);
  const [h, l] = x < 0 ? add([2 * HALF_PI[0], 2 * HALF_PI[1]], neg(a)) : a;
  return round(h, l, 2 ** -68, (m, e) => exactSign((bits) => {
    const [mx, ex] = toRat(x);
    return [sinCosBig(m, e, bits)[1] - shift(mx, ex + bits), 16];
  }));
}

// ------------------------------------------------------------------ cube root
export function cbrt(x) {
  if (x === 0 || x - x !== 0) return x;
  // x = m * 2**(3k) with 1 <= m < 8 or so
  let m = Math.abs(x), k = 0;
  if (m < 2 ** -1000) { m *= 2 ** 90; k = -30; }
  const j = Math.floor(Math.log2(m) / 3);
  m *= 2 ** (-3 * j); k += j;
  const g = Math.cbrt(m), d = add([m, 0], neg(mul(twoProd(g, g), [g, 0])));
  const [h, l] = twoSum(g, (d[0] + d[1]) / (3 * g * g));
  const r = round(h, l, 2 ** -90, (t, e) => {
    const [mm, em] = toRat(m), low = Math.min(em, 3 * e);
    return shift(mm, em - low) > shift(t * t * t, 3 * e - low);
  }) * 2 ** k;
  return x < 0 ? -r : r;
}
