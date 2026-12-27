const H = 1.008, C = 12.011, O = 15.999;
// Reactants first, each with its number in the equation and its molar mass in g/mol. X is zinc.
export const REACTIONS = {
  Mg: { in: [['Mg', 2, 24.305], ['O₂', 1, 2 * O]], out: [['MgO', 2, 24.305 + O]] },
  CH4: { in: [['CH₄', 1, C + 4 * H], ['O₂', 2, 2 * O]], out: [['CO₂', 1, C + 2 * O], ['H₂O', 2, 2 * H + O]] },
  Al: { in: [['Al', 4, 26.982], ['O₂', 3, 2 * O]], out: [['Al₂O₃', 2, 2 * 26.982 + 3 * O]] },
  x: { in: [['X', 2, 65.38], ['O₂', 1, 2 * O]], out: [['XO', 2, 65.38 + O]] },
};
/** Masses in g and amounts in mol of every substance when `part` of the reaction is over. */
export function react(s, part) {
  const q = REACTIONS[s.reaction], given = [s.m1, s.m2];
  const most = Math.min(...q.in.map(([, k, M], i) => given[i] / M / k)), turns = most * part;
  const list = [
    ...q.in.map(([name, k, M], i) => ({ name, M, start: given[i], grams: Math.max(0, given[i] - turns * k * M) })),
    ...q.out.map(([name, k, M]) => ({ name, M, start: 0, end: most * k * M, grams: turns * k * M })),
  ].map((z) => ({ ...z, moles: z.grams / z.M }));
  return { list, total: list.reduce((sum, z) => sum + z.grams, 0), done: part === 1, part };
}
