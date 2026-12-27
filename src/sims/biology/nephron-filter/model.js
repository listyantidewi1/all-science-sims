// Both kidneys together, amounts per day. Water shares along the nephron: Brandis, Fluid Physiology (65 % first tubule, 15 % loop).
export const FILTRATE = 180, PLACES = ['blood', 'filtrate', 'first', 'bend', 'loop', 'urine'];
export const STOPS = [0, 0.16, 0.42, 0.6, 0.76, 1]; // where on the way (0 to 1) each place lies
const PROTEIN = 70, UREA = 5, SOLUTES = 290, WASTE = 900; // g/L, mmol/L, mOsm/L in blood; mOsm that must leave each day

// Glucose (mmol a day) that the first tubule cannot take back. Up to 10 mmol/L all of it returns; the pumps are full at 2600 mmol a day.
export function lost(glucose) {
  const over = FILTRATE * Math.max(0, glucose - 10);
  return over - 800 * (1 - Math.exp(-over / 800));
}
// Urine of a person with normal ADH and normal drinking.
export function sugar(glucose) {
  const mmol = lost(glucose), solutes = 600 - 200 * (1 - Math.exp(-mmol / 500)), litres = (WASTE + mmol) / solutes;
  return { glucose, grams: mmol * 0.18016, litres, solutes, strip: mmol / litres };
}

// urine: litres a day; urea: share of the filtered urea that leaves; bend: solutes at the bend of the loop
const DRY = { glucose: 5, urine: 0.75, urea: 0.42, bend: 1200 }, WET = { glucose: 5, urine: 9, urea: 0.65, bend: 500 };
export const PEOPLE = { normal: { glucose: 5, urine: 1.5, urea: 0.5, bend: 600 }, dry: DRY, wet: WET, sugar: { glucose: 20, urine: sugar(20).litres, urea: 0.55, bend: 600 }, x: { glucose: 5, urine: 8, urea: 0.6, bend: 600 } };

export function places(id) {
  const p = PEOPLE[id], extra = lost(p.glucose), first = 0.35 * FILTRATE + extra / SOLUTES, after = 0.2 * FILTRATE + extra / SOLUTES;
  const at = (flow, glucose, urea, solutes, protein = 0) => ({ flow, glucose, protein, urea, solutes });
  return {
    blood: at(FILTRATE, p.glucose, UREA, SOLUTES, PROTEIN),
    filtrate: at(FILTRATE, p.glucose, UREA, SOLUTES),
    first: at(first, extra / first, 0.5 * FILTRATE * UREA / first, SOLUTES),
    bend: at(after, extra / after, 1.1 * FILTRATE * UREA / after, p.bend),
    loop: at(after, extra / after, 1.1 * FILTRATE * UREA / after, 110 + extra / after),
    urine: at(p.urine, extra / p.urine, p.urea * FILTRATE * UREA / p.urine, (WASTE + extra) / p.urine),
  };
}

// The probe reads the fluid at the nearest place that it has reached.
export function probe(id, fraction) {
  let k = 0;
  STOPS.forEach((stop, i) => { if (fraction >= stop - 1e-9) k = i; });
  return { place: PLACES[k], ...places(id)[PLACES[k]] };
}
