// Pauling electronegativities; melting and boiling points in °C at 1 atm. AlCl₃ has no liquid at this pressure: it sublimes at 180 °C.
export const EN = { H: 2.2, Li: 0.98, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.9, Cl: 3.16, Cu: 1.9 };
const sample = (formula, a, b, kind, melts, boils, color) => ({ formula, a, b, kind, melts, boils, color });
export const SAMPLES = {
  nacl: sample('NaCl', 'Na', 'Cl', 'ions', 801, 1465, '#e8edf2'), copper: sample('Cu', 'Cu', 'Cu', 'metal', 1085, 2562, '#d98a5b'), water: sample('H₂O', 'H', 'O', 'molecules', 0, 100, '#a9d8f5'),
  mgo: sample('MgO', 'Mg', 'O', 'ions', 2825, 3600, '#f2f2ee'), lif: sample('LiF', 'Li', 'F', 'ions', 848, 1673, '#dfe9ee'), sodium: sample('Na', 'Na', 'Na', 'metal', 98, 883, '#c3cad2'),
  aluminium: sample('Al', 'Al', 'Al', 'metal', 660, 2519, '#d3d9df'), chlorine: sample('Cl₂', 'Cl', 'Cl', 'molecules', -101.5, -34, '#cfe28a'), hcl: sample('HCl', 'H', 'Cl', 'molecules', -114.2, -85.1, '#d9e4ea'),
  hf: sample('HF', 'H', 'F', 'molecules', -83.6, 19.5, '#d6e6ee'), alcl3: sample('AlCl₃', 'Al', 'Cl', 'between', 180, 180, '#efeccb'), quartz: sample('SiO₂', 'Si', 'O', 'network', 1713, 2950, '#d8dfe8'),
  x: sample('X', null, null, 'ions', 734, 1435, '#eef0f2'), y: sample('Y', null, null, 'metal', 29.8, 2400, '#c6ced6'),
};
/** The sample at the chosen temperature between two electrodes: its state, and whether a current can flow. */
export function probe({ sample: id, temp }) {
  const q = SAMPLES[id], state = temp < q.melts ? 'solid' : temp < q.boils ? 'liquid' : 'gas';
  const conducts = state !== 'gas' && (q.kind === 'metal' || q.kind === 'ions' && state === 'liquid');
  return { ...q, state, conducts, dEN: q.a ? Math.abs(EN[q.a] - EN[q.b]) : null };
}
