export const MEV = 931.494, HYDROGEN = 1.007825, NEUTRON = 1.008665; // MeV per u; masses in u of a hydrogen atom and a neutron
/** Measured masses of neutral atoms in u, with atomic number and mass number. */
export const ATOMS = {
  'H-2': [1, 2, 2.014102], 'H-3': [1, 3, 3.016049], 'He-3': [2, 3, 3.016029], 'He-4': [2, 4, 4.002602], 'Li-7': [3, 7, 7.016003], 'C-12': [6, 12, 12], 'O-16': [8, 16, 15.994915], 'Al-27': [13, 27, 26.981538],
  'Fe-56': [26, 56, 55.934936], 'Ni-62': [28, 62, 61.928345], 'Kr-92': [36, 92, 91.926173], 'Sr-94': [38, 94, 93.915356], 'Sn-120': [50, 120, 119.902202], 'Xe-140': [54, 140, 139.921646], 'Ba-141': [56, 141, 140.914411],
  'Au-197': [79, 197, 196.966569], 'U-235': [92, 235, 235.04393], 'U-238': [92, 238, 238.050788],
};
export const REACTIONS = {
  fusion1: [['H-2', 'H-3'], ['He-4', 'n']], fusion2: [['H-2', 'H-2'], ['He-3', 'n']],
  fission1: [['U-235', 'n'], ['Ba-141', 'Kr-92', 'n', 'n', 'n']], fission2: [['U-235', 'n'], ['Xe-140', 'Sr-94', 'n', 'n']],
};
export const massOf = (name) => name === 'n' ? NEUTRON : ATOMS[name][2];
export const parts = (name) => { const [Z, A] = ATOMS[name]; return Z * HYDROGEN + (A - Z) * NEUTRON; };
export const perNucleon = (name) => (parts(name) - ATOMS[name][2]) * MEV / ATOMS[name][1];

/** Where 100 neutrons of a small reactor end up. Of those that stay inside, rods, fuel and other materials catch their share. */
export function fates(rods) {
  const leak = 18, inside = 100 - leak, total = 1 + 0.35 + 0.9 * rods / 100;
  return { leak, fission: inside / total, other: inside * 0.35 / total, rods: inside * 0.9 * rods / 100 / total };
}
const RELEASED = 2.43, START = 100; // neutrons for each fission of U-235, and fissions in generation 0
export function nuclear({ panel, atom, reaction, rods }, part = 0) {
  const sum = (list) => list.reduce((all, name) => all + massOf(name), 0), [before, after] = REACTIONS[reaction];
  const where = fates(rods), generation = Math.min(10, Math.floor(part * 10 + 1e-9)), k = RELEASED * where.fission / 100;
  return {
    apart: parts(atom), whole: massOf(atom), before, after, m1: sum(before), m2: sum(after), part, done: part > 0.6,
    where, k, generation, fissions: Array.from({ length: generation + 1 }, (_, i) => START * k ** i), moving: panel === 'reaction' || panel === 'chain',
  };
}
