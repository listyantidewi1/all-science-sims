export const PAIRS = { acetate: 4.75, phosphate: 7.21, ammonia: 9.25, x: 3.75 };
const KW = 1e-14;
/** pH from the charge balance: `total` is acid and base partner together, `strong` the base partner plus NaOH minus HCl, all in mol/L. */
export function solve(total, strong, pKa) {
  const Ka = 10 ** -pKa; let low = -1, high = 15;
  for (let i = 0; i < 60; i++) { const pH = (low + high) / 2, H = 10 ** -pH; if (H + strong - KW / H - total * Ka / (Ka + H) > 0) low = pH; else high = pH; }
  return (low + high) / 2;
}
/** 100 mL of buffer and 100 mL of pure water get the same volume of 1 mol/L NaOH (`added` > 0) or HCl (`added` < 0). Amounts in mmol. */
export function mix(s) {
  const all = Number(s.strength) * 100, base = all * s.share / 100, volume = 100 + Math.abs(s.added), pKa = PAIRS[s.pair];
  const pH = solve(all / volume, (base + s.added) / volume, pKa), water = solve(0, s.added / volume, 7), left = all / (1 + 10 ** (pH - pKa));
  return { pH, water, all, acid: left, base: all - left };
}
