import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { HOURS, RAIN_HOURS, BANK, SAMPLES, day, fallen, floods, shownHeight, barrows, land } from './model.js';
import forestUrl from './forest.webp';
import bareUrl from './bare.webp';
import partsUrl from './parts.webp';

const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
// The land is 12 units wide and 3.2 deep, seen from 28 degrees above without perspective (renders/forest-and-flood/scene.py).
const WIDE = 12, DEPTH = 3.2, COS = Math.cos((28 * Math.PI) / 180), SIN = Math.sin((28 * Math.PI) / 180);
const LOW = -0.9 * COS, BLOCK = 5.75 * COS + DEPTH * SIN - LOW, TALL = 9.3;  // heights in the picture, from the lower edge of the block
const PARTS = {                                                             // places in parts.webp: x, w, h in pixels; frame in units
  tree1: { x: 0, w: 220, h: 253, left: -1, bottom: -0.15, units: 2 },
  tree2: { x: 220, w: 220, h: 292, left: -1, bottom: -0.15, units: 2 },
  palm: { x: 440, w: 220, h: 262, left: -0.95, bottom: -0.15, units: 2.1 },
  house: { x: 660, w: 220, h: 204, left: -0.9, bottom: -0.12, units: 1.8 },
};
const COLOR = { leaves: '#2f9e44', soaked: '#3548a8', ran: '#1c9fd8', forest: '#1f8a3b', bare: '#c2541b' };
const HOUSES = [{ x: 11.15, y: 2.05, s: 0.8 }, { x: 10.85, y: 0.45, s: 1 }];

/** The same row of numbers every time, 0 … 1. */
function random(seed) {
  let a = seed;
  return () => { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; };
}

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);
  const cv = createCanvas(picture, { aspect: (w) => (w < 700 ? 360 / 706 : 830 / 494) });
  cv.canvas.setAttribute('role', 'img');

  const params = { forest: 100, rain: 100, wet: false };
  let hour = 0, playing = false, now = 0, dirty = true, size = -1, days;

  const pics = {};
  for (const [k, url] of Object.entries({ forest: forestUrl, bare: bareUrl, parts: partsUrl })) {
    const img = new Image();
    img.onload = () => { pics[k] = img; dirty = true; };
    img.src = url;
  }

  // ---- Fixed places for the trees and the rain
  const rnd = random(19), trees = [];
  for (let i = 0; i < 40; i++) {
    const col = i % 10, line = Math.floor(i / 10);
    trees.push({ x: 0.35 + (col + 0.5 * (line % 2) + 0.35 * (rnd() - 0.5)) * 0.67, y: 0.32 + (line + 0.4 * (rnd() - 0.5)) * 0.85, kind: ['tree1', 'tree2', 'tree1', 'tree2', 'palm'][Math.floor(rnd() * 5)], s: 0.74 + 0.2 * rnd(), order: rnd() });
  }
  [...trees].sort((a, b) => a.order - b.order).forEach((t, i) => { t.order = i; });
  trees.sort((a, b) => b.y - a.y);
  const drops = Array.from({ length: 150 }, () => ({ x: rnd(), y: rnd(), v: 0.85 + 0.4 * rnd() }));
  // seven small streams on the slope, each with a side stream that joins it; the order in which they appear is mixed
  const rills = [3, 0, 5, 2, 6, 1, 4].map((i) => {
    const off = rnd() * 40, from = 0.2 + 2.2 * rnd(), wide = 0.8 + 0.5 * rnd();
    return { from, wide, y: (x) => Math.min(3.1, Math.max(0.06, 0.24 + 0.43 * i + 0.11 * Math.sin(1.5 * x + off) + 0.04 * Math.sin(4.3 * x + 2 * off))),
      side: [i % 2 ? 1 : -1].map((k) => { const at = from + 0.5 + 1.6 * rnd() + (k > 0 ? 1.3 : 0); return { from: at, to: at + 1.1 + 0.8 * rnd(), k }; }) };
  });

  // ---- The state of a slope at this hour
  const at = (d, t) => { const i = Math.min(SAMPLES, t * 10), a = Math.floor(i), b = Math.min(SAMPLES, a + 1); return d.level[a] + (d.level[b] - d.level[a]) * (i - a); };
  const high = (d) => { let h = 0; for (let i = 0; i <= Math.min(SAMPLES, Math.round(hour * 10)); i++) h = Math.max(h, d.level[i]); return h; };
  const rate = () => fallen(hour + 0.1) - fallen(hour - 0.1);                     // 0 … 0.067
  function compute() {
    days = [
      { key: 'forest', cover: params.forest / 100, ...day(params.rain, params.forest / 100, params.wet) },
      { key: 'bare', cover: 0, ...day(params.rain, 0, params.wet) },
    ];
    toStart();
  }
  function toStart() { hour = 0; playing = false; said(); }

  // ---- Drawing. A place in a panel: units to pixels of the sheet.
  function write(ctx, text, x, y, { px = 12, bold = false, color = '#14202e', align = 'left', line = null } = {}) {
    ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align;
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeText(text, x, y); }
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  }
  function box(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fill(); }
  /** The line of the land at the front edge, from x0 to x1. */
  function along(ctx, X, Y, x0, x1, depth = 0, y = 0, back = false) {
    const n = 48;
    for (let i = 0; i <= n; i++) { const x = back ? x1 - ((x1 - x0) * i) / n : x0 + ((x1 - x0) * i) / n; ctx.lineTo(X(x), Y(land(x) - depth, y)); }
  }

  function drawSlope(ctx, d, left, top, w, small) {
    const U = w / WIDE, h = TALL * U, X = (x) => left + x * U, Y = (z, y = 0) => top + h - (z * COS + y * SIN - LOW) * U;
    const p = d.parts(hour), force = params.rain ? rate() / 0.067 : 0, strong = Math.min(1, params.rain / 120), raining = force > 0.02;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(left, top, w, h, 10); ctx.clip();
    // sky and clouds
    const grey = raining ? 0.35 + 0.65 * strong * Math.min(1, force * 1.6) : 0, sky = ctx.createLinearGradient(0, top, 0, top + h * 0.75), mix = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * grey))})`;
    sky.addColorStop(0, mix([98, 164, 214], [88, 102, 118])); sky.addColorStop(1, mix([205, 229, 242], [165, 178, 188]));
    ctx.fillStyle = sky; ctx.fillRect(left, top, w, h);
    const cloud = params.rain && hour < RAIN_HOURS + 1.5 ? Math.min(1, (RAIN_HOURS + 1.5 - hour) / 1.5) : 0;
    if (cloud) for (let i = 0; i < 9; i++) {
      const cx = left + w * (0.02 + 0.12 * i), cy = top + h * (0.015 + 0.035 * ((i * 7) % 3)), r = w * (0.12 + 0.02 * ((i * 5) % 3)), g = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r), c = Math.round(205 - 105 * strong);
      g.addColorStop(0, `rgba(${c},${c + 6},${c + 14},${0.95 * cloud})`); g.addColorStop(1, `rgba(${c},${c + 6},${c + 14},0)`);
      ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    }
    // the land
    const y0 = top + h - BLOCK * U;
    if (pics.forest && pics.bare) {
      if (d.cover < 1) ctx.drawImage(pics.bare, left, y0, w, BLOCK * U);
      if (d.cover) { ctx.globalAlpha = d.cover; ctx.drawImage(pics.forest, left, y0, w, BLOCK * U); ctx.globalAlpha = 1; }
    } else {
      ctx.fillStyle = d.cover > 0.5 ? '#5f8b3a' : '#b5713f'; ctx.beginPath(); ctx.moveTo(X(0), Y(land(0), DEPTH)); along(ctx, X, Y, 0, WIDE, 0, DEPTH); along(ctx, X, Y, 0, WIDE, 0, 0, true); ctx.fill();
      ctx.fillStyle = '#8a5a35'; ctx.beginPath(); ctx.moveTo(X(0), Y(-0.9)); along(ctx, X, Y, 0, WIDE); ctx.lineTo(X(WIDE), Y(-0.9)); ctx.fill();
    }
    // water in the soil: what was there before, and what this rain adds
    const soil = (deep, color) => { ctx.fillStyle = color; ctx.beginPath(); along(ctx, X, Y, 0, 7.6); along(ctx, X, Y, 0, 7.6, deep, 0, true); ctx.fill(); };
    if (params.wet) soil(1.3, 'rgba(38,58,130,.30)');
    if (p.soaked) soil(0.03 + p.soaked * 0.0105, 'rgba(38,66,180,.52)');
    // brown where the water carries soil; a little bare land is enough to make a river brown
    const level = at(d, hour), dirt = Math.sqrt(1 - d.cover), mud = dirt * Math.min(1, (level - 0.5) / 1.2);
    // from blue to brown, by way of a greenish brown and not of grey
    const mixed = (a, b, k, alpha) => `rgba(${a.map((v, i) => Math.round(v + (b[i] - v) * k + [8, 2, -18][i] * 4 * k * (1 - k)))},${alpha})`;
    // water that runs down the slope: small streams that join each other and grow
    const speed = d.parts(Math.min(HOURS, hour + 0.1)).ran - d.parts(Math.max(0, hour - 0.1)).ran, wetness = Math.min(1, speed / 8);
    if (wetness > 0.02) {
      const thick = 0.8 + 3.2 * Math.sqrt(wetness), END = 7.57;
      const stream = (from, to, y, w0, w1, color, more = 0) => { // a band that grows from w0 to w1
        const side = (k) => { for (let i = 0; i <= 30; i++) { const u = k > 0 ? i / 30 : 1 - i / 30, x = from + (to - from) * u; ctx.lineTo(X(x), Y(land(x), y(x)) + k * ((w0 + (w1 - w0) * Math.sqrt(u)) / 2 + more) + (more ? 0.5 : 0)); } };
        ctx.fillStyle = color; ctx.beginPath(); side(1); side(-1); ctx.fill();
      };
      const shown = rills.slice(0, Math.max(2, Math.round(rills.length * Math.sqrt(wetness))));
      const edge = mixed([30, 58, 40], [84, 44, 20], dirt, 0.6), body = mixed([126, 172, 192], [202, 164, 122], dirt, 0.92);
      for (const [color, more] of [[edge, 0.8], [body, 0]]) for (const r of shown) {
        for (const q of r.side) { const y = (x) => { const u = Math.min(1, (x - q.from) / (q.to - q.from)); return Math.min(3.15, Math.max(0.03, r.y(x) + q.k * 0.3 * (1 - u * u))); }; stream(q.from, q.to, y, 0.3, thick * 0.55, color, more); }
        stream(r.from, END, r.y, 0.4, thick * r.wide * 1.25, color, more);
      }
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.lineWidth = 0.9; // light on the moving water
      for (const r of shown) for (let k = 0; k < 4; k++) {
        const x = r.from + ((now * 1.3 * r.wide + (k * (END - r.from)) / 4) % (END - r.from)), to = Math.min(END, x + 0.16);
        ctx.beginPath(); ctx.moveTo(X(x), Y(land(x), r.y(x))); ctx.lineTo(X(to), Y(land(to), r.y(to))); ctx.stroke();
      }
    }
    // the river
    const over = floods(level), z = over ? 0.6 + (1.4 * level) / BANK : Math.min(2, 0.6 + (1.4 * level) / BANK);
    const tone = (a, b, alpha) => mixed(a, b, mud, alpha);
    let xa = 7.6 + ((2 - z) / 1.4) * 0.35, xb = 9.4 - ((2 - z) / 1.4) * 0.35;
    if (over) { xb = WIDE; xa = 7.6; while (xa > 0 && land(xa) < z) xa -= 0.05; }
    // seen from above the surface goes back into the picture: it is light, so that nobody takes its far edge for the height
    const top2 = ctx.createLinearGradient(0, Y(z), 0, Y(z, DEPTH));
    top2.addColorStop(0, tone([84, 156, 188], [176, 124, 76], 0.95)); top2.addColorStop(1, tone([168, 208, 224], [206, 172, 136], 0.95));
    ctx.fillStyle = top2;
    ctx.beginPath(); ctx.moveTo(X(xa), Y(z)); ctx.lineTo(X(xb), Y(z)); ctx.lineTo(X(xb), Y(z, DEPTH)); ctx.lineTo(X(xa), Y(z, DEPTH)); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.38)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) {
      const y = ((((i * 0.37 - now * 0.35) % DEPTH) + DEPTH) % DEPTH), a = xa + (xb - xa) * (0.12 + 0.5 * ((i * 0.618) % 1)), b = Math.min(xb - 0.05, a + 0.45);
      ctx.beginPath(); for (let k = 0; k <= 8; k++) ctx.lineTo(X(a + ((b - a) * k) / 8), Y(z, y) + Math.sin(k * 1.2 + i) * 1.1); ctx.stroke();
    }
    ctx.fillStyle = tone([40, 98, 128], [128, 80, 42], 0.95); // the cut through the water at the front
    ctx.beginPath(); ctx.moveTo(X(xb), Y(z)); ctx.lineTo(X(xa), Y(z)); along(ctx, X, Y, xa, xb); ctx.fill();
    // trees and houses
    const part = (name, x, y, s, up = land(x), clip = null) => {
      const q = PARTS[name], uw = q.units * s, uh = (uw * q.h) / q.w, px = X(x) + q.left * s * U, py = Y(up, y) - (uh + q.bottom * s) * U;
      ctx.save();
      if (clip !== null) { ctx.beginPath(); ctx.rect(left, top, w, Math.max(0, Y(clip, y) - top)); ctx.clip(); }
      if (pics.parts) ctx.drawImage(pics.parts, q.x, 0, q.w, q.h, px, py, uw * U, uh * U);
      else if (name === 'house') { ctx.fillStyle = '#efe6cf'; ctx.fillRect(px + 6, py + uh * U * 0.45, uw * U - 12, uh * U * 0.5); ctx.fillStyle = '#b5482b'; ctx.beginPath(); ctx.moveTo(px, py + uh * U * 0.48); ctx.lineTo(px + (uw * U) / 2, py); ctx.lineTo(px + uw * U, py + uh * U * 0.48); ctx.fill(); }
      else { ctx.fillStyle = '#6b4a2f'; ctx.fillRect(X(x) - 2, py + uh * U * 0.5, 4, uh * U * 0.45); ctx.fillStyle = '#2f7d32'; ctx.beginPath(); ctx.arc(X(x), py + uh * U * 0.36, uw * U * 0.36, 0, 7); ctx.fill(); }
      ctx.restore();
    };
    const count = Math.round(d.cover * trees.length);
    for (const t of trees) if (t.order < count) {
      ctx.fillStyle = 'rgba(10,20,5,.28)'; ctx.beginPath(); ctx.ellipse(X(t.x + 0.12), Y(land(t.x), t.y), 0.42 * U * t.s, 0.17 * U * t.s, 0.35, 0, 7); ctx.fill();
      part(t.kind, t.x, t.y, t.s);
    }
    for (const o of HOUSES) {
      if (over) { ctx.globalAlpha = 0.3; part('house', o.x, o.y, o.s, 2); ctx.globalAlpha = 1; } // what is under water shows faintly
      part('house', o.x, o.y, o.s, 2, over ? z : null);
    }
    // rain in front of everything that stands on the land
    if (raining) {
      ctx.save();
      ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left + w, top); for (let x = WIDE; x > -0.01; x -= 0.05) ctx.lineTo(X(x), Y(x > xa && x < xb + 0.01 ? Math.max(land(x), z) : land(x))); ctx.clip(); // not into the cut through soil and water
      ctx.strokeStyle = 'rgba(235,244,252,.62)'; ctx.lineWidth = 1.1; ctx.beginPath();
      for (const o of drops.slice(0, Math.round(drops.length * (0.12 + 0.88 * strong) * Math.sqrt(force)))) {
        const y = top + ((o.y + now * 1.5 * o.v) % 1) * h, x = left + o.x * w * 1.06 - (y - top) * 0.06; ctx.moveTo(x, y); ctx.lineTo(x - 1, y + 11);
      }
      ctx.stroke(); ctx.restore();
    }
    // the measuring staff: metres above the bed of the river; the white line leads from the front edge of the water to it
    ctx.strokeStyle = 'rgba(20,30,40,.7)'; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(X(xa), Y(z)); ctx.lineTo(X(over ? 9.52 : xb), Y(z)); ctx.lineTo(X(9.52), Y(z)); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.8; ctx.stroke();
    const sx = X(9.52), zm = (m) => 0.6 + (1.4 * m) / BANK, px = small ? 10.5 : 11;
    ctx.fillStyle = '#fbfbf6'; ctx.fillRect(sx, Y(zm(5)), 6, Y(zm(0)) - Y(zm(5)));
    for (let m = 0; m <= 5; m++) {
      ctx.fillStyle = m % 2 ? '#c92a2a' : '#343a40';
      if (m < 5) ctx.fillRect(sx, Y(zm(m + 1)), 6, (Y(zm(m)) - Y(zm(m + 1))) / 2);
      write(ctx, m === 5 ? '5 m' : String(m), sx + 10, Y(zm(m)) + 4, { px, bold: true, color: '#fff', line: 'rgba(20,20,20,.75)' });
    }
    const hi = high(d);
    if (hour > 0 && params.rain) { const y = Y(zm(hi)); ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = '#3b2f00'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx - 10, y - 6); ctx.lineTo(sx - 10, y + 6); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // name of the slope
    const name = d.key === 'bare' ? T('Cleared slope', 'Lereng gundul') : T(`Forest: ${params.forest}%`, `Hutan: ${params.forest}%`), big = small ? 13 : 14;
    ctx.font = `700 ${big}px ${FONT}`;
    box(ctx, left + 8, top + 8, ctx.measureText(name).width + 28, big + 12, 'rgba(255,255,255,.93)');
    ctx.fillStyle = COLOR[d.key]; ctx.fillRect(left + 14, top + 13 + big / 2 - 4, 8, 8);
    write(ctx, name, left + 27, top + big + 12, { px: big, bold: true });
    // where the rain went: a glass with three layers
    const tw = small ? 152 : 164, tx = left + w - tw - 8, ty = top + 8, th = 3.35 * U, glass = th - 38, scale = glass / 250, gx = tx + 10, gw = 22, gy = ty + 28 + glass;
    box(ctx, tx, ty, tw, th, 'rgba(255,255,255,.93)');
    write(ctx, T(`Rain: ${p.rain} mm`, `Hujan: ${p.rain} mm`), tx + 9, ty + 18, { px: big - 1, bold: true });
    let y = gy;
    for (const k of ['ran', 'soaked', 'leaves']) { const q = p[k] * scale; ctx.fillStyle = COLOR[k]; ctx.fillRect(gx, y - q, gw, q); y -= q; }
    ctx.strokeStyle = '#5c6b78'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(gx, gy - glass); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.lineTo(gx + gw, gy - glass); ctx.stroke();
    const names = { leaves: T('on the leaves', 'di daun'), soaked: T('soaked in', 'meresap'), ran: T('ran off', 'mengalir') };
    ['leaves', 'soaked', 'ran'].forEach((k, i) => {
      const ly = gy - glass + 12 + (i * (glass - 14)) / 2;
      ctx.fillStyle = COLOR[k]; ctx.fillRect(gx + gw + 9, ly - 8, 8, 8);
      write(ctx, names[k], gx + gw + 21, ly, { px: small ? 11.5 : 12 });
      write(ctx, String(p[k]), tx + tw - 8, ly, { px: small ? 11.5 : 12.5, bold: true, align: 'right' });
    });
    ctx.restore();
  }

  function drawGraph(ctx, x, y, w, h, small) {
    box(ctx, x, y, w, h, '#fffef9');
    const px = small ? 11 : 12, l = x + 34, r = x + w - 14, t = y + 30, b = y + h - 22, X = (v) => l + ((r - l) * v) / HOURS, Y = (m) => b - ((b - t) * m) / 5;
    write(ctx, T('Height of the river in metres', 'Tinggi air sungai dalam meter'), x + 10, y + 18, { px: px + 1, bold: true });
    ctx.fillStyle = 'rgba(28,159,216,.16)'; ctx.fillRect(X(0), t, X(RAIN_HOURS) - X(0), b - t);
    write(ctx, T('rain', 'hujan'), l + 5, t + px, { px, color: '#0b6a94' });
    ctx.lineWidth = 1;
    for (let m = 0; m <= 5; m++) { ctx.strokeStyle = 'rgba(20,32,46,.14)'; ctx.beginPath(); ctx.moveTo(l, Y(m)); ctx.lineTo(r, Y(m)); ctx.stroke(); write(ctx, String(m), l - 7, Y(m) + 4, { px, align: 'right' }); }
    for (let v = 0; v <= HOURS; v += 6) write(ctx, v === HOURS ? T('24 hours', '24 jam') : String(v), v === HOURS ? r + 6 : X(v), b + 15, { px, align: v === HOURS ? 'right' : 'center' });
    ctx.strokeStyle = '#7a1f1f'; ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.moveTo(l, Y(BANK)); ctx.lineTo(r, Y(BANK)); ctx.stroke(); ctx.setLineDash([]);
    write(ctx, T('top of the bank', 'tepi sungai'), r, Y(BANK) + px + 2, { px, color: '#7a1f1f', align: 'right' });
    ctx.fillStyle = '#fffef9'; ctx.fillRect(r - (small ? 112 : 132), t - 2, small ? 112 : 132, 2 * px + 9);
    const lineNames = [T(`forest ${params.forest}%`, `hutan ${params.forest}%`), T('cleared', 'gundul')];
    days.forEach((d, i) => {
      ctx.strokeStyle = COLOR[d.key]; ctx.lineWidth = 2.6; ctx.setLineDash(i ? [] : [10, 3]);
      ctx.beginPath(); for (let k = 0; k <= hour * 10 + 1e-6; k++) ctx.lineTo(X(k / 10), Y(d.level[k])); ctx.lineTo(X(hour), Y(at(d, hour))); ctx.stroke();
      ctx.beginPath(); const ly = t + 8 + i * (px + 4), lx = r - (small ? 104 : 124); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 24, ly - 4); ctx.stroke(); ctx.setLineDash([]);
      write(ctx, lineNames[i], lx + 30, ly, { px });
      ctx.fillStyle = COLOR[d.key]; ctx.beginPath(); ctx.arc(X(hour), Y(at(d, hour)), 4, 0, 7); ctx.fill();
    });
    ctx.strokeStyle = '#14202e'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(l, t); ctx.lineTo(l, b); ctx.lineTo(r, b); ctx.stroke();
  }

  function draw() {
    const ctx = cv.ctx, small = cv.width < 700, sheet = small ? 360 : 830, zoom = cv.width / sheet;
    ctx.save();
    ctx.scale(zoom, zoom);
    ctx.fillStyle = '#d9dfe3'; ctx.fillRect(0, 0, sheet, cv.height / zoom);
    if (small) {
      const w = 344, h = (TALL * w) / WIDE;
      days.forEach((d, i) => drawSlope(ctx, d, 8, 8 + i * (h + 8), w, true));
      drawGraph(ctx, 8, 8 + 2 * (h + 8), w, 140, true);
    } else {
      const w = 403, h = (TALL * w) / WIDE;
      days.forEach((d, i) => drawSlope(ctx, d, 8 + i * (w + 8), 8, w, false));
      drawGraph(ctx, 8, h + 16, 814, 494 - h - 24, false);
    }
    ctx.restore();
  }

  // ---- Under the picture: a sentence and a table with the same numbers
  const say = document.createElement('div');
  say.setAttribute('role', 'status');
  say.style.fontWeight = '600';
  const table = document.createElement('table');
  table.style.cssText = 'width:100%;border-collapse:collapse;font-size:var(--type-sm)';
  const cells = [];
  const line = (name, tag = 'td') => {
    const tr = table.insertRow(), th = document.createElement('th');
    th.scope = 'row'; th.textContent = name; th.style.cssText = 'text-align:left;font-weight:500;padding:4px 6px 4px 0'; tr.append(th);
    const pair = [0, 1].map(() => { const c = document.createElement(tag); c.style.cssText = 'text-align:right;padding:4px 0 4px 6px'; tr.append(c); return c; });
    tr.style.borderBottom = '1px solid var(--color-border)';
    cells.push(pair);
  };
  line('', 'th');
  for (const n of [T('Rain', 'Hujan'), T('On the leaves', 'Tertahan di daun'), T('Soaked into the soil', 'Meresap ke tanah'), T('Ran off', 'Mengalir di permukaan'), T('Highest water (yellow arrow)', 'Air tertinggi (panah kuning)'), T('Time of the highest water', 'Waktu air tertinggi'), T('Soil washed away*', 'Tanah yang hanyut*')]) line(n);
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  note.textContent = T(
    'White line at the river: how high the water stands now. Yellow arrow: the highest water so far. * An estimate, in wheelbarrows of soil from one football field. The picture is not to scale: a slope stands for a whole valley, 10 km long. One storm of 6 hours falls on both slopes. The cleared slope is bare, with nothing planted. On real land the numbers depend on the soil and on how steep it is.',
    'Garis putih di sungai: tinggi air sekarang. Panah kuning: air tertinggi sampai saat ini. * Perkiraan, dalam gerobak dorong tanah dari lahan seluas satu lapangan sepak bola. Gambar tidak sesuai skala: satu lereng mewakili seluruh lembah sepanjang 10 km. Hujan yang sama turun selama 6 jam di kedua lereng. Lereng gundul tidak ditanami apa pun. Di alam, angkanya bergantung pada jenis tanah dan kemiringan lereng.',
  );
  function said() {
    dirty = true;
    const done = hour >= HOURS, ps = days.map((d) => d.parts(hour)), tops = days.map(high), started = hour > 0;
    const carts = (s) => { const n = barrows(s); return s <= 0 || !started ? '0' : n < 1 ? T('less than\u00a01', 'kurang\u00a0dari\u00a01') : num(n, 0); };
    const put = (i, a) => cells[i].forEach((c, k) => { if (c.textContent !== a[k]) c.textContent = a[k]; });
    put(0, [T(`Forest ${params.forest}%`, `Hutan ${params.forest}%`), T('Cleared', 'Gundul')]);
    ['rain', 'leaves', 'soaked', 'ran'].forEach((k, i) => put(i + 1, ps.map((p) => `${p[k]} mm`)));
    put(5, tops.map((h) => `${num(shownHeight(h), 1)} m`));
    put(6, days.map((d) => (done ? (d.topAt && shownHeight(d.top) > 0.5 ? T(`after ${num(d.topAt, 1)} hours`, `setelah ${num(d.topAt, 1)} jam`) : '–') : '…')));
    put(7, ps.map((p) => carts(p.soil)));
    const names = [T('below the slope with forest', 'di bawah lereng berhutan'), T('below the cleared slope', 'di bawah lereng gundul')], wet = tops.map(floods);
    let text;
    if (!started) text = params.rain ? T(`${params.rain} mm of rain will fall on both slopes. Press “Let it rain”.`, `Hujan ${params.rain} mm akan turun di kedua lereng. Tekan “Turunkan hujan”.`) : T('No rain today. Both rivers stay low.', 'Hari ini tidak hujan. Kedua sungai tetap rendah.');
    else if (!done && hour < RAIN_HOURS && params.rain) text = T('It is raining on both slopes.', 'Hujan sedang turun di kedua lereng.');
    else if (!done) text = params.rain ? T('The rain has stopped. Water is still on its way to the rivers.', 'Hujan sudah berhenti. Air masih mengalir ke sungai.') : T('No rain today. Both rivers stay low.', 'Hari ini tidak hujan. Kedua sungai tetap rendah.');
    else text = wet[0] && wet[1] ? T('Both rivers rose over the bank. Both villages were flooded.', 'Kedua sungai meluap. Kedua desa kebanjiran.')
      : wet[1] ? T(`The river ${names[1]} rose over the bank. The village there was flooded. The other river stayed inside its banks.`, `Sungai ${names[1]} meluap dan desanya kebanjiran. Sungai yang lain tidak meluap.`)
        : T('Both rivers stayed inside their banks.', 'Kedua sungai tidak meluap.');
    if (say.textContent !== text) say.textContent = text;
    playB.label = playing ? T('Pause', 'Jeda') : hour > 0 && !done ? T('Go on', 'Lanjutkan') : T('Let it rain', 'Turunkan hujan');
    const label = T(`Two slopes above a river and a village, one with ${params.forest}% forest, one cleared. `, `Dua lereng di atas sungai dan desa, yang satu berhutan ${params.forest}%, yang lain gundul. `) + text;
    if (cv.canvas.getAttribute('aria-label') !== label) cv.canvas.setAttribute('aria-label', label);
  }

  // ---- Controls
  const forestS = slider({ label: { en: 'Forest on the first slope', id: 'Hutan di lereng pertama' }, key: 'forest', min: 0, max: 100, step: 10, value: 100, format: (v) => `${v}%`, onInput: (v) => { params.forest = v; restart(); } });
  const rainS = slider({
    label: { en: 'Rain in 6 hours', id: 'Hujan dalam 6 jam' }, key: 'rain', min: 0, max: 250, step: 10, value: 100, onInput: (v) => { params.rain = v; restart(); },
    // the names that the Indonesian weather service gives to the rain of one day
    format: (v) => `${v} mm${v ? ` · ${v <= 20 ? T('light', 'ringan') : v <= 50 ? T('moderate', 'sedang') : v <= 100 ? T('heavy', 'lebat') : v <= 150 ? T('very heavy', 'sangat lebat') : T('extreme', 'ekstrem')}` : ''}`,
  });
  const wetT = toggle({ label: { en: 'It rained for days before: the soil is already wet', id: 'Sudah berhari-hari hujan: tanahnya sudah basah' }, key: 'wet', onChange: (v) => { params.wet = v; restart(); } });
  const hourS = slider({ label: { en: 'Time since the rain began', id: 'Waktu sejak hujan mulai' }, key: 'hour', min: 0, max: HOURS, step: 0.5, value: 0, format: (v) => `${v} ${T('hours', 'jam')}`, onInput: (v) => { hour = v; playing = false; said(); } });
  const showHour = () => { hourS.value = Math.round(hour * 2) / 2; };
  const playB = button({
    label: { en: 'Let it rain', id: 'Turunkan hujan' }, primary: true,
    onClick: () => {
      if (playing) playing = false;
      else {
        if (hour >= HOURS) hour = 0;
        if (anim.reduceMotion) hour = HOURS; else playing = true;
      }
      showHour(); said();
    },
  });
  const againB = button({
    label: { en: 'Start again', id: 'Mulai lagi' },
    onClick: () => { params.forest = 100; params.rain = 100; params.wet = false; forestS.value = 100; rainS.value = 100; wetT.value = false; restart(); },
  });
  for (const b of [playB, againB]) b.el.style.minHeight = '44px';
  function restart() { compute(); hourS.value = 0; }
  ctrlPanel.append(forestS.el, rainS.el, wetT.el, hourS.el);
  below.append(row(playB, againB), say, table, note); // the buttons right under the picture, so that a phone shows both

  const lab = labPanel({
    title: { en: 'Lab: can a forest stop every flood?', id: 'Lab: dapatkah hutan mencegah setiap banjir?' },
    filename: 'forest-and-flood-data.csv',
    sheetRows: 7,
    graph: { x: 'rain', y: 'forest' },
    predict: {
      en: 'The same rain falls on a slope with forest and on a cleared slope. Below which slope will the river rise higher? Can the forest keep its village dry, however much it rains? Say why you think so.',
      id: 'Hujan yang sama turun di lereng berhutan dan di lereng gundul. Sungai di bawah lereng mana yang akan naik lebih tinggi? Dapatkah hutan menjaga desanya tetap kering, seberapa pun lebatnya hujan? Jelaskan alasanmu.',
    },
    procedure: [
      { en: 'Press Start again. With dry soil and 100 mm of rain, press “Let it rain”. Wait for the day to end. Record both peak river levels in metres.', id: 'Tekan Mulai lagi. Dengan tanah kering dan hujan 100 mm, tekan “Turunkan hujan”. Tunggu sampai hari berakhir. Catat tinggi maksimum kedua sungai dalam meter.' },
      { en: 'Tick “It rained for days before”. Keep the rain at 100 mm. Run and record again. Draw a line at the 3 m bank height on paper. Which village floods in each trial? Why?', id: 'Centang “Sudah berhari-hari hujan”. Pertahankan hujan 100 mm. Jalankan dan catat lagi. Di kertas, buat garis setinggi tepi sungai, yaitu 3 m. Desa mana yang banjir pada tiap percobaan? Mengapa?' },
      { en: 'Now complete seven rows. With wet soil, test 50 and 150 mm. Untick the box for dry soil and test 50, 150 and 200 mm. Record each result.', id: 'Sekarang lengkapi tujuh baris. Untuk tanah basah, coba 50 dan 150 mm. Hapus centang agar tanah kering dan coba 50, 150 dan 200 mm. Catat setiap hasilnya.' },
      { en: 'The bank is 3 m high. Mark every number in your table that means a flood. On the screen the graph has two dots above 100 mm. Which of them belongs to the wet soil?', id: 'Tepi sungai setinggi 3 m. Tandai setiap angka di tabelmu yang berarti banjir. Pada grafik di layar ada dua titik di atas 100 mm. Titik mana yang menunjukkan tanah basah?' },
    ],
    columns: [
      { key: 'soil', label: { en: 'Soil', id: 'Basah' } },
      { key: 'rain', label: { en: 'Rain mm', id: 'Hujan mm' } },
      { key: 'forest', label: { en: 'Forest m', id: 'Hutan m' }, format: (v) => num(v, 1) },
      { key: 'bare', label: { en: 'Cleared m', id: 'Gundul m' }, format: (v) => num(v, 1) },
    ],
    conclude: {
      en: 'What does the forest change, and what can it not do? Use the heights of both rivers from at least two rows. What is different when the soil is already wet?',
      id: 'Apa yang diubah oleh hutan, dan apa yang tidak dapat dilakukannya? Gunakan tinggi kedua sungai dari paling sedikit dua baris. Apa bedanya jika tanah sudah basah?',
    },
    source: () => {
      if (hour < HOURS) throw new Error(T('Wait until the day is over (24 hours).', 'Tunggu sampai satu hari selesai (24 jam).'));
      if (params.forest !== 100) throw new Error(T('For this lab the first slope needs 100% forest.', 'Untuk lab ini, lereng pertama harus berhutan 100%.'));
      return { soil: params.wet ? T('wet', 'ya') : T('dry', 'tidak'), rain: params.rain, forest: shownHeight(days[0].top), bare: shownHeight(days[1].top) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const anim = loop((dt) => {
    if (playing) {
      now += dt;
      hour = Math.min(HOURS, hour + dt * (hour < 8 ? 1.1 : 4));
      if (hour >= HOURS) playing = false;
      showHour();
      said();
    }
    if (dirty || size !== cv.resizes) { dirty = false; size = cv.resizes; draw(); }
  });
  compute();
  anim.start();
  return () => { anim.stop(); cv.destroy(); };
}
