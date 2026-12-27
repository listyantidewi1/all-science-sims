// 25 mL of acid in the flask (c in mol/L), 0.100 mol/L NaOH in the burette, 25 °C. X is formic acid.
export const ACIDS = { hcl: { c: 0.1 }, acetic: { c: 0.1, pKa: 4.76 }, vinegar: { c: 0.084, pKa: 4.76 }, x: { c: 0.12, pKa: 3.75 } };
export const FLASK = 25, BASE = 0.1, INDICATORS = { phenolphthalein: [8.2, 10], bromothymol: [6, 7.6], orange: [3.1, 4.4] };
/** Solves the charge balance [Na⁺] + [H⁺] = [A⁻] + [OH⁻]. */
export function pH(acid, added) {
  const { c, pKa } = ACIDS[acid], volume = FLASK + added, all = c * FLASK / volume, sodium = BASE * added / volume, Ka = pKa === undefined ? Infinity : 10 ** -pKa;
  let low = 0, high = 14;
  for (let i = 0; i < 50; i++) { const mid = (low + high) / 2, h = 10 ** -mid, ions = Ka === Infinity ? all : all * Ka / (Ka + h); if (sodium + h - ions - 1e-14 / h > 0) low = mid; else high = mid; }
  return (low + high) / 2;
}
/** 0 before the colour changes, 1 after it, and in between during the change. */
export function shade(indicator, value) { const [a, b] = INDICATORS[indicator]; return Math.max(0, Math.min(1, (value - a) / (b - a))); }
export function titrate(s) {
  const value = pH(s.acid, s.added);
  return { pH: value, shade: s.tool === 'meter' ? 0 : shade(s.tool, value) };
}
