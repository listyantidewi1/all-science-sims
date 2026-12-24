// The house as numbers. A "day" runs from 06:00 to 06:00 the next morning; T is the number of hours since 06:00 (0 to 24).
// Power in watt (W), energy in kilowatt-hour (kWh): energy = power / 1000 × hours.

/** PLN, household class R-1, connection of 1,300 VA and 2,200 VA, October to December 2026. Rupiah for each kWh, without local tax. */
export const TARIFF = 1444.7;
/** An average day of a 1 kWp roof system in Jakarta (measured and modelled values in Indonesia: 3.2 to 4.4 kWh). */
export const SUN_DAY = 3.5;
/** Greenhouse gas of Indonesian power stations, kg CO2e for each kWh (2023). */
export const CO2 = 0.68;

// watts: the power while it is on. hours: how long this family uses it. from: when it usually starts (hours since 06:00).
// The order is not the order of the answer.
export const THINGS = [
  { id: 'fan', name: { en: 'Fan', id: 'Kipas angin' }, watts: 50, hours: 10, from: 5, step: 1 },
  { id: 'heater', name: { en: 'Water heater', id: 'Pemanas air' }, watts: 800, hours: 1, from: 11, step: 0.5 },
  { id: 'lights', name: { en: '8 light bulbs', id: '8 lampu' }, watts: 320, led: 40, hours: 5, from: 12, step: 0.5 },
  { id: 'fridge', name: { en: 'Fridge', id: 'Kulkas' }, watts: 40, hours: 24, from: 0, step: 1 },
  { id: 'ac', name: { en: 'Air conditioner', id: 'AC' }, watts: 800, hours: 8, from: 15, step: 0.5 },
  { id: 'tv', name: { en: 'Television', id: 'Televisi' }, watts: 80, hours: 4, from: 13, step: 1 },
  { id: 'standby', name: { en: 'TV on standby', id: 'TV siaga' }, watts: 10, step: 1 }, // whenever the television is off
];
export const byId = Object.fromEntries(THINGS.map((a) => [a.id, a]));
export const firstPlan = () => ({ hours: Object.fromEntries(THINGS.filter((a) => a.hours).map((a) => [a.id, a.hours])), led: false, unplug: false, solar: false });

export const watts = (plan, id) => (id === 'lights' && plan.led ? byId.lights.led : byId[id].watts);
export const hours = (plan, id) => (id === 'standby' ? (plan.unplug ? 0 : 24 - plan.hours.tv) : plan.hours[id]);
/** From when to when it is on. A longer time starts at the same hour and, when the day is over, earlier. */
export function span(plan, id) {
  const h = hours(plan, id), from = Math.max(0, Math.min(byId[id].from, 24 - h));
  return [from, from + h];
}
/** The times when it is on, as [from, to]: one stretch, or two for standby (before and after the television is on). */
export function spans(plan, id) {
  if (hours(plan, id) <= 0) return [];
  if (id !== 'standby') return [span(plan, id)];
  if (plan.hours.tv <= 0) return [[0, 24]];
  const [a, b] = span(plan, 'tv');
  return [[0, a], [b, 24]].filter(([p, q]) => q > p);
}
/** At 24 hours the picture shows the last moment of the day. */
export const isOn = (plan, id, T) => { const t = Math.min(T, 23.999); return spans(plan, id).some(([a, b]) => t >= a && t < b); };
export const powerNow = (plan, T) => THINGS.reduce((sum, a) => sum + (isOn(plan, a.id, T) ? watts(plan, a.id) : 0), 0);
/** Energy in kWh that one thing has used from 06:00 until T. */
export const energy = (plan, id, T = 24) => (watts(plan, id) / 1000) * spans(plan, id).reduce((sum, [a, b]) => sum + Math.max(0, Math.min(b, T) - a), 0);
export const total = (plan, T = 24) => THINGS.reduce((sum, a) => sum + energy(plan, a.id, T), 0);

/** Power of the solar panels in watt: a half sine from 06:00 to 18:00 that adds up to SUN_DAY. */
export const sunPower = (T) => (T > 0 && T < 12 ? ((SUN_DAY * 1000 * Math.PI) / 24) * Math.sin((Math.PI * T) / 12) : 0);
export const sunMade = (T) => (SUN_DAY / 2) * (1 - Math.cos((Math.PI * Math.min(T, 12)) / 12));
/** kWh of the sun that the house itself uses until T. What it does not need at that moment flows into the grid. */
export function sunUsed(plan, T = 24) {
  if (!plan.solar) return 0;
  const end = Math.min(T, 12), n = Math.ceil(end * 40);
  let sum = 0;
  for (let i = 0; i < n; i++) { const t = ((i + 0.5) * end) / n; sum += (Math.min(sunPower(t), powerNow(plan, t)) * end) / n; }
  return sum / 1000;
}
/** What the PLN meter counts until T. */
export const fromGrid = (plan, T = 24) => Math.max(0, total(plan, T) - sunUsed(plan, T));
/** Rupiah for 30 such days. */
export const bill = (kwh) => kwh * 30 * TARIFF;
/** "19:30" for T hours after 06:00. */
export function clock(T) {
  const m = Math.round(((6 + T) % 24) * 60) % 1440;
  return [Math.floor(m / 60), m % 60].map((v) => String(v).padStart(2, '0'));
}
