// minipy — access to the bits of a double, and an exact fused multiply-add.

const F = new Float64Array(1), U = new Uint32Array(F.buffer);
const LITTLE_ENDIAN = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
const HI = LITTLE_ENDIAN ? 1 : 0, LO = LITTLE_ENDIAN ? 0 : 1;
/** upper / lower 32 bits of x (unsigned) */
export const hiWord = (x) => { F[0] = x; return U[HI]; };
export const loWord = (x) => { F[0] = x; return U[LO]; };
export const fromWords = (h, l) => { U[HI] = h; U[LO] = l; return F[0]; };

const SPLIT = 134217729;
/** round-to-odd of x + y */
function addOdd(x, y) {
  const s = x + y, bb = s - x, e = (x - (s - bb)) + (y - bb);
  if (e === 0) return s;
  F[0] = s;
  if (U[LO] & 1) return s;
  if ((e > 0) === (s > 0)) { if (++U[LO] === 0) U[HI]++; } else if (U[LO]-- === 0) U[HI]--;
  return F[0];
}
/**
 * fma(a, b, c) = a*b + c with a single rounding (Boldo & Melquiond, "Emulation of FMA and correctly rounded sums:
 * proved algorithms using rounding to odd"); exact BigInt fallback near the ends of the exponent range.
 */
export function fma(a, b, c) {
  const p = a * b;
  if (p === 0 || p - p !== 0 || c - c !== 0) return p + c;
  const ap = Math.abs(p);
  if (ap < 1e-280 || ap > 1e290 || Math.abs(a) > 1e290 || Math.abs(b) > 1e290) return fmaBig(a, b, c);
  let t = SPLIT * a; const ah = t - (t - a), al = a - ah;
  t = SPLIT * b; const bh = t - (t - b), bl = b - bh;
  const pl = ((ah * bh - p) + ah * bl + al * bh) + al * bl;
  const th = c + p, bb = th - c, tl = (c - (th - bb)) + (p - bb);
  if (th !== 0 && Math.abs(th) < 1e-280) return fmaBig(a, b, c);
  return th + addOdd(tl, pl);
}
/** x as [m, e] with x = m * 2**e exactly (m: signed BigInt) */
export function toRat(x) {
  F[0] = x;
  const h = U[HI], l = U[LO];
  let ex = (h >>> 20) & 0x7ff;
  let m = (BigInt(h & 0xfffff) << 32n) | BigInt(l);
  if (ex === 0) ex = 1; else m |= 1n << 52n;
  return [h >>> 31 ? -m : m, ex - 1075];
}
/** the same with BigInt arithmetic, for any exponents */
export function fmaBig(a, b, c) {
  if (c === 0) return a * b;
  const [ma, ea] = toRat(a), [mb, eb] = toRat(b), [mc, ec] = toRat(c);
  const ep = ea + eb, e = Math.min(ep, ec);
  const sum = ((ma * mb) << BigInt(ep - e)) + (mc << BigInt(ec - e));
  if (sum === 0n) return 0;
  let m = sum < 0n ? -sum : sum, ex = e;
  const len = m.toString(2).length;
  const shift = Math.max(len - 53, -1074 - ex);
  if (shift > 0) {
    const sh = BigInt(shift);
    let q = m >> sh;
    const rem = m - (q << sh), half = 1n << (sh - 1n);
    if (rem > half || (rem === half && (q & 1n))) q++;
    m = q; ex += shift;
  }
  let r = Number(m);
  while (ex > 900) { r *= 2 ** 900; ex -= 900; }
  while (ex < -900) { r *= 2 ** -900; ex += 900; }
  r *= 2 ** ex;
  return sum < 0n ? -r : r;
}
