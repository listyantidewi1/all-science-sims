/**
 * One bean in one glass of soil. Everything follows from the three conditions and the day, so the same settings always
 * give the same plant.
 *
 * Measured, not made up: the days until the shoot comes up (J. F. Harrington, University of California, Davis), and from
 * a field guide for bush beans (University of Idaho): first leaf in three parts 19 days after planting, then a new leaf
 * every 3 days, first flower after 50 days, pods of 2.5 cm after 56 days and of 13–15 cm after 64. That field was about
 * as warm as 20 °C here. A bean in the dark follows Díaz-Ruiz et al. (1999): the stem grows up to 5 cm a day until the food in the seed is gone.
 * How strongly the other conditions slow the plant down is a simple model.
 */
export const DAYS = 50;
export const LIGHTS = ['dark', 'shade', 'sun'];
export const WATERS = ['none', 'little', 'enough', 'much'];
export const ML = { none: 0, little: 10, enough: 30, much: 50 }; // mL a day
export const COMES_UP = { 10: null, 15: 16, 20: 11, 25: 8, 30: 6, 35: 6, 40: null }; // day; null: little or no germination
const SPEED = { 15: 0.5, 20: 0.72, 25: 1, 30: 1.1, 35: 0.7 }; // growth after that, compared with 25 °C
const FULL = 12; // days until 20 mL a day too much has filled the holes in the soil (about 240 mL)
export const SEED_DEPTH = 2.6; // cm
export const OUT = 0.75; // cm: how far the bent stem looks out of the soil on the day it comes up

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (u) => { const v = clamp(u); return v * v * (3 - 2 * v); };

const OPENS = [14.5, 18.5, 20.7, 22.9, 25.1, 27.3]; // age at which each leaf in three parts opens
const JOINTS = [3.5, 4.5, 5, 5.5, 5, 4]; // cm: length of the stem below each of them

export function bean({ light, water, warmth }, day) {
  const flooded = water === 'much' ? Math.max(0, day - FULL) : 0; // days without air for the roots
  // Growth stops within three days once the roots have no air.
  const grown = flooded ? FULL + (flooded < 3 ? flooded - (flooded * flooded) / 6 : 1.5) : day;
  const up = COMES_UP[warmth] == null ? null : COMES_UP[warmth] + (water === 'little' ? 2 : 0);
  let age; // days at 25 °C: 8 = the shoot reaches the light
  if (water === 'none') age = 0;
  else if (up == null) age = Math.min(1.6, grown * 0.6);
  else if (grown <= up) age = (8 * grown) / up;
  else age = 8 + SPEED[warmth] * (water === 'little' ? 0.8 : 1) * (grown - up);
  const dark = light === 'dark', shade = light === 'shade';
  const rotten = age < 8 && ((flooded > 2 && water === 'much') || (warmth === 40 && age > 0 && day > 5));

  // The stem, piece by piece from the soil up.
  const part = (length, from, days) => length * smooth((age - from) / days);
  const thrift = (water === 'little' ? 0.6 : 1) * (warmth === 35 ? 0.85 : 1);
  const opens = OPENS.map((a) => (shade ? 14.5 + (a - 14.5) * 1.35 : a));
  const pieces = [];
  if (age >= 8) { // on the day it comes up the bend already stands half a centimetre above the soil
    if (dark) pieces.push(Math.max(OUT, part(20, 8, 7)), part(8, 11, 7));
    else {
      const long = thrift * (shade ? 1.35 : 1);
      pieces.push(Math.max(OUT, part(5 * long, 7.2, 4)), part(4.5 * long, 9.5, 6.5), ...JOINTS.map((l, i) => part(l * long, opens[i] - 3.5, 8)));
      if (!shade) pieces.push(part(3 * long, 30, 9));
    }
  }

  // 0 = healthy, 1 = as bad as it gets
  const hungry = dark ? clamp((age - 19) / 4) : 0; // the food in the seed is gone
  const droop = Math.max(hungry, clamp((flooded - 3) / 5), water === 'little' && age > 11 ? 0.2 : 0);
  const brown = Math.max(dark ? clamp((age - 23.5) / 4) : 0, clamp((flooded - 9) / 5));
  const dead = age >= 8 && (brown >= 0.35);
  // Yellowing begins with the oldest leaves. A leaf that never saw light has no green at all.
  const yellow = (i) => (dark ? 1 : clamp((flooded - 1.5 - i * 0.8) / 4));

  // Leaves: the first pair (one piece each), then leaves in three parts.
  const width = thrift * (shade ? 0.85 : 1);
  const first = dark ? 0.24 * smooth((age - 10) / 8) : width * smooth((age - 8.6) / 8);
  const threes = dark ? [] : opens.map((a, i) => ({ open: smooth((age - a + 2.4) / 9), size: width * (1 - 0.05 * i) })).filter((l) => l.open > 0);
  let leaves = !dark && age >= 10 ? 2 * (yellow(0) < 0.6) : 0;
  opens.forEach((a, i) => { if (!dark && age >= a && yellow(i + 1) < 0.6) leaves++; });
  if (dead) leaves = 0;
  const blooms = !dark && !shade && !flooded;
  const flowers = blooms ? smooth((age - 34) / 2) : 0;
  const pods = blooms && water !== 'little' && warmth < 35 ? clamp((age - 37) / 9.5) : 0;

  let stage;
  if (rotten) stage = 'rotten';
  else if (age === 0) stage = water === 'none' ? 'dry' : 'planted';
  else if (age < 2.6) stage = 'swollen';
  else if (age < 8) stage = 'root';
  else if (dead) stage = 'dead';
  else if (droop > 0.45) stage = 'wilting';
  else if (age < 9.6) stage = 'hook';
  else if (dark) stage = 'pale';
  else if (flooded > 2.5) stage = 'yellowing';
  else if (age < opens[0]) stage = 'pair';
  else if (pods > 0.3) stage = 'pods';
  else if (flowers > 0.5) stage = 'flowers';
  else stage = 'threes';

  return {
    day, age, up, light, water, warmth, dark, shade, flooded, rotten, dead, droop, brown, yellow, pieces, first, threes, leaves, flowers, pods, stage, thrift,
    level: water === 'much' ? clamp(day / FULL) : 0, // how full of water the soil is
    dryness: water === 'none' ? 1 : water === 'little' ? 0.5 : 0,
    hook: age >= 8 ? 1 - smooth((age - 8.6) / (dark ? 9 : 1.6)) : 1, // a stem in the dark keeps its hook
  };
}

/** The line of the stem, in cm from the soil, as points { x, y, a } (a: direction, 0 = straight up), and where the pieces join. */
export function stemLine(p) {
  const total = p.pieces.reduce((s, l) => s + l, 0), points = [{ x: 0, y: 0, a: 0 }], joints = [];
  const step = Math.max(0.12, total / 90), weak = p.dark ? p.droop : 0;
  let x = 0, y = 0, s = 0, next = p.pieces[0] ?? 0, k = 0;
  const lean = p.shade ? 0.10 : 0.03;
  while (s < total - 1e-9) {
    const ds = Math.min(step, total - s), u = (s + ds / 2) / total;
    const zigzag = k > 0 ? (k % 2 ? 1 : -1) * 0.07 : 0;
    // A starved stem goes limp from the tip down, a drowned one hangs its head.
    const bend = 0.92 - 0.62 * weak;
    const bow = weak ? 2.95 * Math.min(1, weak * 2.5) * smooth((u - bend + 0.12) / 0.3) : -1.1 * p.droop * smooth((u - 0.45) / 0.6);
    const a = lean * Math.sin(u * 2.6) + zigzag + bow;
    x += ds * Math.sin(a); y += ds * Math.cos(a); s += ds;
    points.push({ x, y, a });
    while (k < p.pieces.length && s >= next - 1e-9) { joints.push({ x, y, a, s }); k++; next += p.pieces[k] ?? Infinity; }
  }
  return { points, joints, total };
}

/** What a ruler shows: from the soil to the highest point of the stem, in cm. */
export function height(p) {
  return p.pieces.length ? Math.max(...stemLine(p).points.map((q) => q.y)) : 0;
}
