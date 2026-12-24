import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, toggle, select, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { wrap, digits, ampm, spoken, sentence, dayPart, duration } from './words.js';
import { drawSky, daylight } from './sky.js';
// Rendered with Blender for this sim.
import clockPic from './clock.webp';
import digitalPic from './digital.webp';
import windowPic from './window.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const HOUR = '#1d3a86', MINUTE = '#b3231d'; // the short and the long hand
const TURN = 2 * Math.PI;
const CLOCKS = { free: ['free'], set: ['set'], read: ['read'], elapsed: ['start', 'end'] };

export function mount(rootEl) {
  const lang = getLocale() === 'id' ? 'id' : 'en';
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:var(--space-2);padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const message = document.createElement('div');
  message.style.cssText = 'font-size:var(--type-lg);font-weight:700;line-height:1.3';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const task = document.createElement('div');
  task.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-2);align-items:center';
  const feedback = document.createElement('div');
  feedback.setAttribute('role', 'status');
  feedback.style.fontWeight = '600';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  status.append(message, facts, task, feedback, note);
  main.append(canvasWrap, status);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 560 ? 0.78 : 1.68) });
  cv.canvas.setAttribute('role', 'img');

  // Minutes since midnight on every clock. `shown` is where the hands are while they still move there.
  const times = { free: 7 * 60, set: 12 * 60, read: 0, start: 7 * 60 + 30, end: 9 * 60 + 15 };
  const shown = { ...times };
  const state = { mode: 'free', easy: false, numbers: true, lines: false, cover: false, cur: 'start', running: false, revealed: false, row: 0 };
  let dirty = true, move = null, quiz = null;

  const pics = {};
  for (const [name, src] of Object.entries({ clock: clockPic, digital: digitalPic, window: windowPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  function layout() {
    const W = cv.width, H = cv.height, narrow = W < 560;
    if (state.mode === 'elapsed') {
      const R = narrow ? Math.min(W * 0.225, 110) : Math.min(H * 0.25, W * 0.17), y = R + H * 0.02, below = y + R + (narrow ? 50 : 38);
      return { W, H, narrow, clocks: [{ name: 'start', x: W * (narrow ? 0.25 : 0.27), y, R }, { name: 'end', x: W * (narrow ? 0.75 : 0.73), y, R }], strip: { x: narrow ? 8 : 24, y: below, w: W - (narrow ? 16 : 48), h: H - below - (narrow ? 10 : 16) } };
    }
    const name = CLOCKS[state.mode][0];
    if (narrow) {
      const R = Math.min(W * 0.435, H * 0.36), y = R + 8, top = y + R + 8, ww = Math.min((H - top - 6) * (27 / 29.4), W * 0.36), dw = W - ww - 24;
      return { W, H, narrow, clocks: [{ name, x: W / 2, y, R }], window: { x: 8, y: top, w: ww }, digital: { x: 16 + ww, y: top + ((ww * 29.4) / 27 - (dw * 13) / 27) * 0.6, w: dw } };
    }
    const R = Math.min(H * 0.455, W * 0.28), x = W * 0.03 + R, left = x + R + W * 0.03, room = W - left - W * 0.025, ww = Math.min(room * 0.82, H * 0.56 * (27 / 29.4)), dw = Math.min(room, H * 0.36 * (27 / 13));
    return { W, H, narrow, clocks: [{ name, x, y: H * 0.5, R }], window: { x: left + (room - ww) / 2, y: H * 0.035, w: ww }, digital: { x: left + (room - dw) / 2, y: H * 0.965 - (dw * 13) / 27, w: dw } };
  }
  let view = layout();
  const faceOf = (c) => c.R * 0.842; // the white face inside the wooden ring
  const now = (name) => wrap(Math.floor(shown[name] + 1e-6)); // the minute that the clock shows
  const angle = (min, hand) => (hand === 'm' ? (min % 60) / 60 : (min % 720) / 720) * TURN;
  const LONG = 0.8, SHORT = 0.54, HOLD = { m: 0.6, h: 0.58 }; // length of the hands (part of the face), and where on a hand its ring is: inside the numbers, so that it never covers one
  const place = (c, min, hand) => { const a = angle(min, hand), r = faceOf(c) * (hand === 'm' ? LONG : SHORT) * HOLD[hand]; return { x: c.x + Math.sin(a) * r, y: c.y - Math.cos(a) * r }; };
  const covered = () => state.cover && state.mode === 'free';

  // ---- The picture
  let grain = null;
  function wall(ctx) {
    const { W, H } = view, light = view.window ? daylight(shown[view.clocks[0].name] % 1440 / 60) : 1, k = 0.42 + 0.58 * light;
    const c = (r, g, b) => `rgb(${[r, g, b].map((v) => Math.round(v * k)).join(',')})`;
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, c(216, 222, 210)); g.addColorStop(1, c(184, 194, 184));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (light < 1) { // the lamp in the room
      const l = ctx.createRadialGradient(W * 0.32, H * 0.3, 0, W * 0.32, H * 0.3, W * 0.62);
      l.addColorStop(0, `rgba(255,226,170,${0.30 * (1 - light)})`); l.addColorStop(1, 'rgba(255,226,170,0)');
      ctx.fillStyle = l; ctx.fillRect(0, 0, W, H);
    }
    if (!grain) {
      const s = document.createElement('canvas'); s.width = s.height = 160;
      const q = s.getContext('2d'); let seed = 7;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (let i = 0; i < 2600; i++) { q.fillStyle = rnd() < 0.5 ? `rgba(0,0,0,${rnd() * 0.035})` : `rgba(255,255,255,${rnd() * 0.05})`; q.fillRect(rnd() * 160, rnd() * 160, 1 + rnd() * 2, 1 + rnd() * 2); }
      grain = ctx.createPattern(s, 'repeat');
    }
    ctx.fillStyle = grain; ctx.fillRect(0, 0, W, H);
  }
  const px = () => cv.canvas.width / (cv.width || 1); // shadows are measured in pixels of the screen
  function shadow(ctx, alpha, blur, dx, dy) { const k = px(); ctx.shadowColor = `rgba(20,16,10,${alpha})`; ctx.shadowBlur = blur * k; ctx.shadowOffsetX = dx * k; ctx.shadowOffsetY = dy * k; }

  function hand(ctx, c, min, which) {
    const F = faceOf(c), len = F * (which === 'm' ? LONG : SHORT), w = Math.max(which === 'm' ? 3 : 4.2, F * (which === 'm' ? 0.036 : 0.056)), r = Math.max(which === 'm' ? 5.5 : 6.5, F * (which === 'm' ? 0.055 : 0.075)), at = -len * HOLD[which], p = new Path2D();
    p.moveTo(-w / 2, F * 0.13); p.lineTo(w / 2, F * 0.13); p.lineTo(w * 0.36, at); p.lineTo(-w * 0.36, at); p.closePath();
    p.moveTo(r, at); p.arc(0, at, r, TURN, 0, true); // turns like the other parts: against them it would cut holes into the hand
    p.moveTo(-w * 0.6, at - r * 0.8); p.lineTo(w * 0.6, at - r * 0.8); p.lineTo(0, -len); p.closePath();
    ctx.save();
    ctx.translate(c.x, c.y); ctx.rotate(angle(min, which));
    if (state.lines) {
      ctx.strokeStyle = which === 'm' ? MINUTE : HOUR; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(0, -len); ctx.lineTo(0, -F * (track().in - 0.005)); ctx.stroke(); ctx.setLineDash([]);
    }
    shadow(ctx, 0.42, F * 0.03 + 2, F * 0.018 + 1, F * 0.028 + 1.5);
    ctx.fillStyle = which === 'm' ? MINUTE : HOUR; ctx.fill(p);
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#efe9d8'; ctx.beginPath(); ctx.arc(0, at, r * 0.52, 0, TURN); ctx.fill();
    ctx.restore();
  }
  // Rings on the face, as parts of its radius: the marks from `in` to `out`; with the minute numbers there is a ring for them outside.
  const track = (small) => (state.numbers && !small ? { in: 0.795, out: 0.855, digits: 0.63 } : { in: 0.875, out: 0.945, digits: 0.71 });

  function clock(ctx, c, min, active) {
    const { x, y, R } = c, F = faceOf(c), small = F < 80, { in: a0, out, digits: at } = track(small);
    ctx.save();
    shadow(ctx, 0.45, R * 0.10, R * 0.035, R * 0.06);
    if (pics.clock) ctx.drawImage(pics.clock, x - R * 1.02, y - R * 1.02, R * 2.04, R * 2.04); else {
      ctx.fillStyle = '#6b3a1c'; ctx.beginPath(); ctx.arc(x, y, R, 0, TURN); ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.fillStyle = '#efe9d8'; ctx.beginPath(); ctx.arc(x, y, F, 0, TURN); ctx.fill();
    }
    ctx.restore();
    const edge = ctx.createRadialGradient(x - F * 0.02, y - F * 0.03, F * 0.84, x, y, F);
    edge.addColorStop(0, 'rgba(70,50,20,0)'); edge.addColorStop(1, 'rgba(70,50,20,0.24)');
    ctx.fillStyle = edge; ctx.beginPath(); ctx.arc(x, y, F, 0, TURN); ctx.fill();
    for (let i = 0; i < 60; i++) { // one small mark for every minute
      const a = (i / 60) * TURN, big = i % 5 === 0, from = big ? a0 - 0.035 : a0;
      ctx.strokeStyle = big ? '#1c1917' : '#57534e'; ctx.lineWidth = big ? Math.max(2, F * 0.022) : Math.max(0.8, F * 0.008);
      ctx.beginPath(); ctx.moveTo(x + Math.sin(a) * F * from, y - Math.cos(a) * F * from); ctx.lineTo(x + Math.sin(a) * F * out, y - Math.cos(a) * F * out); ctx.stroke();
    }
    ctx.textAlign = 'center';
    const big = Math.max(12, F * 0.175), tiny = Math.max(10, F * 0.078);
    for (let n = 1; n <= 12; n++) {
      const sx = Math.sin((n / 12) * TURN), cy = Math.cos((n / 12) * TURN);
      ctx.fillStyle = '#17223f'; ctx.font = `700 ${big}px ${FONT}`;
      ctx.fillText(String(n), x + sx * F * at, y - cy * F * at + big * 0.36);
      if (state.numbers && !small) { ctx.fillStyle = MINUTE; ctx.font = `600 ${tiny}px ${FONT}`; ctx.fillText(String((n * 5) % 60), x + sx * F * 0.925, y - cy * F * 0.925 + tiny * 0.36); }
    }
    hand(ctx, c, min, 'h');
    hand(ctx, c, min, 'm');
    ctx.save();
    shadow(ctx, 0.4, 3, 1, 1.5);
    const cap = ctx.createRadialGradient(x - F * 0.015, y - F * 0.02, 0, x, y, Math.max(4, F * 0.05));
    cap.addColorStop(0, '#fff3cf'); cap.addColorStop(0.5, '#c9a24a'); cap.addColorStop(1, '#6f5215');
    ctx.fillStyle = cap; ctx.beginPath(); ctx.arc(x, y, Math.max(4, F * 0.05), 0, TURN); ctx.fill();
    ctx.restore();
    ctx.save(); // light on the glass
    ctx.beginPath(); ctx.arc(x, y, F, 0, TURN); ctx.clip();
    const shine = ctx.createLinearGradient(x - F, y - F, x + F * 0.1, y + F * 0.1);
    shine.addColorStop(0, 'rgba(255,255,255,0.42)'); shine.addColorStop(0.55, 'rgba(255,255,255,0.05)'); shine.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shine;
    ctx.beginPath(); ctx.moveTo(x - F * 1.1, y + F * 0.25); ctx.quadraticCurveTo(x - F * 0.1, y - F * 0.12, x + F * 0.45, y - F * 1.1); ctx.lineTo(x - F * 1.1, y - F * 1.1); ctx.fill();
    ctx.restore();
    if (active) { ctx.strokeStyle = '#f6c90e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, R + 1, 0, TURN); ctx.stroke(); }
  }

  // Which of the seven strokes light up: top, upper left, upper right, middle, lower left, lower right, bottom.
  const SEVEN = { 0: '1110111', 1: '0010010', 2: '1011101', 3: '1011011', 4: '0111010', 5: '1101011', 6: '1101111', 7: '1010010', 8: '1111111', 9: '1111011', '-': '0001000' };
  function digital(ctx, d, text) {
    const k = d.w / 27, { x, y } = d;
    ctx.save();
    shadow(ctx, 0.34, 9, 3, 7);
    if (pics.digital) ctx.drawImage(pics.digital, x, y, 27 * k, 13 * k); else { ctx.fillStyle = '#8a5a34'; ctx.fillRect(x + 0.5 * k, y + 8.2 * k, 26 * k, 1.4 * k); ctx.fillStyle = '#1b1c20'; ctx.fillRect(x + 5.8 * k, y + 1.6 * k, 15.4 * k, 6.8 * k); }
    ctx.restore();
    const h = 3.4 * k, w = 1.95 * k, t = 0.36 * k, y0 = y + 5.32 * k - h / 2, lit = '#54ff9b', off = 'rgba(84,255,155,0.06)';
    const bar = (bx, by, horizontal, on) => { // one stroke with pointed ends
      const L = horizontal ? w : h / 2, e = t / 2, g = t * 0.12;
      ctx.beginPath();
      const p = [[g, 0], [e + g, -e], [L - e - g, -e], [L - g, 0], [L - e - g, e], [e + g, e]];
      p.forEach(([u, v], i) => (horizontal ? (i ? ctx.lineTo(bx + u, by + v) : ctx.moveTo(bx + u, by + v)) : (i ? ctx.lineTo(bx + v, by + u) : ctx.moveTo(bx + v, by + u))));
      ctx.closePath(); ctx.fillStyle = on ? lit : off;
      if (on) { ctx.shadowColor = 'rgba(60,255,140,0.75)'; ctx.shadowBlur = 5 * px(); } else ctx.shadowColor = 'transparent';
      ctx.fill();
    };
    ctx.save();
    let dx = x + 13.5 * k - 5.35 * k;
    for (const ch of text) {
      if (ch === ':') {
        ctx.fillStyle = lit; ctx.shadowColor = 'rgba(60,255,140,0.75)'; ctx.shadowBlur = 5 * px();
        for (const f of [0.3, 0.7]) { ctx.beginPath(); ctx.arc(dx + 0.42 * k, y0 + h * f, t * 0.62, 0, TURN); ctx.fill(); }
        dx += 1.4 * k; continue;
      }
      const on = SEVEN[ch];
      for (const pass of [false, true]) [[0, 0, 1], [0, 0, 0], [w, 0, 0], [0, h / 2, 1], [0, h / 2, 0], [w, h / 2, 0], [0, h, 1]].forEach(([sx, sy, hor], i) => { if ((on[i] === '1') === pass) bar(dx + sx, y0 + sy, hor === 1, pass); });
      dx += w + 0.85 * k;
    }
    ctx.restore();
  }

  function windowView(ctx, w, hour) {
    const u = w.w / 27;
    ctx.save();
    shadow(ctx, 0.3, 10, 4, 7);
    ctx.fillStyle = '#33404e'; ctx.fillRect(w.x + 2.2 * u, w.y + 1.4 * u, 22.6 * u, 25 * u);
    ctx.restore();
    drawSky(ctx, hour, w.x + 3 * u, w.y + 2.4 * u, 21 * u, 23.4 * u);
    if (pics.window) ctx.drawImage(pics.window, w.x, w.y, 27 * u, 29.4 * u); else {
      ctx.strokeStyle = '#dcd9cf'; ctx.lineWidth = 1.8 * u; ctx.strokeRect(w.x + 2.6 * u, w.y + 1.9 * u, 21.8 * u, 24.2 * u);
      ctx.fillStyle = '#dcd9cf'; ctx.fillRect(w.x + 13 * u, w.y + 2 * u, u, 24 * u); ctx.fillRect(w.x + 3 * u, w.y + 10 * u, 21 * u, u); ctx.fillRect(w.x + 0.4 * u, w.y + 26.4 * u, 26.2 * u, 1.4 * u);
    }
  }

  /** The way from the start to the end as jumps: whole hours first, then the minutes that are left. */
  function timeline(ctx) {
    const { x, y, w, h } = view.strip, from = now('start'), all = wrap(now('end') - from), n = Math.floor(all / 60), rest = all % 60, size = view.narrow ? 12 : 14;
    ctx.save();
    shadow(ctx, 0.35, 9, 2, 4);
    ctx.fillStyle = '#fdfbf3'; ctx.fillRect(x, y, w, h);
    ctx.restore();
    ctx.font = `600 ${size}px ${FONT}`; ctx.textAlign = 'center';
    const half = ctx.measureText('00:00').width / 2, pad = half + 8, xa = x + pad, xb = x + w - pad, X = (min) => xa + ((xb - xa) * min) / Math.max(all, 60);
    const tall = Math.min(h * 0.24, 44) * (view.narrow ? 1.45 : 1), line = y + (h + tall + size) / 2 - 2, rowH = size + 5;
    ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xa, line); ctx.lineTo(X(all), line); ctx.stroke();
    // the jumps
    const placed = [], free = (cx, half_, r) => !placed.some((p) => p.r === r && Math.abs(p.x - cx) < p.half + half_ + 5);
    const jump = (a, b, color) => {
      const x0 = X(a), x1 = X(b); ctx.strokeStyle = color; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x0, line - 2); ctx.quadraticCurveTo((x0 + x1) / 2, line - 2 - 2 * tall, x1, line - 2); ctx.stroke();
    };
    const label = (text, cx, color, r) => {
      const hw = ctx.measureText(text).width / 2, mid = Math.max(x + hw + 4, Math.min(x + w - hw - 4, cx));
      ctx.fillStyle = color; ctx.fillText(text, mid, line - tall - 9 - r * rowH); placed.push({ x: mid, half: hw, r });
    };
    const brown = '#9a4a06', green = '#166534', one = T('+1 hour', '+1 jam'), step = X(60) - X(0);
    for (let i = 0; i < n; i++) jump(i * 60, (i + 1) * 60, brown);
    if (rest) jump(n * 60, all, green);
    if (n && step > ctx.measureText(one).width + 6) for (let i = 0; i < n; i++) label(one, X(i * 60 + 30), brown, 0);
    else if (n) label(T(`${n} jumps of 1 hour`, `${n} lompatan 1 jam`), X(n * 30), brown, 0);
    if (rest) {
      const text = T(`+${rest} min`, `+${rest} menit`), hw = ctx.measureText(text).width / 2, cx = Math.max(x + hw + 4, Math.min(x + w - hw - 4, X(n * 60 + rest / 2))), r = free(cx, hw, 0) ? 0 : 1;
      label(text, cx, green, r);
      if (r) { ctx.strokeStyle = green; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(n * 60 + rest / 2), line - tall - 9 - rowH + 4); ctx.lineTo(X(n * 60 + rest / 2), line - tall - 2); ctx.stroke(); }
    }
    // the times: start and end always, the last whole hour, then the others where there is room
    placed.length = 0;
    const tick = (min, cx, strong) => {
      ctx.fillStyle = strong ? '#111827' : '#4b5563'; ctx.font = `${strong ? 700 : 500} ${size}px ${FONT}`;
      ctx.fillText(digits(from + min, lang), cx, line + 9 + size); placed.push({ x: cx, half, r: 0 });
    };
    ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 2; ctx.beginPath();
    for (const min of [...Array.from({ length: n + 1 }, (_, i) => i * 60), all]) { ctx.moveTo(X(min), line - 5); ctx.lineTo(X(min), line + 5); }
    ctx.stroke();
    const apart = 2 * half + 9, last = Math.max(X(all), xa + (all ? apart : 0)); // two times never lie on each other
    tick(0, xa, true);
    if (all) tick(all, last, true);
    if (n && rest) tick(n * 60, Math.min(X(n * 60), last - apart), false);
    for (let i = 1; i < n; i++) if (free(X(i * 60), half, 0)) tick(i * 60, X(i * 60), false);
  }

  function draw() {
    const ctx = cv.ctx;
    view = layout();
    wall(ctx);
    if (state.mode === 'elapsed') {
      for (const c of view.clocks) {
        const size = view.narrow ? 14 : 17, name = c.name === 'start' ? T('Start', 'Mulai') : T('End', 'Selesai'), y = c.y + c.R;
        clock(ctx, c, shown[c.name], state.cur === c.name);
        ctx.textAlign = 'center'; ctx.fillStyle = '#1f2937'; ctx.font = `700 ${size}px ${FONT}`;
        if (view.narrow) { ctx.fillText(name, c.x, y + 21); ctx.fillText(digits(now(c.name), lang), c.x, y + 39); } else ctx.fillText(`${name} ${digits(now(c.name), lang)}`, c.x, y + 26);
      }
      timeline(ctx);
      return;
    }
    const c = view.clocks[0], hidden = covered() || (state.mode !== 'free' && !quiz?.done);
    clock(ctx, c, shown[c.name], false);
    windowView(ctx, view.window, (shown[c.name] % 1440) / 60);
    digital(ctx, view.digital, hidden ? '--:--' : digits(now(c.name), 'en'));
  }

  // ---- What the page says
  /** Where the hands stand, for students who cannot see them: it does not tell the time. */
  function hands(min) {
    const h = Math.floor((min % 720) / 60) || 12, m = min % 60, next = (h % 12) + 1, long = m % 5 ? T(`to minute ${m}`, `menit ke-${m}`) : T(`to the ${m / 5 || 12}`, `angka ${m / 5 || 12}`);
    const short = m === 0 ? T(`points exactly to the ${h}`, `menunjuk tepat ke angka ${h}`) : m < 15 ? T(`is a little past the ${h}`, `sedikit melewati angka ${h}`) : m > 45 ? T(`is just before the ${next}`, `sedikit sebelum angka ${next}`) : T(`is between the ${h} and the ${next}`, `berada di antara angka ${h} dan ${next}`);
    return T(`The long hand points ${long}. The short hand ${short}.`, `Jarum panjang menunjuk ${long}. Jarum pendek ${short}.`);
  }
  const marks = (min) => Math.round(((min % 60) / 12) * 100) / 100; // small marks that the short hand has moved past the last number
  const half = (v) => (v % 1 === 0.5 ? `${Math.floor(v) || ''}½` : num(v)); // children know 2½ before they know 2.5
  /** What a student can count on the clock: whole and half marks, and "between" for the rest. */
  function counted(v, h) {
    const n = Math.floor(v), past = T(`past the ${h}`, `setelah angka ${h}`);
    if (v === 0) return T(`on the ${h}`, `tepat di angka ${h}`);
    if (v % 0.5 === 0) return T(`${half(v)} small ${v > 1 ? 'marks' : 'mark'} ${past}`, `${half(v)} garis kecil ${past}`);
    return n ? T(`between ${n} and ${n + 1} small marks ${past}`, `antara ${n} dan ${n + 1} garis kecil ${past}`) : T(`less than 1 small mark ${past}`, `kurang dari 1 garis kecil ${past}`);
  }
  function fact(name, value) { const s = document.createElement('span'), b = document.createElement('b'); b.textContent = value; s.append(`${name}: `, b); return s; }
  let told = '';
  function tell() {
    let say = '', list = [], more, picture;
    if (state.mode === 'elapsed') {
      const a = now('start'), b = now('end'), next = b < a;
      say = T('How long is it from the start to the end?', 'Berapa lama dari mulai sampai selesai?');
      list = [[T('Start', 'Mulai'), digits(a, lang)], [T('End', 'Selesai'), digits(b, lang) + (next ? T(' on the next day', ' hari berikutnya') : '')]];
      const which = state.cur === 'start' ? T('start', 'mulai') : T('end', 'selesai');
      more = T(`The buttons move the ${which} clock, the one with the yellow ring. Tap a clock to choose it. The jumps count whole hours first, then the minutes that are left.`, `Tombol menggerakkan jam ${which}, yaitu jam dengan cincin kuning. Ketuk sebuah jam untuk memilihnya. Lompatannya menghitung jam penuh dulu, lalu sisa menitnya.`);
      picture = T(`Two clocks and a timeline. Start ${digits(a, lang)}, end ${digits(b, lang)}${next ? ' on the next day' : ''}.`, `Dua jam dan garis waktu. Mulai ${digits(a, lang)}, selesai ${digits(b, lang)}${next ? ' hari berikutnya' : ''}.`);
    } else if (state.mode === 'free') {
      const min = now('free'), h = Math.floor((min % 720) / 60) || 12;
      say = covered() ? T('What time is it?', 'Pukul berapa sekarang?') : sentence(min, lang);
      if (!covered()) {
        list = [[T('Digital', 'Digital'), lang === 'en' ? `${digits(min, lang)} = ${ampm(min)}` : digits(min, lang)],
          [T('Long hand', 'Jarum panjang'), T(`${min % 60} minutes`, `${min % 60} menit`)],
          [T('Short hand', 'Jarum pendek'), counted(marks(min), h)]];
      }
      more = T('Drag the ring on a hand. The other hand moves too, as in a real clock. The sky is simplified: here the sun rises at about 6:00 and sets at about 18:00, as it does near the equator.', 'Geser lingkaran kecil pada sebuah jarum. Jarum yang lain ikut bergerak, seperti pada jam sungguhan. Langitnya disederhanakan: di sini matahari terbit sekitar pukul 06.00 dan terbenam sekitar pukul 18.00, seperti di daerah dekat khatulistiwa. Jam digital menulis waktu dengan titik dua, buku pelajaran dengan titik.');
      picture = `${T('A round wall clock, a window and a digital clock.', 'Jam dinding bundar, jendela, dan jam digital.')} ${hands(min)} ${covered() ? '' : `${say}.`}`;
    } else {
      const min = now(state.mode);
      say = state.mode === 'read' ? T('What time does the wall clock show?', 'Pukul berapa yang ditunjukkan jam dinding?') : `${T('Set the clock to', 'Atur jam ke')}: ${quiz.digital ? digits(quiz.min, lang) : spoken(quiz.min, lang)}`;
      if (state.row) list = [[T('Right at the first try', 'Benar pada percobaan pertama'), T(`${state.row} in a row`, `${state.row} kali berturut-turut`)]];
      more = quiz.done ? '' : T('The digital clock is covered until you have the right answer.', 'Jam digital ditutup sampai jawabanmu benar.');
      picture = `${T('A round wall clock.', 'Jam dinding bundar.')} ${hands(min)}`;
    }
    const all = JSON.stringify([say, list, more, picture]);
    if (all === told) return;
    told = all;
    message.setAttribute('aria-live', state.running || move ? 'off' : 'polite');
    if (message.textContent !== say) message.textContent = say;
    facts.replaceChildren(...list.map(([a, b]) => fact(a, b)));
    facts.style.display = list.length ? 'flex' : 'none';
    note.textContent = more;
    cv.canvas.setAttribute('aria-label', picture);
  }

  // ---- The questions
  const say = (text, good) => { feedback.style.display = text ? '' : 'none'; feedback.textContent = text ? `${good ? '✓' : '✗'} ${text}` : ''; feedback.style.color = `color-mix(in srgb, var(${good ? '--color-ok' : '--color-danger'}) 62%, var(--color-fg))`; };
  function plain(text) { feedback.style.display = text ? '' : 'none'; feedback.textContent = text; feedback.style.color = ''; }
  const tall = (b) => { b.el.style.minHeight = '44px'; return b; };
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  function ask() { // a new question
    say('');
    const step = state.easy ? 30 : 5, old = quiz?.min;
    let min;
    do min = Math.floor(Math.random() * (720 / step)) * step; while (min === old || (state.mode === 'set' && min === now('set') % 720));
    quiz = { min, digital: state.mode === 'set' && quiz?.mode === 'set' ? !quiz.digital : false, done: false, wrong: 0, mode: state.mode };
    if (state.mode === 'read') { times.read = shown.read = min + (min < 60 ? 720 : 0); quiz.options = choices(min); }
    // The digital task uses the whole day: 15:30 is on the wall clock at 3:30. Easy stays in the morning.
    else if (quiz.digital && !state.easy && Math.random() < 0.6) quiz.min += 720;
    showTask(); dirty = true;
  }
  /** Four answers. The wrong ones are the mistakes that people make with a clock. */
  function choices(min) {
    const h = Math.floor(min / 60) || 12, m = min % 60, next = (h % 12) + 1, five = m / 5 || 12, show = (hh, mm) => digits((hh % 12) * 60 + mm + (hh % 12 ? 0 : 720), lang);
    const list = [{ text: show(h, m), right: true, why: T(`Yes. The long hand on the ${five} means ${m} minutes: ${spoken(min, 'en')}.`, `Benar. Jarum panjang di angka ${five} berarti ${m} menit: ${spoken(min, 'id')}.`) }];
    const wrong = [
      m && { text: show(next, m), why: T(`The short hand has not reached the ${next} yet. So the hour is still ${h}.`, `Jarum pendek belum sampai di angka ${next}. Jadi jamnya masih ${h}.`) },
      { text: show(five, (h * 5) % 60), why: T('You have swapped the hands. The short hand shows the hour, the long hand shows the minutes.', 'Kedua jarum tertukar. Jarum pendek menunjukkan jam, jarum panjang menunjukkan menit.') },
      { text: show(h, five), why: m ? T(`The long hand points to the ${five}. From one number to the next is 5 minutes: ${five} × 5 = ${m}.`, `Jarum panjang menunjuk angka ${five}. Dari satu angka ke angka berikutnya ada 5 menit: ${five} × 5 = ${m}.`) : T('The long hand on the 12 means that a new hour starts: 0 minutes.', 'Jarum panjang di angka 12 berarti jam tepat: 0 menit.') },
      { text: show(h, (60 - m) % 60), why: T(`Count the minutes the way the hands turn, from the 12 to the ${five}.`, `Hitung menitnya searah putaran jarum, dari angka 12 sampai angka ${five}.`) },
      { text: show(h === 1 ? 12 : h - 1, m), why: m ? T(`The short hand has already passed the ${h}. So the hour is ${h}.`, `Jarum pendek sudah melewati angka ${h}. Jadi jamnya ${h}.`) : T(`The short hand points to the ${h}, not to the ${h === 1 ? 12 : h - 1}.`, `Jarum pendek menunjuk angka ${h}, bukan ${h === 1 ? 12 : h - 1}.`) },
      { text: show(next, m), why: T(`The short hand points to the ${h}, not to the ${next}.`, `Jarum pendek menunjuk angka ${h}, bukan ${next}.`) },
    ].filter(Boolean);
    for (const o of wrong) if (list.length < 4 && !list.some((p) => p.text === o.text)) list.push(o);
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  }
  function solved(text) {
    quiz.done = true;
    state.row = quiz.wrong ? 0 : state.row + 1;
    say(text, true); dirty = true; showTask();
    task.querySelector('button')?.focus({ preventScroll: true });
  }
  function missed(text) { quiz.wrong++; state.row = 0; say(text, false); dirty = true; }

  function check() {
    settle();
    const want = quiz.min % 720, got = times.set % 720, gm = got % 60, wm = want % 60, off = wrap(got - want, 720);
    const swapped = Math.abs(Math.floor(got / 60) - wm / 5) < 1 && gm === (Math.floor(want / 60) * 5) % 60;
    if (off === 0) {
      times.set = shown.set = quiz.min;
      solved(T(`Right. ${digits(quiz.min, 'en')} is ${spoken(quiz.min, 'en')}.`, `Benar. ${digits(quiz.min, 'id')} dibaca ${spoken(quiz.min, 'id')}.`));
    } else if (off === 60 && wm === 30 && lang === 'id' && !quiz.digital) {
      missed(`Ini ${digits(times.set % 720 || 720, 'id')}. Kata setengah berarti setengah jam SEBELUM jam yang disebut, bukan sesudahnya.`);
    } else if (swapped && off) missed(T('Have you swapped the two hands? The short one shows the hour.', 'Apakah kedua jarumnya tertukar? Jarum pendek menunjukkan jam.'));
    else if (gm === wm) missed(T('The long hand is right. Look at the short hand again.', 'Jarum panjangnya sudah benar. Periksa lagi jarum pendeknya.'));
    else if (Math.floor(got / 60) === Math.floor(want / 60)) missed(T('The hour is right. Look at the long hand again: from one number to the next is 5 minutes.', 'Jamnya sudah benar. Periksa lagi jarum panjangnya: dari satu angka ke angka berikutnya ada 5 menit.'));
    else missed(T('Not yet. Start with the long hand: how many minutes? Then look at the hour.', 'Belum tepat. Mulai dari jarum panjang: berapa menit? Lalu periksa jamnya.'));
  }

  function showTask() {
    task.replaceChildren();
    task.style.display = state.mode === 'free' ? 'none' : 'flex';
    if (state.mode === 'elapsed') {
      task.append(tall(button({ label: state.revealed ? { en: 'Hide the answer', id: 'Sembunyikan jawaban' } : { en: 'Show the answer', id: 'Tampilkan jawaban' }, primary: !state.revealed, onClick: () => {
        settle(); state.revealed = !state.revealed; showTask(); task.querySelector('button').focus({ preventScroll: true });
      } })).el);
      const all = wrap(times.end - times.start), text = duration(all, lang), long = T(`${num(all)} minutes`, `${num(all)} menit`);
      plain(state.revealed ? (all > 60 ? `${text} = ${long}` : text) : '');
    } else if (state.mode === 'read') {
      if (quiz.done) task.append(tall(button({ label: { en: 'Next clock', id: 'Jam berikutnya' }, primary: true, onClick: () => { ask(); task.querySelector('button').focus({ preventScroll: true }); } })).el);
      else for (const o of quiz.options) {
        const b = tall(button({ label: o.text, onClick: () => { if (o.right) solved(o.why); else { missed(o.why); b.el.disabled = true; b.el.style.opacity = '0.45'; } } }));
        b.el.style.minWidth = '72px'; b.el.style.fontSize = 'var(--type-md)';
        task.append(b.el);
      }
    } else if (state.mode === 'set') {
      if (!quiz.done) task.append(tall(button({ label: { en: 'Check', id: 'Periksa' }, primary: true, onClick: check })).el);
      task.append(tall(button({ label: { en: 'Another time', id: 'Waktu lain' }, primary: quiz.done, onClick: ask })).el);
    }
  }

  // ---- Moving the hands
  const current = () => (state.mode === 'elapsed' ? state.cur : CLOCKS[state.mode][0]);
  function settle() { // the hands jump to where they were going
    if (move) { shown[move.name] = times[move.name]; move = null; }
    if (state.running) run(false);
    dirty = true;
  }
  function changed() { if (state.mode === 'elapsed' && state.revealed) { state.revealed = false; showTask(); } else if (state.mode === 'set' && !quiz.done && feedback.textContent) say(''); dirty = true; }
  function put(name, min) { settle(); times[name] = shown[name] = wrap(min); changed(); }
  function step(by) { // both hands turn there together, so that everybody can see how they are linked
    if (state.mode === 'read' || (state.mode === 'set' && quiz.done)) return;
    if (state.running) run(false);
    const name = current(), to = wrap(times[name] + by);
    if (move && move.name !== name) settle();
    const from = move ? move.from + (move.to - move.from) * ease(move.age / move.len) : times[name], end = move ? move.to + by : from + by;
    times[name] = to;
    if (animator.reduceMotion) { shown[name] = to; } else move = { name, from, to: end, age: 0, len: 0.25 + 0.65 * Math.min(1, Math.abs(end - from) / 60) };
    changed();
  }
  const ease = (k) => { const v = Math.min(1, Math.max(0, k)); return v * v * (3 - 2 * v); };
  function run(on) {
    state.running = on;
    if (on) { if (move) { shown[move.name] = times[move.name]; move = null; } } else times.free = shown.free = now('free');
    runBtn.label = on ? STOP : RUN; dirty = true;
  }

  // ---- Touching the picture
  function hitTest(x, y) {
    if (state.mode === 'read' || (state.mode === 'set' && quiz.done)) return null;
    let best = null, near = 13;
    for (const c of view.clocks) {
      const r = Math.hypot(x - c.x, y - c.y), F = faceOf(c);
      if (r > F * 0.95 || r < F * 0.14) continue;
      for (const which of ['m', 'h']) {
        const a = angle(shown[c.name], which), dx = x - c.x, dy = y - c.y, along = dx * Math.sin(a) - dy * Math.cos(a), len = F * (which === 'm' ? LONG : SHORT);
        if (along < 0 || along > len + 12) continue;
        const p = place(c, shown[c.name], which), far = Math.min(Math.abs(dx * Math.cos(a) + dy * Math.sin(a)), Math.max(0, Math.hypot(x - p.x, y - p.y) - 9));
        if (far < near) { near = far; best = `${which}:${c.name}`; }
      }
    }
    return best;
  }
  const drag = dragHandle(cv.canvas, {
    hitTest,
    onStart(id) { settle(); if (state.mode === 'elapsed') state.cur = id.slice(2); dirty = true; },
    onDrag(id, x, y) {
      const name = id.slice(2), c = view.clocks.find((k) => k.name === name);
      if (!c) return;
      const part = wrap(Math.atan2(x - c.x, c.y - y) / TURN, 1), old = times[name], snap = state.mode === 'free' ? 1 : 5;
      if (id[0] === 'm') {
        const to = Math.round((part * 60) / snap) * snap;
        put(name, old + wrap(to - (old % 60) + 30, 60) - 30); // the shorter way round: past the 12 the hour changes
      } else put(name, Math.round((old + wrap(part * 720 - (old % 720) + 360, 720) - 360) / 5) * 5);
    },
    handles: () => (state.mode === 'read' ? [] : view.clocks.flatMap((c) => {
      const who = c.name === 'start' ? T(' of the start clock', ' pada jam mulai') : c.name === 'end' ? T(' of the end clock', ' pada jam selesai') : '';
      return [
        { id: `m:${c.name}`, ...place(c, shown[c.name], 'm'), label: T(`Long hand${who}. The arrow keys turn it by 1 minute, with Shift by 5`, `Jarum panjang${who}. Tombol panah memutarnya 1 menit, dengan Shift 5 menit`) },
        { id: `h:${c.name}`, ...place(c, shown[c.name], 'h'), label: T(`Short hand${who}. The arrow keys turn it by 1 hour`, `Jarum pendek${who}. Tombol panah memutarnya 1 jam`) },
      ];
    })),
    cursor: 'default',
    hoverCursor: 'grab',
  });
  // An arrow key means later or earlier, wherever the hand stands at the moment.
  const keys = (e) => {
    const id = e.target.dataset?.handleId?.slice(2), way = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!id || !way) return;
    e.preventDefault(); e.stopPropagation();
    if (state.mode === 'elapsed') state.cur = id.slice(2);
    step(way * (id[0] === 'h' ? 60 : e.shiftKey ? 5 : 1));
  };
  canvasWrap.addEventListener('keydown', keys, true);
  const choose = (e) => {
    if (state.mode !== 'elapsed') return;
    const p = cv.at(e), c = view.clocks.find((k) => Math.hypot(p.x - k.x, p.y - k.y) < k.R);
    if (c) { state.cur = c.name; dirty = true; }
  };
  cv.canvas.addEventListener('click', choose);

  // ---- Controls
  const RUN = { en: 'Let it run', id: 'Jalankan' }, STOP = { en: 'Stop', id: 'Berhenti' };
  const steps = [[-5, { en: '−5 min', id: '−5 menit' }], [5, { en: '+5 min', id: '+5 menit' }], [-1, { en: '−1 min', id: '−1 menit' }], [1, { en: '+1 min', id: '+1 menit' }], [-60, { en: '−1 hour', id: '−1 jam' }], [60, { en: '+1 hour', id: '+1 jam' }]]
    .map(([by, label]) => tall(button({ label, onClick: () => step(by) })));
  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2)';
  grid.append(...steps.map((b) => { b.el.style.justifyContent = 'center'; b.el.style.textAlign = 'center'; return b.el; }));
  const runBtn = tall(button({ label: RUN, primary: true, onClick: () => run(!state.running) }));
  const mode = select({
    label: { en: 'What to do', id: 'Kegiatan' }, key: 'mode', value: 'free',
    options: [
      { value: 'free', label: { en: 'Explore the clock', id: 'Jelajahi jam' } },
      { value: 'read', label: { en: 'Read the clock', id: 'Baca jamnya' } },
      { value: 'set', label: { en: 'Set the clock', id: 'Atur jamnya' } },
      { value: 'elapsed', label: { en: 'How long? (two clocks)', id: 'Berapa lama? (dua jam)' } },
    ],
    onChange: (v) => {
      settle();
      state.mode = v; state.revealed = false; state.row = 0; quiz = null; say('');
      if (v === 'set' || v === 'read') ask(); else showTask();
      arrange();
    },
  });
  const easy = toggle({ label: { en: 'Easy: only full and half hours', id: 'Mudah: hanya jam tepat dan setengah' }, key: 'easy', value: false, onChange: (v) => { state.easy = v; if (state.mode === 'set' || state.mode === 'read') ask(); } });
  const numbers = toggle({ label: { en: 'Red minute numbers', id: 'Angka menit merah' }, key: 'numbers', value: true, onChange: (v) => { state.numbers = v; dirty = true; } });
  const lines = toggle({ label: { en: 'Dotted lines to the marks', id: 'Garis putus-putus ke garis menit' }, key: 'lines', value: false, onChange: (v) => { state.lines = v; dirty = true; } });
  const cover = toggle({ label: { en: 'Cover the digital clock', id: 'Tutup jam digital' }, key: 'cover', value: false, onChange: (v) => { state.cover = v; dirty = true; } });
  ctrlPanel.append(mode.el, grid, row(runBtn), row(easy), row(numbers), row(lines), row(cover));
  function arrange() {
    const free = state.mode === 'free', asks = state.mode === 'read' || state.mode === 'set';
    runBtn.el.parentElement.hidden = cover.el.parentElement.hidden = !free;
    for (const el of [runBtn.el.parentElement, cover.el.parentElement]) el.style.display = free ? '' : 'none';
    easy.el.parentElement.style.display = asks ? '' : 'none';
    grid.style.display = state.mode === 'read' ? 'none' : 'grid';
    dirty = true;
  }
  showTask();
  arrange();
  // The times themselves, for links: ?time=1530, or ?mode=elapsed&start=2045&end=0530
  for (const [key, name] of [['time', 'free'], ['start', 'start'], ['end', 'end']]) {
    const four = (min) => digits(min, 'en').replace(':', '');
    registerParam(key, { get: () => four(times[name]), initial: four(times[name]), set: (v) => {
      const m = /^(\d{1,2})[.:]?(\d\d)$/.exec(String(v));
      if (m && Number(m[1]) < 24 && Number(m[2]) < 60) put(name, Number(m[1]) * 60 + Number(m[2]));
    } });
  }

  const lab = labPanel({
    title: { en: 'Lab: how do the two hands move together?', id: 'Lab: bagaimana kedua jarum bergerak bersama?' },
    filename: 'clock-time-lab.csv',
    sheetRows: 6,
    graph: { x: 'long', y: 'short' },
    predict: {
      en: 'At 03:00 the short hand points exactly to the 3. Where will it point at 03:30: still exactly to the 3, somewhere between the 3 and the 4, or exactly to the 4?',
      id: 'Pada pukul 03.00 jarum pendek menunjuk tepat ke angka 3. Ke mana ia menunjuk pada pukul 03.30: masih tepat ke angka 3, di antara angka 3 dan 4, atau tepat ke angka 4?',
    },
    procedure: [
      { en: 'Choose “Explore the clock”. Switch on “Dotted lines to the marks”. Set the clock to 03:00 and press Record.', id: 'Pilih “Jelajahi jam”. Nyalakan “Garis putus-putus ke garis menit”. Atur jam ke 03.00 dan tekan Catat.' },
      { en: 'Turn the long hand 12 minutes on, to 03:12. Count how many small marks the short hand is past the 3. Record.', id: 'Putar jarum panjang 12 menit ke depan, sampai 03.12. Hitung berapa garis kecil jarum pendek melewati angka 3. Catat.' },
      { en: 'Do the same at 03:24, 03:36 and 03:48.', id: 'Lakukan hal yang sama pada pukul 03.24, 03.36, dan 03.48.' },
      { en: 'Now set 03:30 and record. Compare it with your prediction.', id: 'Sekarang atur ke 03.30 dan catat. Bandingkan dengan prediksimu.' },
      { en: 'Turn on to 04:00. How many small marks has the short hand moved in the whole hour? Count from the 3 to the 4.', id: 'Putar terus sampai 04.00. Berapa garis kecil jarum pendek bergerak dalam satu jam penuh? Hitung dari angka 3 sampai angka 4.' },
    ],
    columns: [
      { key: 'time', label: { en: 'Time', id: 'Waktu' } },
      { key: 'long', label: { en: 'Minutes', id: 'Menit' } },
      { key: 'short', label: { en: 'Short hand', id: 'Jarum pendek' }, format: (v) => T(`${half(v)} ${v === 1 ? 'mark' : 'marks'}`, `${half(v)} garis`) },
    ],
    conclude: {
      en: 'What does the short hand do while the long hand goes round once? How do you know from the short hand alone that it is about half past an hour? Use numbers from your table.',
      id: 'Apa yang dilakukan jarum pendek selama jarum panjang berputar satu kali? Bagaimana kamu tahu dari jarum pendek saja bahwa menitnya sekitar 30? Pakai angka dari tabelmu.',
    },
    source: () => {
      if (state.mode !== 'free') throw new Error(T('Choose “Explore the clock” first.', 'Pilih “Jelajahi jam” dulu.'));
      settle();
      const min = now('free');
      return { time: digits(min, lang), long: min % 60, short: marks(min) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let seen = -1;
  const animator = loop((dt) => {
    if (cv.width < 20) return;
    if (cv.resizes !== seen) { seen = cv.resizes; dirty = true; }
    if (state.running) { shown.free = wrap(shown.free + dt * 15); times.free = now('free'); dirty = true; }
    if (move) {
      move.age += dt; dirty = true;
      if (move.age >= move.len) { shown[move.name] = times[move.name]; move = null; } else shown[move.name] = wrap(move.from + (move.to - move.from) * ease(move.age / move.len));
    }
    if (!dirty) return;
    dirty = false;
    draw();
    tell();
  });
  animator.start();
  return () => {
    animator.stop(); drag.destroy();
    canvasWrap.removeEventListener('keydown', keys, true); cv.canvas.removeEventListener('click', choose);
    cv.destroy();
  };
}
