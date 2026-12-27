// Reactants, then products: formula, number in the equation, molar mass in g/mol. `kept` is the share that is collected
// when the product is brought out by hand. X stands for 2 A + 3 B → A₂B₃.
export const REACTIONS = {
  water: { in: [['H₂', 2, 2.016], ['O₂', 1, 31.998]], out: [['H₂O', 2, 18.015]], kept: 0.9 },
  ammonia: { in: [['N₂', 1, 28.014], ['H₂', 3, 2.016]], out: [['NH₃', 2, 17.031]], kept: 0.95 },
  methane: { in: [['CH₄', 1, 16.043], ['O₂', 2, 31.998]], out: [['CO₂', 1, 44.009], ['H₂O', 2, 18.015]], kept: 0.8 },
  mgo: { in: [['Mg', 2, 24.305], ['O₂', 1, 31.998]], out: [['MgO', 2, 40.304]], kept: 0.85 },
  x: { in: [['A', 2, 0], ['B', 3, 0]], out: [['P', 1, 0]], kept: 1 },
};
/** Amounts in mol when `part` of the reaction is over. */
export function react(s, part) {
  const q = REACTIONS[s.rxn], given = [s.na, s.nb], turns = Math.min(...q.in.map(([, k], i) => given[i] / k)) * part;
  const left = q.in.map(([, k], i) => Math.max(0, given[i] - turns * k)), made = q.out.map(([, k]) => turns * k);
  return { left, made, collected: made[0] * q.out[0][2] * q.kept, names: [...q.in, ...q.out].map((z) => z[0]), done: part === 1, part };
}
