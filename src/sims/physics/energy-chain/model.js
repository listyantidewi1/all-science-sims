// The parts of an energy chain. `takes` and `gives` are forms of energy; a part follows another when it takes what that
// one gives. `share` = how much of the energy goes on in the wanted form; the rest spreads out, in the end as heat.
// The shares are typical values, rounded (the teacher notes in details.js say how far real things differ).
export const PARTS = {
  battery: { takes: null, gives: 'electric' },
  lake: { takes: null, gives: 'water' },
  banana: { takes: null, gives: 'food' },
  sun: { takes: null, gives: 'light' },
  turbine: { takes: 'water', gives: 'turning', share: 0.9 },
  generator: { takes: 'turning', gives: 'electric', share: 0.8 },
  panel: { takes: 'light', gives: 'electric', share: 0.2 },
  plant: { takes: 'light', gives: 'food', share: 0.01, end: true },
  child: { takes: 'food', gives: 'turning', share: 0.2, end: true },
  bulb: { takes: 'electric', gives: 'light', share: 0.05, end: true },
  led: { takes: 'electric', gives: 'light', share: 0.3, end: true },
  kettle: { takes: 'electric', gives: 'hot', share: 0.85, end: true },
  radio: { takes: 'electric', gives: 'sound', share: 0.01, end: true },
};
export const MOST = 6;                       // places in the picture

export const isSource = (id) => PARTS[id].takes === null;
export const fits = (a, b) => PARTS[b].takes !== null && PARTS[a].gives === PARTS[b].takes;

/** What the picture shows: the parts, and '?' where one is missing. */
export function places(chain) {
  const out = [];
  chain.forEach((id, i) => {
    if (i === 0 ? !isSource(id) : !fits(chain[i - 1], id)) out.push('?');
    out.push(id);
  });
  if (!chain.length || !PARTS[chain.at(-1)].end) out.push('?');
  return out;
}
export const complete = (chain) => chain.length > 1 && !places(chain).includes('?');

/** Where a new part belongs: the best open place, or -1. */
export function placeFor(chain, id) {
  if (!chain.length) return 0;
  let best = -1, score = 0;
  for (let i = 0; i <= chain.length; i++) {
    const a = chain[i - 1], b = chain[i], first = i === 0, last = i === chain.length;
    if (first ? isSource(b) : isSource(id) || (!last && fits(a, b))) continue; // nothing is missing here, or a start in the middle
    const s = (a && fits(a, id) ? 2 : 0) + (b && fits(id, b) ? 2 : 0) || (first && isSource(id) ? 1 : 0);
    if (s > score) { best = i; score = s; }
  }
  return best;
}

/** Whole units for the screen; the heat is what is missing, so that every sum is right. `exact` keeps the fractions. */
export function run(chain, sent) {
  let exact = sent, units = sent;
  return chain.map((id, i) => {
    const into = units;
    if (i > 0) { exact *= PARTS[id].share; units = Math.round(exact + 1e-9); }
    return { id, into, units, exact, spread: i > 0 ? into - units : 0 };
  });
}
