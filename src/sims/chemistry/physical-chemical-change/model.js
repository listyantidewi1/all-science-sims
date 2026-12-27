// The particle pictures show a small part of each substance. Every molecule is a list of atoms.
const W = 'HOH', O2 = 'OO', CO2 = 'OCO', glucose = 'CCCCCCHHHHHHHHHHHHOOOOOO', lactic = 'CCCHHHHHHOOO', soda = 'NHCOOO';
const times = (n, m) => Array(n).fill(m);
/** `open`: mass in g on the scale before and after in an open dish. `form`: how the particles stand, before and after. */
export const CHANGES = {
  ice: { before: times(9, W), after: times(9, W), form: ['solid', 'liquid'], open: [50, 50], signs: ['shape'], back: true },
  paper: { before: [...times(3, 'CHHO'), ...times(3, O2)], after: [...times(3, CO2), ...times(3, W)], form: ['liquid', 'gas'], open: [5, 0.4], signs: ['light', 'gas', 'colour'], back: false },
  rust: { before: [...times(4, 'F'), ...times(3, O2)], after: times(2, 'FOFOO'), form: ['liquid', 'solid'], open: [20, 21.3], signs: ['colour'], back: false },
  sugar: { before: [glucose, ...times(8, W)], after: [...times(4, W), glucose, ...times(4, W)], form: ['liquid', 'liquid'], open: [120, 120], signs: ['gone'], back: true },
  cake: { before: times(4, soda), after: ['NOCOON', 'NOCOON', CO2, CO2, W, W], form: ['solid', 'gas'], open: [500, 455], signs: ['gas', 'colour', 'smell'], back: false },
  glass: { before: times(6, 'SOO'), after: times(6, 'SOO'), form: ['solid', 'split'], open: [80, 80], signs: ['shape'], back: false },
  milk: { before: [glucose], after: [lactic, lactic], form: ['liquid', 'liquid'], open: [200, 200], signs: ['smell', 'lumps'], back: false },
  boil: { before: times(9, W), after: times(9, W), form: ['liquid', 'gas'], open: [100, 60], signs: ['gas'], back: true },
  wood: { before: times(6, 'CHHO'), after: times(6, 'CHHO'), form: ['solid', 'split'], open: [300, 300], signs: ['shape'], back: false },
  fire: { before: [...times(4, 'M'), ...times(2, O2)], after: times(4, 'MO'), form: ['liquid', 'solid'], open: [2, 3.3], signs: ['light', 'colour'], back: false },
};
const kinds = (list) => [...new Set(list.map((m) => [...m].sort().join('')))].sort().join();
/** A change is chemical if the molecules afterwards are not the ones from before. */
export const chemical = (key) => kinds(CHANGES[key].before) !== kinds(CHANGES[key].after);
export function change({ card, scale, sort }, part = 0) {
  const c = CHANGES[card], [m0, m1] = c.open; // a closed jar keeps the air and all gases inside: the scale starts with air for the reaction
  return { ...c, done: part >= 1, part, mass: scale === 'open' ? m0 + (m1 - m0) * part : m0 + 50, chemical: chemical(card), right: sort === 'none' ? null : (sort === 'chemical') === chemical(card) };
}
