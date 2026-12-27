// Boiling points in °C at 1 atm, by English name. But-2-ene and pent-2-ene: the trans form. Ethyne: the temperature at which the solid turns into gas.
export const BOILS = {
  methane: -161.5, ethane: -88.6, propane: -42.1, butane: -0.5, '2-methylpropane': -11.7, pentane: 36.1, '2-methylbutane': 27.8, '2,2-dimethylpropane': 9.5,
  hexane: 68.7, '2-methylpentane': 60.3, '3-methylpentane': 63.3, '2,2-dimethylbutane': 49.7, '2,3-dimethylbutane': 58,
  heptane: 98.4, '2-methylhexane': 90, '3-methylhexane': 92, '2,2-dimethylpentane': 79.2, '2,3-dimethylpentane': 89.8, '2,4-dimethylpentane': 80.5, '3,3-dimethylpentane': 86.1, '2,2,3-trimethylbutane': 80.9,
  ethene: -103.7, propene: -47.6, 'but-1-ene': -6.3, 'but-2-ene': 0.9, '2-methylpropene': -6.9, 'pent-1-ene': 30, 'pent-2-ene': 36.3, '2-methylbut-1-ene': 31.2, '3-methylbut-1-ene': 20.1, '2-methylbut-2-ene': 38.6,
  ethyne: -84, propyne: -23.2, 'but-1-yne': 8.1, 'but-2-yne': 27, 'pent-1-yne': 40.2, 'pent-2-yne': 56.1, '3-methylbut-1-yne': 26.3,
};
export const MOST = 7;
const ORDER = { single: 1, double: 2, triple: 3 };
const read = (s) => {
  const place = Math.min(s.place, Math.max(1, s.chain - 1));
  return { bonds: Array.from({ length: s.chain - 1 }, (_, i) => i + 1 === place ? ORDER[s.bond] : 1), methyls: Array.from({ length: s.chain }, (_, i) => s['m' + (i + 1)] ?? 0) };
};
const taken = ({ bonds, methyls }) => methyls.map((m, i) => m + (bonds[i - 1] ?? 0) + (bonds[i] ?? 0));
const carbons = ({ methyls }) => methyls.reduce((sum, m) => sum + m, methyls.length);
/** Four bonds per carbon and at most seven carbons. The control that was moved gives way; after a change of the chain or of the place the CH₃ groups do. */
export function limit(state, key) {
  const s = { ...state }, before = { ...state };
  s.place = Math.min(s.place, Math.max(1, s.chain - 1)); for (let i = s.chain + 1; i <= 4; i++) s['m' + i] = 0;
  const wrong = () => { const m = read(s); return carbons(m) > MOST || taken(m).some((n) => n > 4); };
  if (/^m\d/.test(key)) while (wrong() && s[key] > 0) s[key]--;
  if (key === 'bond') for (const next of ['double', 'single']) if (wrong() && ORDER[next] < ORDER[s.bond]) s.bond = next;
  for (const m of ['m4', 'm3', 'm2', 'm1']) while (wrong() && s[m] > 0) { const n = read(s), i = Number(m[1]) - 1; if (carbons(n) > MOST || taken(n)[i] > 4) s[m]--; else break; }
  return Object.fromEntries(Object.entries(s).filter(([k, v]) => before[k] !== v));
}
/** The longest chain with the multiple bond in it: a CH₃ at an end only makes the chain longer. */
function straighten({ bonds, methyls }) {
  bonds = [...bonds]; methyls = [...methyls];
  if (methyls.length === 1) { while (methyls[0] > 0 && methyls.length < 3) { const last = methyls.length > 1; methyls[0]--; if (last) methyls.unshift(0); else methyls.push(0); bonds.push(1); if (last) return { bonds, methyls: [0, methyls[1], 0] }; } return { bonds, methyls }; }
  if (methyls[0]) { methyls[0]--; methyls.unshift(0); bonds.unshift(1); }
  if (methyls.at(-1)) { methyls[methyls.length - 1]--; methyls.push(0); bonds.push(1); }
  return { bonds, methyls };
}
const ROOT = { en: ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept'], id: ['met', 'et', 'prop', 'but', 'pent', 'heks', 'hept'] };
export function name(s, lang = 'en') {
  const main = straighten(read(s)), n = main.methyls.length, less = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
  const number = ({ bonds, methyls }) => ({ multiple: bonds.findIndex((b) => b > 1) + 1, places: methyls.flatMap((m, i) => Array(m).fill(i + 1)), order: Math.max(1, ...bonds) });
  const ways = [main, { bonds: [...main.bonds].reverse(), methyls: [...main.methyls].reverse() }].map(number).sort((a, b) => a.multiple - b.multiple || less(a.places, b.places)), best = ways[0];
  const end = { en: ['ane', 'ene', 'yne'], id: ['ana', 'ena', 'una'] }[lang][best.order - 1], methyl = lang === 'id' ? 'metil' : 'methyl';
  return (best.places.length ? best.places.join(',') + '-' + ['', '', 'di', 'tri'][best.places.length] + methyl : '') + ROOT[lang][n - 1] + (best.multiple && n > 3 ? '-' + best.multiple + '-' : '') + end;
}
export function build(state) {
  const s = { ...state, ...limit(state, '') }, q = read(s), used = taken(q), C = carbons(q), H = used.reduce((sum, n) => sum + 4 - n, 0) + 3 * (C - q.methyls.length);
  return { ...q, hydrogens: used.map((n) => 4 - n), C, H, boils: BOILS[name(s)] ?? null, name: { en: name(s), id: name(s, 'id') } };
}
