// The way of one drop of blood, with the share of the film that it spends in each place.
export const PLACES = ['veins', 'ra', 'rv', 'pa', 'lungs', 'pv', 'la', 'lv', 'aorta', 'body'];
const SHARE = { veins: 0.12, ra: 0.08, rv: 0.08, pa: 0.12, lungs: 0.1, pv: 0.12, la: 0.08, lv: 0.08, aorta: 0.12, body: 0.1 };
// Pressures in mmHg, highest and lowest in one beat, or one number where it hardly changes. Oxygen: % of the full load in the veins and in the arteries. Blood flow in L/min.
const person = (pulse, flow, vein, pressure, more) => ({ pulse, flow, vein, artery: 98, pressure, ...more });
export const PEOPLE = {
  rest: person(72, 5.04, 75, { veins: [5], ra: [3], rv: [25, 4], pa: [25, 9], lungs: [10], pv: [9], la: [8], lv: [120, 8], aorta: [120, 80], body: [25] }),
  run: person(160, 17.6, 30, { veins: [6], ra: [4], rv: [35, 5], pa: [35, 12], lungs: [14], pv: [11], la: [10], lv: [180, 10], aorta: [180, 80], body: [30] }),
  narrow: person(72, 5.04, 75, { veins: [5], ra: [3], rv: [25, 4], pa: [25, 9], lungs: [11], pv: [10], la: [9], lv: [165, 10], aorta: [165, 100], body: [25] }),
  blocked: person(90, 3.6, 66, { veins: [8], ra: [7], rv: [35, 8], pa: [35, 18], lungs: [20], pv: [19], la: [18], lv: [95, 19], aorta: [95, 65], body: [22] }),
  // A hole between the ventricles: blood from the left one flows back into the right one, so 85 % leaves for the lungs.
  x: person(80, 5, 75, { veins: [6], ra: [5], rv: [45, 6], pa: [45, 18], lungs: [14], pv: [13], la: [12], lv: [110, 12], aorta: [110, 70], body: [25] }, { mixed: 85 }),
};
export const who = (s) => s.person === 'healthy' ? s.doing : s.person;
export function locate(f) {
  let start = 0;
  for (const place of PLACES) { if (f < start + SHARE[place] - 1e-9 || place === 'body') return { place, along: Math.min(1, Math.max(0, (f - start) / SHARE[place])) }; start += SHARE[place]; }
}
/** What a probe measures where the drop is, `f` (0 to 1) of the way round. */
export function probe(s, f) {
  const q = PEOPLE[who(s)], { place, along } = locate(f), right = q.mixed ?? q.vein;
  const oxygen = { veins: q.vein, ra: q.vein, rv: right, pa: right, lungs: right + (q.artery - right) * along, body: q.artery - (q.artery - q.vein) * along }[place] ?? q.artery;
  // The extra blood goes round through the lungs only: oxygen gained in the lungs equals oxygen given to the body.
  const lungs = q.flow * (q.artery - q.vein) / (q.artery - right), flow = ['veins', 'ra', 'aorta', 'body'].includes(place) ? q.flow : lungs;
  return { place, along, pulse: q.pulse, pressure: q.pressure[place], oxygen, flow };
}
