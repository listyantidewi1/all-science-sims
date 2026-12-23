// minipy — the math functions CPython takes from the C library, gathered in one place, plus gamma and lgamma, which are
// CPython's own code. Each part keeps its license in its own file: arm-math.js (Arm, MIT), fdlibm.js (Sun), trig.js and
// fma.js (original work); gamma and lgamma below are ported from CPython (PSF-2.0). See THIRD-PARTY-NOTICES.md.
import { exp, exp2, log, log2, pow } from './arm-math.js';
import { sin, cos } from './trig.js';

export { exp, exp2, log, log2, pow };
export { log10, expm1, log1p, sinh, cosh, tanh, asinh, acosh, atanh, erf, erfc } from './fdlibm.js';
export { sin, cos, tan, asin, acos, atan, atan2, cbrt } from './trig.js';

// ------------------------------------------------------------------ gamma / lgamma (CPython 3.13 Modules/mathmodule.c)
// These return { v, errno } with errno 'EDOM' | 'ERANGE' | null like the C code (math_1a turns them into exceptions).
const M_PI = 3.141592653589793238462643383279502884197, LOGPI = 1.144729885849400174143427351353058711647;
const LANCZOS_G = 6.024680040776729583740234375, LANCZOS_G_MINUS_HALF = 5.524680040776729583740234375;
const LANCZOS_NUM = [23531376880.410759688572007674451636754734846804940, 42919803642.649098768957899047001988850926355848959,
  35711959237.355668049440185451547166705960488635843, 17921034426.037209699919755754458931112671403265390,
  6039542586.3520280050642916443072979210699388420708, 1439720407.3117216736632230727949123939715485786772,
  248874557.86205415651146038641322942321632125127801, 31426415.585400194380614231628318205362874684987640,
  2876370.6289353724412254090516208496135991145378768, 186056.26539522349504029498971604569928220784236328,
  8071.6720023658162106380029022722506138218516325024, 210.82427775157934587250973392071336271166969580291,
  2.5066282746310002701649081771338373386264310793408];
const LANCZOS_DEN = [0.0, 39916800.0, 120543840.0, 150917976.0, 105258076.0, 45995730.0, 13339535.0, 2637558.0, 357423.0, 32670.0, 1925.0, 66.0, 1.0];
const GAMMA_INTEGRAL = [1.0, 1.0, 2.0, 6.0, 24.0, 120.0, 720.0, 5040.0, 40320.0, 362880.0, 3628800.0, 39916800.0, 479001600.0,
  6227020800.0, 87178291200.0, 1307674368000.0, 20922789888000.0, 355687428096000.0, 6402373705728000.0,
  121645100408832000.0, 2432902008176640000.0, 51090942171709440000.0, 1124000727777607680000.0];
function lanczosSum(x) {
  let num = 0.0, den = 0.0;
  if (x < 5.0) {
    for (let i = 13; --i >= 0;) { num = num * x + LANCZOS_NUM[i]; den = den * x + LANCZOS_DEN[i]; }
  } else {
    for (let i = 0; i < 13; i++) { num = num / x + LANCZOS_NUM[i]; den = den / x + LANCZOS_DEN[i]; }
  }
  return num / den;
}
function sinpi(x) {
  const y = Math.abs(x) % 2.0;
  const n = Math.round(2.0 * y);
  let r;
  switch (n) {
    case 0: r = sin(M_PI * y); break;
    case 1: r = cos(M_PI * (y - 0.5)); break;
    case 2: r = sin(M_PI * (1.0 - y)); break;
    case 3: r = -cos(M_PI * (y - 1.5)); break;
    default: r = sin(M_PI * (y - 2.0)); break;
  }
  return (x < 0 || Object.is(x, -0) ? -1 : 1) * r;
}
export function tgamma(x) {
  if (!isFinite(x)) { if (x !== x || x > 0) return { v: x, errno: null }; return { v: NaN, errno: 'EDOM' }; }
  if (x === 0) return { v: Object.is(x, -0) ? -Infinity : Infinity, errno: 'EDOM' };
  if (x === Math.floor(x)) {
    if (x < 0) return { v: NaN, errno: 'EDOM' };
    if (x <= 23) return { v: GAMMA_INTEGRAL[x - 1], errno: null };
  }
  const absx = Math.abs(x);
  if (absx < 1e-20) { const r = 1.0 / x; return { v: r, errno: isFinite(r) ? null : 'ERANGE' }; }
  if (absx > 200.0) {
    if (x < 0.0) return { v: 0.0 / sinpi(x), errno: null };
    return { v: Infinity, errno: 'ERANGE' };
  }
  const y = absx + LANCZOS_G_MINUS_HALF;
  let z;
  if (absx > LANCZOS_G_MINUS_HALF) { const q = y - absx; z = q - LANCZOS_G_MINUS_HALF; } else { const q = y - LANCZOS_G_MINUS_HALF; z = q - absx; }
  z = z * LANCZOS_G / y;
  let r;
  if (x < 0.0) {
    r = -M_PI / sinpi(absx) / absx * exp(y) / lanczosSum(absx);
    r -= z * r;
    if (absx < 140.0) r /= pow(y, absx - 0.5);
    else { const sp = pow(y, absx / 2.0 - 0.25); r /= sp; r /= sp; }
  } else {
    r = lanczosSum(absx) / exp(y);
    r += z * r;
    if (absx < 140.0) r *= pow(y, absx - 0.5);
    else { const sp = pow(y, absx / 2.0 - 0.25); r *= sp; r *= sp; }
  }
  return { v: r, errno: isFinite(r) ? null : 'ERANGE' };
}
export function lgamma(x) {
  if (!isFinite(x)) return { v: x !== x ? x : Infinity, errno: null };
  if (x === Math.floor(x) && x <= 2.0) {
    if (x <= 0.0) return { v: Infinity, errno: 'EDOM' };
    return { v: 0.0, errno: null };
  }
  const absx = Math.abs(x);
  if (absx < 1e-20) return { v: -log(absx), errno: null };
  let r = log(lanczosSum(absx)) - LANCZOS_G;
  r += (absx - 0.5) * (log(absx + LANCZOS_G - 0.5) - 1);
  if (x < 0.0) r = LOGPI - log(Math.abs(sinpi(absx))) - log(absx) - r;
  return { v: r, errno: isFinite(r) ? null : 'ERANGE' };
}
