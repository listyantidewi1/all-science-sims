// minipy — log10, expm1, log1p, sinh, cosh, tanh, asinh, acosh, atanh, erf and erfc: a JavaScript port of fdlibm 5.3
// (https://www.netlib.org/fdlibm/: e_log10.c, s_expm1.c, s_log1p.c, e_sinh.c, e_cosh.c, s_tanh.c, s_asinh.c,
// e_acosh.c, e_atanh.c, s_erf.c). exp and log come from arm-math.js. The original notice:
//
// ====================================================
// Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
//
// Developed at SunSoft, a Sun Microsystems, Inc. business.
// Permission to use, copy, modify, and distribute this
// software is freely granted, provided that this notice
// is preserved.
// ====================================================
//
// and the notice of s_expm1.c:
//
// ====================================================
// Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
//
// Permission to use, copy, modify, and distribute this
// software is freely granted, provided that this notice
// is preserved.
// ====================================================
import { exp, log } from './arm-math.js';
import { fma, hiWord, loWord, fromWords } from './fma.js';

const LN2 = 6.93147180559945286227e-01, LN2_HI = 6.93147180369123816490e-01, LN2_LO = 1.90821492927058770002e-10;
const isNegative = (x) => x < 0 || Object.is(x, -0);
/** x * 2**k through the exponent field (x and the result normal) */
const addExponent = (x, k) => fromWords((hiWord(x) + (k << 20)) >>> 0, loWord(x));

const IVLN10 = 4.34294481903251816668e-01, LOG10_2HI = 3.01029995663611771306e-01, LOG10_2LO = 3.69423907715893078616e-13;
export function log10(x) {
  if (!(x > 0 && x < Infinity)) return x === 0 ? -Infinity : x > 0 ? x : NaN;
  let k = 0;
  if (x < 2 ** -1022) { k = -54; x *= 2 ** 54; }
  const hx = hiWord(x);
  k += (hx >>> 20) - 1023;
  const i = k < 0 ? 1 : 0, y = k + i;
  const z = y * LOG10_2LO + IVLN10 * log(fromWords((hx & 0x000fffff) | ((0x3ff - i) << 20), loWord(x)));
  return z + y * LOG10_2HI;
}

const Q1 = -3.33333333333331316428e-02, Q2 = 1.58730158725481460165e-03, Q3 = -7.93650757867487942473e-05;
const Q4 = 4.00821782732936239552e-06, Q5 = -2.01099218183624371326e-07;
/** fused multiply-adds as a C compiler for a CPU with FMA contracts them */
export function expm1(x) {
  const neg = isNegative(x), hx = hiWord(x) & 0x7fffffff;
  if (hx >= 0x4043687a) {                                // |x| >= 56 ln2
    if (x !== x) return x;
    if (x > 7.09782712893383973096e+02) return Infinity;
    if (neg) return -1;
  }
  let k = 0, c = 0;
  if (hx > 0x3fd62e42) {                                 // |x| > 0.5 ln2: x = k ln2 + r
    let hi, lo;
    if (hx < 0x3ff0a2b2) {
      k = neg ? -1 : 1; hi = x - k * LN2_HI; lo = k * LN2_LO;
    } else {
      k = Math.trunc(fma(1.44269504088896338700e+00, x, neg ? -0.5 : 0.5));
      hi = fma(-k, LN2_HI, x); lo = k * LN2_LO;
    }
    x = hi - lo;
    c = hi - x - lo;
  } else if (hx < 0x3c900000) return x;                  // |x| < 2**-54
  const hfx = 0.5 * x, hxs = x * hfx;
  const r1 = fma(hxs, fma(hxs, fma(hxs, fma(hxs, fma(hxs, Q5, Q4), Q3), Q2), Q1), 1);
  let t = fma(-r1, hfx, 3);
  let e = hxs * ((r1 - t) / fma(-x, t, 6));
  if (k === 0) return x - fma(x, e, -hxs);
  e = fma(x, e - c, -c) - hxs;
  if (k === -1) return fma(0.5, x - e, -0.5);
  if (k === 1) return x < -0.25 ? -2 * (e - (x + 0.5)) : fma(2, x - e, 1);
  if (k <= -2 || k > 56) {
    const y = 1 - (e - x);
    return (k === 1024 ? y * 2 * 2 ** 1023 : addExponent(y, k)) - 1;
  }
  t = 2 ** -k;
  return addExponent(k < 20 ? 1 - t - (e - x) : x - (e + t) + 1, k);
}

const LP1 = 6.666666666666735130e-01, LP2 = 3.999999999940941908e-01, LP3 = 2.857142874366239149e-01, LP4 = 2.222219843214978396e-01;
const LP5 = 1.818357216161805012e-01, LP6 = 1.531383769920937332e-01, LP7 = 1.479819860511658591e-01;
export function log1p(x) {
  if (!(x > -1 && x < Infinity)) return x === -1 ? -Infinity : x > 0 ? x : NaN;
  const hx = hiWord(x) | 0, ax = hx & 0x7fffffff;
  let k = 1, f = 0, hu = 1, c = 0;
  if (hx < 0x3fda827a) {                                 // x < 0.41422
    if (ax < 0x3e200000) return ax < 0x3c900000 ? x : x - x * x * 0.5;   // |x| < 2**-29
    if (hx > 0 || hx <= (0xbfd2bec3 | 0)) { k = 0; f = x; }              // -0.2929 < x
  }
  if (k !== 0) {
    let u = x;
    if (hx < 0x43400000) u = 1 + x;
    hu = hiWord(u);
    k = (hu >> 20) - 1023;
    if (hx < 0x43400000) c = (k > 0 ? 1 - (u - x) : x - (u - 1)) / u;    // correction term
    const lu = loWord(u);
    hu &= 0x000fffff;
    if (hu < 0x6a09e) u = fromWords(hu | 0x3ff00000, lu);
    else { k += 1; u = fromWords(hu | 0x3fe00000, lu); hu = (0x00100000 - hu) >> 2; }
    f = u - 1;
  }
  const hfsq = 0.5 * f * f;
  if (hu === 0) {                                        // |f| < 2**-20
    if (f === 0) return k === 0 ? 0 : k * LN2_HI + (c + k * LN2_LO);
    const R = hfsq * (1 - 0.66666666666666666 * f);
    return k === 0 ? f - R : k * LN2_HI - (R - (k * LN2_LO + c) - f);
  }
  const s = f / (2 + f), z = s * s;
  const R = z * (LP1 + z * (LP2 + z * (LP3 + z * (LP4 + z * (LP5 + z * (LP6 + z * LP7))))));
  if (k === 0) return f - (hfsq - s * (hfsq + R));
  return k * LN2_HI - (hfsq - (s * (hfsq + R) + (k * LN2_LO + c)) - f);
}

// ------------------------------------------------------------------ hyperbolic functions and their inverses
export function sinh(x) {
  if (x - x !== 0) return x;
  const ax = Math.abs(x), h = x < 0 ? -0.5 : 0.5;
  if (ax < 22) {
    if (ax < 2 ** -28) return x;
    const t = expm1(ax);
    return ax < 1 ? h * (2 * t - t * t / (t + 1)) : h * (t + t / (t + 1));
  }
  if (hiWord(ax) < 0x40862e42) return h * exp(ax);
  const w = exp(0.5 * ax);
  return h * w * w;
}
export function cosh(x) {
  if (x - x !== 0) return x * x;
  const ax = Math.abs(x), ix = hiWord(ax);
  if (ix < 0x3fd62e43) {                                 // |x| < 0.5 ln2
    const t = expm1(ax), w = 1 + t;
    return ix < 0x3c800000 ? w : 1 + t * t / (w + w);
  }
  if (ax < 22) { const t = exp(ax); return 0.5 * t + 0.5 / t; }
  if (ix < 0x40862e42) return 0.5 * exp(ax);
  const w = exp(0.5 * ax);
  return 0.5 * w * w;
}
export function tanh(x) {
  if (x !== x) return x;
  const ax = Math.abs(x);
  let z = 1;
  if (ax < 22) {
    if (ax < 2 ** -55) return x * (1 + x);
    if (ax >= 1) z = 1 - 2 / (expm1(2 * ax) + 2);
    else { const t = expm1(-2 * ax); z = -t / (t + 2); }
  }
  return x < 0 ? -z : z;
}
export function asinh(x) {
  const ax = Math.abs(x), ix = hiWord(ax);
  if (x - x !== 0 || ix < 0x3e300000) return x;          // inf, nan, |x| < 2**-28
  let w;
  if (ix > 0x41b00000) w = log(ax) + LN2;
  else if (ix > 0x40000000) w = log(2 * ax + 1 / (Math.sqrt(x * x + 1) + ax));
  else { const t = x * x; w = log1p(ax + t / (1 + Math.sqrt(1 + t))); }
  return x < 0 ? -w : w;
}
export function acosh(x) {
  if (!(x >= 1)) return NaN;
  if (x === 1) return 0;
  if (x >= 2 ** 28) return x === Infinity ? x : log(x) + LN2;
  if (hiWord(x) > 0x40000000) return log(2 * x - 1 / (x + Math.sqrt(x * x - 1)));
  const t = x - 1;
  return log1p(t + Math.sqrt(2 * t + t * t));
}
export function atanh(x) {
  const ax = Math.abs(x);
  if (!(ax <= 1)) return NaN;
  if (ax === 1) return x / 0;
  if (ax < 2 ** -28) return x;
  const d = ax + ax, t = 0.5 * log1p(ax < 0.5 ? d + d * ax / (1 - ax) : d / (1 - ax));
  return x < 0 ? -t : t;
}

// ------------------------------------------------------------------ error function
const ERX = 8.45062911510467529297e-01, EFX = 1.28379167095512586316e-01, EFX8 = 1.02703333676410069053e+00;
// numerators and denominators, lowest power first: |x| < 0.84375, < 1.25, < 1 / 0.35, < 28
const PP = [1.28379167095512558561e-01, -3.25042107247001499370e-01, -2.84817495755985104766e-02, -5.77027029648944159157e-03,
  -2.37630166566501626084e-05];
const QQ = [1, 3.97917223959155352819e-01, 6.50222499887672944485e-02, 5.08130628187576562776e-03, 1.32494738004321644526e-04,
  -3.96022827877536812320e-06];
const PA = [-2.36211856075265944077e-03, 4.14856118683748331666e-01, -3.72207876035701323847e-01, 3.18346619901161753674e-01,
  -1.10894694282396677476e-01, 3.54783043256182359371e-02, -2.16637559486879084300e-03];
const QA = [1, 1.06420880400844228286e-01, 5.40397917702171048937e-01, 7.18286544141962662868e-02, 1.26171219808761642112e-01,
  1.36370839120290507362e-02, 1.19844998467991074170e-02];
const RA = [-9.86494403484714822705e-03, -6.93858572707181764372e-01, -1.05586262253232909814e+01, -6.23753324503260060396e+01,
  -1.62396669462573470355e+02, -1.84605092906711035994e+02, -8.12874355063065934246e+01, -9.81432934416914548592e+00];
const SA = [1, 1.96512716674392571292e+01, 1.37657754143519042600e+02, 4.34565877475229228821e+02, 6.45387271733267880336e+02,
  4.29008140027567833386e+02, 1.08635005541779435134e+02, 6.57024977031928170135e+00, -6.04244152148580987438e-02];
const RB = [-9.86494292470009928597e-03, -7.99283237680523006574e-01, -1.77579549177547519889e+01, -1.60636384855821916062e+02,
  -6.37566443368389627722e+02, -1.02509513161107724954e+03, -4.83519191608651397019e+02];
const SB = [1, 3.03380607434824582924e+01, 3.25792512996573918826e+02, 1.53672958608443695994e+03, 3.19985821950859553908e+03,
  2.55305040643316442583e+03, 4.74528541206955367215e+02, -2.24409524465858183362e+01];
/** c[0] + z * (c[1] + z * (c[2] + ...)) */
function poly(c, z) {
  let r = c[c.length - 1];
  for (let i = c.length - 2; i >= 0; i--) r = c[i] + z * r;
  return r;
}
const erfNearOne = (ax) => poly(PA, ax - 1) / poly(QA, ax - 1);
/** x * erfc(x) for 1.25 <= x < 28 */
function erfcTail(x, far) {
  const s = 1 / (x * x), RS = far ? poly(RB, s) / poly(SB, s) : poly(RA, s) / poly(SA, s);
  const z = fromWords(hiWord(x), 0);
  return exp(-z * z - 0.5625) * exp((z - x) * (z + x) + RS);
}
export function erf(x) {
  if (x !== x) return x;
  const ax = Math.abs(x), sign = x < 0 ? -1 : 1;
  if (ax < 0.84375) {
    if (ax < 2 ** -28) return ax < 2 ** -1015 ? 0.125 * (8 * x + EFX8 * x) : x + EFX * x;
    const z = x * x;
    return x + x * (poly(PP, z) / poly(QQ, z));
  }
  if (ax < 1.25) return sign * (ERX + erfNearOne(ax));
  if (ax >= 6) return sign;
  return sign * (1 - erfcTail(ax, hiWord(ax) >= 0x4006db6e) / ax);
}
export function erfc(x) {
  if (x !== x) return x;
  const ax = Math.abs(x);
  if (ax < 0.84375) {
    if (ax < 2 ** -56) return 1 - x;
    const z = x * x, y = poly(PP, z) / poly(QQ, z);
    return x < 0.25 ? 1 - (x + x * y) : 0.5 - (x * y + (x - 0.5));
  }
  if (ax < 1.25) return x > 0 ? 1 - ERX - erfNearOne(ax) : 1 + (ERX + erfNearOne(ax));
  if (ax >= 28 || x <= -6) return x > 0 ? 0 : 2;
  const r = erfcTail(ax, hiWord(ax) >= 0x4006db6d) / ax;
  return x > 0 ? r : 2 - r;
}
