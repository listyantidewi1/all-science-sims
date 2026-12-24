/**
 * The weather of one day at the station. Every day is worked out from its season and its number, so day 3 of the rainy season
 * is the same on every device and a class can compare readings.
 *
 * Usual values: a lowland town on Java (Jakarta: January 24 to 29 °C and about 340 mm of rain in the month, August 23 to
 * 31 °C and about 50 mm; a sunny afternoon is warmer than the mean) and Berlin (January −2 to 3 °C, July 14 to
 * 25 °C). The wind follows the monsoon: from the east and south-east in the dry season, from the west and north-west in the
 * rainy season. Clouds keep the day cool and the night warm; a shower needs a thick cloud and cools the air.
 */
export const FIRST = 7, LAST = 17; // hours that can be looked at; the gauge is emptied at 7
export const DIRS = [
  { en: 'North', id: 'Utara' }, { en: 'Northeast', id: 'Timur laut' }, { en: 'East', id: 'Timur' }, { en: 'Southeast', id: 'Tenggara' },
  { en: 'South', id: 'Selatan' }, { en: 'Southwest', id: 'Barat daya' }, { en: 'West', id: 'Barat' }, { en: 'Northwest', id: 'Barat laut' },
]; // clockwise from the north, 45° apart: where the wind comes from

// low: °C at sunrise under a clear sky and what clouds add; high: °C at two o'clock under a clear sky and what clouds take away;
// vary: how far one day differs from the next, °C; mm: a usual shower; wet: share of the days with rain; from: share of each wind direction
export const SEASONS = {
  dry: { name: { en: 'Dry season', id: 'Musim kemarau' }, short: { en: 'Dry', id: 'Kemarau' }, seed: 200, vary: 1.6, lat: -7, sun: 21, low: [22.6, 1.4], high: [33.6, 4], cloud: [0.05, 0.5], wet: 0.15, mm: 9, wind: [9, 22], from: [0, 0.1, 0.42, 0.4, 0.08, 0, 0, 0] },
  rainy: { name: { en: 'Rainy season', id: 'Musim hujan' }, short: { en: 'Rainy', id: 'Hujan' }, seed: 397, vary: 1.4, lat: -7, sun: -20, low: [22.6, 1.8], high: [33.2, 4.4], cloud: [0.45, 1], wet: 0.72, mm: 17, wind: [5, 20], from: [0.06, 0, 0, 0, 0, 0.12, 0.42, 0.4] },
  spring: { name: { en: 'Spring', id: 'Musim semi' }, short: { en: 'Spring', id: 'Semi' }, seed: 24, vary: 7, lat: 52, sun: 9, low: [3, 3], high: [18, 7], cloud: [0.2, 0.9], wet: 0.35, mm: 4, wind: [8, 28], from: [0.1, 0.1, 0.12, 0.08, 0.1, 0.18, 0.2, 0.12] },
  summer: { name: { en: 'Summer', id: 'Musim panas' }, short: { en: 'Summer', id: 'Panas' }, seed: 24, vary: 7, lat: 52, sun: 21, low: [12.5, 3], high: [29, 8], cloud: [0.1, 0.8], wet: 0.33, mm: 7, wind: [5, 22], from: [0.08, 0.05, 0.1, 0.07, 0.1, 0.2, 0.25, 0.15] },
  autumn: { name: { en: 'Autumn', id: 'Musim gugur' }, short: { en: 'Autumn', id: 'Gugur' }, seed: 74, vary: 6, lat: 52, sun: -9, low: [4, 5], high: [16, 4], cloud: [0.4, 1], wet: 0.4, mm: 5, wind: [8, 30], from: [0.05, 0.05, 0.1, 0.1, 0.15, 0.25, 0.2, 0.1] },
  winter: { name: { en: 'Winter', id: 'Musim dingin' }, short: { en: 'Winter', id: 'Dingin' }, seed: 1328, vary: 6, lat: 52, sun: -20, low: [-6, 5], high: [4.2, 1.4], cloud: [0.4, 1], wet: 0.45, mm: 4, wind: [8, 32], from: [0.1, 0.12, 0.18, 0.1, 0.1, 0.2, 0.15, 0.05] },
};

/** Numbers from 0 to 1 that look like chance but are the same every time. */
function chance(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const mix = (a, b, u) => a + (b - a) * u;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (a, b, v) => { const u = clamp((v - a) / (b - a)); return u * u * (3 - 2 * u); };

export function makeDay(season, day) {
  const o = SEASONS[season], rnd = chance(o.seed * 7919 + day * 104729);
  for (let i = 0; i < 3; i++) rnd();
  const wet = rnd() < o.wet, amount = clamp(-Math.log(1 - rnd() * 0.96) * o.mm, 2, 58);
  const morning = mix(...o.cloud, rnd()), noise = rnd() - 0.5, blow = mix(...o.wind, rnd());
  let pick = rnd(), dir = 0;
  while (dir < 7 && pick > o.from[dir]) pick -= o.from[dir++];
  const start = mix(11.4, 13.4, rnd()), length = mix(0.8, 2.2, rnd());
  return { season, day, mm: wet ? 2 * Math.round(amount / 2) : 0, morning, noise, blow, dir, start, end: start + length };
}

/** Height of the sun above the horizon and how far it stands from the north, in degrees (solar time). */
export function sunAt(season, hour) {
  const { lat, sun } = SEASONS[season], R = Math.PI / 180, H = (hour - 12) * 15 * R, f = lat * R, d = sun * R;
  const up = Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H);
  const east = -Math.cos(d) * Math.sin(H), north = Math.cos(f) * Math.sin(d) - Math.sin(f) * Math.cos(d) * Math.cos(H);
  return { height: Math.asin(up) / R, east, north, up };
}

/** The weather of a day at an hour. */
export function weatherAt(d, hour) {
  const o = SEASONS[d.season], wet = d.mm > 0;
  // clouds: on a wet day they grow until the shower, afterwards they thin out a little
  const own = clamp(d.morning + 0.05 * Math.sin(hour * 0.9 + d.day));
  const cloud = wet ? mix(own, 1, smooth(d.start - 2.6, d.start - 0.2, hour) * (1 - 0.35 * smooth(d.end, d.end + 3, hour))) : own;
  const mean = wet ? mix(d.morning, 0.9, 0.35) : d.morning; // what the sun was held back by before two o'clock
  const low = o.low[0] + o.low[1] * mean + o.vary * 0.6 * d.noise, high = Math.max(low + 2, o.high[0] - o.high[1] * mean + o.vary * d.noise);
  const rise = hour < 14 ? Math.sin((clamp((hour - 6) / 8) * Math.PI) / 2) ** 1.3 : 1 - 0.55 * smooth(14, 20, hour);
  let temp = low + (high - low) * rise;
  const part = wet ? clamp((hour - d.start) / (d.end - d.start)) : 0;
  if (part > 0) { // rain cools the air, most when it is warm
    const drop = Math.min(temp - low + 0.4, 1.6 + d.mm * 0.07) * (o.lat > 0 ? 0.6 : 1);
    temp -= drop * smooth(d.start, d.start + 0.7, hour) * (1 - 0.25 * smooth(d.end, d.end + 3, hour));
  }
  const falling = wet && hour > d.start && hour < d.end, snow = temp < 1.2;
  const gust = wet ? 1 + 0.5 * Math.exp(-(((hour - d.start) / 0.6) ** 2)) : 1; // the cold gust that comes with a shower
  const wind = d.blow * (0.45 + 0.55 * Math.sin((clamp((hour - 5) / 16) * Math.PI)) ** 0.8) * gust;
  return { temp, cloud, mm: d.mm * smooth(0, 1, part), falling, rate: falling ? d.mm / (d.end - d.start) : 0, snow, wind, dir: d.dir };
}

/** Clouds in words. The limits in eighths of the sky: 0–2 clear, 3–5 partly cloudy, 6–8 cloudy. */
export const skyWord = (cloud) => (cloud < 0.31 ? { en: 'clear', id: 'cerah' } : cloud < 0.69 ? { en: 'partly cloudy', id: 'cerah berawan' } : { en: 'cloudy', id: 'berawan' });
