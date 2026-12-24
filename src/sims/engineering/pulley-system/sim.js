import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { SETUPS, FRICTION, G, LIFT, D, BEAM, TOP, HOOK, lifting, partsOf, rig } from './model.js';
// Rendered with Blender for this sim, all seen by one camera: from the front, 8 degrees from above.
import roomPic from './room.webp';
import cratePic from './crate.webp';
import wheelPic from './wheel.webp';
import rustyPic from './rusty.webp';
import metalPic from './metal.webp';
import barPic from './bar.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const YOU = '#c81e1e', CRATE = '#1d4ed8', HOLD = '#166534'; // your pull and rope, the crate and its way, the rope that holds it
const newtons = (f) => num(f, f > 0 && f < 1000 ? 1 : 0); // as the scale shows it
const TOPMOST = 4.46, BOTTOM = -0.16; // m: what the picture shows, from above the beam to the floor in front
const SPEED = 0.5; // m of rope per second
// Where the metal parts stand in metal.webp (px), and what they show (m, from the place that hangs on the rope or axle).
const METAL = {
  strap: { x: 0, y: 0, w: 64, h: 292, l: 0.04, r: 0.04, up: 0.3153, down: 0.0497 },
  strapd: { x: 68, y: 0, w: 64, h: 244, l: 0.04, r: 0.04, up: 0.0403, down: 0.2647 },
  hook: { x: 136, y: 0, w: 120, h: 204, l: 0.05, r: 0.05, up: 0.01, down: 0.16 },
  shackle: { x: 260, y: 0, w: 106, h: 120, l: 0.044, r: 0.044, up: 0.038, down: 0.062 },
  scale: { x: 0, y: 296, w: 360, h: 236, l: 0.2, r: 0.2, up: 0.131, down: 0.131 },
  grip: { x: 370, y: 296, w: 243, h: 153, l: 0.135, r: 0.135, up: 0.02, down: 0.15 },
};

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const words = document.createElement('div');
  words.style.cssText = 'display:grid;gap:8px;padding:var(--space-3) var(--space-4) var(--space-4)';
  const buttons = document.createElement('div');
  buttons.style.cssText = 'display:flex;gap:var(--space-3);max-width:440px';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'font-weight:600;font-size:var(--type-sm)';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  const sheet = document.createElement('div'); // the work graph, where there is no room beside the crate
  sheet.hidden = true;
  words.append(buttons, facts, message, sheet, note);
  main.append(canvasWrap, words);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = { setup: SETUPS[0], kg: 60, friction: 'none', pulled: 0, forces: false, work: false, run: 0 }; // pulled: m of rope; run: 1 pulls, -1 lowers
  const far = () => partsOf(state.setup) * LIFT; // m of rope until the crate is at the mark
  const lifted = () => state.pulled / partsOf(state.setup);
  const isUp = () => state.pulled >= far() - 1e-9;
  let dirty = true;

  let view = layout(canvasWrap.clientWidth || 600);
  canvasWrap.style.height = `${view.H}px`;
  const cv = createCanvas(canvasWrap);
  cv.canvas.setAttribute('role', 'img');
  const cs = createCanvas(sheet, { aspect: () => (sheet.clientWidth || 300) / 372 });
  cs.canvas.setAttribute('aria-hidden', 'true'); // its numbers are in the text
  const pics = {};
  for (const [name, src] of Object.entries({ room: roomPic, crate: cratePic, wheel: wheelPic, rusty: rustyPic, metal: metalPic, bar: barPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 560, u = narrow ? Math.min(W / 2.8, 116) : 128, rigH = Math.round((TOPMOST - BOTTOM) * u);
    const side = state.work && W >= 640, pw = side ? Math.min(300, W - 2.75 * u - 24) : 0, room = W - pw - (side ? 12 : 0);
    return { W, H: rigH, u, narrow, x0: room / 2 + 0.7 * u, paper: side ? { x: W - pw - 12, y: Math.round(0.5 * u), w: pw, h: 366 } : null, sheet: state.work && !side };
  }
  const X = (m) => view.x0 + m * view.u;
  const Y = (m) => view.H + (BOTTOM - m) * view.u;

  // ---- Things
  /** One of the metal parts, hung at (x, y) in metres; `flip` turns it upside down. */
  function metal(ctx, name, x, y, flip = false) {
    const p = METAL[name], { u } = view, w = (p.l + p.r) * u, h = (p.up + p.down) * u;
    ctx.save();
    ctx.translate(X(x), Y(y));
    if (flip) ctx.scale(1, -1);
    if (pics.metal) ctx.drawImage(pics.metal, p.x, p.y, p.w, p.h, -p.l * u, -p.up * u, w, h);
    else {
      ctx.fillStyle = { hook: '#b91c1c', grip: '#b91c1c', scale: '#d97706' }[name] || '#64748b';
      if (name === 'grip') ctx.fillRect(-0.125 * u, 0.09 * u, 0.25 * u, 0.045 * u); else ctx.fillRect(-p.l * u, -p.up * u, w, h);
    }
    ctx.restore();
  }
  function wheel(ctx, w) {
    const x = X(w.x), y = Y(w.y), r = 0.15 * view.u, img = state.friction === 'rusty' ? pics.rusty : pics.wheel;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(w.turn);
    if (img) ctx.drawImage(img, -r, -r, 2 * r, 2 * r);
    else {
      ctx.fillStyle = state.friction === 'rusty' ? '#7c4a2a' : '#94a3b8';
      ctx.beginPath(); ctx.arc(0, 0, 0.144 * view.u, 0, 7); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(0.08 * view.u * Math.cos(k * 1.2566), 0.08 * view.u * Math.sin(k * 1.2566), 0.02 * view.u, 0, 7); ctx.fill(); }
    }
    ctx.restore();
    const light = ctx.createLinearGradient(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7); // the light does not turn with the wheel
    light.addColorStop(0, 'rgba(255,255,255,0.30)'); light.addColorStop(0.5, 'rgba(255,255,255,0)'); light.addColorStop(1, 'rgba(0,0,0,0.30)');
    ctx.fillStyle = light; ctx.beginPath(); ctx.arc(x, y, 0.144 * view.u, 0, 7); ctx.fill();
  }

  /** A twisted rope along straight pieces and arcs. The strands belong to the rope: they move with it. */
  function rope(ctx, pieces, thick = 0.034) {
    const { u } = view, w = Math.max(3.4, thick * u), path = new Path2D();
    pieces.forEach((p, i) => {
      if (p.r) path.arc(X(p.cx), Y(p.cy), p.r * u, -p.from, -(p.from + p.turn), p.turn > 0);
      else { if (!i) path.moveTo(X(p.x0), Y(p.y0)); path.lineTo(X(p.x1), Y(p.y1)); }
    });
    ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    ctx.strokeStyle = '#4a2f12'; ctx.lineWidth = w + 1.6; ctx.stroke(path);
    ctx.strokeStyle = '#d2a566'; ctx.lineWidth = w; ctx.stroke(path);
    ctx.strokeStyle = 'rgba(255,240,205,0.55)'; ctx.lineWidth = w * 0.3; ctx.stroke(path);
    const step = 0.052;
    ctx.beginPath();
    let s = step / 2, from = 0;
    for (const p of pieces) {
      for (; s < from + p.len; s += step) {
        const t = (s - from) / p.len;
        let x, y, dx, dy;
        if (p.r) { const a = p.from + p.turn * t, d = Math.sign(p.turn); x = p.cx + p.r * Math.cos(a); y = p.cy + p.r * Math.sin(a); dx = -Math.sin(a) * d; dy = Math.cos(a) * d; } else { x = p.x0 + (p.x1 - p.x0) * t; y = p.y0 + (p.y1 - p.y0) * t; dx = (p.x1 - p.x0) / p.len; dy = (p.y1 - p.y0) / p.len; }
        const px = X(x), py = Y(y), a = 0.36 * step * u, b = w / 2;
        ctx.moveTo(px - dx * a - dy * b, py + dy * a - dx * b); ctx.lineTo(px + dx * a + dy * b, py - dy * a + dx * b);
      }
      from += p.len;
    }
    ctx.strokeStyle = 'rgba(88,54,18,0.8)'; ctx.lineWidth = 1.1; ctx.stroke();
  }
  /** The end of a rope, tied: some turns of thin string around it. */
  function tied(ctx, x, y, dir) {
    const { u } = view, w = Math.max(3.4, 0.034 * u) + 2.4;
    ctx.fillStyle = '#3f2a14';
    for (let k = 0; k < 4; k++) ctx.fillRect(X(x) - w / 2, Y(y + dir * (0.03 + k * 0.022)) - 0.8, w, 1.7);
  }

  function room(ctx) {
    const { W, u, H: rigH } = view, w = Math.max(8.4 * u, W);
    if (pics.room) { ctx.drawImage(pics.room, (W - w) / 2, 0, w, rigH); return; }
    ctx.fillStyle = '#ddd8cc'; ctx.fillRect(0, 0, W, rigH);
    ctx.fillStyle = '#8b8780'; ctx.fillRect(0, Y(0.18), W, rigH - Y(0.18));
    ctx.fillStyle = '#274b63'; ctx.fillRect(0, Y(BEAM + 0.22), W, 0.22 * u);
  }

  /** Letters that can be read on the wall. */
  function tag(ctx, text, x, y, { color = '#1c1917', align = 'left', size = view.narrow ? 11 : 13, bold = 600 } = {}) {
    ctx.font = `${bold} ${size}px ${FONT}`; ctx.textAlign = align;
    ctx.lineJoin = 'round'; ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(250,248,242,0.92)'; ctx.strokeText(text, x, y);
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  }
  /** A ruler that stands upright. `at` is the height of its 0, `dir` the way it counts, `done` the part that is coloured. */
  function ruler(ctx, x, at, dir, long, done, color, left) {
    const { u } = view, w = 0.055 * u, x0 = X(x) - w / 2, y0 = Y(at), y1 = Y(at + dir * long), top = Math.min(y0, y1), h = Math.abs(y1 - y0);
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x0 + 2, top + 2, w, h);
    ctx.fillStyle = '#fbf6e6'; ctx.fillRect(x0, top - 3, w, h + 6);
    ctx.fillStyle = color; ctx.fillRect(x0, Math.min(y0, Y(at + dir * done)), w, done * u);
    ctx.strokeStyle = '#44403c'; ctx.lineWidth = 1; ctx.strokeRect(x0, top - 3, w, h + 6);
    ctx.beginPath();
    for (let i = 0; i <= Math.round(long * 10); i++) { const y = Y(at + dir * i * 0.1), k = i % 5 ? 0.45 : 1; ctx.moveTo(left ? x0 : x0 + w, y); ctx.lineTo(left ? x0 + w * k : x0 + w * (1 - k), y); }
    ctx.stroke();
    for (let i = 0; i <= long + 1e-6; i += 0.5) tag(ctx, i ? `${num(i, 1)} m` : '0', left ? x0 - 5 : x0 + w + 5, Y(at + dir * i) + 4, { align: left ? 'right' : 'left' });
  }
  function arrow(ctx, x, y, len, color, w = 5) { // from (x, y), up for a positive length
    const s = Math.sign(len), head = Math.min(9, Math.abs(len) * 0.6);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - len + s * head); ctx.lineCap = 'butt';
    ctx.strokeStyle = '#fff'; ctx.lineWidth = w + 2.5; ctx.stroke(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - len); ctx.lineTo(x - 7, y - len + s * head); ctx.lineTo(x + 7, y - len + s * head); ctx.closePath();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = color; ctx.fill();
  }

  // ---- The picture
  function draw() {
    const ctx = cv.ctx, { u } = view, { setup } = state, h = lifted(), r = rig(setup, h), f = lifting(setup, state.kg, state.friction), way = setup.up ? 1 : -1;
    ctx.clearRect(0, 0, view.W, view.H);
    room(ctx);

    // rulers: how high the crate is, and how much rope has been pulled. Both have the scale of the picture.
    const gripY = r.hand + way * 0.445, start = gripY - way * state.pulled;
    const left = r.load - (state.forces ? 0.78 : 0.44);
    ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
    ctx.strokeStyle = CRATE; ctx.beginPath(); ctx.moveTo(X(left), Y(h)); ctx.lineTo(X(r.load - 0.25), Y(h)); ctx.stroke();
    ctx.strokeStyle = YOU; ctx.beginPath(); ctx.moveTo(X(0.1), Y(gripY)); ctx.lineTo(X(0.32), Y(gripY)); ctx.stroke();
    ctx.setLineDash([]);
    ruler(ctx, left, 0, 1, 0.6, h, CRATE, true);
    ruler(ctx, 0.32, start, way, setup.up ? 1.5 : Math.floor((start - 0.02) * 10) / 10, state.pulled, YOU, false);
    ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(left) - 0.05 * u, Y(LIFT)); ctx.lineTo(X(left) + 0.06 * u, Y(LIFT)); ctx.stroke();

    // the crate and what it hangs from
    const spread = 1 + 0.5 * h, floorY = Y(0.02), sx = X(r.load + 0.12 * h);
    ctx.save(); ctx.translate(sx, floorY); ctx.scale(1, 0.2);
    const shade = ctx.createRadialGradient(0, 0, 0.1 * u, 0, 0, 0.36 * u * spread);
    shade.addColorStop(0, `rgba(0,0,0,${0.55 - 0.6 * h})`); shade.addColorStop(0.6, `rgba(0,0,0,${0.3 - 0.35 * h})`); shade.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(0, 0, 0.36 * u * spread, 0, 7); ctx.fill(); ctx.restore();

    // the name of the moving wheels: beside them, with a line where the tied end of the rope hangs between; else under the bar
    const lows = r.wheels.filter((w) => w.low), first = lows.length ? lows.reduce((a, b) => (b.x < a.x ? b : a)) : null;
    const name = lows.length && { lines: lows.length > 1 ? T(['moving', 'wheels'], ['katrol', 'bergerak']) : T(['moving', 'wheel'], ['katrol', 'bergerak']), x: X(Math.min(r.end.x, first.x) - 0.06), y: Y(first.y) };
    if (name) {
      ctx.font = `600 ${view.narrow ? 11 : 13}px ${FONT}`;
      name.beside = name.x - Math.max(...name.lines.map((s) => ctx.measureText(s).width)) > 3;
      if (name.beside && r.end.at === 'bar') for (const [w, c] of [[4, 'rgba(250,248,242,0.92)'], [1.6, '#1c1917']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(name.x + 2, name.y); ctx.lineTo(X(first.x - 0.14), name.y); ctx.stroke(); }
    }
    if (r.end.at === 'beam') metal(ctx, 'shackle', r.end.x, r.end.y + 0.02, true);
    if (r.end.at === 'bar') metal(ctx, 'shackle', r.end.x, r.end.y - 0.02);
    rope(ctx, r.pieces);
    if (r.end.at === 'beam') tied(ctx, r.end.x, r.end.y, -1); else tied(ctx, r.end.x, r.end.y, 1);
    for (const w of r.wheels) wheel(ctx, w);
    for (const w of r.wheels) metal(ctx, w.low ? 'strapd' : 'strap', w.x, w.y);
    if (name) {
      const from = Math.min(first.x, r.end.at === 'bar' ? r.end.x : 9) - 0.09, to = Math.max(...lows.map((w) => w.x)) + 0.09, y = HOOK + h + 0.03;
      if (pics.bar) { const k = pics.bar.width / 1.86, w = ((to - from) / 2) * k; ctx.drawImage(pics.bar, 0, 0, w, pics.bar.height, X(from), Y(y) - 0.044 * u, ((to - from) / 2) * u, 0.088 * u); ctx.drawImage(pics.bar, pics.bar.width - w, 0, w, pics.bar.height, X((from + to) / 2) - 0.4, Y(y) - 0.044 * u, ((to - from) / 2) * u + 0.4, 0.088 * u); } else { ctx.fillStyle = '#d97706'; ctx.fillRect(X(from), Y(y) - 0.032 * u, (to - from) * u, 0.064 * u); }
    }
    for (const s of [-1, 1]) rope(ctx, [{ x0: r.load, y0: HOOK + h - 0.125, x1: r.load + s * 0.195, y1: h + 0.43, len: Math.hypot(0.195, HOOK - 0.555) }], 0.024);
    metal(ctx, 'hook', r.load, HOOK + h);
    if (pics.crate) ctx.drawImage(pics.crate, X(r.load - 0.27), Y(h + 0.49), 0.54 * u, 0.5 * u);
    else { ctx.fillStyle = '#b98a54'; ctx.fillRect(X(r.load - 0.25), Y(h + 0.42), 0.5 * u, 0.42 * u); ctx.fillStyle = '#efece2'; ctx.fillRect(X(r.load - 0.21), Y(h + 0.295), 0.42 * u, 0.17 * u); }
    ctx.fillStyle = '#1c1917'; ctx.textAlign = 'center'; ctx.font = `700 ${(view.narrow ? 13 : 15) - (state.kg > 99 ? 1.5 : 0)}px ${FONT}`;
    ctx.fillText(`${state.kg} kg`, X(r.load), Y(h + 0.207) + (view.narrow ? 4.5 : 5));

    // the scale at the end of the rope, and the red handle
    metal(ctx, 'shackle', 0, r.hand - (setup.up ? -0.03 : 0.03), setup.up);
    metal(ctx, 'scale', 0, r.hand + way * 0.205);
    metal(ctx, 'grip', 0, r.hand + way * 0.33, setup.up);
    lcd(ctx, X(0), Y(r.hand + way * 0.205 + 0.02), state.pulled > 0 ? f.pull : 0);

    // names of the wheels
    const tops = r.wheels.filter((w) => !w.low).map((w) => w.x);
    ctx.font = `600 ${view.narrow ? 11 : 13}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
    if (tops.length) ctx.fillText(tops.length > 1 ? T('fixed wheels', 'katrol tetap') : T('fixed wheel', 'katrol tetap'), Math.max(X((Math.min(...tops) + Math.max(...tops)) / 2), 60), Y(BEAM + 0.11) + 4);
    if (name) name.lines.forEach((s, i) => (name.beside ? tag(ctx, s, name.x, name.y - 2 + i * 14, { align: 'right' }) : tag(ctx, s, X((r.load + 0.06) / 2), Y(HOOK + h) + 15 + i * 13, { align: 'center' })));
    if (state.forces) forces(ctx, r, f, h);
    if (view.paper) work(ctx, view.paper, f, h);
    ctx.textAlign = 'left';
  }

  function lcd(ctx, x, y, pull) {
    const wide = 0.345 * view.u;
    let size = view.narrow ? 11 : 12.5, text = `${newtons(pull)}\u2009N`;
    const fits = () => { ctx.font = `700 ${size}px ${FONT}`; return ctx.measureText(text).width <= wide; };
    while (size > 10 && !fits()) size -= 0.5;
    if (!fits()) text = `${num(pull, 0)} N`;
    ctx.fillStyle = '#14210f'; ctx.textAlign = 'center'; ctx.fillText(text, x, y + size * 0.36);
  }

  /** Arrows: the whole weight is 0.5 m long, and every arrow up is as long as its share. */
  function forces(ctx, r, f, h) {
    const { u } = view, on = state.pulled > 0;
    f.parts.forEach((pull, i) => {
      const x = state.setup.up ? -i * D : state.setup.id === 'top2' ? r.load : -(i + 1) * D, hand = state.setup.up && !i;
      const y = hand ? r.wheels[0].y + 0.02 : 1.72, len = on ? (0.5 * pull * u) / f.weight : 0;
      if (len) arrow(ctx, X(x), Y(y), hand ? Math.min(len, 0.27 * u) : len, HOLD);
      const text = on ? newtons(pull) : '0', ty = Y(state.setup.up ? 3.1 : 2.36);
      if (hand) return; // the scale shows it
      ctx.font = `700 ${view.narrow ? 10 : 11}px ${FONT}`; ctx.textAlign = 'center';
      const w = Math.min(ctx.measureText(text).width + 6, D * u - 2); // the pieces of rope hang close together
      ctx.fillStyle = '#ecfdf5'; ctx.strokeStyle = HOLD; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(X(x) - w / 2, ty - 8, w, 16, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = HOLD; ctx.fillText(text, X(x), ty + 4);
    });
    arrow(ctx, X(r.load - 0.25), Y(h + 0.44), -0.5 * u, CRATE);
    tag(ctx, `${num(f.weight, 0)} N`, X(r.load - 0.31), Y(h + 0.14), { color: CRATE, align: 'right' });
  }

  /** Work as an area: force upwards, distance to the right. The same scales for you and for the crate. */
  function work(ctx, p, f, h) {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = '#fdfcf7'; ctx.fillRect(p.x, p.y, p.w, p.h); ctx.restore();
    const ink = '#1f2937', most = 1.12 * Math.max(f.weight, f.pull), edge = most > 1050 ? 60 : 50, x0 = p.x + edge, w = p.w - edge - 20, k = w / 3, high = 92;
    const inJ = f.pull * state.pulled, outJ = f.weight * h, step = [50, 100, 200, 500, 1000].find((s) => most / s < 5);
    ctx.fillStyle = ink; ctx.textAlign = 'left'; ctx.font = `700 14px ${FONT}`; ctx.fillText(T('Work = force × distance', 'Usaha = gaya × jarak'), p.x + 12, p.y + 22);
    [[T('Your work', 'Usahamu'), YOU, state.pulled > 0 ? f.pull : 0, state.pulled, inJ], [T('Work done on the crate', 'Usaha pada peti'), CRATE, f.weight, h, outJ]].forEach(([name, color, force, way, J], i) => {
      const y0 = p.y + 160 + i * 152;
      ctx.textAlign = 'left'; ctx.fillStyle = color; ctx.font = `700 13px ${FONT}`; ctx.fillText(name, p.x + 12, y0 - high - 18);
      ctx.font = `12px ${FONT}`; ctx.fillStyle = ink;
      ctx.fillText(`${newtons(force)} N × ${num(way, 2)} m = ${num(J, 0)} J`, p.x + 12, y0 - high - 3);
      ctx.fillStyle = color; ctx.globalAlpha = 0.3; ctx.fillRect(x0, y0 - (force / most) * (high - 6), way * k, (force / most) * (high - 6)); ctx.globalAlpha = 1;
      if (way > 0) { ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.strokeRect(x0, y0 - (force / most) * (high - 6), way * k, (force / most) * (high - 6)); }
      ctx.strokeStyle = ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y0 - high + 4); ctx.lineTo(x0, y0); ctx.lineTo(x0 + w + 6, y0);
      for (let m = 1; m <= 3; m++) { ctx.moveTo(x0 + m * k, y0); ctx.lineTo(x0 + m * k, y0 + 4); }
      for (let n = step; n < most * 0.97; n += step) { const y = y0 - (n / most) * (high - 6); ctx.moveTo(x0 - 4, y); ctx.lineTo(x0, y); }
      ctx.stroke();
      ctx.fillStyle = ink; ctx.font = `11px ${FONT}`; ctx.textAlign = 'center';
      for (let m = 0; m <= 3; m++) ctx.fillText(m ? `${m} m` : '0', x0 + m * k, y0 + 16);
      ctx.textAlign = 'right';
      for (let n = step; n < most * 0.97; n += step) ctx.fillText(`${num(n, 0)} N`, x0 - 6, y0 - (n / most) * (high - 6) + 4);
    });
    ctx.textAlign = 'left'; ctx.font = `600 12px ${FONT}`; ctx.fillStyle = ink;
    const lost = Math.round(inJ) - Math.round(outJ);
    const last = state.friction === 'none' ? T(['No friction: nothing is lost.'], ['Tanpa gesekan: tidak ada yang hilang.']) : T([`Turned into heat at the wheels: ${num(lost, 0)} J`], [`Menjadi panas di roda: ${num(lost, 0)} J`]);
    last.forEach((s, i) => ctx.fillText(s, p.x + 12, p.y + 354 + i * 15));
  }

  // ---- What the page says
  let told = '', spoken = '';
  function tell() {
    const { setup, kg } = state, f = lifting(setup, kg, state.friction), h = lifted(), pull = state.pulled > 0 ? f.pull : 0, stage = state.pulled <= 0 ? 'floor' : isUp() ? 'top' : 'way';
    const html = `<span>${T('Your pull', 'Tarikanmu')}: <b>${newtons(pull)} N</b> ${pull ? `(${T('like holding up', 'seperti menahan')} ${num(pull / G, Math.abs(pull / G - Math.round(pull / G)) < 0.05 ? 0 : 1)} kg)` : ''}</span><span>${T('Rope pulled', 'Tali yang ditarik')}: <b>${num(state.pulled, 2)} m</b></span><span>${T('Crate lifted', 'Peti terangkat')}: <b>${num(h, 2)} m</b></span>`.replace(/ (N|m|kg)(?=[<)])/g, '\u00a0$1');
    if (html !== told) { told = html; facts.innerHTML = html; }
    const say = stage === 'floor' ? (setup.up ? T('The crate stands on the floor. Press “Pull the rope” or drag the red handle up.', 'Peti berdiri di lantai. Tekan “Tarik tali” atau seret gagang merah ke atas.') : T('The crate stands on the floor. Press “Pull the rope” or drag the red handle down.', 'Peti berdiri di lantai. Tekan “Tarik tali” atau seret gagang merah ke bawah.'))
      : stage === 'way' ? T('Compare the two rulers. Red: the rope that you have pulled. Blue: how high the crate is.', 'Bandingkan kedua penggaris. Merah: tali yang sudah kamu tarik. Biru: ketinggian peti.')
        : T(`The crate has reached the mark at ${num(LIFT, 1)} m. Count the pieces of rope that pull it upwards.`, `Peti sudah sampai di tanda ${num(LIFT, 1)} m. Hitung bagian tali yang menariknya ke atas.`);
    if (message.textContent !== say) message.textContent = say;
    const lose = Math.round(100 * (1 - FRICTION[state.friction].keep)), more = [T('The scale shows the pull that lifts the crate slowly and steadily. When you let go, a brake holds the rope.', 'Timbangan menunjukkan gaya tarik untuk mengangkat peti perlahan dengan kecepatan tetap. Saat kamu lepaskan, rem menahan talinya.'),
      state.friction === 'none' ? '' : T(`At every wheel, friction takes ${lose}% of the pull in the rope.`, `Di setiap roda, gesekan mengurangi tarikan tali sebesar ${lose}%.`),
      state.forces ? T('Green: the pull in each piece of rope that holds the crate, in newtons (N). Blue: the weight of the crate.', 'Hijau: gaya tarik di tiap bagian tali yang menahan peti, dalam newton (N). Biru: berat peti.') : ''].filter(Boolean).join(' ');
    if (note.textContent !== more) note.textContent = more;
    pullBtn.label = state.run > 0 ? T('Pause', 'Jeda') : T('Pull the rope', 'Tarik tali');
    pullBtn.el.disabled = isUp(); lowerBtn.el.disabled = state.pulled <= 0; for (const b of [pullBtn, lowerBtn]) b.el.style.opacity = b.el.disabled ? 0.45 : 1;
    lowerBtn.label = state.run < 0 ? T('Pause', 'Jeda') : T('Lower the crate', 'Turunkan peti');
    const key = [setup.id, kg, state.friction, stage, state.forces, getLocale()].join();
    if (key === spoken) return;
    spoken = key;
    const shape = T(`A crate of ${kg} kg is tied to a rope. Pulleys: ${setup.name.en}. ${partsOf(setup)} ${partsOf(setup) > 1 ? 'pieces' : 'piece'} of rope pull${partsOf(setup) > 1 ? '' : 's'} the crate upwards.`, `Peti ${kg} kg terikat pada tali. Katrol: ${setup.name.id}. ${partsOf(setup)} bagian tali menarik peti ke atas.`);
    cv.canvas.setAttribute('aria-label', `${shape} ${say}${stage === 'floor' ? '' : ` ${T('The scale shows', 'Timbangan menunjukkan')} ${newtons(f.pull)} N.`}`);
  }

  // ---- Pulling
  function setPulled(m) { state.pulled = Math.max(0, Math.min(far(), m)); dirty = true; }
  function run(dir) {
    if (state.run === dir) state.run = 0;
    else if (animator.reduceMotion) { state.run = 0; setPulled(dir > 0 ? far() : 0); } else state.run = dir;
    dirty = true;
  }
  let held = null;
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const way = state.setup.up ? 1 : -1, end = rig(state.setup, lifted()).hand, mid = Y(end + way * 0.24);
      return Math.abs(x - X(0)) < Math.max(26, 0.21 * view.u) && Math.abs(y - mid) < 0.3 * view.u ? 'grip' : null;
    },
    onStart(_id, _x, y) { state.run = 0; held = { y, pulled: state.pulled }; dirty = true; },
    onDrag(_id, _x, y) { setPulled(held.pulled + ((state.setup.up ? -1 : 1) * (y - held.y)) / view.u); },
    onEnd() { held = null; },
    handles: () => { const way = state.setup.up ? 1 : -1; return [{ id: 'grip', x: X(0), y: Y(rig(state.setup, lifted()).hand + way * 0.445), label: state.setup.up ? T('Red handle. Press the up arrow to pull the rope', 'Gagang merah. Tekan panah atas untuk menarik tali') : T('Red handle. Press the down arrow to pull the rope', 'Gagang merah. Tekan panah bawah untuk menarik tali') }]; },
    cursor: 'default', hoverCursor: 'grab', keyStep: 8,
  });

  // ---- Controls
  const pullBtn = button({ label: { en: 'Pull the rope', id: 'Tarik tali' }, primary: true, onClick: () => run(1) });
  const lowerBtn = button({ label: { en: 'Lower the crate', id: 'Turunkan peti' }, onClick: () => run(-1) });
  for (const b of [pullBtn, lowerBtn]) { b.el.style.minHeight = '44px'; b.el.style.flex = '1'; }
  buttons.append(pullBtn.el, lowerBtn.el);
  const setupS = select({
    label: { en: 'Pulleys', id: 'Katrol' }, key: 'mechanical-advantage', value: '1', options: SETUPS.map((s) => ({ value: s.id, label: s.name })),
    onChange: (v) => { state.setup = SETUPS.find((s) => s.id === v); state.run = 0; state.pulled = 0; dirty = true; },
  });
  const kgS = slider({ label: { en: 'Mass of the crate', id: 'Massa peti' }, key: 'load-weight-kg', min: 10, max: 200, step: 10, value: 60, format: (v) => `${v} kg`, onInput: (v) => { state.kg = v; dirty = true; } });
  const frictionS = select({ label: { en: 'Friction', id: 'Gesekan' }, key: 'friction', value: 'none', options: Object.entries(FRICTION).map(([value, o]) => ({ value, label: o.name })), onChange: (v) => { state.friction = v; dirty = true; } });
  const forcesT = toggle({ label: { en: 'Forces on the crate', id: 'Gaya pada peti' }, key: 'forces', onChange: (v) => { state.forces = v; dirty = true; } });
  const workT = toggle({ label: { en: 'Work in joules (grade 8 and up)', id: 'Usaha dalam joule (kelas 8 ke atas)' }, key: 'work', onChange: (v) => { state.work = v; dirty = true; } });
  const place = (home) => { home.prepend(setupS.el); (home === words ? buttons : setupS.el).after(kgS.el); };
  const column = matchMedia('(min-width: 1024px)'), home = () => (document.body.classList.contains('is-embed') || !column.matches ? words : ctrlPanel); // without a column beside the picture, what changes the picture stands right under it
  place(home());
  ctrlPanel.append(frictionS.el, row(forcesT), row(workT));

  const lab = labPanel({
    title: { en: 'Lab: one crate, many pulleys', id: 'Lab: satu peti, banyak katrol' },
    filename: 'pulley-system-lab.csv',
    sheetRows: 7,
    graph: { x: 'N', y: 'F' },
    predict: {
      en: 'You lift the same crate to the same mark, first with 1 wheel, then with 6 wheels. What changes: how hard you pull, how much rope you pull, or both? In what way?',
      id: 'Kamu mengangkat peti yang sama ke tanda yang sama dengan 1 roda, lalu dengan 6 roda. Apa yang berubah: gaya tarikmu, panjang tali yang kamu tarik, atau keduanya? Bagaimana?',
    },
    procedure: [
      { en: 'Set 60 kg, friction “None” and “1 wheel at the top”. Pull to the red mark and record.', id: 'Atur 60 kg, gesekan “Tidak ada”, dan “1 roda di atas”. Tarik ke tanda merah, lalu catat.' },
      { en: 'Test the next five pulleys in the same way. Count the rope pieces that hold the crate.', id: 'Uji lima katrol berikutnya dengan cara yang sama. Hitung bagian tali yang menahan peti.' },
      { en: 'Now choose “2 wheels at the top”. Pull and record. Which other row does it match?', id: 'Sekarang pilih “2 roda di atas”. Tarik dan catat. Baris mana yang sama dengan baris ini?' },
      { en: 'Multiply the pull by the rope in every row. Compare the results.', id: 'Kalikan gaya tarik dengan panjang tali di setiap baris. Bandingkan hasilnya.' },
    ],
    columns: [
      { key: 'weight', label: { en: 'Crate', id: 'Peti' }, format: (v) => `${v} kg` },
      { key: 'N', label: { en: 'Pieces', id: 'Bagian' } },
      { key: 'F', label: { en: 'Pull (N)', id: 'Tarik (N)' }, format: (v) => v.toFixed(1) },
      { key: 'pulled', label: { en: 'Rope (m)', id: 'Tali (m)' }, format: (v) => v.toFixed(2) },
    ],
    conclude: {
      en: 'What happens to your pull and to the rope that you must pull when more pieces of rope hold the crate? Name two rows that show it. Do more wheels always help?',
      id: 'Apa yang terjadi pada gaya tarik dan panjang tali jika lebih banyak bagian tali menahan peti? Sebutkan dua baris buktinya. Apakah lebih banyak roda selalu membantu?',
    },
    source: () => {
      if (!isUp()) throw new Error(T('Pull until the crate is at the red mark.', 'Tarik sampai peti di tanda merah.'));
      if (state.friction !== 'none') throw new Error(T('For this table, set friction to “None”.', 'Untuk tabel ini, atur gesekan ke “Tidak ada”.'));
      return { weight: state.kg, N: partsOf(state.setup), F: Number(lifting(state.setup, state.kg).pull.toFixed(1)), pulled: Number(state.pulled.toFixed(2)) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let seen = '';
  const animator = loop((dt) => {
    const W = canvasWrap.clientWidth;
    if (W < 20) return;
    if (W !== view.W || dirty) view = layout(W);
    if (setupS.el.parentElement !== home()) place(home());
    if (Math.abs(canvasWrap.clientHeight - view.H) > 0.5) canvasWrap.style.height = `${view.H}px`;
    const size = `${cv.width}x${cv.height}.${cv.resizes}.${cs.resizes}`;
    if (size !== seen) { seen = size; dirty = true; }
    if (state.run) {
      setPulled(state.pulled + state.run * dt * (state.run > 0 ? SPEED : 2 * SPEED));
      if (state.run > 0 ? isUp() : state.pulled <= 0) state.run = 0;
    }
    if (!dirty || cv.height !== view.H) return;
    dirty = false;
    draw();
    if (sheet.hidden === view.sheet) sheet.hidden = !view.sheet;
    if (view.sheet && sheet.clientWidth) { cs.ctx.clearRect(0, 0, cs.width, cs.height); work(cs.ctx, { x: 0, y: 0, w: cs.width, h: cs.height }, lifting(state.setup, state.kg, state.friction), lifted()); }
    tell();
  });
  animator.start();
  return () => { animator.stop(); drag.destroy(); cs.destroy(); cv.destroy(); };
}
