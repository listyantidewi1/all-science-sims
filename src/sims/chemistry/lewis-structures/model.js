export const VALENCE = { H: 1, B: 3, C: 4, N: 5, O: 6, F: 7, P: 5, S: 6, Cl: 7 };
// Outer atoms come in one or two groups; the atoms of one group are treated alike. Measured angle in degrees and bond length in pm (gas).
const molecule = (centre, groups, angle, length, more) => ({ centre, groups, angle, length, ...more });
export const MOLECULES = {
  h2o: molecule('O', [['H', 2]], 104.5, 96), nh3: molecule('N', [['H', 3]], 106.7, 101), ch4: molecule('C', [['H', 4]], 109.5, 109), o2: molecule('O', [['O', 1]], null, 121), n2: molecule('N', [['N', 1]], null, 110), hcl: molecule('Cl', [['H', 1]], null, 127),
  co2: molecule('C', [['O', 1], ['O', 1]], 180, 116), bf3: molecule('B', [['F', 1], ['F', 2]], 120, 131), pcl5: molecule('P', [['Cl', 5]], '90 / 120', '202 / 212'), so2: molecule('S', [['O', 1], ['O', 1]], 119.5, 143), o3: molecule('O', [['O', 1], ['O', 1]], 117, 128),
  x: molecule('X', [['F', 3]], 97.7, 156, { total: 26 }),
};
// Electrons that an atom may have around it. Boron is content with six; only atoms from the third period on hold more than eight.
const ROOM = { H: [2], B: [6, 8], P: [8, 10], S: [8, 10], X: [8, 10] };
export const total = (id) => { const q = MOLECULES[id]; return q.total ?? VALENCE[q.centre] + q.groups.reduce((sum, [a, n]) => sum + n * VALENCE[a], 0); };
/** Counts the electrons of the drawing: bonds b1, b2 and lone pairs l1, l2 per outer atom, lone pairs `middle` on the centre. */
export function count(s) {
  const q = MOLECULES[s.molecule], groups = q.groups.map(([name, n], i) => ({ name, n, bonds: s['b' + (i + 1)], pairs: s['l' + (i + 1)] }));
  const bonds = groups.reduce((sum, g) => sum + g.n * g.bonds, 0), placed = 2 * (bonds + s.middle + groups.reduce((sum, g) => sum + g.n * g.pairs, 0));
  const atom = (name, own, pairs, n) => ({ name, n, bonds: own, pairs, around: 2 * (own + pairs), charge: name in VALENCE ? VALENCE[name] - 2 * pairs - own : null });
  const atoms = [atom(q.centre, bonds, s.middle, 1), ...groups.map((g) => atom(g.name, g.bonds, g.pairs, g.n))], outer = (a, i) => i > 0 && !['H', 'B'].includes(a.name) ? [8] : ROOM[a.name] ?? [8];
  const verdict = groups.some((g) => !g.bonds) ? 'loose' : placed < total(s.molecule) ? 'few' : placed > total(s.molecule) ? 'many' : atoms.every((a, i) => outer(a, i).includes(a.around)) ? 'fits' : 'shell';
  return { ...q, atoms, placed, verdict, partners: groups.reduce((sum, g) => sum + g.n, 0) };
}
