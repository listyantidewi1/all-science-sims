// Grams of each substance in a mixture. Iron and sand do not dissolve; salt, sugar and dyes dissolve as soon as there is water.
export const MIXTURES = {
  'sand-water': { sand: 20, water: 100 }, 'salt-water': { salt: 20, water: 100 }, 'sugar-water': { sugar: 20, water: 100 }, 'alcohol-water': { alcohol: 40, water: 60 },
  'iron-sand': { iron: 10, sand: 20 }, 'sand-salt': { sand: 20, salt: 10 }, ink: { dyes: 1, water: 99 },
};
const GRAINS = ['iron', 'sand'], LIQUID = ['water', 'alcohol'];
export const DYES = [['#ef4b5c', 0.35], ['#4b8dff', 0.6], ['#f3d23c', 0.85]]; // colour, and distance as part of the way of the water
const DAMP = 0.25; // g of liquid that stays between each g of grains on the paper

export const total = (mix, names) => Object.entries(mix).reduce((sum, [n, g]) => sum + (!names || names.includes(n) ? g : 0), 0);
const pick = (mix, share) => Object.fromEntries(Object.entries(mix).map(([n, g]) => [n, g * share(n)]).filter(([, g]) => g > 1e-9));
const add = (a, b) => { const all = { ...a }; for (const [n, g] of Object.entries(b)) all[n] = (all[n] ?? 0) + g; return all; };

/** What is left in the first vessel (a) and what arrives in the second (b), in grams. `lost` goes into the air. */
export function separate(mix, method) {
  const wet = total(mix, LIQUID), grains = total(mix, GRAINS), flows = (n) => !GRAINS.includes(n), split = (toB) => ({ a: pick(mix, (n) => 1 - toB(n)), b: pick(mix, toB), lost: {} });
  if (method === 'filter') { const stay = wet ? Math.min(1, DAMP * grains / wet) : 1; return split((n) => flows(n) ? 1 - stay : 0); }
  if (method === 'decant') { const stay = wet ? (grains ? 0.15 : 0) : 1; return split((n) => flows(n) ? 1 - stay : 0); }
  if (method === 'magnet') return split((n) => n === 'iron' ? 1 : 0);
  if (method === 'evaporate') return { a: pick(mix, (n) => LIQUID.includes(n) ? 0 : 1), b: {}, lost: pick(mix, (n) => LIQUID.includes(n) ? 1 : 0) };
  // With two liquids only the first part is collected: mostly alcohol, but not pure. Otherwise the flask must not boil dry.
  if (method === 'distil') return split((n) => mix.alcohol ? (n === 'alcohol' ? 0.85 : n === 'water' ? 0.1 : 0) : n === 'water' ? 0.95 : 0);
  if (method === 'water') return { a: add(mix, { water: 100 }), b: {}, lost: {} };
  return { a: mix, b: {}, lost: {} }; // paper strip: a small drop is enough
}
export function lab({ mixture, first, keep1, second, keep2, third }, part = 0) {
  const steps = []; let mix = MIXTURES[mixture];
  for (const [method, keep] of [[first, keep1], [second, keep2], [third]]) {
    if (method === 'stop') break;
    const out = separate(mix, method); steps.push({ method, before: mix, ...out }); mix = out[keep] ?? {};
  }
  return { steps, last: steps[steps.length - 1], done: part >= 1, part };
}
