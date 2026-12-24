// The numbers of the sim, without a picture. Every result is a whole number of kilograms, so that all sums on the page add up.
//
// Where the factors come from (kg CO₂e):
//  petrol 2.3 per litre, LPG 3.0 per kg: Indonesian Ministry of Energy (ESDM), "Faktor emisi bahan bakar minyak": 69.29 t/TJ × 44.61 TJ/Gg
//    × 0.74 kg per litre; 65.41 t/TJ × 46.12 TJ/Gg. Motorbike 50 km and car 12 km on a litre: a normal value, assumed here.
//  bus 1.3 per km for the whole bus: UK government conversion factors 2025, table 25 (104 g × 12.7 people); 25 people assumed here.
//  plane 0.13 per km: same source, table 39 (short flights, economy, 69 g) × 1.08 (detours) × 1.7 (vapour trails and other effects).
//  electricity 0.80 per kWh: ESDM, Java–Madura–Bali, 2019 (operating margin). Ember has 0.68 for all Indonesia in 2024, at the power station.
//  food: Poore and Nemecek 2018, world averages, from Our World in Data; beef = halfway between dairy cows (33) and beef cattle (99).
//  clothes 6 for a piece of 300 g: European Environment Agency, 2022 (355 kg for 19 kg of textiles).
//  phone 60: Apple, report on the iPhone 16 Plus, 2024. Video 0.077 kWh per hour: International Energy Agency, 2020.
export const FACTOR = { petrol: 2.3, motorbike: 0.046, car: 0.19, bus: 0.05, plane: 0.13, power: 0.8, cylinder: 9, rice: 4.5, beef: 66, chicken: 9.9, milk: 3.2, tempe: 3.2, clothes: 6, phone: 60, video: 0.06 };

// All emissions divided by all people, 2024, with farming and cleared forests: Jones et al., Our World in Data (Indonesia 6.71 t, world 6.67 t).
export const AVERAGE = 6700;

// CO₂ at 25 °C and normal air pressure: 24.47 litres for 44.01 g. On a badminton court of 13.4 m × 6.1 m.
export const COURT = { w: 13.4, d: 6.1 };
export const height = (kg) => (kg * (24.465 / 44.01)) / (COURT.w * COURT.d);

export const GROUPS = [
  { id: 'travel', name: { en: 'Travel', id: 'Perjalanan' }, color: [59, 118, 214] },
  { id: 'home', name: { en: 'Home', id: 'Rumah' }, color: [226, 141, 20] },
  { id: 'food', name: { en: 'Food', id: 'Makanan' }, color: [58, 148, 72] },
  { id: 'things', name: { en: 'Things', id: 'Barang' }, color: [148, 84, 190] },
];

const F = FACTOR;
/** kg: from the numbers of the year to kilograms of CO₂e. pic: place in things.webp. */
export const ITEMS = [
  { id: 'motorbike', group: 'travel', pic: 0, name: { en: 'Motorbike', id: 'Sepeda motor' }, kg: (v) => v.motorbike * 365 * F.motorbike },
  { id: 'car', group: 'travel', pic: 1, name: { en: 'Car', id: 'Mobil' }, kg: (v) => v.car * 365 * F.car },
  { id: 'bus', group: 'travel', pic: 2, name: { en: 'Bus', id: 'Bus' }, kg: (v) => v.bus * 365 * F.bus },
  { id: 'plane', group: 'travel', pic: 3, name: { en: 'Plane', id: 'Pesawat' }, kg: (v) => v.plane * F.plane },
  { id: 'power', group: 'home', pic: 4, name: { en: 'Electricity', id: 'Listrik' }, kg: (v) => (v.power * 12 * F.power) / v.people },
  { id: 'gas', group: 'home', pic: 5, name: { en: 'Cooking gas', id: 'Gas elpiji' }, kg: (v) => (v.gas * 12 * F.cylinder) / v.people },
  { id: 'rice', group: 'food', pic: 6, name: { en: 'Rice', id: 'Beras' }, kg: (v) => (v.rice / 1000) * 365 * F.rice },
  { id: 'beef', group: 'food', pic: 7, name: { en: 'Beef', id: 'Daging sapi' }, kg: (v) => v.beef * 0.1 * 52 * F.beef },
  { id: 'chicken', group: 'food', pic: 8, name: { en: 'Chicken', id: 'Daging ayam' }, kg: (v) => v.chicken * 0.1 * 52 * F.chicken },
  { id: 'milk', group: 'food', pic: 9, name: { en: 'Milk', id: 'Susu' }, kg: (v) => v.milk * 0.2 * 52 * F.milk },
  { id: 'tempe', group: 'food', pic: 10, name: { en: 'Tofu, tempe', id: 'Tahu, tempe' }, kg: (v) => v.tempe * 0.1 * 52 * F.tempe },
  { id: 'clothes', group: 'things', pic: 11, name: { en: 'New clothes', id: 'Baju baru' }, kg: (v) => v.clothes * F.clothes },
  { id: 'phone', group: 'things', pic: 12, name: { en: 'Phone', id: 'Ponsel' }, kg: (v) => F.phone / v.phone },
  { id: 'video', group: 'things', pic: 13, name: { en: 'Video', id: 'Video' }, kg: (v) => v.video * 365 * F.video },
];

export const YEARS = {
  moto: { motorbike: 8, car: 0, bus: 0, plane: 0, power: 150, gas: 2, people: 4, rice: 250, beef: 1, chicken: 2, milk: 2, tempe: 4, clothes: 10, phone: 3, video: 2 },
  car: { motorbike: 0, car: 30, bus: 0, plane: 4000, power: 450, gas: 2, people: 3, rice: 150, beef: 3, chicken: 4, milk: 7, tempe: 2, clothes: 25, phone: 2, video: 3 },
  foot: { motorbike: 0, car: 0, bus: 6, plane: 0, power: 90, gas: 3, people: 5, rice: 300, beef: 0, chicken: 1, milk: 0, tempe: 7, clothes: 6, phone: 4, video: 1 },
};

/** The kilograms of every item, as whole numbers. */
export function year(v) {
  const kg = {};
  for (const it of ITEMS) kg[it.id] = Math.round(it.kg(v));
  return kg;
}
export const total = (kg) => ITEMS.reduce((s, it) => s + kg[it.id], 0);
export const groupTotal = (kg, group) => ITEMS.reduce((s, it) => s + (it.group === group ? kg[it.id] : 0), 0);

export const TRIP = 1960; // km: Jakarta–Denpasar and back
const AC = 0.8 * 2 * 365; // kWh a year: 0.8 kW, 2 hours a day

/** The kilograms after a change, or { none: 'why it cannot be done' }. The `what` keys are explained in texts.js. */
export function change(id, v) {
  const kg = year(v), after = { ...kg }, set = (item, value) => { after[item] = Math.round(value); };
  const again = (next, ...items) => { const n = year({ ...v, ...next }); for (const i of items) after[i] = n[i]; };
  switch (id) {
    case 'video': if (!v.video) return { none: 'video' }; again({ video: Math.max(0, v.video - 1) }, 'video'); break;
    case 'beef': if (!v.beef) return { none: 'beef' }; again({ beef: Math.max(0, v.beef - 1), tempe: v.tempe + Math.min(1, v.beef) }, 'beef', 'tempe'); break;
    case 'charger': if (!v.power) return { none: 'power' }; set('power', Math.max(0, kg.power - Math.round(0.00026 * 8760 * F.power))); break;
    case 'grid': if (!kg.power && !kg.video) return { none: 'power' }; set('power', kg.power / 2); set('video', kg.video / 2); break;
    case 'walk': if (!v.motorbike) return { none: 'motorbike' }; again({ motorbike: Math.max(0, v.motorbike - 4) }, 'motorbike'); break;
    case 'phone': again({ phone: v.phone + 2 }, 'phone'); break;
    case 'trip': if (v.plane < TRIP) return { none: 'plane' }; again({ plane: v.plane - TRIP }, 'plane'); break;
    case 'rice': if (!v.rice) return { none: 'rice' }; again({ rice: v.rice * 0.9 }, 'rice'); break;
    case 'ac': if (v.power < 100) return { none: 'ac' }; again({ power: v.power - AC / 12 }, 'power'); break;
    case 'bus': if (!v.car) return { none: 'car' }; again({ car: Math.max(0, v.car - 10), bus: v.bus + Math.min(10, v.car) }, 'car', 'bus'); break;
    case 'clothes': if (!v.clothes) return { none: 'clothes' }; again({ clothes: v.clothes / 2 }, 'clothes'); break;
    case 'share': if (!v.car) return { none: 'car' }; set('car', kg.car / 2); break;
    default: return null;
  }
  return { after, saves: total(kg) - total(after) };
}
export const CHANGES = ['video', 'beef', 'charger', 'grid', 'walk', 'phone', 'trip', 'rice', 'ac', 'bus', 'clothes', 'share'];
