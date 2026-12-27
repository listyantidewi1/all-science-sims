// Reactants and products with their numbers, and the heat ΔH in kJ at 25 °C. Water is liquid.
const step = (from, to, dH) => ({ from, to, dH });
const carbon = step({ C: 1, 'O₂': 1 }, { 'CO₂': 1 }, -393.5), hydrogen = step({ 'H₂': 1, 'O₂': 0.5 }, { 'H₂O': 1 }, -285.8);
export const TARGETS = {
  co: { goal: step({ C: 1, 'O₂': 0.5 }, { CO: 1 }), steps: [carbon, hydrogen, step({ CO: 1, 'O₂': 0.5 }, { 'CO₂': 1 }, -283)] },
  methane: { goal: step({ C: 1, 'H₂': 2 }, { 'CH₄': 1 }), steps: [step({ 'CH₄': 1, 'O₂': 2 }, { 'CO₂': 1, 'H₂O': 2 }, -890.3), carbon, hydrogen] },
  no2: { goal: step({ 'N₂': 1, 'O₂': 2 }, { 'NO₂': 2 }), steps: [step({ 'N₂': 1, 'H₂': 3 }, { 'NH₃': 2 }, -91.8), step({ 'N₂': 1, 'O₂': 1 }, { NO: 2 }, 180.5), step({ NO: 2, 'O₂': 1 }, { 'NO₂': 2 }, -114.1)] },
  lime: { goal: step({ 'CaCO₃': 1 }, { CaO: 1, 'CO₂': 1 }), steps: [step({ Ca: 1, C: 1, 'O₂': 1.5 }, { 'CaCO₃': 1 }, -1206.9), step({ Ca: 1, 'O₂': 0.5 }, { CaO: 1 }, -635.1), carbon] },
  ethanol: { goal: step({ 'C₂H₅OH': 1, 'O₂': 3 }, { 'CO₂': 2, 'H₂O': 3 }), steps: [step({ C: 2, 'H₂': 3, 'O₂': 0.5 }, { 'C₂H₅OH': 1 }, -277.7), carbon, hydrogen] },
  diamond: { goal: step({ graphite: 1 }, { diamond: 1 }), steps: [step({ graphite: 1, 'O₂': 1 }, { 'CO₂': 1 }, -393.5), step({ graphite: 1, 'O₂': 0.5 }, { CO: 1 }, -110.5), step({ diamond: 1, 'O₂': 1 }, { 'CO₂': 1 }, -395.4)] },
};
export const key = (target, i) => target + (i + 1);
/** Adds the chosen steps: times −2 means twice, the other way round. What stands on both sides is cancelled. */
export function combine(s) {
  const { steps } = TARGETS[s.target], net = {}, used = [];
  let total = 0;
  steps.forEach((q, i) => {
    const times = s[key(s.target, i)]; if (!times) return;
    for (const [side, sign] of [[q.from, -1], [q.to, 1]]) for (const [name, n] of Object.entries(side)) net[name] = (net[name] ?? 0) + sign * n * times;
    const heat = times * q.dH; used.push({ i, times, heat, from: total, to: total + heat }); total += heat;
  });
  // The wanted reaction gives the order, so that both equations look the same once they agree.
  const { goal } = TARGETS[s.target], order = [...Object.keys(goal.from), ...Object.keys(goal.to)], rank = (name) => (order.indexOf(name) + 99) % 99;
  const side = (sign) => Object.fromEntries(Object.entries(net).sort(([a], [b]) => rank(a) - rank(b)).filter(([, n]) => n * sign > 1e-9).map(([name, n]) => [name, Math.abs(n)]));
  return { used, total: Math.round(total * 10) / 10, from: side(-1), to: side(1) };
}
