import { createCanvas, loop } from '../../../lib/canvas.js';
import { toggle, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale } from '../../../i18n/index.js';
// Rendered with Blender for this sim: the frog, sitting on the left and in the air on the right.
import frogPic from './frog.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const HOP = 0.55, HOP10 = 0.8, REST = 0.28; // seconds in the air, and on the strip before the next hop
const RIGHT = '#1d4ed8', LEFT = '#a8400c'; // jumps to the right and to the left; the arrow and the sign say it too
const LINES = [10, 20, 100];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const minus = (d) => (d < 0 ? '−' : '+');

// frog.webp: the box of each picture, the place of its feet (sitting) or its middle (in the air), and its length, in pixels
const FROG = {
  sit: { x: 0, y: 0, w: 360, h: 285, ax: 182, ay: 250, len: 360 },
  leap: { x: 364, y: 0, w: 611, h: 250, ax: 425, ay: 113, len: 360 },
};

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const words = document.createElement('div');
  words.style.cssText = 'display:grid;gap:4px;padding:var(--space-3) var(--space-4) var(--space-4);justify-items:center;text-align:center';
  const sentence = document.createElement('div');
  sentence.style.cssText = 'font-size:2.1rem;line-height:1.2;font-weight:800;font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'white-space:pre-line;text-wrap:balance;font-size:1.05rem;line-height:1.4;min-height:2.8em;display:grid;align-content:center';
  const tensLine = document.createElement('div');
  tensLine.style.cssText = 'font-size:1.05rem;font-weight:600';
  words.append(sentence, message, tensLine);
  main.append(canvasWrap, words);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const state = {
    play: 'free',          // 'free': jump as you like · 'guess': say where the frog will land · 'flag': bring it to the flag
    max: 20,
    start: 5, pos: 5,      // where the frog began and where it sits now
    jumps: [],             // the jumps that have landed: +1, −10, …
    queue: [],             // jumps still to come; the first one is in the air when hop > 0
    hop: 0, rest: 0,
    facing: 1,
    flag: null,
    card: null,            // guess: { jumps, sign, tens, ones }
    right: 0, cards: 0,
    note: '',              // a word about the last button, such as "the strip ends here"
    blocks: false,
    left: 0,               // the number at the left edge, where only a part of the strip fits
  };
  let dirty = true, held = null;
  const end = () => state.queue.reduce((n, d) => n + d, state.pos);
  const answer = () => state.card.jumps.reduce((n, d) => n + d, state.start);
  const running = () => state.queue.length > 0;
  const sits = () => (held?.id === 'frog' ? held.n : state.pos); // also while a hand carries it

  const fits = () => Math.max(160, canvasWrap.clientWidth || view?.W || 600); // a hidden or folded page has no width
  let view = null;
  view = layout(fits());
  canvasWrap.style.height = `${view.H}px`;
  const cv = createCanvas(canvasWrap);
  cv.canvas.setAttribute('role', 'img');
  const frog = new Image();
  frog.onload = () => { frog.ready = true; dirty = true; };
  frog.src = frogPic; // until it is there, and if it fails, a plain frog is drawn

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 560, M = narrow ? 26 : 46, part = state.max === 100 && narrow, span = part ? 30 : state.max;
    const u = (W - 2 * M) / span, sky = narrow ? 180 : 236, front = narrow ? (state.max === 100 ? 84 : 66) : state.max === 100 ? 98 : 84;
    const desk = part ? 74 : narrow ? 26 : 40, blocks = state.blocks ? (narrow ? 124 : 148) : 0;
    return { W, narrow, M, part, span, u, sky, top: narrow ? 12 : 16, front, bottom: sky + front, desk, blocks, H: sky + front + desk + blocks, frog: clamp(1.3 * u, narrow ? 48 : 62, 104) };
  }
  const X = (n) => view.M + (n - state.left) * view.u;
  const base = () => view.sky - view.top * 0.45; // the line on which the frog sits
  const nearest = (x) => clamp(Math.round((x - view.M) / view.u + state.left), 0, state.max);
  function relayout() {
    view = layout(fits());
    canvasWrap.style.height = `${view.H}px`;
    state.left = view.part ? goal() : 0;
    pictures = null;
    dirty = true;
  }
  /** Where only a part of the strip fits: the part with the frog in the middle, or with the frog and the flag. */
  function goal() {
    const at = state.pos, other = state.flag != null && Math.abs(state.flag - at) < view.span - 4 ? state.flag : at;
    return clamp((at + other) / 2 - view.span / 2, 0, state.max - view.span);
  }

  // ---- What stays the same from frame to frame is painted once: the wall with the desk, and the wooden strip
  let pictures = null;
  function paper(w, h, paint) {
    const c = document.createElement('canvas'), dpr = cv.canvas.width / view.W;
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    paint(ctx, w, h);
    return c;
  }
  function grain(ctx, w, h, seed, dark, light, lines) {
    let s = seed;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < lines; i++) {
      const y = rnd() * h, from = rnd() * w * 1.1 - w * 0.1, len = 120 + rnd() * 420, bend = (rnd() - 0.5) * 9;
      ctx.strokeStyle = rnd() < 0.6 ? `rgba(${dark},${0.05 + 0.12 * rnd()})` : `rgba(${light},${0.06 + 0.12 * rnd()})`;
      ctx.lineWidth = 0.5 + rnd() * 1.5;
      ctx.beginPath(); ctx.moveTo(from, y); ctx.bezierCurveTo(from + len / 3, y + bend, from + (2 * len) / 3, y - bend, from + len, y + bend / 2); ctx.stroke();
    }
  }
  const stripEnds = () => ({ from: -Math.min(view.M - 6, 32), to: state.max * view.u + Math.min(view.M - 6, 32) });
  function paint() {
    const { W, H, bottom, top, front } = view;
    const room = paper(W, H, (c) => {
      const wall = c.createLinearGradient(0, 0, 0, bottom);
      wall.addColorStop(0, '#f3f6f1'); wall.addColorStop(1, '#dfe7e2');
      c.fillStyle = wall; c.fillRect(0, 0, W, bottom);
      c.fillStyle = 'rgba(255,252,235,0.6)'; // the light of a window
      for (const [a, b] of [[0.08, 0.2], [0.23, 0.35], [0.38, 0.5]]) {
        c.beginPath(); c.moveTo(a * W, 0); c.lineTo(b * W, 0); c.lineTo((b + 0.17) * W, bottom); c.lineTo((a + 0.17) * W, bottom); c.closePath(); c.fill();
      }
      const y = bottom - 16, desk = c.createLinearGradient(0, y, 0, H);
      desk.addColorStop(0, '#8a5f3e'); desk.addColorStop(1, '#6d472c');
      c.fillStyle = desk; c.fillRect(0, y, W, H - y);
      c.save(); c.beginPath(); c.rect(0, y, W, H - y); c.clip(); c.translate(0, y);
      grain(c, W, H - y, 11, '40,18,4', '226,176,128', Math.round((W * (H - y)) / 900));
      c.restore();
      c.fillStyle = 'rgba(40,18,4,0.35)'; c.fillRect(0, y, W, 1);
    });
    const { from, to } = stripEnds();
    const strip = paper(to - from, top + front, (c, w) => {
      const face = c.createLinearGradient(0, top, 0, top + front);
      face.addColorStop(0, '#f6e2b8'); face.addColorStop(1, '#ecd09b');
      c.fillStyle = face; c.beginPath(); c.roundRect(0, 0, w, top + front, 4); c.fill();
      c.save(); c.clip();
      c.save(); c.translate(0, top); grain(c, w, front, 5, '150,96,40', '255,246,220', Math.round(w / 9)); c.restore();
      const upper = c.createLinearGradient(0, 0, 0, top);
      upper.addColorStop(0, '#f1d9a8'); upper.addColorStop(1, '#fff3d6');
      c.fillStyle = upper; c.fillRect(0, 0, w, top);
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(0, top - 1, w, 1.6); // the edge catches the light
      c.fillStyle = 'rgba(120,72,24,0.28)'; c.fillRect(0, top + front - 3, w, 3);
      c.restore();
    });
    pictures = { room, strip };
  }

  // ---- The jumps, drawn as arcs over the strip
  const airOf = (d) => clamp(14 + 0.42 * Math.abs(d) * view.u, view.u < 12 && Math.abs(d) < 10 ? 16 : view.frog * 0.82, view.sky - view.frog * 0.8 - 26);
  function arcs() {
    const size = view.narrow ? 11 : 13, r = clamp(view.u * 0.46, 7.6, 11), fine = view.u < 12, list = [], tags = [];
    let at = state.start;
    const all = running() && state.hop > 0 ? [...state.jumps, state.queue[0]] : state.jumps;
    all.forEach((d, i) => { list.push({ from: at, d, n: i + 1, h: airOf(d), now: i === state.jumps.length }); at += d; });
    const f = state.flag == null ? null : flagPlace(), taken = f ? [{ x: f.x + (f.side * f.w) / 2, y: f.tall - f.h / 2, w: f.w + 4, h: f.h + 10 }] : [];
    const hits = (x, y, w, h) => taken.find((t) => Math.abs(t.x - x) < (t.w + w) / 2 && Math.abs(t.y - y) < (t.h + h) / 2);
    const place = (x, h, w, text, of) => { // above an arc, and above the words and the flag that are there already
      let y = h;
      const near = w / 2 + 5;
      if (f && Math.abs(x - f.x) < near) x = f.x + (Math.sign(x - f.x) || -Math.sign(of.d)) * near; // beside the pole of the flag
      for (let t = hits(x, y, w, 2 * r); t && y < view.sky - 34; t = hits(x, y, w, 2 * r)) y = t.y + (t.h + 2 * r) / 2 + 1;
      tags.push({ x, y, w, text, d: of.d, now: of.now });
      taken.push({ x, y, w, h: 2 * r });
      return y;
    };
    if (!fine) for (const a of list) a.h = place(X(a.from + a.d / 2), a.h, 2 * r, String(a.n), a);
    else for (let i = 0; i < list.length;) { // small steps: one word for all ones in a row
      let k = i + 1;
      if (Math.abs(list[i].d) === 1) while (k < list.length && list[k].d === list[i].d) k++;
      const a = list[i], b = list[k - 1], sum = a.d * (k - i), text = `${minus(sum)}${Math.abs(sum)}`;
      place((X(a.from) + X(b.from + b.d)) / 2, Math.abs(a.d) === 1 ? view.frog * 0.82 + 12 : a.h + 12, text.length * size * 0.62 + 6, text, { d: a.d, now: false });
      i = k;
    }
    if (!fine) for (const a of list) { // a jump of ten says so, where there is room for it
      const x = X(a.from + a.d / 2), y = a.h - r - size / 2 - 6, w = size * 2.3;
      if (Math.abs(a.d) !== 10 || hits(x, y, w, size)) continue;
      a.ten = y; taken.push({ x, y, w, h: size });
    }
    return { list, tags, r, size, fine };
  }
  function drawArcs(ctx) {
    if (held?.id === 'frog' && held.n !== state.pos) return;
    const { list, tags, r, size, fine } = arcs(), y0 = base(), many = list.length - 40;
    ctx.lineCap = 'round';
    list.forEach((a, i) => {
      if (i < many) return;
      const x0 = X(a.from), x1 = X(a.from + a.d), way = Math.sign(a.d), to = a.now ? state.hop : 1, color = way > 0 ? RIGHT : LEFT;
      ctx.strokeStyle = color; ctx.lineWidth = fine && Math.abs(a.d) === 1 ? 1.6 : 2.6;
      ctx.beginPath(); ctx.moveTo(x0, y0);
      for (let k = 1; k <= 24; k++) { const p = (k / 24) * to; ctx.lineTo(x0 + (x1 - x0) * p, y0 - 4 * a.h * p * (1 - p)); }
      ctx.stroke();
      if (to < 1 || (fine && Math.abs(a.d) === 1)) return;
      const q = 7, slope = Math.atan2(4 * a.h, Math.abs(x1 - x0)); // the arrow at the landing place
      ctx.save(); ctx.translate(x1, y0); ctx.scale(way, 1); ctx.rotate(slope);
      ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-q * 1.5, -q * 0.7); ctx.lineTo(-q * 1.5, q * 0.7); ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    list.forEach((a, i) => { // a mark on every number where the frog has landed; the start has none
      if (i < many || a.now) return;
      ctx.fillStyle = a.d > 0 ? RIGHT : LEFT; ctx.beginPath(); ctx.arc(X(a.from + a.d), view.sky + 1, fine ? 2.6 : 3.4, 0, 2 * Math.PI); ctx.fill();
    });
    ctx.textAlign = 'center';
    for (const t of tags) {
      if ((t.now && state.hop < 0.5) || t.x < t.w / 2 || t.x > view.W - t.w / 2) continue;
      const y = y0 - t.y, color = t.d > 0 ? RIGHT : LEFT;
      ctx.fillStyle = fine ? 'rgba(243,246,241,0.85)' : color;
      ctx.beginPath(); if (fine) ctx.roundRect(t.x - t.w / 2, y - size * 0.75, t.w, size * 1.5, 5); else ctx.arc(t.x, y, r, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = fine ? color : '#fff';
      ctx.font = `700 ${fine ? size : clamp(r * 1.35, 10, 14)}px ${FONT}`;
      ctx.fillText(t.text, t.x, y + (fine ? size : clamp(r * 1.35, 10, 14)) * 0.36);
    }
    for (const a of list) {
      if (a.ten == null || (a.now && state.hop < 0.5)) continue;
      ctx.fillStyle = a.d > 0 ? RIGHT : LEFT; ctx.font = `700 ${size + 1}px ${FONT}`;
      ctx.fillText(`${minus(a.d)}10`, X(a.from + a.d / 2), y0 - a.ten + size * 0.4);
    }
  }

  function drawStrip(ctx) {
    const { u, sky, top, front, narrow } = view, { from, to } = stripEnds();
    ctx.fillStyle = 'rgba(30,14,2,0.35)';
    ctx.beginPath(); ctx.ellipse((X(0) + X(state.max)) / 2, view.bottom, (to - from) / 2 + 3, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.drawImage(pictures.strip, X(0) + from, sky - top, to - from, top + front);
    const each = state.max === 100 ? (view.part ? 5 : 10) : 1, size = state.max === 100 ? (narrow ? 14 : 17) : clamp(u * 0.62, 11, 27), numbersY = sky + (narrow ? 32 : 38) + size * 0.2;
    // marks, all at the same distance
    for (let n = 0; n <= state.max; n++) {
      const x = X(n);
      if (x < -20 || x > view.W + 20) continue;
      const long = state.max === 100 ? n % 10 === 0 : true, mid = n % 5 === 0;
      ctx.fillStyle = long || mid ? '#4a2c10' : 'rgba(74,44,16,0.75)';
      const w = long ? (state.max === 100 ? 2.4 : 2.2) : 1.2;
      ctx.fillRect(x - w / 2, sky, w, long ? (narrow ? 12 : 15) : mid ? (narrow ? 9 : 11) : (narrow ? 6 : 7));
      ctx.fillStyle = 'rgba(74,44,16,0.35)'; ctx.fillRect(x - 0.6, sky - top * 0.45, 1.2, top * 0.45);
    }
    // the number of the frog lies on a yellow tag, the start has a blue ring
    const now = sits(), began = held?.id === 'frog' ? now : state.start, tagW = Math.max(state.max === 100 ? size * 2.3 : Math.min(u * 0.94, size * 1.9), size * (now > 9 ? 1.35 : 0.9)), tagH = size * 1.35, second = state.max === 100 ? size * 1.45 : 0;
    ctx.textAlign = 'center';
    const tag = (n, y, fill, line) => {
      const x = X(n);
      ctx.fillStyle = fill; ctx.strokeStyle = line; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(x - tagW / 2, y - tagH * 0.77, tagW, tagH, 5); ctx.fill(); ctx.stroke();
    };
    const hidden = now >= began ? 1 : -1; // on the long strip the word "start" keeps away from the yellow tag
    if (state.max === 100) {
      ctx.fillStyle = '#c99700'; ctx.fillRect(X(now) - 1, sky + 13, 2, numbersY + second - tagH * 0.7 - sky - 13);
      tag(now, numbersY + second, '#ffe14d', '#c99700');
      ctx.fillStyle = '#1f1300'; ctx.font = `800 ${size}px ${FONT}`; ctx.fillText(String(now), X(now), numbersY + second);
    } else tag(now, numbersY, '#ffe14d', '#c99700');
    ctx.font = `700 ${size}px ${FONT}`; ctx.fillStyle = '#2b1705';
    for (let n = 0; n <= state.max; n += each) {
      const x = X(n);
      if (Math.min(x, view.W - x) < size * 0.33 * String(n).length) continue; // only whole numbers at the edges
      if (state.max === 100 && Math.abs(x - X(now)) < size * 0.75) continue; // the stem of the yellow tag
      ctx.fillText(String(n), x, numbersY);
    }
    // where the frog began
    const sx = X(began), small = narrow ? 11 : 13, word = T('start', 'mulai');
    if (sx > -4 && sx < view.W + 4) {
      ctx.font = `700 ${small}px ${FONT}`;
      const w = ctx.measureText(word).width + 10;
      if (state.max === 100) {
        const x = clamp(sx - hidden * (now === began ? tagW / 2 + w / 2 + 5 : Math.max(0, tagW / 2 + w / 2 + 5 - Math.abs(X(now) - sx))), w / 2 + 2, view.W - w / 2 - 2), y = numbersY + second;
        ctx.fillStyle = '#1e40af'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - small * 1.15, w, small * 1.55, 5); ctx.fill();
        const aside = Math.abs(began - each * Math.round(began / each)) * u; // a line up to the mark, where it does not cross a number
        if (Math.abs(x - sx) < 1 && aside > size * 0.75) ctx.fillRect(sx - 1, sky + 13, 2, y - small * 1.15 - sky - 12);
        ctx.fillStyle = '#fff'; ctx.fillText(word, x, y);
      } else {
        const y = sky + front - (narrow ? 9 : 12), x = clamp(sx, w / 2 + 2, view.W - w / 2 - 2);
        ctx.fillStyle = '#1e40af';
        ctx.beginPath(); ctx.moveTo(sx, y - small * 1.15 - 5); ctx.lineTo(sx + 5, y - small * 1.1); ctx.lineTo(sx - 5, y - small * 1.1); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.roundRect(x - w / 2, y - small * 1.15, w, small * 1.55, 5); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText(word, x, y);
      }
    }
  }

  function flagPlace() {
    const tall = view.narrow ? 92 : 134, w = view.narrow ? 34 : 44, h = view.narrow ? 23 : 28, n = held?.id === 'flag' ? held.n : state.flag;
    const x = X(n), side = x + w + 6 > view.W ? -1 : 1;
    return { n, x, y: base(), tall, w, h, side };
  }
  function drawFlag(ctx) {
    if (state.flag == null && held?.id !== 'flag') return;
    const f = flagPlace();
    if (f.x < -10 || f.x > view.W + 10) { // beyond the edge of the part that is shown
      const right = f.x > 0, y = view.sky * 0.42, text = right ? `${f.n} ▶` : `◀ ${f.n}`;
      ctx.font = `700 14px ${FONT}`; ctx.textAlign = right ? 'right' : 'left';
      const w = ctx.measureText(text).width + 14, x = right ? view.W - w : 0;
      ctx.fillStyle = '#c81e1e'; ctx.beginPath(); ctx.roundRect(x, y - 16, w, 24, 5); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillText(text, right ? view.W - 7 : 7, y + 1);
      return;
    }
    ctx.fillStyle = 'rgba(60,30,6,0.3)'; ctx.beginPath(); ctx.ellipse(f.x + 3, f.y + 1, 9, 2.6, 0, 0, Math.PI * 2); ctx.fill();
    const pole = ctx.createLinearGradient(f.x - 2, 0, f.x + 2, 0);
    pole.addColorStop(0, '#fafafa'); pole.addColorStop(1, '#8c939c');
    ctx.fillStyle = pole; ctx.fillRect(f.x - 1.8, f.y - f.tall, 3.6, f.tall);
    ctx.fillStyle = '#6b7280'; ctx.beginPath(); ctx.ellipse(f.x, f.y, 6, 2.2, 0, 0, Math.PI * 2); ctx.fill();
    const s = f.side, x = f.x + s * 1.8, y = f.y - f.tall + 1, cloth = ctx.createLinearGradient(x, 0, x + s * f.w, 0);
    for (const [at, c] of [[0, '#a11212'], [0.25, '#dc2626'], [0.55, '#b91c1c'], [0.8, '#e03131'], [1, '#b91c1c']]) cloth.addColorStop(at, c);
    ctx.fillStyle = cloth; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + s * f.w * 0.3, y - 5, x + s * f.w * 0.6, y + 5, x + s * f.w, y);
    ctx.lineTo(x + s * f.w, y + f.h); ctx.bezierCurveTo(x + s * f.w * 0.6, y + f.h + 5, x + s * f.w * 0.3, y + f.h - 5, x, y + f.h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = `800 ${view.narrow ? 14 : 18}px ${FONT}`;
    ctx.fillText(String(f.n), x + (s * f.w) / 2, y + f.h / 2 + (view.narrow ? 5 : 6.5));
  }

  function drawFrog(ctx) {
    const d = state.queue[0] ?? 0, p = running() ? state.hop : 0, up = p > 0 && p < 1;
    const h = up ? arcs().list.at(-1).h : 0, x = held?.id === 'frog' ? held.x : X(state.pos + d * p), lift = held?.id === 'frog' ? 10 : 4 * h * p * (1 - p), y = base() - lift;
    ctx.fillStyle = `rgba(70,36,6,${0.34 * (1 - Math.min(0.75, lift / 90))})`;
    ctx.beginPath(); ctx.ellipse(x, base() + 1, view.frog * 0.44 * (1 - Math.min(0.4, lift / 220)), 4.5, 0, 0, Math.PI * 2); ctx.fill();
    const leap = up && p > 0.04 && p < 0.9;
    ctx.save(); ctx.translate(x, y); ctx.scale(state.facing, 1);
    if (frog.ready) {
      const f = leap ? FROG.leap : FROG.sit, k = view.frog / FROG.sit.len;
      if (leap) { ctx.translate(0, -view.frog * 0.36); ctx.rotate(-0.55 + p * 1.0); }
      ctx.drawImage(frog, f.x, f.y, f.w, f.h, -f.ax * k, -f.ay * k, f.w * k, f.h * k);
    } else { // a plain frog
      const r = view.frog / 2.6;
      ctx.fillStyle = '#3f9b2f'; ctx.beginPath(); ctx.ellipse(0, -r * 0.75, r * 1.2, r * 0.75, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.75, -r * 1.45, r * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e7a21a'; ctx.beginPath(); ctx.arc(r * 0.8, -r * 1.47, r * 0.22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(r * 0.83, -r * 1.47, r * 0.1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  /** The whole strip, small, where only a part of it fits in the picture. */
  function drawMap(ctx) {
    const x = (n) => 24 + ((view.W - 48) * n) / 100, y = view.bottom + 34;
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(x(state.left) - 4, y - 13, x(view.span) - x(0) + 8, 24);
    ctx.fillStyle = '#f1d9a8'; ctx.beginPath(); ctx.roundRect(x(0) - 8, y - 5, x(100) - x(0) + 16, 9, 3); ctx.fill();
    ctx.fillStyle = '#4a2c10'; for (let n = 0; n <= 100; n += 10) ctx.fillRect(x(n) - 0.8, y - 5, 1.6, 6);
    ctx.fillStyle = '#fff'; ctx.font = `600 11px ${FONT}`; ctx.textAlign = 'center';
    for (const n of [0, 50, 100]) ctx.fillText(String(n), x(n), y + 23);
    if (state.flag != null) { const f = x(state.flag); ctx.fillStyle = '#ff5a5a'; ctx.fillRect(f - 0.8, y - 20, 1.6, 16); ctx.beginPath(); ctx.moveTo(f, y - 20); ctx.lineTo(f + 9, y - 16); ctx.lineTo(f, y - 12); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#5fd14a'; ctx.strokeStyle = '#123d0a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x(sits()), y - 7, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  /** Tens as rods of ten cubes, ones as single cubes. */
  function drawBlocks(ctx) {
    const { W, narrow, bottom, desk } = view, n = sits(), tens = Math.floor(n / 10), ones = n % 10, c = narrow ? 8.6 : 10.6, y = bottom + desk + 10 * c + (narrow ? 2 : 6), gap = narrow ? 5 : 8;
    const cube = (x, yy, [face, light, side]) => {
      ctx.fillStyle = side; ctx.beginPath(); ctx.moveTo(x + c, yy - c); ctx.lineTo(x + c + 3, yy - c - 3); ctx.lineTo(x + c + 3, yy - 3); ctx.lineTo(x + c, yy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = light; ctx.beginPath(); ctx.moveTo(x, yy - c); ctx.lineTo(x + 3, yy - c - 3); ctx.lineTo(x + c + 3, yy - c - 3); ctx.lineTo(x + c, yy - c); ctx.closePath(); ctx.fill();
      ctx.fillStyle = face; ctx.fillRect(x, yy - c, c, c);
      ctx.strokeStyle = 'rgba(50,20,0,0.45)'; ctx.lineWidth = 0.8; ctx.strokeRect(x, yy - c, c, c);
    };
    const TEN = ['#f0a63a', '#ffd48c', '#b96f12'], ONE = ['#58b368', '#a5dfae', '#2f7d40'];
    const wide = tens * (c + gap), mid = W * (narrow ? 0.36 : 0.4);
    ctx.fillStyle = 'rgba(20,8,0,0.28)';
    for (let i = 0; i < tens; i++) ctx.fillRect(mid - wide + i * (c + gap) + 5, y - 2, c + 4, 5);
    for (let i = 0; i < tens; i++) for (let k = 0; k < 10; k++) cube(mid - wide + i * (c + gap), y - k * c, TEN);
    for (let i = 0; i < ones; i++) cube(W * (narrow ? 0.56 : 0.52) + (i % 5) * (c + gap), y - Math.floor(i / 5) * (c + 9), ONE);
    ctx.font = `700 ${narrow ? 13 : 15}px ${FONT}`; ctx.fillStyle = '#fff';
    ctx.textAlign = 'right'; ctx.fillText(tensText(tens), mid, y + (narrow ? 18 : 22));
    ctx.textAlign = 'left'; ctx.fillText(onesText(ones), W * (narrow ? 0.56 : 0.52), y + (narrow ? 18 : 22));
  }
  const tensText = (n) => T(n === 1 ? '1 ten' : `${n} tens`, `${n} puluhan`), onesText = (n) => T(n === 1 ? '1 one' : `${n} ones`, `${n} satuan`);

  function draw() {
    const ctx = cv.ctx;
    if (!pictures) paint();
    ctx.drawImage(pictures.room, 0, 0, view.W, view.H);
    drawStrip(ctx);
    drawFlag(ctx);
    drawArcs(ctx);
    drawFrog(ctx);
    if (view.part) drawMap(ctx);
    if (state.blocks) drawBlocks(ctx);
    ctx.textAlign = 'left';
  }

  // ---- What the page says
  /** 5 + 3 = 8: equal jumps in a row are added up. Long journeys are told as all steps to the right and all to the left. */
  function sum(jumps, result) {
    const runs = [];
    for (const d of jumps) { const last = runs.at(-1); if (last && last.d === d) last.sum += d; else runs.push({ d, sum: d }); }
    let parts = runs.map((r) => r.sum);
    if (parts.length > 6) parts = [parts.filter((v) => v > 0).reduce((a, b) => a + b, 0), parts.filter((v) => v < 0).reduce((a, b) => a + b, 0)].filter(Boolean);
    return `${state.start}${parts.map((v) => ` ${minus(v)}\u00a0${Math.abs(v)}`).join('')} =\u00a0${result}`; // a line never ends on a sign
  }
  const times = (n) => T(n === 1 ? '1 jump' : `${n} jumps`, `${n} lompatan`);
  /** The least number of jumps from a to b, with steps of 1 and (where there are buttons for them) of 10. */
  function fewest(a, b) {
    const steps = state.max === 10 ? [1, -1] : [1, -1, 10, -10], seen = new Map([[a, 0]]), next = [a];
    for (const n of next) for (const d of steps) if (n + d >= 0 && n + d <= state.max && !seen.has(n + d)) { seen.set(n + d, seen.get(n) + 1); next.push(n + d); }
    return seen.get(b);
  }
  function verdict() {
    const to = answer(), g = state.flag, { sign, tens, ones } = state.card, off = T(`The frog landed on ${to}. Your flag is on ${g}.`, `Katak mendarat di ${to}. Benderamu di ${g}.`);
    if (g === to) return T('Yes. The frog landed at your flag.', 'Benar. Katak mendarat di benderamu.');
    if (tens && ones + tens > 0 && g === state.start + sign * (tens + ones)) return `${off} ${T('A jump of 10 passes ten marks, not one.', 'Lompatan 10 melewati sepuluh garis, bukan satu.')}`;
    if (!tens && g === to - sign) return `${off} ${T(`The start, ${state.start}, is not jump 1. Jump 1 ends on ${state.start + sign}.`, `Tempat mulai, yaitu ${state.start}, bukan lompatan 1. Lompatan 1 mendarat di ${state.start + sign}.`)}`;
    if (g === 2 * state.start - to) return `${off} ${sign > 0 ? T('With + the frog jumps to the right.', 'Dengan + katak melompat ke kanan.') : T('With − the frog jumps to the left.', 'Dengan − katak melompat ke kiri.')}`;
    return `${off} ${T('Count the jumps once more.', 'Hitung lagi lompatannya.')}`;
  }
  let told = '';
  function tell() {
    const pos = sits(), carried = pos !== state.pos, jumps = carried ? [] : state.jumps, start = carried ? pos : state.start, play = state.play, n = jumps.length;
    const flag = held?.id === 'flag' ? held.n : state.flag;
    let line = n ? sum(jumps, pos) : String(pos), say;
    if (play === 'guess') {
      const done = n === state.card.jumps.length;
      const all = answer() - start; // 47 + 21, not 47 + 20 + 1: the frog shows how to split it
      line = sum([all], done ? pos : '?');
      say = done ? `${verdict()}\n${T(`Right answers: ${state.right} of ${state.cards}.`, `Jawaban benar: ${state.right} dari ${state.cards}.`)}`
        : n || running() ? n ? landings().replace(/^./, (c) => c.toUpperCase()) : T('Count the jumps with the frog.', 'Hitung lompatannya bersama katak.')
          : flag == null ? T('Where will the frog land? Tap that number.', 'Di mana katak akan mendarat? Ketuk bilangannya.')
            : T(`Your flag is on ${flag}. Now press Go.`, `Benderamu di ${flag}. Sekarang tekan Mulai.`);
    } else if (play === 'flag') {
      if (pos === flag && n) {
        const least = fewest(start, flag);
        say = `${T(`You reached the flag with ${times(n)}.`, `Kamu sampai di bendera dengan ${times(n)}.`)} ${n > least ? T('It can be done with fewer jumps. Press Back and try again.', 'Bisa dengan lompatan yang lebih sedikit. Tekan Kembali dan coba lagi.') : T('It cannot be done with fewer.', 'Tidak ada cara yang lebih sedikit.')}`;
      } else say = n ? T(`${times(n)} so far. The flag is on ${flag}.`, `Sudah ${times(n)}. Bendera ada di ${flag}.`) : T(`Bring the frog from ${start} to the flag on ${flag}.`, `Bawa katak dari ${start} ke bendera di ${flag}.`);
    } else say = n ? landings().replace(/^./, (c) => c.toUpperCase()) : T(`The frog sits on ${pos}. Press a jump button, or tap a number to put the frog there.`, `Katak duduk di ${pos}. Tekan tombol lompat, atau ketuk sebuah bilangan untuk menaruh katak di sana.`);
    if (state.note) say = state.note;
    const t = Math.floor(pos / 10), o = pos % 10, tensSay = state.blocks ? `${pos} = ${tensText(t)} ${T('and', 'dan')} ${onesText(o)}` : '';
    const now = [line, say, tensSay, play, state.queue.length > 0, state.max, start, flag].join('|');
    if (now === told) return;
    told = now;
    sentence.textContent = line;
    if (message.textContent !== say) message.textContent = say;
    tensLine.textContent = tensSay; tensLine.hidden = !tensSay;
    cv.canvas.setAttribute('aria-label', `${T(`A wooden number line from 0 to ${state.max}. The frog sits on ${pos}.`, `Garis bilangan kayu dari 0 sampai ${state.max}. Katak duduk di ${pos}.`)} ${n ? `${T(`It began on ${start}.`, `Katak mulai dari ${start}.`)} ${line}. ` : ''}${flag != null ? T(`A flag stands on ${flag}.`, `Sebuah bendera berdiri di ${flag}.`) : ''}`);
    refresh();
  }
  /** "Jump 1: 6 · jump 2: 7": the start does not count. */
  function landings() {
    let at = state.start;
    const all = state.jumps.map((d, i) => `${T('jump', 'lompatan')}\u00a0${i + 1}:\u00a0${(at += d)}`);
    return (all.length > 5 ? [all[0], all[1], '…', all.at(-1)] : all).join('\u00a0· ');
  }

  // ---- What can be done
  function putFrog(n) {
    state.start = state.pos = clamp(n, 0, state.max);
    state.jumps = []; state.queue = []; state.hop = 0; state.note = '';
    dirty = true;
  }
  function jump(d) {
    state.note = '';
    const to = end() + d;
    if (to < 0) state.note = T('This line begins at 0. Numbers to the left of 0 come in a later grade.', 'Garis ini mulai dari 0. Bilangan di sebelah kiri 0 dipelajari di kelas yang lebih tinggi.');
    else if (to > state.max) state.note = T(`This line ends at ${state.max}. The numbers go on, but the frog must stay on the wood.`, `Garis ini berakhir di ${state.max}. Bilangannya masih berlanjut, tetapi katak harus tetap di atas kayu.`);
    else state.queue.push(d);
    dirty = true;
  }
  const pick = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function newCard() {
    const before = state.card && `${state.start} ${state.card.jumps}`;
    for (let i = 0; i < 200; i++) {
      const sign = Math.random() < 0.6 ? 1 : -1, tens = state.max === 100 ? pick(1, 4) : 0, ones = state.max === 100 ? pick(0, 4) : pick(2, state.max === 10 ? 4 : 6), start = pick(1, state.max - 1), to = start + sign * (10 * tens + ones);
      const jumps = [...Array(tens).fill(10 * sign), ...Array(ones).fill(sign)];
      if (to < 0 || to > state.max || jumps.length < 2 || `${start} ${jumps}` === before) continue;
      putFrog(start);
      state.card = { jumps, sign, tens, ones };
      state.flag = null; state.facing = sign; state.scored = false;
      return;
    }
  }
  function newFlag() {
    const from = state.pos;
    putFrog(from);
    let n = from;
    while (Math.abs(n - from) < Math.min(4, state.max / 4) || n === state.flag) n = pick(0, state.max);
    state.flag = n;
  }
  function setPlay(v) {
    if (!['free', 'guess', 'flag'].includes(v)) return;
    state.play = v; state.note = '';
    if (v === 'guess') newCard(); else { putFrog(state.pos); state.card = null; if (v === 'flag') newFlag(); else state.flag = null; }
    relayout();
  }
  function setLine(max) {
    if (!LINES.includes(max)) return;
    state.max = max;
    if (state.play === 'guess') newCard();
    else { putFrog(state.start <= max ? state.start : 5); if (state.play === 'flag') { state.flag = null; newFlag(); } }
    relayout();
  }
  function go() {
    if (running()) return;
    if (state.flag == null) { state.note = T('First tap the number where you think the frog will land.', 'Ketuk dulu bilangan tempat katak akan mendarat menurutmu.'); dirty = true; return; }
    if (state.jumps.length) { newCard(); return; }
    state.note = '';
    state.queue = [...state.card.jumps];
  }

  // ---- Touching the picture
  let nudge = false;
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (running()) return null;
      const free = state.play !== 'guess', y0 = base();
      if (state.flag != null && !(state.play === 'guess' && state.jumps.length)) { const f = flagPlace(); if (Math.abs(x - f.x - (f.side * f.w) / 2) < f.w / 2 + 6 && Math.abs(y - (y0 - f.tall + f.h / 2)) < f.h / 2 + 8) return 'flag'; }
      if (free && Math.abs(x - X(state.pos)) < Math.max(24, view.frog / 2) && y > y0 - view.frog * 0.85 && y < y0 + 6) return 'frog';
      if (y > view.sky - view.top && y < view.bottom && x > X(0) - 24 && x < X(state.max) + 24) return state.play === 'guess' ? (state.jumps.length ? null : 'put-flag') : state.play === 'flag' ? 'put-flag' : 'put-frog';
      return null;
    },
    onStart(id, x) {
      state.note = '';
      nudge = true; queueMicrotask(() => { nudge = false; }); // an arrow key calls onDrag at once, a pointer later
      const what = id.endsWith('frog') ? 'frog' : 'flag', at = what === 'frog' ? state.pos : state.flag ?? state.start;
      held = { id: what, n: at, x: X(at), dx: id.startsWith('put') ? 0 : X(at) - x };
      if (id.startsWith('put')) hold(x);
      dirty = true;
    },
    onDrag(id, x) {
      if (!held) return;
      if (nudge) { const by = x - held.x + held.dx; held.n = clamp(held.n + Math.sign(by) * (Math.abs(by) > 5 ? 5 : 1), 0, state.max); held.x = X(held.n); } else hold(x + held.dx);
      dirty = true;
    },
    onEnd() {
      if (!held) return;
      const { id, n } = held;
      held = null;
      if (id === 'frog') { if (n !== state.pos || state.jumps.length) putFrog(n); } else { state.flag = n; if (state.play === 'flag') putFrog(state.start); }
      dirty = true;
    },
    handles: () => (running() ? [] : [
      state.play !== 'guess' && { id: 'frog', x: X(state.pos), y: base() - view.frog * 0.35, label: T(`Frog on ${state.pos}. The left and right arrow keys move it.`, `Katak di ${state.pos}. Tombol panah kiri dan kanan memindahkannya.`) },
      (state.play === 'flag' || (state.play === 'guess' && !state.jumps.length)) && { id: 'flag', x: X(state.flag ?? state.start), y: base() - (view.narrow ? 34 : 52), label: state.flag == null ? T('Flag: use the left and right arrow keys to put it where the frog will land.', 'Bendera: pakai tombol panah kiri dan kanan untuk menaruhnya di tempat katak akan mendarat.') : T(`Flag on ${state.flag}. The left and right arrow keys move it.`, `Bendera di ${state.flag}. Tombol panah kiri dan kanan memindahkannya.`) },
    ].filter(Boolean)),
  });
  function hold(x) { held.x = clamp(x, X(0), X(state.max)); held.n = nearest(x); if (held.id === 'frog') held.x = X(held.n); }

  // ---- Controls: large buttons
  const big = (label, onClick, primary = false) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = primary ? 'btn btn--primary' : 'btn'; b.textContent = label;
    b.style.cssText = 'min-height:44px;justify-content:center;font-size:1rem;flex:1 1 auto';
    b.addEventListener('click', onClick);
    return b;
  };
  function choice(name, key, options, get, set) {
    const wrap = document.createElement('div'), title = document.createElement('div'), group = document.createElement('div');
    wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', name);
    title.textContent = name; title.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted);margin-bottom:4px';
    group.className = 'ctrl-row';
    const buttons = options.map(([value, label]) => { const b = big(label, () => { set(value); show(); }); b.style.padding = '8px 10px'; b.dataset.value = value; group.appendChild(b); return b; });
    const show = () => buttons.forEach((b) => { const on = b.dataset.value === String(get()); b.classList.toggle('btn--primary', on); b.setAttribute('aria-pressed', on); });
    show();
    wrap.append(title, group);
    registerParam(key, { get, set: (v) => { set(options.find(([value]) => String(value) === v)?.[0]); show(); }, initial: get() });
    return { el: wrap, show };
  }
  const plays = choice(T('What do you want to do?', 'Pilih kegiatan'), 'play', [['free', T('Jump', 'Lompat')], ['guess', T('Guess', 'Tebak')], ['flag', T('To the flag', 'Ke bendera')]], () => state.play, setPlay);
  const lines = choice(T('Number line', 'Garis bilangan'), 'line', LINES.map((n) => [n, `0 – ${n}`]), () => state.max, setLine);
  registerParam('start', { get: () => state.start, set: (v) => { const n = Math.round(Number(v)); if (!(n >= 0 && n <= 100) || state.play === 'guess') return; if (n > state.max) { setLine(100); lines.show(); } putFrog(n); relayout(); }, initial: 5 });
  registerParam('flag', { get: () => (state.play === 'flag' ? state.flag : ''), set: (v) => { const n = Math.round(Number(v)); if (v === '' || !(n >= 0 && n <= 100)) return; if (n > state.max) { setLine(100); lines.show(); } if (state.play !== 'flag') { setPlay('flag'); plays.show(); } state.flag = n; relayout(); }, initial: '' });

  const pad = document.createElement('div');
  pad.style.cssText = 'display:grid;gap:var(--space-2)';
  const jumpButtons = [-10, -1, 1, 10].map((d) => {
    const b = big(d < 0 ? `◀ −${-d}` : `+${d} ▶`, () => jump(d));
    b.style.cssText += `;min-height:56px;font-size:1.15rem;font-weight:800;padding:8px 4px;color:#fff;border-color:transparent;background:${d > 0 ? RIGHT : LEFT}`;
    b.setAttribute('aria-label', d > 0 ? T(`Jump ${d} to the right`, `Lompat ${d} ke kanan`) : T(`Jump ${-d} to the left`, `Lompat ${-d} ke kiri`));
    pad.appendChild(b);
    return b;
  });
  const goBtn = big('', go, true);
  goBtn.style.minHeight = '56px'; goBtn.style.fontSize = '1.15rem';
  const backBtn = big('', () => { putFrog(state.start); if (state.play === 'guess') state.queue = []; });
  const newBtn = big('', () => { newFlag(); });
  const blocksT = toggle({ label: { en: 'Show tens and ones', id: 'Tampilkan puluhan dan satuan' }, key: 'blocks', value: false, onChange: (v) => { state.blocks = v; relayout(); } });
  ctrlPanel.append(plays.el, lines.el, pad, goBtn, row(backBtn, newBtn), blocksT.el);
  function refresh() {
    const guess = state.play === 'guess', tens = state.max > 10;
    pad.style.display = guess ? 'none' : 'grid';
    pad.style.gridTemplateColumns = tens ? 'repeat(4, minmax(0, 1fr))' : 'repeat(2, minmax(0, 1fr))';
    jumpButtons[0].hidden = jumpButtons[3].hidden = !tens;
    for (const b of [jumpButtons[0], jumpButtons[3]]) b.style.display = tens ? '' : 'none';
    goBtn.style.display = guess ? '' : 'none';
    goBtn.textContent = state.jumps.length && !running() ? T('New card', 'Kartu baru') : T('Go', 'Mulai');
    backBtn.style.display = guess ? 'none' : '';
    backBtn.textContent = T(`Back to ${state.start}`, `Kembali ke ${state.start}`);
    newBtn.style.display = state.play === 'flag' ? '' : 'none';
    newBtn.textContent = T('New flag', 'Bendera baru');
  }

  const lab = labPanel({
    title: { en: 'How far does the frog get?', id: 'Sampai di mana kataknya?' },
    filename: 'number-line-data.csv',
    columns: [
      { key: 'start', label: { en: 'Start', id: 'Mulai' } },
      { key: 'count', label: { en: 'Jumps', id: 'Lompatan' } },
      { key: 'end', label: { en: 'End', id: 'Tiba' } },
      { key: 'sum', label: { en: 'In numbers', id: 'Hitungan' } },
    ],
    predict: { en: 'The frog sits on 5. It jumps 3 times to the right, 1 mark each time. On which number does it land? Write your guess before you jump.', id: 'Katak duduk di 5. Katak melompat 3 kali ke kanan, setiap kali 1 garis. Di bilangan berapa katak mendarat? Tulis tebakanmu sebelum melompat.' },
    procedure: [
      { en: 'Choose Jump and the line 0 – 20. Put the frog on 5.', id: 'Pilih Lompat dan garis 0 – 20. Taruh katak di 5.' },
      { en: 'Press +1 three times. Count the jumps aloud. Press Record.', id: 'Tekan +1 tiga kali. Hitung lompatannya dengan suara keras. Tekan Catat.' },
      { en: 'Press Back to 5. Do the same with 6 jumps, and then with 9 jumps. Record each time.', id: 'Tekan Kembali ke 5. Lakukan lagi dengan 6 lompatan, lalu 9 lompatan. Catat setiap kali.' },
      { en: 'Tap the number 12 on the wood to put the frog there. Press −1 three times. Press Record.', id: 'Ketuk bilangan 12 di kayu untuk menaruh katak di sana. Tekan −1 tiga kali. Tekan Catat.' },
      { en: 'Press Back to 12. Do the same with 6 jumps, and then with 9 jumps. Record each time.', id: 'Tekan Kembali ke 12. Lakukan lagi dengan 6 lompatan, lalu 9 lompatan. Catat setiap kali.' },
    ],
    graph: { x: 'count', y: 'end' },
    conclude: { en: 'A friend knows the start and the number of jumps. How can your friend find the landing number without a frog? Show it with two rows of your table, one to the right and one to the left.', id: 'Temanmu tahu tempat mulai dan banyaknya lompatan. Bagaimana ia dapat menemukan tempat mendarat tanpa katak? Tunjukkan dengan dua baris tabelmu: satu ke kanan dan satu ke kiri.' },
    sheetRows: 6,
    source: () => {
      if (running()) throw new Error(T('Wait until the frog has landed.', 'Tunggu sampai katak mendarat.'));
      if (!state.jumps.length) throw new Error(T('Let the frog jump first.', 'Buat katak melompat dulu.'));
      return { start: state.start, count: state.jumps.length, end: state.pos, sum: sentence.textContent.replace(/\u00a0/g, ' ') };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Time
  function step(dt) {
    if (running()) {
      const d = state.queue[0], fast = state.play === 'guess' ? 1 : 1 + 0.7 * (state.queue.length - 1); // hurry when the buttons were pressed quickly
      if (state.rest > 0) state.rest -= dt * fast;
      else {
        state.facing = Math.sign(d);
        state.hop = animator.reduceMotion ? 1 : state.hop + (dt * fast) / (Math.abs(d) === 10 ? HOP10 : HOP);
        if (state.hop >= 1) {
          state.pos += d; state.jumps.push(d); state.queue.shift(); state.hop = 0;
          state.rest = running() ? (state.play === 'guess' ? 1.7 * REST : REST / 2) : 0;
          if (state.play === 'guess' && !running() && !state.scored) { state.scored = true; state.cards++; if (state.pos === state.flag) state.right++; }
        }
      }
      dirty = true;
    }
    if (view.part) { // the picture follows the frog
      const edge = held && !nudge ? clamp((held.x - view.W / 2) / view.W, -0.5, 0.5) : 0;
      const to = held ? clamp(state.left + (Math.abs(edge) > 0.32 ? edge * 30 * dt : 0), 0, state.max - view.span) : goal();
      const by = held ? to - state.left : animator.reduceMotion ? to - state.left : (to - state.left) * Math.min(1, 5 * dt);
      if (Math.abs(by) > 0.002) { state.left += by; dirty = true; if (held) { held.n = clamp(Math.round(held.n + by), 0, state.max); held.x = X(held.n); } }
    }
  }
  let resizes = cv.resizes;
  const animator = loop((dt) => {
    if (fits() !== view.W) relayout();
    if (cv.resizes !== resizes) { resizes = cv.resizes; pictures = null; dirty = true; }
    step(dt);
    if (!dirty || Math.abs(cv.height - view.H) > 1.5) return;
    dirty = false;
    tell();
    draw();
  });
  tell();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
