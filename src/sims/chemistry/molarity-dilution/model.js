// Molar mass in g/mol and the most that fits in one litre of solution at 20 °C, in g. X is copper sulfate, 0.85 mol/L.
export const SOLUTES = { nacl: { M: 58.44, most: 317 }, glucose: { M: 180.16, most: 580 }, cuso4: { M: 159.61, most: 200 } };
export const HIDDEN = 0.85, METER = 0.2; // mol/L; the meter reads no further than 0.2
export function solution(s) {
  const own = s.solute !== 'x', q = SOLUTES[own ? s.solute : 'cuso4'], litres = Number(s.v) / 1000;
  const dissolved = Math.min(s.mass, q.most * litres), stock = own ? dissolved / q.M / litres : HIDDEN;
  const diluted = stock * Number(s.v1) / Number(s.v2), value = s.probe === 'stock' ? stock : diluted;
  return { stock, diluted, value, solid: own ? s.mass - dissolved : 0, over: value > METER + 1e-9 };
}
