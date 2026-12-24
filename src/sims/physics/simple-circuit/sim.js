import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { THINGS, RATED, current } from './model.js';
// Rendered with Blender for this sim.
import partsPic from './parts.webp';
import litPic from './lit.webp';
import thingsPic from './things.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

// The loop, in cm: the wire runs along these lines. The parts are drawn at different scales so that all can be seen.
const WIDE = 26, X0 = 2.4, X1 = 23.6;
const GAP = { x: 7, s: 0.85 }, SWITCH = { x: 20.7, s: 0.8 }, CELL = { x: 5.5, step: 5, s: 0.8 };
// Where the parts stand in the rendered picture (cm): the middle of the foot, then how far the part goes to each side.
const PART = {
  bulb: { x: 2.4, y: 5.0, l: 2.3, r: 2.3, u: 3.6, d: 1.5 },
  open: { x: 7.8, y: 4.5, l: 3.2, r: 3.3, u: 3.2, d: 1.4 },
  closed: { x: 14.6, y: 4.5, l: 3.2, r: 3.7, u: 1.6, d: 1.4 },
  meter: { x: 21.4, y: 4.6, l: 2.9, r: 2.5, u: 2.5, d: 1.2 },
  battery: { x: 3.6, y: 8.2, l: 3.5, r: 3.6, u: 1.65, d: 1.35 },
  tester: { x: 13.2, y: 8.2, l: 4.5, r: 4.5, u: 1.4, d: 1.35 },
};
const BEND = 0.7; // cm: the corners of the loop
const LEAD = 0.3; // cm: the wire meets each part this far above the middle of its foot

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  main.appendChild(canvasWrap);
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.fontWeight = '600';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  status.append(facts, message, note);
  main.appendChild(status);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const narrowAtFirst = (canvasWrap.clientWidth || 600) < 560;
  const state = { closed: false, batteries: 1, bulbs: 1, gap: 0, dots: true, symbols: !narrowAtFirst, phase: 0 };
  let view = layout(canvasWrap.clientWidth || 600);
  canvasWrap.style.height = `${view.H}px`;
  const cv = createCanvas(canvasWrap);
  cv.canvas.setAttribute('role', 'img');
  let dirty = true, held = null; // held: { i, x, y, dx, dy, moved }

  const pics = {};
  for (const [name, src] of Object.entries({ parts: partsPic, lit: litPic, things: thingsPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 560, side = !narrow && state.symbols;
    const cw = side ? Math.round(W * 0.69) : W; // the column with the circuit
    const u = Math.min(cw / WIDE, 27), loopH = narrow ? 10 : 8.4, top = narrow ? 4.6 : 4.3;
    const x0 = (cw - WIDE * u) / 2, trayY = Math.round((top + loopH + 1.7) * u);
    const cellW = (Math.min(cw, 760) - 16) / 4, k = (cellW - 10) / 7.4, rowH = Math.max(46, 1.75 * k + (narrow ? 34 : 24));
    const trayH = Math.round(2 * rowH + 12), below = trayY + trayH + 8;
    const paper = !state.symbols ? null : side ? { x: cw + 2, y: 10, w: W - cw - 12, h: below - 18 } : { x: 8, y: below + 4, w: W - 16, h: 308 };
    return { W, H: paper && !side ? paper.y + paper.h + 10 : below, cw, u, narrow, x0, top, bottom: top + loopH, tray: { x: (cw - 4 * cellW) / 2, y: trayY, w: 4 * cellW, h: trayH, cellW, rowH, k }, paper };
  }
  const X = (cm) => view.x0 + cm * view.u;
  const Y = (cm) => cm * view.u;
  const bulbX = (i) => 17.2 + (i - (state.bulbs - 1) / 2) * (state.bulbs === 3 ? 3.95 : 4.8);
  const gapAt = () => ({ x: X(GAP.x), y: Y(view.top + LEAD * GAP.s - 0.5 * GAP.s) });
  const home = (i) => ({ x: view.tray.x + ((i % 4) + 0.5) * view.tray.cellW, y: view.tray.y + 6 + Math.floor(i / 4) * view.tray.rowH + 1.15 * view.tray.k });
  const place = (i) => (held?.i === i ? held : state.gap === i ? gapAt() : home(i));
  const amps = () => current({ ...state, thing: held && state.gap === held.i ? undefined : THINGS[state.gap] });

  // ---- The picture
  let wood = null;
  function table(ctx) {
    const { W, H } = view, dpr = cv.canvas.width / W;
    if (!wood || wood.width !== cv.canvas.width || wood.height !== cv.canvas.height) {
      wood = document.createElement('canvas');
      wood.width = cv.canvas.width; wood.height = cv.canvas.height;
      const c = wood.getContext('2d'), rnd = random(9);
      c.scale(dpr, dpr);
      const base = c.createLinearGradient(0, 0, W, H);
      base.addColorStop(0, '#6e4c33'); base.addColorStop(1, '#4a3020');
      c.fillStyle = base;
      c.fillRect(0, 0, W, H);
      const plank = 118;
      for (let y = 0; y < H; y += plank) {
        c.fillStyle = `rgba(20,8,0,${0.03 + 0.10 * rnd()})`;
        c.fillRect(0, y, W, plank);
        for (let i = 0; i < 46; i++) {
          const gy = y + rnd() * plank, bend = (rnd() - 0.5) * 10, from = rnd() * W * 0.6 - W * 0.2, len = W * (0.3 + rnd());
          c.strokeStyle = rnd() < 0.6 ? `rgba(24,10,2,${0.06 + 0.14 * rnd()})` : `rgba(214,160,110,${0.03 + 0.06 * rnd()})`;
          c.lineWidth = 0.5 + rnd() * 1.4;
          c.beginPath();
          c.moveTo(from, gy);
          c.bezierCurveTo(from + len / 3, gy + bend, from + (2 * len) / 3, gy - bend, from + len, gy + bend / 2);
          c.stroke();
        }
        c.fillStyle = 'rgba(10,4,0,0.5)'; c.fillRect(0, y, W, 1.4);
      }
    }
    ctx.drawImage(wood, 0, 0, W, H);
  }

  function part(ctx, name, cmX, lineY, s = 1) {
    const p = PART[name], img = pics.parts, x = X(cmX), y = Y(lineY + LEAD * s), k = view.u * s;
    if (img) {
      const q = img.width / 24;
      ctx.drawImage(img, (p.x - p.l) * q, (p.y - p.u) * q, (p.l + p.r) * q, (p.u + p.d) * q, x - p.l * k, y - p.u * k, (p.l + p.r) * k, (p.u + p.d) * k);
      return;
    }
    ctx.save(); // plain shapes
    ctx.translate(x, y); ctx.scale(k, k);
    const box = (c, bx, by, w, h) => { ctx.fillStyle = c; ctx.fillRect(bx, by, w, h); };
    if (name === 'bulb') { box('#e8e4d8', -1.75, -0.6, 3.5, 1.4); ctx.fillStyle = 'rgba(225,235,240,0.75)'; ctx.beginPath(); ctx.arc(0, -2.1, 1.3, 0, 7); ctx.fill(); } else if (name === 'battery') { box('#1c7284', -2.4, -1.2, 3.8, 1.4); box('#d9a62e', 1.4, -1.2, 1, 1.4); } else if (name === 'meter') { box('#e0a020', -2, -2.2, 4, 2.9); box('#a9b99f', -1.5, -1.8, 3, 1.25); } else {
      const half = name === 'tester' ? 4.2 : 2.8;
      box('#e8e4d8', -half, -0.9, 2 * half, 1.7);
      if (name === 'tester') { box('#c79a3c', -3.35, -0.9, 0.7, 0.9); box('#c79a3c', 2.65, -0.9, 0.7, 0.9); } else { ctx.strokeStyle = '#b8652f'; ctx.lineWidth = 0.35; ctx.beginPath(); ctx.moveTo(-1.8, -0.5); if (name === 'open') ctx.lineTo(1.4, -2.7); else ctx.lineTo(2.2, -0.5); ctx.stroke(); }
    }
    ctx.restore();
  }

  function battery(ctx, cmX, lineY) {
    part(ctx, 'battery', cmX, lineY, CELL.s);
    const k = view.u * CELL.s, x = X(cmX), y = Y(lineY + LEAD * CELL.s) - 0.7 * k, size = Math.max(10, 0.92 * k);
    ctx.textAlign = 'center';
    ctx.font = `700 ${size}px ${FONT}`;
    ctx.fillStyle = '#fff';
    ctx.fillText(`${num(1.5, 1)} V`, x - 0.05 * k, y + size * 0.36);
    ctx.font = `700 ${size * 1.25}px ${FONT}`;
    ctx.fillText('−', x - 2.02 * k, y + size * 0.42);
    ctx.fillStyle = '#1c1200';
    ctx.fillText('+', x + 1.9 * k, y + size * 0.42);
  }

  function thing(ctx, i, x, y, k) {
    const img = pics.things, { pic } = THINGS[i];
    if (img) {
      const q = img.width / 30.4;
      ctx.drawImage(img, (pic % 4) * 7.6 * q, Math.floor(pic / 4) * 2.4 * q, 7.6 * q, 2.4 * q, x - 3.8 * k, y - 1.45 * k, 7.6 * k, 2.4 * k);
    } else {
      ctx.fillStyle = THINGS[i].color;
      ctx.beginPath(); ctx.roundRect(x - 3.5 * k, y - 0.7 * k, 7 * k, 0.8 * k, 3); ctx.fill();
    }
  }

  function wire(ctx) {
    const { u, top, bottom } = view, path = new Path2D();
    path.roundRect(X(X0), Y(top), (X1 - X0) * u, (bottom - top) * u, BEND * u);
    ctx.save();
    ctx.translate(0.1 * u, 0.22 * u);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 0.5 * u; ctx.stroke(path);
    ctx.restore();
    ctx.strokeStyle = '#7f1414'; ctx.lineWidth = 0.44 * u; ctx.stroke(path);
    ctx.strokeStyle = '#c62a2a'; ctx.lineWidth = 0.3 * u; ctx.stroke(path);
    ctx.save();
    ctx.translate(-0.03 * u, -0.07 * u);
    ctx.strokeStyle = 'rgba(255,190,180,0.55)'; ctx.lineWidth = 0.07 * u; ctx.stroke(path);
    ctx.restore();
  }

  /** A place on the wire, `s` cm from the lower left corner on the way the current goes. */
  function onWire(s) {
    const { top, bottom } = view, r = BEND, w = X1 - X0 - 2 * r, h = bottom - top - 2 * r, arc = (Math.PI / 2) * r;
    // four sides, each with the corner after it: length, start, direction of travel
    for (const [len, x, y, dx, dy] of [[w, X0 + r, bottom, 1, 0], [h, X1, bottom - r, 0, -1], [w, X1 - r, top, -1, 0], [h, X0, top + r, 0, 1]]) {
      if (s < len) return [x + dx * s, y + dy * s];
      s -= len;
      if (s < arc) { // turn left around the corner
        const a = s / r, out = r * Math.sin(a), turn = r * (1 - Math.cos(a));
        return [x + dx * (len + out) + dy * turn, y + dy * (len + out) - dx * turn];
      }
      s -= arc;
    }
    return [X0 + r, bottom];
  }

  /** The current, drawn as dots. They leave the + end, go through every part and come back to the − end. */
  function dots(ctx) {
    const { u, top, bottom } = view, round = 2 * (X1 - X0 + bottom - top) - (8 - 2 * Math.PI) * BEND, n = Math.round(round / 1.5), r = Math.max(2.3, 0.17 * u);
    for (let i = 0; i < n; i++) {
      const [x, y] = onWire((((i + state.phase) / n) % 1) * round);
      ctx.beginPath(); ctx.arc(X(x), Y(y), r, 0, 2 * Math.PI);
      ctx.fillStyle = '#ffe666'; ctx.fill();
      ctx.lineWidth = 0.8; ctx.strokeStyle = '#5a1200'; ctx.stroke();
    }
  }

  /** Light of one bulb: its strength follows from the current, 1 at the current it is made for. */
  function glow(ctx, x, level) {
    const g = level ** 0.6, { u, top } = view, cx = X(x), cy = Y(top + LEAD - 2.09), warm = [255, Math.round(150 + 85 * g), Math.round(50 + 130 * g)];
    if (pics.lit) {
      const q = pics.lit.width / 4.8;
      ctx.globalAlpha = Math.min(1, 0.35 + 0.65 * g);
      ctx.drawImage(pics.lit, 0.9 * q, 1.1 * q, 3 * q, 2.6 * q, cx - 1.5 * u, Y(top + LEAD - 3.6), 3 * u, 2.6 * u);
      ctx.globalAlpha = 1;
    }
    ctx.globalCompositeOperation = 'lighter';
    const light = (y, r, a, squash) => {
      ctx.save();
      ctx.translate(cx, y); ctx.scale(1, squash);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      grad.addColorStop(0, `rgba(${warm},${a})`); grad.addColorStop(0.35, `rgba(${warm},${a * 0.38})`); grad.addColorStop(1, `rgba(${warm},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
    };
    light(cy, (1.5 + 3.4 * g) * u, 0.25 + 0.7 * g, 1);
    light(Y(top + LEAD), (3 + 5 * g) * u, 0.32 * g, 0.65);
    ctx.globalCompositeOperation = 'source-over';
  }

  function meter(ctx, x, y, text, name, where, left) {
    const s = view.narrow ? 1.1 : 1, k = view.u * s;
    part(ctx, 'meter', x, y, s);
    const cy = Y(y + LEAD * s);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#14210f';
    ctx.font = `700 ${Math.round(Math.max(14, 0.95 * k))}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillText(text, X(x), cy - 1.16 * k + Math.max(14, 0.95 * k) * 0.35);
    ctx.fillStyle = '#e5e7eb';
    ctx.font = `600 ${Math.max(10, Math.round(0.6 * k))}px ${FONT}`;
    ctx.fillText('mA', X(x), cy + (view.narrow ? 0.14 : -0.02) * k);
    // its name, inside the loop
    ctx.textAlign = left ? 'left' : 'right';
    const tx = X(x) + (left ? 1 : -1) * (2.1 * k + 6), size = view.narrow ? 11 : 13;
    ctx.fillStyle = '#fff';
    ctx.font = `700 ${size + 1}px ${FONT}`;
    ctx.fillText(name, tx, cy - 0.95 * k);
    ctx.font = `${size}px ${FONT}`;
    ctx.fillStyle = '#f1dcc8';
    ctx.fillText(where, tx, cy - 0.95 * k + size + 4);
  }

  function draw() {
    const ctx = cv.ctx, { top, bottom, u, tray, narrow } = view, I = amps(), mA = String(Math.round(I * 1000)), mid = (top + bottom) / 2 + 0.6;
    table(ctx);
    wire(ctx);
    if (state.dots && I > 0) dots(ctx);
    for (let i = 0; i < state.batteries; i++) battery(ctx, CELL.x + i * CELL.step, bottom);
    part(ctx, state.closed ? 'closed' : 'open', SWITCH.x, bottom, SWITCH.s);
    part(ctx, 'tester', GAP.x, top, GAP.s);
    for (let i = 0; i < state.bulbs; i++) part(ctx, 'bulb', bulbX(i), top);
    if (I > 0) for (let i = 0; i < state.bulbs; i++) glow(ctx, bulbX(i), Math.min(1, I / RATED));
    meter(ctx, X1, mid, mA, T('Meter 1', 'Meter 1'), T('before the bulbs', 'sebelum lampu'), false);
    meter(ctx, X0, mid, mA, T('Meter 2', 'Meter 2'), T('after the bulbs', 'sesudah lampu'), true);

    // the tray
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath(); ctx.roundRect(tray.x + 2, tray.y + 4, tray.w, tray.h, 10); ctx.fill();
    ctx.fillStyle = '#f1efe9';
    ctx.beginPath(); ctx.roundRect(tray.x, tray.y, tray.w, tray.h, 10); ctx.fill();
    const size = narrow ? 11 : 13;
    THINGS.forEach((o, i) => {
      const h = home(i), away = state.gap === i || held?.i === i;
      if (away) {
        ctx.setLineDash([4, 4]); ctx.strokeStyle = '#a8a29e'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.roundRect(h.x - 3.4 * tray.k, h.y - 0.75 * tray.k, 6.8 * tray.k, 1.1 * tray.k, 4); ctx.stroke();
        ctx.setLineDash([]);
      } else thing(ctx, i, h.x, h.y, tray.k);
      ctx.fillStyle = '#292524'; ctx.font = `600 ${size}px ${FONT}`; ctx.textAlign = 'center';
      wrap(ctx, tr(o.name), tray.cellW - 6).forEach((s, n) => ctx.fillText(s, h.x, h.y + 0.55 * tray.k + size + n * (size + 1)));
    });
    if (state.gap >= 0 && held?.i !== state.gap) { const g = gapAt(); thing(ctx, state.gap, g.x, g.y, u * GAP.s); }
    if (state.gap < 0 || held) {
      const g = gapAt();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = held ? '#ffe666' : '#57534e'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(g.x - 3.0 * u, g.y - 0.85 * u, 6 * u, 1.3 * u, 5); ctx.stroke();
      ctx.setLineDash([]);
    }
    if (held) thing(ctx, held.i, held.x, held.y, Math.max(tray.k, u * GAP.s));
    if (view.paper) diagram(ctx, view.paper, I);
    ctx.textAlign = 'left';
  }

  // ---- The same circuit in symbols
  const INK = '#1f2937';
  const symbol = {
    cell(ctx, x, y) { // the long thin line is +
      ctx.lineWidth = 1.6; line(ctx, x + 3.5, y - 12, x + 3.5, y + 12); ctx.lineWidth = 4; line(ctx, x - 3.5, y - 6, x - 3.5, y + 6);
    },
    bulb(ctx, x, y, r, level) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = level > 0 ? `rgb(255,${Math.round(250 - 20 * level ** 0.6)},${Math.round(215 - 145 * level ** 0.6)})` : '#fff'; ctx.fill();
      ctx.lineWidth = 1.8; ctx.stroke(); const d = r * Math.SQRT1_2; line(ctx, x - d, y - d, x + d, y + d); line(ctx, x - d, y + d, x + d, y - d);
    },
    switch(ctx, x, y, closed) {
      ctx.lineWidth = 1.8; line(ctx, x - 13, y, x + (closed ? 13 : 9), closed ? y : y - 13);
      ctx.fillStyle = INK; for (const s of [-13, 13]) { ctx.beginPath(); ctx.arc(x + s, y, 2.8, 0, 2 * Math.PI); ctx.fill(); }
    },
    meter(ctx, x, y, r) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = INK; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('A', x, y + 4.5);
    },
    thing(ctx, x, y, w, empty) {
      ctx.lineWidth = 1.8;
      if (empty) { ctx.fillStyle = INK; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(x + (s * w) / 2, y, 2.8, 0, 2 * Math.PI); ctx.fill(); } } else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.rect(x - w / 2, y - 7, w, 14); ctx.fill(); ctx.stroke(); }
    },
  };
  function line(ctx, x0, y0, x1, y1) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  function diagram(ctx, p, I) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#fdfcf7'; ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = 'rgba(80,130,190,0.16)'; ctx.lineWidth = 1; // squared paper
    ctx.beginPath();
    for (let x = p.x + 12; x < p.x + p.w; x += 12) { ctx.moveTo(x, p.y); ctx.lineTo(x, p.y + p.h); }
    for (let y = p.y + 12; y < p.y + p.h; y += 12) { ctx.moveTo(p.x, y); ctx.lineTo(p.x + p.w, y); }
    ctx.stroke();
    ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineCap = 'round';
    ctx.textAlign = 'center'; ctx.font = `700 13px ${FONT}`;
    ctx.fillText(T('Circuit diagram', 'Diagram rangkaian'), p.x + p.w / 2, p.y + 20);
    const slim = p.w < 230, edge = slim ? 22 : 34, x0 = p.x + edge, x1 = p.x + p.w - edge, y0 = p.y + 58, y1 = p.y + 172, w = x1 - x0, level = Math.min(1, I / RATED);
    ctx.lineWidth = 1.8;
    const cells = Array.from({ length: state.batteries }, (_, i) => x0 + 24 + i * 26), sx = x1 - 30;
    line(ctx, x0, y0, x0, y1); line(ctx, x1, y0, x1, y1);
    // the wire at the top and at the bottom, with a break where a part stands: [middle, half of the break]
    const wireLine = (y, breaks) => { let from = x0; for (const [x, half] of breaks) { line(ctx, from, y, x - half, y); from = x + half; } line(ctx, from, y, x1, y); };
    // top: the thing in the gap, then the bulbs
    const gx = x0 + w * 0.2, tw = 34;
    wireLine(y0, [[gx, tw / 2]]);
    wireLine(y1, [...cells.map((x) => [x, 3.5]), [sx, 13]]);
    symbol.thing(ctx, gx, y0, tw, state.gap < 0 || held?.i === state.gap);
    for (let i = 0; i < state.bulbs; i++) symbol.bulb(ctx, x0 + w * (slim ? 0.68 : 0.7) + (i - (state.bulbs - 1) / 2) * (slim ? 26 : 30), y0, 11, level);
    // sides: the meters
    const my = (y0 + y1) / 2, text = `${Math.round(I * 1000)} mA`;
    symbol.meter(ctx, x1, my, 12); symbol.meter(ctx, x0, my, 12);
    ctx.font = `600 12px ${FONT}`; ctx.fillStyle = INK;
    ctx.textAlign = 'left'; ctx.fillText(text, x0 + 17, my + 4); ctx.textAlign = 'right'; ctx.fillText(text, x1 - 17, my + 4);
    // bottom: the batteries, then the switch
    for (const x of cells) symbol.cell(ctx, x, y1);
    ctx.fillStyle = INK; ctx.font = `600 13px ${FONT}`; ctx.textAlign = 'center';
    ctx.fillText('−', x0 + 11, y1 - 6); ctx.fillText('+', x0 + 37 + (state.batteries - 1) * 26, y1 - 6);
    symbol.switch(ctx, sx, y1, state.closed);
    // the key
    const names = [['cell', T('battery: the long line is +', 'baterai: garis panjang adalah +')], ['bulb', T('bulb', 'lampu')], ['switch', T('switch', 'sakelar')],
      ['meter', T('meter for the current (ammeter)', 'pengukur arus (amperemeter)')], ['thing', T('thing in the gap', 'benda di celah')]];
    const step = Math.min(44, (p.h - 200) / names.length), ky = y1 + 22 + step / 2;
    ctx.font = `12px ${FONT}`;
    names.forEach(([name, label], i) => {
      const y = ky + i * step, x = p.x + 32;
      ctx.save(); ctx.translate(x, y); ctx.scale(0.8, 0.8);
      if (name === 'bulb' || name === 'meter') symbol[name](ctx, 0, 0, 11, 0); else if (name === 'switch') symbol.switch(ctx, 0, 0, false); else if (name === 'thing') symbol.thing(ctx, 0, 0, 30, false); else symbol.cell(ctx, 0, 0);
      ctx.restore();
      ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.font = `12px ${FONT}`;
      const lines = wrap(ctx, label, p.w - 66);
      lines.forEach((s, n) => ctx.fillText(s, p.x + 58, y + 4 + (n - (lines.length - 1) / 2) * 14));
    });
    ctx.restore();
  }

  // ---- What the page says
  const lightWord = (I) => {
    const mA = Math.round(I * 1000);
    // the limits lie between the currents that the sim can show, so that 100, 150, 200 and 300 mA each have a word of their own
    return mA === 0 ? T('dark', 'padam') : mA < 80 ? T('very dim', 'sangat redup') : mA < 125 ? T('dim', 'redup') : mA < 175 ? T('medium', 'sedang') : mA < 275 ? T('bright', 'terang') : T('very bright', 'sangat terang');
  };
  let told = '';
  function tell() {
    const o = held && state.gap === held.i ? undefined : THINGS[state.gap], I = amps(), mA = Math.round(I * 1000);
    const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
    const light = lightWord(I);
    let say;
    if (!o) say = state.closed ? T('The gap is empty. The loop is broken there, so no current flows.', 'Celahnya kosong. Jalurnya terputus di sana, jadi tidak ada arus.') : T('The switch is open and the gap is empty. The loop is broken in two places.', 'Sakelar terbuka dan celahnya kosong. Jalurnya terputus di dua tempat.');
    else if (!state.closed) say = T('The switch is open. The loop is broken there, so no current flows.', 'Sakelar terbuka. Jalurnya terputus di sana, jadi tidak ada arus.');
    else if (I === 0) say = T(`The ${low(tr(o.name))} is an insulator. It does not let the current through.`, `${tr(o.name)} adalah isolator. Arus tidak dapat melewatinya.`);
    else say = T(`The ${low(tr(o.name))} is a conductor. The loop is complete and current flows.`, `${tr(o.name)} adalah konduktor. Jalurnya lengkap dan arus mengalir.`);
    const parts = `<span>Meter 1: <b>${num(mA)} mA</b></span><span>Meter 2: <b>${num(mA)} mA</b></span><span>${state.bulbs > 1 ? T('Each bulb', 'Tiap lampu') : T('Bulb', 'Lampu')}: <b>${light}</b></span>`;
    const more = `${T('Tap the switch to open or close it. Tap a thing or drag it into the gap. ', 'Ketuk sakelar untuk membuka atau menutupnya. Ketuk sebuah benda atau seret ke celah. ')}${T('The meters measure the current in milliampere (mA). 1000 mA is 1 ampere.', 'Meter mengukur arus dalam miliampere (mA). 1000 mA sama dengan 1 ampere.')}${state.dots ? T(' The yellow dots stand for the current. In a real wire you cannot see it.', ' Titik kuning menggambarkan arus. Di kabel sungguhan arus tidak terlihat.') : ''}${T(' The parts are not drawn to the same scale.', ' Bagian-bagiannya tidak digambar dengan skala yang sama.')}`;
    const now = parts + say + more;
    if (now === told) return;
    told = now;
    facts.innerHTML = parts;
    if (message.textContent !== say) message.textContent = say;
    note.textContent = more;
    cv.canvas.setAttribute('aria-label', T(`A loop with ${state.batteries} ${state.batteries > 1 ? 'batteries' : 'battery'}, a switch, ${state.bulbs} ${state.bulbs > 1 ? 'bulbs' : 'bulb'}, a gap for a thing and two meters. ${say} Both meters show ${mA} mA. Light: ${light}.`,
      `Jalur dengan ${state.batteries} baterai, sakelar, ${state.bulbs} lampu, celah untuk sebuah benda, dan dua alat ukur arus. ${say} Kedua meter menunjukkan ${mA} mA. Cahaya: ${light}.`));
  }

  // ---- Touching the picture
  const onSwitch = (x, y) => Math.abs(x - X(SWITCH.x)) < Math.max(24, 2.4 * view.u) && Math.abs(y - Y(view.bottom - 0.6)) < Math.max(24, 1.8 * view.u);
  function hitTest(x, y) {
    if (onSwitch(x, y)) return 'switch';
    const g = gapAt();
    if (state.gap >= 0 && Math.abs(x - g.x) < 3.2 * view.u && Math.abs(y - g.y) < Math.max(20, view.u)) return state.gap;
    const { tray } = view, col = Math.floor((x - tray.x) / tray.cellW), line_ = Math.floor((y - tray.y - 4) / tray.rowH), i = line_ * 4 + col;
    return col >= 0 && col < 4 && line_ >= 0 && line_ < 2 && i !== state.gap ? i : null;
  }
  const drag = dragHandle(cv.canvas, {
    hitTest,
    onStart(id, x, y) {
      dirty = true;
      if (id === 'switch') { setSwitch(!state.closed); return; }
      const p = place(id);
      held = { i: id, x: p.x, y: p.y, dx: p.x - x, dy: p.y - y, moved: 0 };
    },
    onDrag(id, x, y) {
      if (!held) return;
      const nx = x + held.dx, ny = y + held.dy;
      held.moved += Math.hypot(nx - held.x, ny - held.y);
      held.x = nx; held.y = ny;
      dirty = true;
    },
    onEnd(id) {
      dirty = true;
      if (!held) return;
      const g = gapAt(), near = Math.abs(held.x - g.x) < 4.5 * view.u && Math.abs(held.y - g.y) < Math.max(34, 2.4 * view.u);
      const tap = held.moved < 9;
      held = null;
      if (tap ? state.gap !== id : near) setGap(id); else if (state.gap === id) setGap(-1);
    },
    handles: () => [
      { id: 'switch', x: X(SWITCH.x), y: Y(view.bottom - 0.4), label: state.closed ? T('Switch, closed. Press an arrow key to open it', 'Sakelar, tertutup. Tekan tombol panah untuk membukanya') : T('Switch, open. Press an arrow key to close it', 'Sakelar, terbuka. Tekan tombol panah untuk menutupnya') },
      ...THINGS.map((o, i) => ({ id: i, ...place(i), label: state.gap === i ? T(`${o.name.en}, in the gap. Press an arrow key to take it out`, `${o.name.id}, di celah. Tekan tombol panah untuk mengambilnya`) : T(`${o.name.en}. Press an arrow key to put it into the gap`, `${o.name.id}. Tekan tombol panah untuk menaruhnya di celah`) })),
    ],
    cursor: 'default',
    hoverCursor: 'pointer',
    keyStep: 1,
  });
  // On a phone the page must still scroll when the finger starts beside the things that can be moved.
  cv.canvas.style.touchAction = 'pan-y pinch-zoom';
  cv.canvas.addEventListener('touchstart', (e) => {
    const r = cv.canvas.getBoundingClientRect(), f = e.changedTouches[0];
    if (hitTest(f.clientX - r.left, f.clientY - r.top) != null) e.preventDefault();
  }, { passive: false });

  // ---- Controls
  function setSwitch(on) { state.closed = on; swBtn.label = on ? OPEN : CLOSE; dirty = true; }
  function setGap(i) { state.gap = i; gapS.value = i < 0 ? 'none' : THINGS[i].id; dirty = true; }
  const CLOSE = { en: 'Close the switch', id: 'Tutup sakelar' }, OPEN = { en: 'Open the switch', id: 'Buka sakelar' };
  const swBtn = button({ label: CLOSE, primary: true, onClick: () => setSwitch(!state.closed) });
  swBtn.el.style.minHeight = '44px';
  registerParam('switch', { get: () => (state.closed ? 1 : 0), set: (v) => setSwitch(v === '1' || v === 'true'), initial: 0 });
  const batS = slider({ label: { en: 'Batteries (1.5 volts each)', id: 'Baterai (masing-masing 1,5 volt)' }, key: 'batteries', min: 1, max: 3, step: 1, value: 1, onInput: (v) => { state.batteries = v; dirty = true; } });
  const bulbS = slider({ label: { en: 'Bulbs', id: 'Lampu' }, key: 'bulbs', min: 1, max: 3, step: 1, value: 1, onInput: (v) => { state.bulbs = v; dirty = true; } });
  const gapS = select({
    label: { en: 'In the gap', id: 'Di celah' }, key: 'gap', value: 'copper',
    options: [...THINGS.map((o) => ({ value: o.id, label: o.name })), { value: 'none', label: { en: 'Nothing', id: 'Tidak ada' } }],
    onChange: (v) => { state.gap = THINGS.findIndex((o) => o.id === v); dirty = true; },
  });
  const dotsT = toggle({ label: { en: 'Show the current as dots', id: 'Tampilkan arus sebagai titik' }, key: 'dots', value: true, onChange: (v) => { state.dots = v; dirty = true; } });
  const symT = toggle({ label: { en: 'Circuit diagram', id: 'Diagram rangkaian' }, key: 'symbols', value: state.symbols, onChange: (v) => { state.symbols = v; dirty = true; } });
  const reset = button({ label: { en: 'Reset', id: 'Ulang' }, onClick: () => { setSwitch(false); setGap(0); state.batteries = state.bulbs = batS.value = bulbS.value = 1; dirty = true; } });
  reset.el.style.minHeight = '44px';
  ctrlPanel.append(row(swBtn, reset), batS.el, bulbS.el, gapS.el, row(dotsT), row(symT));

  const lab = labPanel({
    title: { en: 'Lab: follow the current', id: 'Lab: ikuti arusnya' },
    filename: 'simple-circuit-lab.csv',
    sheetRows: 12,
    graph: { x: 'before', y: 'after' },
    predict: {
      en: 'The current goes through meter 1, then through the bulbs, then through meter 2. What will meter 2 show: less than meter 1, the same, or more?',
      id: 'Arus melewati meter 1, lalu lampu, lalu meter 2. Apa yang akan ditunjukkan meter 2: kurang dari meter 1, sama, atau lebih?',
    },
    procedure: [
      { en: 'Put the copper wire in the gap. Set 3 batteries and 1 bulb, and close the switch. Press Record.', id: 'Taruh kawat tembaga di celah. Atur 3 baterai dan 1 lampu, lalu tutup sakelar. Tekan tombol Catat.' },
      { en: 'Change only the number of bulbs: 2, then 3. Record each time.', id: 'Ubah hanya jumlah lampu: 2, lalu 3. Catat setiap kali.' },
      { en: 'Go back to 1 bulb. Change only the number of batteries: 2, then 1. Record each time.', id: 'Kembali ke 1 lampu. Ubah hanya jumlah baterai: 2, lalu 1. Catat setiap kali.' },
      { en: 'Go back to 3 batteries. Change only the thing in the gap. Test the other seven things and record each one.', id: 'Kembali ke 3 baterai. Ubah hanya benda di celah. Uji tujuh benda lainnya dan catat satu per satu.' },
      { en: 'Compare meter 1 and meter 2 in every row of your table.', id: 'Bandingkan meter 1 dan meter 2 di setiap baris tabelmu.' },
    ],
    columns: [
      { key: 'material', label: { en: 'In the gap', id: 'Di celah' } },
      { key: 'batteries', label: { en: 'Batteries', id: 'Baterai' } },
      { key: 'bulbs', label: { en: 'Bulbs', id: 'Lampu' } },
      { key: 'before', label: { en: 'Meter 1 (mA)', id: 'Meter 1 (mA)' } },
      { key: 'after', label: { en: 'Meter 2 (mA)', id: 'Meter 2 (mA)' } },
      { key: 'lights', label: { en: 'Light', id: 'Cahaya' } },
    ],
    conclude: {
      en: 'Do the bulbs use up current? What makes the current bigger, what makes it smaller, and what stops it? Name the rows that show it.',
      id: 'Apakah lampu menghabiskan arus? Apa yang membuat arus lebih besar, apa yang membuatnya lebih kecil, dan apa yang menghentikannya? Sebutkan baris yang menunjukkannya.',
    },
    source: () => {
      if (!state.closed) throw new Error(T('Close the switch first.', 'Tutup sakelar dulu.'));
      const I = amps(), mA = Math.round(I * 1000);
      return {
        material: state.gap < 0 ? T('nothing', 'tidak ada') : tr(THINGS[state.gap].name), batteries: state.batteries, bulbs: state.bulbs, before: mA, after: mA,
        lights: lightWord(I),
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let seen = '';
  const animator = loop((dt) => {
    const W = canvasWrap.clientWidth;
    if (W < 20) return;
    if (W !== view.W || dirty) view = layout(W);
    if (Math.abs(canvasWrap.clientHeight - view.H) > 0.5) canvasWrap.style.height = `${view.H}px`;
    const size = `${cv.width}x${cv.height}.${cv.resizes}`;
    if (size !== seen) { seen = size; dirty = true; }
    const I = amps();
    if (I > 0 && state.dots) { state.phase = (state.phase + dt * (I / RATED) * 6) % 1e6; dirty = true; }
    if (!dirty || cv.height !== view.H) return;
    dirty = false;
    draw();
    tell();
  });
  if (animator.reduceMotion) { state.dots = false; dotsT.value = false; }
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}

/** Lines of at most `max` pixels, broken between words. */
function wrap(ctx, text, max) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (lines.at(-1) && ctx.measureText(next).width > max) lines.push(word); else lines[lines.length - 1] = next;
  }
  return lines;
}

/** The same numbers every time, so that the wood looks the same after every resize. */
function random(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
