// minipy — exp, exp2, log, log2 and pow: a JavaScript port of Arm's Optimized Routines (exp.c, exp2.c, log.c, log2.c
// and pow.c as distributed in musl 1.2.5), with the data tables in arm-math-tables.js.
//
// Copyright (c) 2018, Arm Limited. SPDX-License-Identifier: MIT (text in THIRD-PARTY-NOTICES.md)
//
// These are the algorithms python3 uses on Linux. All but exp2 use fused multiply-adds wherever a C compiler for a
// CPU with FMA instructions contracts a * b + c, because that decides the last bit of some results.
import { TABLES } from './arm-math-tables.js';
import { fma, hiWord, loWord, fromWords } from './fma.js';

const cache = {};
/** a table as doubles (f) and as 32-bit words, low word first (u) */
function table(name) {
  if (!cache[name]) {
    const bytes = Uint8Array.from(atob(TABLES[name]), (c) => c.charCodeAt(0));
    const view = new DataView(bytes.buffer);
    const f = new Float64Array(bytes.length / 8), u = new Uint32Array(bytes.length / 4);
    for (let i = 0; i < f.length; i++) f[i] = view.getFloat64(8 * i, true);
    for (let i = 0; i < u.length; i++) u[i] = view.getUint32(4 * i, true);
    cache[name] = { f, u };
  }
  return cache[name];
}

// ------------------------------------------------------------------ exp, exp2 and the exponential part of pow
// struct exp_data: invln2N, shift, negln2hiN, negln2loN, poly[4], exp2_shift, exp2_poly[5], tab[2 * 128]
const EXP_TAB = 14, N = 128;
const plain = (a, b, c) => a * b + c;

/** scale * (1 + tmp) where scale = [sh, sl] has an exponent out of range (specialcase() in exp.c, exp2.c, pow.c) */
function specialCase(tmp, sh, sl, k, madd, drop) {
  if (k >= 0) {
    const scale = fromWords((sh - (drop << 20)) >>> 0, sl);
    return 2 ** drop * madd(scale, tmp, scale);
  }
  const scale = fromWords((sh + (1022 << 20)) >>> 0, sl);
  const st = scale * tmp;   // used in two basic blocks, so compilers do not contract it
  let y = scale + st;
  if (Math.abs(y) < 1) {   // round once, to the precision of the subnormal result
    const one = y < 0 ? -1 : 1;
    let lo = scale - y + st;
    const hi = one + y;
    lo = one - hi + y + lo;
    y = (hi + lo) - one;
    if (y === 0) y = scale < 0 ? -0 : 0;
  }
  return 2 ** -1022 * y;
}

/** (negative ? -1 : 1) * exp(x + xtail) */
function expInline(x, xtail, negative) {
  const top = (hiWord(x) >>> 20) & 0x7ff;
  let special = false;
  if (top < 0x3c9) { const one = 1 + x; return negative ? -one : one; }   // |x| < 2**-54
  if (top >= 0x408) {                                                      // |x| >= 512
    if (top >= 0x409) {                                                    // |x| >= 1024, inf or nan
      if (x !== x) return x;
      if (x < 0) return negative ? -0 : 0;
      return negative ? -Infinity : Infinity;
    }
    special = true;
  }
  const { f: D, u: W } = table('exp');
  const shifted = fma(D[0], x, D[1]);
  const ki = loWord(shifted) | 0;
  const kd = shifted - D[1];
  let r = fma(kd, D[3], fma(kd, D[2], x));
  if (xtail !== 0) r += xtail;
  const i = EXP_TAB + 2 * (ki & (N - 1));
  const sh = (W[2 * i + 3] + ((ki + (negative ? 0x800 * N : 0)) << 13)) >>> 0, sl = W[2 * i + 2];
  const r2 = r * r;
  const tmp = fma(r2 * r2, fma(r, D[7], D[6]), fma(r2, fma(r, D[5], D[4]), D[i] + r));
  if (special) return specialCase(tmp, sh, sl, ki, fma, 1009);
  const scale = fromWords(sh, sl);
  return fma(scale, tmp, scale);
}
export function exp(x) { return expInline(x, 0, false); }

export function exp2(x) {
  const top = (hiWord(x) >>> 20) & 0x7ff;
  if (top < 0x3c9) return 1 + x;
  if (top >= 0x409) {
    if (x !== x) return x;
    if (x > 0) return Infinity;
    if (x <= -1075) return 0;
  }
  const { f: D, u: W } = table('exp');
  const shifted = x + D[8];
  const ki = loWord(shifted) | 0;
  const r = x - (shifted - D[8]);
  const i = EXP_TAB + 2 * (ki & (N - 1));
  const sh = (W[2 * i + 3] + (ki << 13)) >>> 0, sl = W[2 * i + 2];
  const r2 = r * r;
  const tmp = D[i] + r * D[9] + r2 * (D[10] + r * D[11]) + r2 * r2 * (D[12] + r * D[13]);
  if (Math.abs(x) > 928) return specialCase(tmp, sh, sl, ki, plain, 1);
  const scale = fromWords(sh, sl);
  return scale + scale * tmp;
}

// ------------------------------------------------------------------ log, log2
/** x = 2**k * z with z in [off, 2 * off): sets SPLIT_Z and SPLIT_I (table index), returns k */
let SPLIT_Z = 0, SPLIT_I = 0;
function split(x, offHigh, bits) {
  let hx = hiWord(x), lx = loWord(x), k = 0;
  if (hx < 0x00100000) { const y = x * 2 ** 52; hx = hiWord(y); lx = loWord(y); k = -52; }   // subnormal
  const tmp = (hx - offHigh) | 0;
  SPLIT_I = (tmp >>> (20 - bits)) & ((1 << bits) - 1);
  SPLIT_Z = fromWords((hx - (tmp & 0xfff00000)) >>> 0, lx);
  return k + (tmp >> 20);
}
/** log(0), log(negative), log(inf), log(nan) */
const logSpecial = (x) => (x === 0 ? -Infinity : x > 0 ? x : NaN);

const LOG_LO = 1 - 2 ** -4, LOG_HI = 1 + 0x109 / 0x1000;         // 1 - 0x1p-4, 1 + 0x1.09p-4
export function log(x) {
  if (!(x > 0 && x < Infinity)) return logSpecial(x);
  const D = table('log').f;                                       // ln2hi, ln2lo, poly[5], poly1[11], {invc, logc}[128]
  if (x >= LOG_LO && x < LOG_HI) {
    if (x === 1) return 0;
    const B = 7, r = x - 1, r2 = r * r, r3 = r * r2;
    const p3 = fma(r3, D[B + 10], fma(r2, D[B + 9], fma(r, D[B + 8], D[B + 7])));
    const p2 = fma(r3, p3, fma(r2, D[B + 6], fma(r, D[B + 5], D[B + 4])));
    const p1 = fma(r3, p2, fma(r2, D[B + 3], fma(r, D[B + 2], D[B + 1])));
    const w = r * 2 ** 27, rhi = r + w - w, rlo = r - rhi;
    const h = rhi * rhi * D[B], hi = r + h;
    const lo = fma(D[B] * rlo, rhi + r, r - hi + h);
    return fma(r3, p1, lo) + hi;
  }
  const kd = split(x, 0x3fe60000, 7), z = SPLIT_Z, i = 18 + 2 * SPLIT_I;
  const r = fma(z, D[i], -1);
  const w = fma(kd, D[0], D[i + 1]), hi = w + r, lo = fma(kd, D[1], w - hi + r);
  const r2 = r * r;
  return fma(r * r2, fma(r2, fma(r, D[6], D[5]), fma(r, D[4], D[3])), fma(r2, D[2], lo)) + hi;
}

const LOG2_LO = 1 - 0x15b51 / 2 ** 21, LOG2_HI = 1 + 0x16ab2 / 2 ** 21;   // 1 - 0x1.5b51p-5, 1 + 0x1.6ab2p-5
export function log2(x) {
  if (!(x > 0 && x < Infinity)) return logSpecial(x);
  const D = table('log2').f;                                      // invln2hi, invln2lo, poly[6], poly1[10], {invc, logc}[64]
  if (x >= LOG2_LO && x < LOG2_HI) {
    if (x === 1) return 0;
    const B = 8, r = x - 1, hi = r * D[0], lo0 = fma(r, D[1], fma(r, D[0], -hi));
    const r2 = r * r, r4 = r2 * r2, p = fma(r, D[B + 1], D[B]);
    const y = fma(r2, p, hi);
    const lo1 = lo0 + fma(r2, p, hi - y);
    const q2 = fma(r2, fma(r, D[B + 9], D[B + 8]), fma(r, D[B + 7], D[B + 6]));
    const q1 = fma(r4, q2, fma(r2, fma(r, D[B + 5], D[B + 4]), fma(r, D[B + 3], D[B + 2])));
    return y + fma(r4, q1, lo1);
  }
  const kd = split(x, 0x3fe60000, 6), z = SPLIT_Z, i = 18 + 2 * SPLIT_I;
  const r = fma(z, D[i], -1), t1 = r * D[0], t2 = fma(r, D[1], fma(r, D[0], -t1));
  const t3 = kd + D[i + 1], hi = t3 + t1, lo = t3 - hi + t1 + t2;
  const r2 = r * r, r4 = r2 * r2;
  const p = fma(r4, fma(r, D[7], D[6]), fma(r2, fma(r, D[5], D[4]), fma(r, D[3], D[2])));
  return fma(r2, p, lo) + hi;
}

// ------------------------------------------------------------------ pow
/** 0: y is not an integer, 1: odd integer, 2: even integer (y finite, not 0) */
function checkInt(y) {
  if (y !== Math.floor(y)) return 0;
  return Math.abs(y) < 2 ** 53 && Math.abs(y) % 2 === 1 ? 1 : 2;
}
export function pow(x, y) {
  if (y === 0 || x === 1) return 1;
  if (x !== x || y !== y) return NaN;
  if (y === Infinity || y === -Infinity) return x === -1 ? 1 : (Math.abs(x) < 1) === (y > 0) ? 0 : Infinity;
  const odd = checkInt(y) === 1;
  if (x === 0 || x === Infinity || x === -Infinity) {
    const x2 = odd ? x : Math.abs(x);
    return y < 0 ? 1 / x2 : x2;
  }
  let negative = false;
  if (x < 0) {
    if (checkInt(y) === 0) return NaN;
    negative = odd;
    x = -x;
  }
  const topy = (hiWord(y) >>> 20) & 0x7ff;
  if (topy < 0x3be) return x > 1 ? 1 + y : 1 - y;                 // |y| < 2**-65 (x = -1 is not possible here)
  if (topy >= 0x43e) return x === 1 ? 1 : (x > 1) === (y > 0) ? Infinity : 0;   // |y| >= 2**63

  // log(x) = hi + lo, with about 15 bits more than a double
  const D = table('pow').f;                                       // ln2hi, ln2lo, poly[7], {invc, pad, logc, logctail}[128]
  const kd = splitPow(x), z = SPLIT_Z, i = 9 + 4 * SPLIT_I;
  const r = fma(z, D[i], -1);
  const t1 = fma(kd, D[0], D[i + 2]), t2 = t1 + r, lo1 = fma(kd, D[1], D[i + 3]), lo2 = t1 - t2 + r;
  const ar = D[2] * r, ar2 = r * ar, ar3 = r * ar2;
  const h = t2 + ar2, lo3 = fma(ar, r, -ar2), lo4 = t2 - h + ar2;
  const p = fma(ar2, fma(ar2, fma(r, D[8], D[7]), fma(r, D[6], D[5])), fma(r, D[4], D[3]));
  const l = fma(ar3, p, lo1 + lo2 + lo3 + lo4);
  const hi = h + l, lo = h - hi + l;

  const ehi = y * hi;
  return expInline(ehi, fma(y, lo, fma(y, hi, -ehi)), negative);
}
/** split() for pow's interval, whose lower end 0x3fe6955500000000 is not on a table step */
function splitPow(x) { return split(x, 0x3fe69555, 7); }
