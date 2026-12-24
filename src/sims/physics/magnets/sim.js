import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, toggle, select, slider, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { LENGTH, WIDTH, MASS, GRIP, SLIDE, TABLE_GRIP, TRAYS, force, polesOf, field, pull } from './model.js';
// Rendered with Blender for this sim.
import magnetPic from './magnet.webp';
import homePic from './home.webp';
import metalPic from './metal.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const RAIL = 24;                       // cm: the rail the two magnets slide in
const HALF = LENGTH / 2, MOST = RAIL - 2 * LENGTH;
const TALL = 1.12;                     // cm: half the height of a magnet in the picture, front face included
const CELL = 4.4;                      // cm: one thing in the pictures of the trays
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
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

  const cv = createCanvas(canvasWrap, { aspect: (width) => (width < 560 ? 0.8 : 1.62) });
  cv.canvas.setAttribute('role', 'img');

  const state = { scene: 'pair', tray: 'home', hold: false, field: false };
  // Two magnets in a rail: x is the middle, in cm from the left end of the rail
  const pair = [{ id: 'A', x: 0, y: 0, v: 0, flip: false, turn: 0 }, { id: 'B', x: 0, y: 0, v: 0, flip: false, turn: 0 }];
  const [A, B] = pair;
  const hand = { id: 'M', x: 0, y: 0, flip: false, turn: 0 }; // the magnet for testing, in cm from the corner
  // `last`: the thing whose test Record writes down. `missed`: put down again before it has touched the magnet.
  let things = [], last = null, missed = null, dirty = true, view = null, wasView = '';

  const pics = {};
  for (const [name, src] of Object.entries({ magnet: magnetPic, home: homePic, metal: metalPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  function layout() {
    const W = cv.width, H = cv.height, narrow = W < 560;
    if (state.scene === 'pair') {
      const u = (W - (narrow ? 12 : 28)) / RAIL;
      return { W, H, u, narrow, x0: (W - RAIL * u) / 2, y0: H * 0.5 };
    }
    const cols = narrow ? 4 : 8, u = W / (cols * (narrow ? 4.4 : 4.05)), rows = 8 / cols, rowH = u * 4.4 + 34;
    return { W, H, u, narrow, cols, rowH, x0: 0, y0: 0, tray: H - rows * rowH - 8, w: W / u, h: H / u };
  }
  const home = (i) => ({ x: ((i % view.cols) + 0.5) * (view.w / view.cols), y: (view.tray + 4 + Math.floor(i / view.cols) * view.rowH) / view.u + 2.3 });
  const place = (o) => ({ x: view.x0 + o.x * view.u, y: view.y0 + o.y * view.u });

  function resetPair() {
    A.x = HALF + 1; B.x = RAIL - HALF - 1;
    for (const m of pair) { m.v = 0; m.y = 0; }
  }
  function resetTray() {
    things = TRAYS[state.tray].map((o, i) => ({ ...o, i, sheet: state.tray, ...home(i), turn: 0, on: null, fly: null, tested: false, up: o.up ?? 0, down: o.down ?? 0 }));
    hand.x = view.w / 2; hand.y = Math.max(TALL + 0.4, (view.tray / view.u) * 0.48);
    last = missed = null;
  }

  // ---- Two magnets
  const gap = () => B.x - A.x - LENGTH;
  const facing = () => [A.flip ? 'N' : 'S', B.flip ? 'S' : 'N'];
  const attracts = () => { const [a, b] = facing(); return a !== b; };
  function stepPair(dt) {
    const held = drag.activeId();
    const free = pair.map((m) => !state.hold && held !== m.id && !m.turn);
    if (A.turn || B.turn) return;
    if (!free[0] && !free[1]) return;
    const h = 0.001;
    for (let t = 0; t < dt; t += h) {
      const f = force(Math.max(0, gap())) * (attracts() ? 1 : -1), touching = gap() < 0.005;
      if (touching && attracts()) { // they move as one
        if (held === 'A') B.x = A.x + LENGTH; else if (held === 'B') A.x = B.x - LENGTH;
        A.v = B.v = 0;
        break;
      }
      pair.forEach((m, i) => {
        if (!free[i]) { m.v = 0; return; }
        const push = i === 0 ? f : -f;
        if (m.v === 0) { if (Math.abs(push) <= GRIP) return; m.v = 1e-6 * Math.sign(push); }
        const before = m.v;
        m.v += ((push - Math.sign(m.v) * SLIDE) / MASS) * h * 100; // cm/s
        if (before * m.v < 0) m.v = 0;
        m.x += m.v * h;
      });
      limit(free);
    }
    if (gap() < 0 && !attracts()) limit(free);
  }
  function limit(free) {
    const over = -gap();
    if (over > 0) { // touching: the free ones give way
      const n = (free[0] ? 1 : 0) + (free[1] ? 1 : 0) || 1;
      if (free[0]) A.x -= over / n;
      if (free[1]) B.x += over / n;
      if (attracts()) A.v = B.v = 0;
    }
    if (A.x < HALF) { A.x = HALF; if (A.v < 0) A.v *= -0.2; }
    if (B.x > RAIL - HALF) { B.x = RAIL - HALF; if (B.v > 0) B.v *= -0.2; }
    if (gap() < 0) { if (B.x >= RAIL - HALF - 1e-9) A.x = B.x - LENGTH; else B.x = A.x + LENGTH; }
  }

  // ---- What sticks?
  const TOUCH = 0.3; // cm: this near it counts as touching
  /** A place along a thing: 1 its upper end as it lies on the tray, -1 its lower end. */
  const along = (o, k) => { const d = k * (k > 0 ? o.up : o.down); return { x: o.x + Math.sin(o.turn) * d, y: o.y - Math.cos(o.turn) * d }; };
  function tested(o) {
    if (last !== o || !o.tested) dirty = true;
    o.tested = true;
    last = o;
  }
  function stepTray(dt) {
    const held = drag.activeId(), poles = hand.turn ? null : polesOf(hand);
    for (const o of things) {
      if (o.fly) { fly(o, dt); continue; }
      if (o.on) { Object.assign(o, spot(o, o.on)); continue; }
      const touch = [-1, 0, 1].some((k) => { const p = along(o, k); return Math.abs(p.x - hand.x) < HALF + o.r + TOUCH && Math.abs(p.y - hand.y) < TALL + o.r + TOUCH; });
      let near = false;
      if (o.magnetic && poles) {
        let ax = 0, ay = 0;
        for (const k of [-1, 0, 1]) { const p = along(o, k), [x, y] = pull(poles, p.x, p.y); ax += x / 3; ay += y / 3; }
        near = touch || Math.hypot(ax, ay) > TABLE_GRIP;
      }
      // A thing just taken off the magnet has to get away first before it can jump back.
      if (!near) o.taken = false;
      if (near && !(o.taken && held === `o${o.i}`)) {
        o.on = freeSpot(o);
        o.fly = { t: 0, from: { x: o.x, y: o.y, turn: o.turn } };
        tested(o);
      } else if (!o.magnetic && touch && !o.touching) {
        tested(o);
        if (byKeys && !held) o.dropped = true; // moved with the keyboard: nobody lets go of it, so it goes back by itself
      }
      o.touching = touch;
      if (o.dropped && !o.on) { // back to its place on the tray
        o.fly = { t: 0, from: { x: o.x, y: o.y, turn: o.turn } };
        if (last !== o) missed = o;
      }
      o.dropped = false;
    }
  }
  /** Three places at each pole: on the end, above it and below it. */
  const SPOTS = [-1, 1].flatMap((side) => ['end', 'up', 'down'].map((where) => ({ side, where })));
  function spot(o, s) {
    const reach = s.tail ? o.up : o.down; // the end that was nearest goes to the magnet
    const at = s.where === 'end' ? { x: hand.x + s.side * (HALF + reach), y: hand.y, turn: s.side * Math.PI / 2 }
      : { x: hand.x + s.side * (HALF - 0.7), y: hand.y + (s.where === 'up' ? -1 : 1) * (TALL + reach), turn: s.where === 'up' ? 0 : Math.PI };
    if (s.tail) at.turn += Math.PI;
    return at;
  }
  function freeSpot(o) {
    const taken = things.filter((p) => p !== o && p.on).map((p) => p.on);
    const open = SPOTS.filter((s) => !taken.some((p) => p.side === s.side && p.where === s.where));
    const away = ({ at }) => Math.hypot(at.x - o.x, at.y - o.y) + (at.y < 2 || at.x < 2 || at.x > view.w - 2 ? 100 : 0); // not out of the picture
    const best = open.map((s) => ({ s, at: spot(o, s) })).sort((p, q) => away(p) - away(q))[0];
    return { ...best.s, tail: Math.cos(best.at.turn - o.turn) < 0 };
  }
  const TIME = 0.16; // s: slower than in reality, so that the jump can be seen
  function fly(o, dt) {
    const f = o.fly, to = o.on ? spot(o, o.on) : { ...home(o.i), turn: 0 };
    f.t = still ? 1 : Math.min(1, f.t + dt / (o.on ? TIME : 0.35));
    const k = o.on ? f.t * f.t : f.t * (2 - f.t); // towards the magnet: faster and faster
    const turn = Math.atan2(Math.sin(to.turn - f.from.turn), Math.cos(to.turn - f.from.turn));
    o.x = f.from.x + (to.x - f.from.x) * k;
    o.y = f.from.y + (to.y - f.from.y) * k;
    o.turn = f.from.turn + turn * Math.min(1, k * 1.5);
    if (f.t >= 1) { o.fly = null; Object.assign(o, to); }
    dirty = true;
  }

  function turnRound(m) {
    if (m.turn) return;
    if (still) m.flip = !m.flip; else m.turn = 1e-6;
    if (m === hand) for (const o of things) if (o.on) { o.on = { ...o.on, side: -o.on.side }; Object.assign(o, spot(o, o.on)); }
    dirty = true;
  }
  function stepTurn(m, dt) {
    if (!m.turn) return;
    m.turn += dt / 0.35;
    if (m.turn >= 1) { m.turn = 0; m.flip = !m.flip; }
    dirty = true;
  }

  // ---- The picture
  let wood = null;
  function table(ctx) {
    const { W, H } = view, dpr = cv.canvas.width / W;
    if (!wood || wood.width !== cv.canvas.width || wood.height !== cv.canvas.height) {
      wood = document.createElement('canvas');
      wood.width = cv.canvas.width; wood.height = cv.canvas.height;
      const c = wood.getContext('2d'), rnd = random(5);
      c.scale(dpr, dpr);
      const base = c.createLinearGradient(0, 0, W, H);
      base.addColorStop(0, '#ecd6b4'); base.addColorStop(1, '#d6b78c');
      c.fillStyle = base;
      c.fillRect(0, 0, W, H);
      const plank = Math.max(90, H / 4);
      for (let y = 0, n = 0; y < H; y += plank, n++) {
        c.fillStyle = `rgba(120,72,24,${0.03 + 0.05 * rnd()})`;
        c.fillRect(0, y, W, plank);
        for (let i = 0; i < plank / 2.6; i++) {
          const gy = y + rnd() * plank, bend = (rnd() - 0.5) * 10, a = 0.04 + 0.10 * rnd();
          c.strokeStyle = `rgba(110,64,20,${a})`;
          c.lineWidth = 0.5 + rnd() * 1.3;
          const from = rnd() * W * 0.6 - W * 0.2, len = W * (0.3 + rnd());
          c.beginPath();
          c.moveTo(from, gy);
          c.bezierCurveTo(from + len / 3, gy + bend, from + (2 * len) / 3, gy - bend, from + len, gy + bend / 2);
          c.stroke();
        }
        c.fillStyle = 'rgba(80,44,12,0.35)'; c.fillRect(0, y, W, 1.2);
        c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, y + 1.2, W, 1);
      }
    }
    ctx.drawImage(wood, 0, 0, W, H);
  }
  const shadow = (ctx, high = 1) => {
    const k = view.u * (cv.canvas.width / view.W);
    ctx.shadowColor = 'rgba(50,25,5,0.45)';
    ctx.shadowBlur = 0.3 * k * high; ctx.shadowOffsetX = 0.10 * k * high; ctx.shadowOffsetY = 0.16 * k * high;
  };

  function drawMagnet(ctx, m, name) {
    const p = place(m), { u } = view, lift = Math.sin(Math.PI * m.turn), w = LENGTH * u, h = 2 * TALL * u;
    ctx.save();
    ctx.translate(p.x, p.y - lift * u * 0.6);
    ctx.rotate(Math.PI * m.turn);
    ctx.scale(1 + 0.08 * lift, 1 + 0.08 * lift);
    shadow(ctx, 1 + 2 * lift);
    if (pics.magnet) {
      const img = pics.magnet, k = img.width / 720; // the two pictures, measured in the rendered file
      ctx.drawImage(img, 33 * k, (m.flip ? 276 : 30) * k, 654 * k, 177 * k, -w / 2, -h / 2, w, h);
    } else {
      for (const [side, pole] of [[-1, m.flip ? 'S' : 'N'], [1, m.flip ? 'N' : 'S']]) {
        ctx.fillStyle = pole === 'N' ? '#c42b2b' : '#2a55b8';
        ctx.fillRect(side < 0 ? -w / 2 : 0, -h / 2, w / 2, h);
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${Math.round(h * 0.55)}px ${FONT}`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(pole, side * w * 0.3, -h * 0.08);
      }
      ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();
    if (name) {
      ctx.font = `700 ${view.narrow ? 12 : 14}px ${FONT}`;
      pill(ctx, name, p.x, p.y - 0.13 * u + 4, 'rgba(255,255,255,0.92)', '#1f2937');
    }
  }

  function drawThing(ctx, o) {
    const p = place(o), { u } = view, w = CELL * u, img = pics[o.sheet];
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(o.turn);
    shadow(ctx, 0.8);
    if (img) {
      const cw = img.width / 4;
      ctx.drawImage(img, (o.pic % 4) * cw, Math.floor(o.pic / 4) * cw, cw, cw, -w / 2, -w / 2, w, w);
    } else {
      ctx.fillStyle = o.color ?? { iron: '#7b7d80', steel: '#a9adb3', aluminium: '#cfd2d6', copper: '#c26a3a', gold: '#e0ac3a', wood: '#b98a55', plastic: '#1c9a94', rubber: '#c4553a' }[o.material.en];
      ctx.beginPath();
      if (o.up) ctx.roundRect(-0.35 * u, -o.up * u, 0.7 * u, (o.up + o.down) * u, 0.2 * u); else ctx.arc(0, 0, o.r * u, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.restore();
  }

  function pill(ctx, text, x, y, back, ink) {
    const w = ctx.measureText(text).width + 12, h = 20;
    const left = clamp(x - w / 2, 2, view.W - w - 2);
    ctx.fillStyle = back;
    ctx.beginPath(); ctx.roundRect(left, y - h + 5, w, h, 6); ctx.fill();
    ctx.fillStyle = ink;
    ctx.textAlign = 'left';
    ctx.fillText(text, left + 6, y);
  }

  /** Iron filings: each one is a small magnet that lies along the field; near the poles they crowd into chains. */
  let filings = null, filingsFor = '';
  function drawFilings(ctx) {
    const { W, H, u, x0, y0 } = view, scale = cv.canvas.width / W;
    const key = [A.x.toFixed(2), B.x.toFixed(2), A.flip, B.flip, cv.canvas.width].join();
    if (key !== filingsFor) {
      filingsFor = key;
      filings ??= document.createElement('canvas');
      filings.width = cv.canvas.width; filings.height = cv.canvas.height;
      const c = filings.getContext('2d'), rnd = random(11), poles = pair.flatMap(polesOf);
      c.scale(scale, scale);
      const sheet = c.createLinearGradient(0, 0, W, H);
      sheet.addColorStop(0, '#fdfdfb'); sheet.addColorStop(1, '#eceae4');
      c.fillStyle = sheet;
      c.beginPath(); c.roundRect(5, 5, W - 10, H - 10, 4); c.fill();
      c.clip(); // no filing beyond the paper
      const grain = view.narrow ? 2.6 : 3.4, count = Math.min(7000, (W * H) / (view.narrow ? 22 : 40));
      const paths = [new Path2D(), new Path2D(), new Path2D()];
      for (let i = 0; i < count; i++) {
        let x = 8 + rnd() * (W - 16), y = 8 + rnd() * (H - 16);
        const luck = rnd(), spin = rnd() * Math.PI, [bx, by] = field(poles, (x - x0) / u, (y - y0) / u);
        const b = Math.hypot(bx, by) * 1000; // mT
        if (luck > 0.16 + b / 5) continue;
        const links = b < 0.35 ? 1 : 1 + Math.floor(Math.min(5, 1 + b * 0.8) * rnd());
        const path = paths[Math.min(2, Math.floor(b / 2.2 + rnd() * 0.8))];
        path.moveTo(x, y);
        for (let n = 0; n < links; n++) {
          const [fx, fy] = field(poles, (x - x0) / u, (y - y0) / u), f = Math.hypot(fx, fy) || 1e-12;
          // too weak a field leaves the filings as they fell
          const angle = b < 0.2 ? spin : Math.atan2(fy, fx) + (rnd() - 0.5) * 0.35 * Math.min(1, 0.6 / b);
          x += Math.cos(angle) * grain * (f ? 1 : 0); y += Math.sin(angle) * grain;
          path.lineTo(x, y);
        }
      }
      c.lineCap = 'round';
      paths.forEach((path, i) => { c.strokeStyle = ['rgba(60,62,68,0.62)', 'rgba(45,47,52,0.78)', 'rgba(28,29,33,0.9)'][i]; c.lineWidth = [0.8, 1, 1.25][i] * (view.narrow ? 0.85 : 1); c.stroke(path); });
    }
    ctx.drawImage(filings, 0, 0, W, H);
  }

  function drawRail(ctx) {
    const { u, x0, y0, W, narrow } = view, w = RAIL * u, over = narrow ? 4 : 11, edge = 0.28 * u, top = y0 - TALL * u - edge - 2, h = 2 * (TALL * u + edge + 2);
    ctx.save();
    shadow(ctx, 0.8);
    ctx.fillStyle = '#b9c2cd';
    ctx.fillRect(x0 - 4, top, w + 8, h);
    ctx.restore();
    const g = ctx.createLinearGradient(0, top, 0, top + h);
    g.addColorStop(0, '#aeb8c4'); g.addColorStop(0.5, '#dde3ea'); g.addColorStop(1, '#c4ccd6');
    ctx.fillStyle = g;
    ctx.fillRect(x0 - 4, top + edge, w + 8, h - 2 * edge);
    for (const y of [top, top + h - edge]) {
      const r = ctx.createLinearGradient(0, y, 0, y + edge);
      r.addColorStop(0, '#f4f7fa'); r.addColorStop(1, '#9aa6b4');
      ctx.fillStyle = r;
      ctx.fillRect(x0 - 4, y, w + 8, edge);
    }
    // a wooden ruler under the rail
    const ry = top + h + 3, rh = narrow ? 24 : 34;
    ctx.save();
    shadow(ctx, 0.5);
    const rg = ctx.createLinearGradient(0, ry, 0, ry + rh);
    rg.addColorStop(0, '#f7dc8c'); rg.addColorStop(1, '#e6bf5e');
    ctx.fillStyle = rg;
    ctx.fillRect(x0 - over, ry, w + 2 * over, rh);
    ctx.restore();
    ctx.strokeStyle = '#3f2d10'; ctx.fillStyle = '#3f2d10'; ctx.lineWidth = 1;
    ctx.font = `${narrow ? 10 : 12}px ${FONT}`; ctx.textAlign = 'center';
    ctx.beginPath();
    for (let mm = 0; mm <= RAIL * 10; mm += narrow ? 5 : 1) {
      const x = x0 + (mm / 10) * u;
      ctx.moveTo(x, ry); ctx.lineTo(x, ry + (mm % 10 === 0 ? 9 : mm % 5 === 0 ? 6 : 4));
    }
    ctx.stroke();
    for (let cm = 0; cm <= RAIL; cm += narrow ? 2 : 1) if (cm < RAIL || !narrow) ctx.fillText(String(cm), clamp(x0 + cm * u, 8, W - 11), ry + rh - 5);
    return ry + rh;
  }

  function drawPair(ctx) {
    const { W, u, y0, narrow } = view;
    if (state.field) drawFilings(ctx);
    const below = state.field ? y0 + TALL * u + 6 : drawRail(ctx);
    for (const m of pair) drawMagnet(ctx, m, m.id);
    if (A.turn || B.turn) return;
    // the gap
    const g = gap(), a = place({ x: A.x + HALF, y: 0 }).x, b = place({ x: B.x - HALF, y: 0 }).x, y = below + 14;
    ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(a, y - 10); ctx.lineTo(a, y + 5); ctx.moveTo(b, y - 10); ctx.lineTo(b, y + 5); ctx.moveTo(a, y); ctx.lineTo(b, y);
    ctx.stroke();
    ctx.font = `600 ${narrow ? 12 : 14}px ${FONT}`;
    pill(ctx, `${T('gap', 'jarak')} ${num(Math.max(0, g), 1)} cm`, (a + b) / 2, y + 26, 'rgba(255,255,255,0.92)', '#1f2937');
    // the force on each magnet: equal and opposite; a longer arrow is a stronger force
    const f = force(Math.max(0, g)), pulls = attracts(), len = 3.7 * u * (f / (f + 0.35)), ay = y0 - TALL * u - 0.28 * u - (narrow ? 14 : 20);
    const color = pulls ? '#15803d' : '#7c3aed';
    pair.forEach((m, i) => {
      const x = place(m).x, dir = (i === 0 ? 1 : -1) * (pulls ? 1 : -1);
      arrow(ctx, x, ay, x + dir * Math.max(3, len), color, narrow ? 4 : 6);
      ctx.font = `600 ${narrow ? 12 : 14}px ${FONT}`;
      pill(ctx, `${narrow ? '' : `${pulls ? T('pull', 'tarik') : T('push', 'tolak')} `}${num(f, 2)} newton`, x, ay - (narrow ? 14 : 18), 'rgba(255,255,255,0.92)', color);
    });
  }
  function arrow(ctx, x0, y, x1, color, w) {
    const dir = Math.sign(x1 - x0), head = Math.min(w * 2.4, Math.abs(x1 - x0));
    for (const [c, grow] of [['rgba(255,255,255,0.9)', 2], [color, 0]]) {
      ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.lineWidth = grow * 2 || 0.01;
      ctx.beginPath();
      ctx.moveTo(x0, y - w / 2); ctx.lineTo(x1 - dir * head, y - w / 2); ctx.lineTo(x1 - dir * head, y - w * 1.3); ctx.lineTo(x1, y);
      ctx.lineTo(x1 - dir * head, y + w * 1.3); ctx.lineTo(x1 - dir * head, y + w / 2); ctx.lineTo(x0, y + w / 2);
      ctx.closePath(); ctx.fill(); if (grow) ctx.stroke();
    }
  }

  function drawTray(ctx) {
    const { W, H, u, narrow, tray, rowH, cols } = view, size = narrow ? 11 : 13;
    ctx.save();
    shadow(ctx, 1.2);
    ctx.fillStyle = '#f3f1ec';
    ctx.beginPath(); ctx.roundRect(5, tray, W - 10, H - tray - 5, 10); ctx.fill();
    ctx.restore();
    const inner = ctx.createLinearGradient(0, tray, 0, tray + 14);
    inner.addColorStop(0, 'rgba(60,50,40,0.28)'); inner.addColorStop(1, 'rgba(60,50,40,0)');
    ctx.fillStyle = inner;
    ctx.beginPath(); ctx.roundRect(9, tray + 4, W - 18, 14, [8, 8, 0, 0]); ctx.fill();
    ctx.font = `600 ${size}px ${FONT}`;
    ctx.textAlign = 'center';
    for (const o of things) {
      const x = ((o.i % cols) + 0.5) * (W / cols), y = tray + 4 + Math.floor(o.i / cols) * rowH + u * 4.4 + size - 2;
      const lines = wrap(ctx, tr(o.name), W / cols - (narrow ? 14 : 8));
      ctx.fillStyle = '#292524';
      lines.forEach((s, n) => ctx.fillText(s, x, y + n * (size + 2)));
      if (!o.tested) continue;
      // tick or cross: what the test has shown
      const mx = x + Math.min(W / cols / 2 - 17, 1.6 * u), my = y - u * 4.25;
      ctx.fillStyle = o.magnetic ? '#15803d' : '#b91c1c';
      ctx.beginPath(); ctx.arc(mx, my, 9, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath();
      if (o.magnetic) { ctx.moveTo(mx - 4, my); ctx.lineTo(mx - 1, my + 3.5); ctx.lineTo(mx + 4.5, my - 3.5); } else { ctx.moveTo(mx - 3.5, my - 3.5); ctx.lineTo(mx + 3.5, my + 3.5); ctx.moveTo(mx + 3.5, my - 3.5); ctx.lineTo(mx - 3.5, my + 3.5); }
      ctx.stroke(); ctx.lineCap = 'butt';
    }
    const held = drag.activeId();
    for (const o of things) if (!o.on && held !== `o${o.i}`) drawThing(ctx, o);
    drawMagnet(ctx, hand);
    for (const o of things) if (o.on || held === `o${o.i}`) drawThing(ctx, o);
  }

  function draw() {
    const ctx = cv.ctx;
    table(ctx);
    if (state.scene === 'pair') drawPair(ctx); else drawTray(ctx);
    ctx.textAlign = 'left';
  }

  // ---- What the page says
  let told = '';
  function tell() {
    let parts = '', say, more;
    if (state.scene === 'pair') {
      const g = Math.max(0, gap()), f = force(g), [a, b] = facing(), pulls = attracts();
      const move = f > GRIP;
      parts = `<span>${T('Gap', 'Jarak')}: <b>${num(g, 1)} cm</b></span><span>${T('Force on each magnet', 'Gaya pada tiap magnet')}: <b>${num(f, 2)} newton</b> (${pulls ? T('pull', 'tarik') : T('push', 'tolak')})</span>`;
      const ends = T(`${a} faces ${b}: `, `${a} menghadap ${b}: `);
      if (A.turn || B.turn) say = T('The magnet turns around.', 'Magnet diputar balik.');
      else if (g < 0.05 && pulls) say = ends + T('the magnets stick together.', 'kedua magnet menempel.');
      else if (pulls) say = ends + (move ? T('the magnets pull each other.', 'kedua magnet saling menarik.') : T('a pull, too weak to move the magnets.', 'ada tarikan, tetapi terlalu lemah untuk menggerakkan magnet.'));
      else say = ends + (move ? T('the magnets push each other away.', 'kedua magnet saling menolak.') : T('a push, too weak to move the magnets.', 'ada tolakan, tetapi terlalu lemah untuk menggerakkan magnet.'));
      more = T('On a magnet, N is the north pole and S the south pole. Force is measured in newtons: you need about 1 newton to hold up an apple. The rail is smooth and keeps the magnets in one line.',
        'Pada magnet, N (north) adalah kutub utara dan S (south) kutub selatan. Gaya diukur dalam newton: untuk menahan sebuah apel perlu gaya kira-kira 1 newton. Relnya licin dan menjaga kedua magnet tetap segaris.')
        + (state.field ? T(' The filings are tiny pieces of iron on a sheet of paper.', ' Serbuk besi adalah potongan besi sangat kecil di atas selembar kertas.') : '');
    } else {
      const held = drag.activeId(), carried = held && held !== 'M' ? things[Number(held.slice(1))] : null;
      say = last ? `${tr(last.name)}: ${last.magnetic ? T('it sticks to the magnet.', 'menempel pada magnet.') : T('it does not stick.', 'tidak menempel.')}`
        : carried ? `${tr(carried.name)}: ${T('bring it to one end of the magnet.', 'dekatkan ke salah satu ujung magnet.')}`
        : missed ? `${tr(missed.name)}: ${T('it did not touch the magnet. Try again.', 'tidak menyentuh magnet. Coba lagi.')}`
        : T('Drag a thing to one end of the magnet.', 'Seret sebuah benda ke salah satu ujung magnet.');
      const n = things.filter((o) => o.tested).length;
      parts = `<span>${T('Tested', 'Sudah diuji')}: <b>${n} ${T('of', 'dari')} ${things.length}</b></span>`;
      more = state.tray === 'home' ? T('Steel is iron with a little carbon in it.', 'Baja adalah besi yang dicampur sedikit karbon.')
        : T('Eight rods of the same size, each made of another metal. Brass is a mixture of copper and zinc.', 'Delapan batang berukuran sama, masing-masing dari logam yang berbeda. Kuningan adalah campuran tembaga dan seng.');
    }
    const now = parts + say + more;
    if (now === told) return;
    told = now;
    facts.innerHTML = parts;
    note.textContent = more;
    if (message.textContent !== say) {
      message.textContent = say;
      const what = state.scene === 'pair' ? T('Two bar magnets in a rail with a ruler', 'Dua magnet batang di dalam rel dengan penggaris')
        : T('A bar magnet above a tray with eight things', 'Magnet batang di atas nampan berisi delapan benda');
      cv.canvas.setAttribute('aria-label', `${what}. ${say}`);
    }
  }

  // ---- Dragging
  let off = { x: 0, y: 0 }, byKeys = false;
  const find = (id) => (id === 'M' ? hand : id[0] === 'o' ? things[Number(id.slice(1))] : pair.find((m) => m.id === id));
  function hitTest(x, y) {
    if (!view) return null;
    const on = (m) => { const p = place(m); return Math.abs(x - p.x) < HALF * view.u + 4 && Math.abs(y - p.y) < Math.max(22, TALL * view.u + 6); };
    if (state.scene === 'pair') return [B, A].find(on)?.id ?? null;
    const near = (o) => [-0.7, 0, 0.7].some((k) => { const p = place(along(o, k)); return Math.hypot(x - p.x, y - p.y) < Math.max(20, o.r * view.u); });
    const stuck = things.find((o) => o.on && near(o));
    if (stuck) return `o${stuck.i}`;
    if (on(hand)) return 'M';
    const o = things.find(near);
    return o ? `o${o.i}` : null;
  }
  const drag = dragHandle(cv.canvas, {
    hitTest,
    onStart(id, x, y) {
      const o = find(id), p = place(o);
      off = { x: p.x - x, y: p.y - y };
      if (id[0] === 'o') {
        last = o.on || o.touching ? o : null; // a new test begins: Record must not write down the one before
        missed = null;
        if (o.on) o.taken = true;
        o.on = null; o.fly = null; byKeys = !drag.isDragging();
      }
      dirty = true;
    },
    onDrag(id, x, y) {
      const o = find(id), cx = (x + off.x - view.x0) / view.u, cy = (y + off.y - view.y0) / view.u;
      dirty = true;
      if (state.scene === 'pair') {
        // A magnet pushes the other one along until that one reaches the end of the rail or is held.
        const room = state.hold ? null : LENGTH;
        o.x = o === A ? clamp(cx, HALF, room ? RAIL - HALF - room : B.x - LENGTH) : clamp(cx, room ? HALF + room : A.x + LENGTH, RAIL - HALF);
        if (gap() < 0) { if (o === A) B.x = A.x + LENGTH; else A.x = B.x - LENGTH; }
        return;
      }
      if (o.on) return; // it has jumped out of the hand
      const mx = id === 'M' ? HALF : 0.8, my = id === 'M' ? TALL : 0.8;
      o.x = clamp(cx, mx, view.w - mx);
      o.y = clamp(cy, my, view.h - my);
    },
    onEnd(id) {
      dirty = true;
      const o = find(id);
      if (id[0] === 'o' && !o.on && !(byKeys && !o.touching)) o.dropped = true;
    },
    handles: () => {
      if (!view) return [];
      const at = (m, label) => ({ id: m.id, ...place(m), label });
      if (state.scene === 'pair') return pair.map((m) => at(m, T(`Magnet ${m.id}, left and right`, `Magnet ${m.id}, kiri dan kanan`)));
      return [at(hand, T('Magnet', 'Magnet')), ...things.map((o) => ({ id: `o${o.i}`, ...place(o), label: tr(o.name) }))];
    },
    cursor: 'default',
    hoverCursor: 'grab',
    keyStep: 8,
  });
  // On a phone the page must still scroll when the finger starts beside the magnets.
  cv.canvas.style.touchAction = 'pan-y pinch-zoom';
  cv.canvas.addEventListener('touchstart', (e) => {
    const r = cv.canvas.getBoundingClientRect(), f = e.changedTouches[0];
    if (hitTest(f.clientX - r.left, f.clientY - r.top) != null) e.preventDefault();
  }, { passive: false });

  // ---- Controls
  const big = (b) => { b.el.style.minHeight = '44px'; return b; };
  const sceneS = select({
    label: { en: 'What to do', id: 'Kegiatan' }, key: 'scene', value: 'pair',
    options: [{ value: 'pair', label: { en: 'Two magnets', id: 'Dua magnet' } }, { value: 'test', label: { en: 'What sticks?', id: 'Apa yang menempel?' } }],
    onChange: (v) => { state.scene = v; show(); },
  });
  const trayS = select({
    label: { en: 'On the tray', id: 'Di atas nampan' }, key: 'tray', value: 'home',
    options: [{ value: 'home', label: { en: 'Things from home', id: 'Benda di rumah' } }, { value: 'metal', label: { en: 'Eight metals', id: 'Delapan logam' } }],
    onChange: (v) => { state.tray = v; if (state.scene === 'test') { view = layout(); resetTray(); } dirty = true; },
  });
  const flips = pair.map((m) => {
    registerParam(`turn-${m.id}`, { get: () => (m.flip ? 1 : 0), set: (v) => { m.flip = v === '1' || v === 'true'; dirty = true; }, initial: 0 });
    return big(button({ label: { en: `Turn magnet ${m.id} around`, id: `Balik magnet ${m.id}` }, onClick: () => turnRound(m) }));
  });
  const flipHand = big(button({ label: { en: 'Turn the magnet around', id: 'Balik magnet' }, onClick: () => turnRound(hand) }));
  const holdT = toggle({ label: { en: 'Hold the magnets still', id: 'Tahan magnet agar diam' }, key: 'hold', value: false, onChange: (v) => { state.hold = v; A.v = B.v = 0; dirty = true; } });
  const gapS = slider({
    label: { en: 'Gap (holds the magnets still)', id: 'Jarak (magnet ditahan)' }, key: 'gap', min: 0, max: MOST, step: 0.1, value: MOST - 2, format: (v) => `${v.toFixed(1)} cm`,
    onInput: (v) => { state.hold = true; holdT.value = true; A.v = B.v = 0; A.x = RAIL / 2 - HALF - v / 2; B.x = RAIL / 2 + HALF + v / 2; dirty = true; },
  });
  const fieldT = toggle({ label: { en: 'Iron filings', id: 'Serbuk besi' }, key: 'field', value: false, onChange: (v) => { state.field = v; dirty = true; } });
  const resetB = big(button({ label: { en: 'Put everything back', id: 'Kembalikan semua' }, onClick: () => {
    if (state.scene === 'pair') { resetPair(); state.hold = false; holdT.value = false; for (const m of pair) { m.flip = false; m.turn = 0; } } else { hand.flip = false; hand.turn = 0; resetTray(); }
    dirty = true;
  } }));
  const pairOnly = [row(...flips), gapS.el, row(holdT), row(fieldT)], testOnly = [trayS.el, row(flipHand)];
  function show() {
    for (const el of pairOnly) el.style.display = state.scene === 'pair' ? '' : 'none';
    for (const el of testOnly) el.style.display = state.scene === 'test' ? '' : 'none';
    view = layout();
    if (state.scene === 'test' && !things.length) resetTray();
    dirty = true;
  }
  ctrlPanel.append(sceneS.el, ...pairOnly, ...testOnly, row(resetB));

  const lab = labPanel({
    title: { en: 'Lab: does it stick?', id: 'Lab: apakah menempel?' },
    filename: 'magnets-lab.csv',
    sheetRows: 16,
    graph: false,
    predict: {
      en: 'Here are eight things from home: a ball of kitchen foil, an iron nail, a plastic button, a gold ring, a paper clip, a wooden block, some copper wire and a rubber band. Which ones will stick to a magnet? Write your list.',
      id: 'Ini delapan benda dari rumah: bola aluminium foil, paku besi, kancing plastik, cincin emas, klip kertas, balok kayu, kawat tembaga, dan karet gelang. Mana yang akan menempel pada magnet? Tulis daftarmu.',
    },
    procedure: [
      { en: 'Set “What to do” to “What sticks?”. Leave the tray on “Things from home”.', id: 'Atur “Kegiatan” ke “Apa yang menempel?”. Biarkan nampan pada “Benda di rumah”.' },
      { en: 'Drag the first thing slowly to one end of the magnet. Watch what happens, then press Record.', id: 'Seret benda pertama perlahan ke salah satu ujung magnet. Amati, lalu tekan tombol Catat.' },
      { en: 'Do the same with the other seven things. Record after each test.', id: 'Lakukan hal yang sama dengan tujuh benda lainnya. Catat setelah setiap uji.' },
      { en: 'Change the tray to “Eight metals”. Guess first, then test and record all eight.', id: 'Ganti nampan ke “Delapan logam”. Tebak dulu, lalu uji dan catat kedelapannya.' },
      { en: 'Compare the last two columns of your table: “Is it a metal?” and “Sticks?”.', id: 'Bandingkan dua kolom terakhir tabelmu: “Logam?” dan “Menempel?”.' },
    ],
    columns: [
      { key: 'object', label: { en: 'Thing', id: 'Benda' } },
      { key: 'material', label: { en: 'Made of', id: 'Terbuat dari' } },
      { key: 'metal', label: { en: 'Is it a metal?', id: 'Logam?' } },
      { key: 'sticks', label: { en: 'Sticks?', id: 'Menempel?' } },
    ],
    conclude: {
      en: 'Which materials does a magnet pull? Does it pull every metal? Name the rows of your table that show it.',
      id: 'Bahan apa saja yang ditarik magnet? Apakah semua logam ditarik? Sebutkan baris tabel yang menunjukkannya.',
    },
    source: () => {
      if (state.scene !== 'test') throw new Error(T('Choose “What sticks?”', 'Pilih “Apa yang menempel?”'));
      if (!last) throw new Error(missed ? T('It did not touch the magnet.', 'Benda tidak menyentuh magnet.') : T('Test a thing first.', 'Uji satu benda dulu.'));
      const say = (v) => (v ? T('yes', 'ya') : T('no', 'tidak'));
      return { object: tr(last.name), material: tr(last.material), metal: say(last.metal), sticks: say(last.magnetic) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let before = '';
  const animator = loop((dt) => {
    if (cv.width < 10 || cv.height < 10) return;
    const size = `${cv.width}x${cv.height}.${cv.resizes}`;
    if (size !== wasView) {
      wasView = size; dirty = true; view = layout();
      if (things.length) { // a phone was turned: everything back to its place, but what was tested stays ticked
        const done = things.map((t) => t.tested);
        resetTray();
        things.forEach((t, i) => { t.tested = done[i]; });
      }
    }
    if (state.scene === 'pair') { pair.forEach((m) => stepTurn(m, dt)); stepPair(dt); } else { stepTurn(hand, dt); stepTray(dt); }
    const now = `${A.x.toFixed(3)},${B.x.toFixed(3)},${hand.x.toFixed(3)},${hand.y.toFixed(3)}`;
    if (now !== before) { before = now; dirty = true; }
    if (!dirty) return;
    dirty = false;
    if (state.scene === 'pair') { const g = Math.max(0, Math.round(gap() * 10) / 10); if (Math.abs(gapS.value - g) > 0.01) gapS.value = g; }
    draw();
    tell();
  });
  const still = animator.reduceMotion;
  resetPair();
  show();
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

/** The same numbers every time, so that the wood and the filings do not flicker. */
function random(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
