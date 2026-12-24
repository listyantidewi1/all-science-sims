// Draws one glass with its bean. Lengths are in cm; the origin is where the stem leaves the soil, at the front of the glass.
import { PARTS } from './organs.js';
import { clamp, smooth, stemLine, SEED_DEPTH, OUT } from './model.js';

const FILES = {
  organs: new URL('./organs.webp', import.meta.url).href,
  sun: new URL('./sun.webp', import.meta.url).href,
  shade: new URL('./shade.webp', import.meta.url).href,
  dark: new URL('./dark.webp', import.meta.url).href,
};
const FRONT = 0.9; // cm: the front of the soil lies this much lower in the picture than its middle
const DEEP = 10, WALL = 4.3; // cm: the soil in the glass, and half its width
const PLACE = { w: 52, h: 66, up: 58.8 }; // cm shown by the pictures of the places; `up`: above the foot of the glass

/** Loads the pictures. Until they are there (or if they never come) the same plant is drawn with plain shapes. */
export function loadPictures(onChange) {
  const pics = { looks: null, spots: {} };
  for (const [name, src] of Object.entries(FILES)) {
    const img = new Image();
    img.onload = () => {
      if (name === 'organs') { pics.looks = recolour(img); pics.spots = leafSpots(pics.looks.green); } else pics[name] = img;
      onChange();
    };
    img.src = src;
  }
  return pics;
}

// The sheet in the colours a leaf can have. Light and shade of the picture stay, only the colour changes.
function recolour(img) {
  const make = (fn) => {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0);
    if (!fn) return c;
    try {
      const data = g.getImageData(0, 0, c.width, c.height), d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        if (!d[i + 3]) continue;
        const l = (0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255;
        const [r, gr, b] = fn(l, d[i], d[i + 1], d[i + 2]);
        d[i] = r; d[i + 1] = gr; d[i + 2] = b;
      }
      g.putImageData(data, 0, 0);
    } catch { /* a browser that keeps pixels to itself: the leaves stay green, the words below still tell */ }
    return c;
  };
  return {
    green: make(null),
    pale: make((l, r, g, b) => [r * 1.12 + 26, g * 1.06 + 22, b * 0.9 + 10]),
    yellow: make((l) => { const v = 0.42 + l * 1.15; return [238 * v, 214 * v, 92 * v]; }),
    brown: make((l) => { const v = 0.28 + l * 1.15; return [172 * v, 124 * v, 72 * v]; }),
    dry: make((l, r, g, b) => [r * 1.15 + 58, g * 1.12 + 52, b * 1.08 + 44]),
  };
}

// Points spread over each leaf picture (cm from its foot), to find out how much of a leaf a label would cover.
function leafSpots(sheet) {
  const out = {}, step = 8;
  try {
    const g = sheet.getContext('2d', { willReadFrequently: true });
    for (const [name, [sx, sy, sw, sh, ax, ay, ppc]] of Object.entries(PARTS)) {
      if (!/^(p|t)\d$/.test(name)) continue;
      const d = g.getImageData(sx, sy, sw, sh).data;
      out[name] = [];
      for (let y = step / 2; y < sh; y += step) for (let x = step / 2; x < sw; x += step) {
        if (d[(Math.floor(y) * sw + Math.floor(x)) * 4 + 3] > 128) out[name].push([(x - ax) / ppc, (y - ay) / ppc]);
      }
    }
  } catch { /* no pixels to read: the label stays above the line */ }
  return out;
}

// Small random numbers that are the same every time
const rand = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

const LEAF_AT = ['t4', 't2', 't4', 't2', 't3', 't4'];

/** How far the leaves reach to the left and to the right of the glass's middle, in cm (measured in the pictures, rounded up). */
export function reach(p) {
  const far = (odd, cm) => Math.max(0, ...p.threes.map((l, i) => (i % 2 === odd ? cm * l.size * Math.min(1, 0.4 + 0.7 * l.open) : 0)));
  return {
    left: Math.max(1.8, 8.8 * p.first, far(1, 11.5)),
    right: Math.max(1.8, 10.3 * p.first, far(0, 12.2) + (p.shade ? 1 : 0), p.dark && p.droop > 0.3 ? 9 : 0),
  };
}
/** The ruler: how wide it is and how far it stands from the edge, in px. */
export const ruler = (s, w) => ({ wide: Math.max(2.4 * s, 30), gap: Math.max(4, w * 0.025) });

export function drawGlass(ctx, p, pics, box, o) {
  const { x0, y0, w, h } = box, { s, cx, ground } = o; // s: px per cm; ground: y of the soil line at the front
  const X = (x) => cx + x * s, Y = (y) => ground - y * s;
  const foot = ground - FRONT * s + 10.3 * s; // the middle of the foot of the glass
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, w, h);
  ctx.clip();

  // ---- The place
  const place = pics[p.light];
  if (place) {
    const k = Math.max(s, (cx - x0) / (PLACE.w / 2), (x0 + w - cx) / (PLACE.w / 2), (foot - y0) / PLACE.up);
    ctx.drawImage(place, cx - (PLACE.w / 2) * k, foot - PLACE.up * k, PLACE.w * k, PLACE.h * k);
  } else {
    ctx.fillStyle = { sun: '#dff0fb', shade: '#8fa3ad', dark: '#241a15' }[p.light];
    ctx.fillRect(x0, y0, w, h);
    ctx.fillStyle = { sun: '#c79b6a', shade: '#7a5a40', dark: '#3a271b' }[p.light];
    ctx.fillRect(x0, foot - 1.8 * s, w, y0 + h - foot + 1.8 * s);
  }
  // shadow of the glass on the board
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, 'rgba(20,10,0,0.5)');
  g.addColorStop(1, 'rgba(20,10,0,0)');
  ctx.save();
  ctx.translate(X(p.light === 'sun' ? 1.6 : 0.4), foot + 0.25 * s);
  ctx.scale(6.4 * s, 1.5 * s);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawRuler(ctx, p, o, box);

  // ---- One part of the picture sheet. size: 1 = as large as in life; turn: clockwise; mirror: to the left
  const part = (look, name, x, y, size = 1, turn = 0, mirror = false, alpha = 1, stretch = 1) => {
    const sheet = pics.looks?.[look], [sx, sy, sw, sh, ax, ay, ppc] = PARTS[name], k = (s / ppc) * size;
    if (size * s < 0.5 || alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.scale(mirror ? -1 : 1, 1);
    ctx.rotate(turn);
    ctx.scale(1, stretch);
    if (sheet) ctx.drawImage(sheet, sx, sy, sw, sh, -ax * k, -ay * k, sw * k, sh * k);
    else plainPart(ctx, look, name, k, sw, sh, ax, ay);
    ctx.restore();
    const c = Math.cos(turn), n = Math.sin(turn), big = s * size;
    if (alpha === 1) for (const [a, b] of pics.spots[name] ?? []) o.leaves.push([x + (mirror ? -1 : 1) * (a * c - b * n) * big, y + (a * n + b * c) * big]);
  };

  // ---- The glass with soil
  const mid = ground - FRONT * s;
  part('green', 'jar', cx, mid);
  if (p.dryness) part('dry', 'jar', cx, mid, 1, 0, false, p.dryness);
  if (p.level > 0) drawWater(ctx, p, X, Y, s);
  drawRoots(ctx, p, X, Y, s);
  drawSeed(ctx, p, X, Y, s, part);
  if (p.flooded > 0) {
    ctx.fillStyle = 'rgba(150,180,190,0.42)';
    ctx.beginPath();
    ctx.ellipse(cx, mid - 0.25 * s, WALL * s, FRONT * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = Math.max(1, s * 0.07);
    ctx.beginPath();
    ctx.ellipse(cx, mid - 0.25 * s, WALL * s, FRONT * s, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }
  // light on the front of the glass
  const shine = ctx.createLinearGradient(X(-WALL), 0, X(WALL), 0);
  for (const [at, a] of [[0, 0.02], [0.06, 0.30], [0.12, 0.05], [0.6, 0], [0.88, 0.02], [0.95, 0.16], [1, 0]]) shine.addColorStop(at, `rgba(255,255,255,${p.dark ? a * 0.5 : a})`);
  ctx.fillStyle = shine;
  ctx.beginPath(); // from the round front edge of the soil to the round foot
  ctx.ellipse(cx, mid, WALL * s, FRONT * s, 0, Math.PI, 0, true);
  ctx.ellipse(cx, mid + 9.7 * s, WALL * s, FRONT * s, 0, 0, Math.PI);
  ctx.closePath();
  ctx.fill();

  if (p.pieces.length && !p.rotten) drawPlant(ctx, p, X, Y, s, part);
  if (p.dark) { ctx.fillStyle = 'rgba(8,6,20,0.16)'; ctx.fillRect(x0, y0, w, h); }
  ctx.restore();
}

function drawWater(ctx, p, X, Y, s) {
  const top = p.flooded > 0 ? 0.25 : -DEEP + (DEEP - 0.1) * p.level, left = X(-WALL), wide = 2 * WALL * s, sag = FRONT * s;
  ctx.fillStyle = 'rgba(58,104,138,0.40)';
  ctx.beginPath();
  ctx.moveTo(left, Y(top) - sag);
  ctx.ellipse(X(0), Y(top) - sag, WALL * s, sag, 0, Math.PI, 0, true);
  ctx.lineTo(left + wide, Y(-DEEP) - sag);
  ctx.ellipse(X(0), Y(-DEEP) - sag, WALL * s, sag, 0, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  if (p.flooded > 0) return; // the water stands on the soil: drawGlass draws its surface
  ctx.strokeStyle = 'rgba(205,232,245,0.8)';
  ctx.lineWidth = Math.max(1, s * 0.08);
  ctx.beginPath();
  ctx.ellipse(X(0), Y(top) - sag, WALL * s, sag, 0, Math.PI, 0, true);
  ctx.stroke();
}

const mix = (a, b, u) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * clamp(u))).join(',')})`;

function drawRoots(ctx, p, X, Y, s) {
  if (p.age < 2.5 || p.rotten) return;
  const main = Math.min(DEEP - SEED_DEPTH - 0.35, (p.age - 2.5) * 1.15), size = p.dark ? 0.6 : p.thrift < 1 ? 0.75 : 1;
  const at = (d) => 0.35 * Math.sin(d * 0.9) + 0.12 * Math.sin(d * 2.3); // the main root is not quite straight
  ctx.lineCap = 'round';
  const rot = clamp((p.flooded - 2) / 6);
  const thread = (pts, thick) => {
    for (const [extra, color] of [[1.1, 'rgba(25,12,5,0.45)'], [0, mix([240, 230, 205], [120, 84, 52], rot)]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(0.6, thick * s) + extra;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
      ctx.stroke();
    }
  };
  for (let k = 0; k < 24; k++) {
    const d = 0.35 + k * 0.29;
    if (d > main - 0.5) break;
    const side = k % 2 ? 1 : -1, grown = Math.max(0, p.age - 4.6 - d * 0.8), full = (1.6 + 2.6 * rand(k)) * size, long = Math.min(full, grown * 0.42);
    if (long < 0.1) continue;
    const pts = [], start = at(d);
    for (let u = 0; u <= 1.001; u += 0.1) {
      const l = u * long, x = start + side * l * (0.95 - 0.12 * l / 3), y = -SEED_DEPTH - d - l * (0.28 + 0.4 * rand(k + 40)) - 0.09 * Math.sin(l * 4 + k);
      pts.push([clamp(x, -WALL + 0.25, WALL - 0.25), Math.max(-DEEP + 0.25, y)]);
    }
    for (let j = 2; j < 9; j += 2) {
      const more = Math.min(1.1, (grown - 6 - j * 0.6) * 0.16) * size;
      if (more > 0.1) thread([pts[j], [pts[j][0] + side * more * 0.6, Math.max(-DEEP + 0.2, pts[j][1] - more * (j % 4 ? 0.9 : -0.35))]], 0.045);
    }
    thread(pts, 0.075);
  }
  const pts = [];
  for (let u = 0; u <= 1.001; u += 0.05) pts.push([at(u * main), -SEED_DEPTH - u * main]);
  thread(pts, 0.17 * Math.min(1, 0.6 + p.age / 25));
}

function drawSeed(ctx, p, X, Y, s, part) {
  if (p.rotten) {
    part('brown', 'seed', X(0), Y(-SEED_DEPTH), 1.2, 0.1);
    ctx.fillStyle = 'rgba(60,40,20,0.35)';
    ctx.beginPath();
    ctx.ellipse(X(0), Y(-SEED_DEPTH), 0.9 * s, 0.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  const swell = 1 + 0.22 * smooth(p.age / 1.5);
  if (p.age < 5) { part('green', 'seed', X(0), Y(-SEED_DEPTH), swell, 0.08); return; }
  // From here the stem pushes up through the soil as a hook and pulls the two halves of the seed after it.
  if (p.age < 8) {
    const up = -SEED_DEPTH + (SEED_DEPTH - 0.05) * smooth((p.age - 5) / 3) + (OUT + 0.05) * smooth((p.age - 7.5) / 0.5);
    hook(ctx, p, X, Y, s, part, up);
  }
  const a = clamp((p.age - 5) * 2);
  ctx.globalAlpha = a; // the empty skin stays in the soil
  ctx.strokeStyle = '#6d2018';
  ctx.lineWidth = 0.16 * s;
  ctx.beginPath();
  ctx.ellipse(X(0.45), Y(-SEED_DEPTH - 0.1), 0.42 * s, 0.22 * s, 0.3, 0.2, Math.PI + 0.6);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

/** A round stem: dark at the edges, bright on the side of the window. pts: [x, y, radius] in px; `last`: the colour at the end, if it changes */
function stalk(ctx, pts, rgb, last) {
  if (pts.length < 2) return;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const tone = (c, k) => `rgb(${c.map((v) => Math.round(clamp(v * k, 0, 255))).join(',')})`;
  const shade = (k) => {
    if (!last) return tone(rgb, k);
    const [x0, y0] = pts[0], [x1, y1] = pts.at(-1), g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0.45, tone(rgb, k));
    g.addColorStop(1, tone(last, k));
    return g;
  };
  for (const [wide, k, move] of [[1, 0.62, 0], [0.74, 1, -0.08], [0.3, 1.28, -0.3]]) {
    ctx.strokeStyle = shade(k);
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay, ar] = pts[i - 1], [bx, by, br] = pts[i], r = Math.max(0.55, (ar + br) / 2);
      ctx.lineWidth = 2 * r * wide;
      ctx.beginPath();
      ctx.moveTo(ax + move * ar, ay);
      ctx.lineTo(bx + move * br, by);
      ctx.stroke();
    }
  }
}

const IVORY = [238, 230, 190], GREEN = [122, 168, 72], BROWN = [150, 112, 70];
const blend = (a, b, u) => a.map((v, i) => v + (b[i] - v) * clamp(u));

// The bent young stem with the two halves of the seed; `top` is the highest point of the bend (cm)
function hook(ctx, p, X, Y, s, part, top) {
  const r = 0.55, side = 0.95 * r, pts = [], low = Math.min(-SEED_DEPTH, top - r - 0.2);
  for (let y = low; y < top - r; y += 0.2) pts.push([X(0), Y(y), 0.2 * s]);
  for (let a = Math.PI; a > 0.25; a -= 0.25) pts.push([X(r + r * Math.cos(a)), Y(top - r + r * Math.sin(a)), 0.19 * s]);
  part('green', 'hook', X(2 * side + 0.05), Y(top - r - 0.55), 0.86, 1.25);
  stalk(ctx, pts, blend(IVORY, GREEN, p.dark ? 0 : (p.age - 7.5) / 2));
}

function drawPlant(ctx, p, X, Y, s, part) {
  const line = stemLine(p), { points, joints, total } = line;
  if (total < 1.25 && p.hook > 0.35) { hook(ctx, p, X, Y, s, part, total); return; }
  const thin = p.dark ? 0.62 : p.shade ? 0.78 : 0.8 + 0.2 * p.thrift, grow = 0.72 + 0.28 * clamp((p.age - 9) / 16);
  const base = blend(blend(GREEN, IVORY, p.dark ? 1 : p.shade ? 0.22 : 0), BROWN, p.brown);
  const yellowed = blend(base, [214, 196, 96], p.dark ? 0 : clamp((p.flooded - 5) / 5) * (1 - p.brown));
  const radius = (u) => (0.27 - 0.13 * u) * thin * grow * s;
  const upper = joints.filter((j) => j.s < total - 1e-6 || j === joints.at(-1));
  const at = (k) => joints[Math.min(k, joints.length - 1)] ?? points.at(-1);
  const tip = points.at(-1);

  // Every leaf: where its stalk starts, which way it points, how large and how old it is.
  const leaves = [];
  const look = (i) => { const y = p.yellow(i); return { y, brown: p.brown }; };
  if (p.first > 0.02) for (const side of [1, -1]) {
    const open = smooth((p.age - 9.2) / 3.2);
    leaves.push({ from: at(1), side, stalk: 3.1 * p.first, angle: 0.30 + 0.72 * open, size: Math.max(0.12, p.first), name: side > 0 ? 'p1' : 'p2', closed: (1 - open) * 1.0, back: side < 0, wilted: 'p3', ...look(0) });
  }
  p.threes.forEach((l, i) => {
    const side = i % 2 ? -1 : 1, from = at(i + 2), name = LEAF_AT[i];
    leaves.push({ from, side, stalk: 4.8 * l.open * l.size, angle: name === 't3' ? 0.75 : 0.62 + 0.42 * l.open - i * 0.05, size: l.size * (0.2 + 0.8 * l.open), name, young: 1 - smooth((l.open - 0.12) / 0.3), back: name === 't2' || name === 't4', wilted: 't5', ...look(i + 1) });
  });

  const drawLeaf = (l) => {
    const droop = p.droop, a = l.from.a + l.side * (l.angle + 0.5 * droop), len = l.stalk;
    // the stalk of the leaf rises and bends outwards; on a wilting plant it sinks
    const pts = [], sx = l.from.x, sy = l.from.y;
    let x = sx, y = sy;
    for (let k = 0; k < 8; k++) {
      const b = a + l.side * (k / 7) * (0.25 + 1.3 * droop);
      x += (len / 8) * Math.sin(b); y += (len / 8) * Math.cos(b);
      pts.push([X(x), Y(y), (0.10 - 0.03 * (k / 7)) * thin * grow * s * 1.1]);
    }
    if (len > 0.15) stalk(ctx, [[X(sx), Y(sy), 0.11 * thin * grow * s], ...pts], yellowed);
    const turn = droop * 0.5 - (l.closed ?? 0) * 1.1, mirror = l.side < 0, ex = X(x), ey = Y(y);
    const limp = droop > 0.5;
    const show = (name, size, rot) => {
      const c = l.brown > 0 ? [['yellow', 1], ['brown', l.brown]] : l.y > 0 ? [[p.shade ? 'pale' : 'green', 1], ['yellow', l.y]] : [[p.shade ? 'pale' : 'green', 1]];
      for (const [lk, al] of c) part(lk, name, ex, ey, size, rot, mirror, al);
      if (l.young > 0.3 && l.y === 0 && !l.brown) part('pale', name, ex, ey, size, rot, mirror, 0.55 * l.young);
    };
    // One picture at a time (folded, open or limp): two half seen through each other look like a ghost. A leaf is drawn
    // open from the day on which bean() counts it.
    if (l.young > 0.9) show('t6', l.size * 1.45, turn);
    else if (limp) show(l.wilted, l.size, 0.1);
    else show(l.name, l.size, turn);
  };

  for (const l of leaves) if (l.back) drawLeaf(l);
  drawPods(p, part, at, X, Y, s, ctx, true);

  // main stem; under the soil it can be seen through the glass
  const pale = blend(blend(IVORY, yellowed, 0.2), BROWN, p.brown); // no light, no green
  stalk(ctx, [[X(0), Y(-SEED_DEPTH), radius(0)], [X(0), Y(0), radius(0)]], pale, yellowed);
  stalk(ctx, [[X(0), Y(0.1), radius(0)], ...points.map((q, i) => [X(q.x), Y(q.y), radius(i / (points.length - 1))])], yellowed);
  if (upper.length > 2 && !p.dark) for (const j of joints.slice(1, -1)) { // the stem is a little thicker where a leaf begins
    ctx.fillStyle = `rgb(${yellowed.map((v) => Math.round(v * 0.82)).join(',')})`;
    ctx.beginPath();
    ctx.ellipse(X(j.x), Y(j.y), radius(j.s / total) * 1.25, radius(j.s / total) * 0.8, j.a, 0, Math.PI * 2);
    ctx.fill();
  }

  // the two halves of the seed: food for the young plant; they shrink and fall off
  const store = (p.dark ? 1 - smooth((p.age - 14) / 8) : 1 - smooth((p.age - 13) / 6)) * (1 - p.brown), j0 = p.pieces.length > 1 ? at(0) : tip;
  if (store > 0) {
    const cot = p.dark ? 'yellow' : p.brown > 0.1 ? 'brown' : 'green';
    if (store > 0.35) part(cot, 'cots', X(j0.x), Y(j0.y), 0.55 + 0.4 * store, j0.a * 0.5);
    else if (store > 0.12) part('green', 'dryc', X(j0.x), Y(j0.y), 0.8);
  }
  if (p.dark && p.hook > 0.2 && !p.dead) { // in the dark the tip stays bent, with small folded leaves
    const bend = [], r = 0.5;
    for (let a = Math.PI; a > Math.PI * (1 - p.hook); a -= 0.25) bend.push([X(tip.x + r + r * Math.cos(a)), Y(tip.y + r * Math.sin(a)), 0.12 * s]);
    stalk(ctx, bend, yellowed);
  }
  for (const l of leaves) if (!l.back) drawLeaf(l);
  drawPods(p, part, at, X, Y, s, ctx, false);
  if (!p.dark && p.age > 11 && p.flowers < 0.2 && !p.dead && p.droop < 0.5) part('pale', 't6', X(tip.x), Y(tip.y), 0.28 * p.thrift, -0.6);
}

function drawPods(p, part, at, X, Y, s, ctx, back) {
  if (!p.flowers) return;
  const spots = [[7, 0.2, 1], [6, -0.9, -1], [5, 0.9, 1], [4, -0.8, -1], [3, 0.7, 1]];
  spots.forEach(([k, dx, side], i) => {
    if ((i % 2 === 1) !== back) return;
    const j = at(k), pod = clamp((p.pods - i * 0.05) / 0.85), long = 3.2 * p.flowers;
    const x = j.x + side * long * 0.62 + dx * 0.4, y = j.y + long * 0.72 * (1 - 0.6 * smooth(pod));
    stalk(ctx, [[X(j.x), Y(j.y), 0.1 * s], [X((j.x + x) / 2 - side * 0.2), Y((j.y + y) / 2 + 0.3), 0.09 * s], [X(x), Y(y), 0.08 * s]], GREEN);
    if (pod > 0) {
      const size = 0.16 + 0.84 * pod;
      part('green', 'pod', X(x), Y(y), 0.5 + 0.5 * pod, side * -0.12, side < 0, 1, size / (0.5 + 0.5 * pod));
      part('green', 'pod', X(x + side * 0.5), Y(y + 0.3), 0.45 + 0.45 * pod, side * -0.32, side < 0, 1, (size * 0.86) / (0.45 + 0.45 * pod));
    }
    const bloom = 1 - smooth((pod - 0.05) / 0.25);
    if (bloom > 0) for (const [ox, oy, sz, t] of [[0, 0, 0.95, -0.1], [0.75, -0.55, 0.9, 0.5], [-0.5, 0.75, 0.8, -0.5]]) {
      part('green', p.flowers < 0.5 ? 'bud' : 'flower', X(x + side * ox), Y(y + oy), sz * (0.5 + 0.5 * p.flowers), t, side < 0, bloom);
    }
  });
}

function drawRuler(ctx, p, o, box) {
  const { s, ground } = o, { wide, gap } = ruler(s, box.w), x = box.x0 + box.w - wide - gap;
  const foot = ground - FRONT * s + 10.3 * s, top = ground - 51.5 * s, Y = (y) => ground - y * s;
  const g = ctx.createLinearGradient(x, 0, x + wide, 0);
  for (const [at, c] of [[0, '#d9b777'], [0.12, '#f3d99e'], [0.7, '#ecca85'], [1, '#b98f4f']]) g.addColorStop(at, c);
  ctx.fillStyle = 'rgba(20,10,0,0.22)';
  ctx.fillRect(x + 2, top + 3, wide + 1.5, foot - top);
  ctx.fillStyle = g;
  ctx.fillRect(x, top, wide, foot - top);
  ctx.strokeStyle = '#3b2611';
  ctx.fillStyle = '#2a1a0a';
  const small = s >= 8, size = Math.max(11, Math.min(15, s * 0.95));
  ctx.font = `600 ${size}px system-ui, sans-serif`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let c = 0; c <= 50; c++) {
    if (!small && c % 5) continue;
    const y = Y(c), l = c % 5 === 0 ? 0.3 : 0.16;
    if (y < box.y0 - 10) break;
    ctx.lineWidth = c % 5 === 0 ? 1.5 : 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + wide * l, y);
    ctx.stroke();
    if (c % 5 === 0) ctx.fillText(String(c), x + wide - 3, y);
  }
  ctx.fillStyle = '#5a4021';
  ctx.font = `600 ${Math.max(10, size - 2)}px system-ui, sans-serif`;
  ctx.fillText('cm', x + wide - 3, Y(0) + Math.max(14, 1.4 * s));
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  o.rulerX = x;
}

// ---- Plain shapes, for as long as the pictures are not there
const FLAT = { green: '#4d8f35', pale: '#8fbf5f', yellow: '#d8c04e', brown: '#8a6238', dry: '#8b7763' };
function plainPart(ctx, look, name, k, sw, sh, ax, ay) {
  const box = [-ax * k, -ay * k, sw * k, sh * k], c = FLAT[look];
  ctx.fillStyle = c;
  if (name === 'jar') {
    ctx.fillStyle = look === 'dry' ? '#8b7763' : '#4a3222';
    ctx.fillRect(box[0] + box[2] * 0.02, -0.2 * 40 * k, box[2] * 0.96, box[3] + box[1] - 6 * k);
    ctx.strokeStyle = 'rgba(200,220,230,0.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(...box);
    return;
  }
  if (name === 'seed') ctx.fillStyle = look === 'brown' ? '#5b3d22' : '#8c2a20';
  if (name === 'flower' || name === 'bud') ctx.fillStyle = '#f3e8f8';
  const leaf = (x0, y0, len, turn, fat) => {
    ctx.save();
    ctx.translate(x0, y0);
    ctx.rotate(turn);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.1, -len * fat, len * 0.7, -len * fat, len, 0);
    ctx.bezierCurveTo(len * 0.7, len * fat, len * 0.1, len * fat, 0, 0);
    ctx.fill();
    ctx.restore();
  };
  const long = 7 * 26 * k;
  if (/^t[1-5]/.test(name)) { leaf(0, 0, long, 0.35, 0.4); leaf(0, 0, long * 0.85, 1.7, 0.4); leaf(0, 0, long * 0.8, -0.7, 0.35); }
  else if (/^p|^t6/.test(name) && name !== 'pod') leaf(0, 0, name === 't6' ? 4 * 40 * k : long, name === 'p3' ? 1.2 : name === 't6' ? -0.7 : 0.2, 0.4);
  else { ctx.beginPath(); ctx.ellipse(box[0] + box[2] / 2, box[1] + box[3] / 2, box[2] / 2, box[3] / 2, 0, 0, Math.PI * 2); ctx.fill(); }
}
