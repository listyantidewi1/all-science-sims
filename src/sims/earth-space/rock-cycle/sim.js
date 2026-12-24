import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, select, slider } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { DEEPEST, FAMILIES, MELTS, ROCKS, journey, pressure, temperature } from './model.js';
// Both rendered with Blender for this sim.
import crustPic from './crust.webp';
import rocksPic from './rocks.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

// The picture of the crust: 56 km wide, its cut face at y = 0 seen 14° from above. km → part of the picture.
const WIDE = 56, SKY = 8.4, TALL = 49.2, TILT = Math.cos((14 * Math.PI) / 180);
// Where things happen, in km from the left: the volcano, its side, the mountain, the sea.
const PLACE = { volcano: 11, side: 15.5, land: 27, sea: 45 };
const GROUND = { volcano: 4.2, side: 1.9, land: 2.2, sea: -2.2 };
const CELL = { w: 340, h: 289 }; // one rock in rocks.webp, 4 × 4 of them

// Not in the order in which they change into each other.
const STARTS = ['shale', 'granite', 'marble', 'sandstone', 'basalt', 'slate', 'limestone', 'gneiss'];

const GO = { en: 'Let time pass', id: 'Biarkan waktu berjalan' };

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.fontWeight = '600';
  status.append(facts, message);
  main.append(canvasWrap, status);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const state = { start: 'shale', target: 0 };
  let now;         // the rock: { rock, km, x, z, years, route: [{ rock, how }], last }
  let run = null;  // while time passes: { steps, i, t, length, from, to }
  let fade = null; // { from, t }: the close-up changes
  let dirty = true;

  const cv = createCanvas(canvasWrap, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  const pics = {};
  for (const [name, src] of Object.entries({ crust: crustPic, rocks: rocksPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 600, w = narrow ? W : Math.min(728, Math.round(W * 0.64)), h = Math.round((w * TALL) / WIDE);
    const card = narrow ? { x: 0, y: h, w: W, h: 112 } : { x: w, y: 0, w: W - w, h };
    const strip = { x: 0, y: card.y + (narrow ? card.h : h), w: W, h: narrow ? 82 : 100 };
    return { W, narrow, w, h, card, strip, H: strip.y + strip.h, km: w / WIDE };
  }
  let view = layout(cv.width);
  const X = (km) => km * view.km;
  const Y = (z) => (SKY - z * TILT) * view.km;
  /** Height of the place in km (0 = sea level) for a depth: on the ground at 0 km, and right on the scale from 6 km down. */
  const heightAt = (place, km) => GROUND[place] * Math.max(0, 1 - km / 6) - km;

  /** Where a rock comes to lie. Loose sediment lies in the sea, magma rises under the volcano. */
  function placeFor(rock, x, from, to) {
    if (ROCKS[rock].family === 'loose') return 'sea';
    if (rock === 'magma') return temperature(to) < MELTS ? 'volcano' : x > 36 ? 'sea' : x > 20 ? 'land' : 'volcano';
    return x > 36 && to >= from && to > 0 ? 'sea' : 'land';
  }
  function goal(km = state.target) {
    if (km === now.km) return now;
    const place = placeFor(now.rock, now.x, now.km, km);
    return { x: PLACE[place], z: heightAt(place, km) };
  }

  function restart() {
    run = null; fade = null; goBtn.label = GO;
    now = { rock: state.start, km: 0, x: PLACE.land, z: GROUND.land, years: 0, route: [{ rock: state.start }], last: null };
    state.target = 0;
    dirty = true;
  }

  // ---- Time passes
  function go() {
    if (run) { while (run) advance(99); return; }
    const steps = journey(now.rock, now.km, state.target);
    run = { all: steps, steps, i: -1, t: 0, length: 0, before: now.rock, from: now.km };
    goBtn.label = { en: 'Skip to the end', id: 'Langsung ke akhir' };
    next();
    if (loopNow.reduceMotion) while (run) advance(99);
  }
  function next() {
    const s = run.steps[++run.i];
    if (!s) { arrive(); return; }
    const last = run.i === run.steps.length - 1, how = s.how;
    const place = how === 'wear' ? 'sea' : how === 'fast' ? 'volcano' : placeFor(s.rock, now.x, s.from, s.to);
    run.t = 0;
    run.length = how === 'wear' ? 2.2 : how === 'fast' ? 1.3 : how === 'slow' ? 2.2 : Math.max(0.7, Math.min(2.6, Math.abs(s.to - s.from) * 0.13)) * (last && !how ? 0.8 : 1);
    run.a = { x: now.x, z: now.z, km: now.km, years: now.years };
    run.b = { x: PLACE[place], z: heightAt(place, s.to), km: s.to, years: now.years + s.years };
    dirty = true;
  }
  function advance(dt) {
    const s = run.steps[run.i];
    run.t = Math.min(1, run.t + dt / run.length);
    const p = run.t, ease = p * p * (3 - 2 * p);
    for (const k of ['x', 'z', 'km']) now[k] = run.a[k] + (run.b[k] - run.a[k]) * ease;
    now.years = run.a.years + s.years * p;
    if (s.how === 'wear') now.z = p < 0.25 ? run.a.z : run.a.z + (run.b.z - run.a.z) * Math.min(1, (p - 0.25) / 0.75); // it breaks up first, then the river takes it
    dirty = true;
    if (now.rock !== s.next && (p === 1 || (s.how === 'wear' && p > 0.25))) {
      fade = loopNow.reduceMotion ? null : { from: s.rock, t: 0 };
      now.rock = s.next;
      now.route.push({ rock: s.next, how: s.how });
    }
    if (p < 1) return;
    if (s.how === 'fast') { now.x = PLACE.side; now.z = GROUND.side; }
    next();
  }
  function arrive() {
    now.km = state.target;
    now.last = { steps: run.all, before: run.before, from: run.from, km: now.km, after: now.rock };
    run = null;
    goBtn.label = GO;
    dirty = true;
    describe();
  }
  /** Whoever touches a control while time passes does not wait for the end. */
  const finish = () => { if (run) go(); };

  // ---- The picture
  function halo(ctx, text, x, y, color = '#fff') {
    ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(10,8,6,0.75)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  }

  function crust(ctx) {
    const { w, h, km, narrow } = view, sky = ctx.createLinearGradient(0, 0, 0, 10 * km);
    sky.addColorStop(0, '#7db4e6'); sky.addColorStop(1, '#dcecf8');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    if (pics.crust) ctx.drawImage(pics.crust, 0, 0, w, h);
    else {
      const g = ctx.createLinearGradient(0, Y(0), 0, h);
      g.addColorStop(0, '#8a7a66'); g.addColorStop(0.5, '#5b504b'); g.addColorStop(1, '#5a2a1a');
      ctx.fillStyle = g; ctx.fillRect(0, Y(0.3), w, h);
      ctx.beginPath(); ctx.moveTo(X(2), Y(0.2)); ctx.lineTo(X(10.4), Y(4.3)); ctx.lineTo(X(11.6), Y(4.3)); ctx.lineTo(X(19), Y(0.2)); ctx.lineTo(X(27), Y(2.4)); ctx.lineTo(X(38), Y(0)); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2f86ad'; ctx.beginPath(); ctx.moveTo(X(38), Y(0)); ctx.lineTo(w, Y(0)); ctx.lineTo(w, Y(-2.2)); ctx.lineTo(X(42), Y(-2.2)); ctx.fill();
      ctx.fillStyle = '#e2622a'; ctx.beginPath(); ctx.ellipse(X(11), Y(-9.5), 4.6 * km, 2.4 * km, 0, 0, 7); ctx.fill(); ctx.fillRect(X(10.7), Y(4.2), 0.6 * km, 14 * km);
    }
    // the scale: depth on the left, temperature on the right; a number makes way for the label at the grip
    const size = narrow ? 10.5 : 12, tag = run ? null : label(ctx);
    const free = (x0, x1, y) => !tag || x1 < tag.x || x0 > tag.x + tag.w || y < tag.y || y - size > tag.y + tag.h;
    ctx.font = `600 ${size}px ${FONT}`;
    for (let d = 10; d <= DEEPEST; d += 10) {
      const y = Y(-d), ty = y + size * 0.36;
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(0, y - 1, 7, 1.5); ctx.fillRect(w - 7, y - 1, 7, 1.5);
      ctx.textAlign = 'left'; if (free(10, 48, ty)) halo(ctx, `${d} km`, 10, ty);
      ctx.textAlign = 'right'; if (free(w - 62, w - 10, ty)) halo(ctx, `${num(temperature(d), 0)} °C`, w - 10, ty, '#ffd9b0');
    }
    ctx.textAlign = 'left';
  }

  function rockPic(ctx, id, x, y, w, alpha = 1) { // x, y: the middle; w: width of the cell
    const r = ROCKS[id], h = (w * CELL.h) / CELL.w;
    ctx.globalAlpha = alpha;
    if (pics.rocks) {
      const q = pics.rocks.width / 4, qh = pics.rocks.height / 4;
      ctx.drawImage(pics.rocks, (r.cell % 4) * q, Math.floor(r.cell / 4) * qh, q, qh, x - w / 2, y - h / 2, w, h);
    } else { ctx.fillStyle = r.color; ctx.beginPath(); ctx.ellipse(x, y + h * 0.1, w * 0.4, h * 0.3, 0, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  /** The rock as it is now. When it changes, the new one appears on top of the old one, which then goes. */
  function shown(ctx, x, y, w) {
    if (fade) rockPic(ctx, fade.from, x, y, w, Math.min(1, 2 - 2 * fade.t));
    rockPic(ctx, now.rock, x, y, w, fade ? Math.min(1, 2 * fade.t) : 1);
  }

  const badgeR = () => (view.narrow ? 23 : 29);
  function badge() { // the round picture beside the place where the rock is
    const r = badgeR(), x = X(now.x), y = Y(now.z), left = now.x > 38, dx = r + 18;
    return { x: left ? x - dx : x + dx, y: Math.max(r + 3, Math.min(view.h - r - 3, y)), r, left, tx: x, ty: y };
  }

  function rockHere(ctx) {
    const b = badge();
    if (!run && state.target !== now.km) { // the way it will go
      const g = goal(), gx = X(g.x), gy = Y(g.z);
      ctx.setLineDash([6, 5]); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(b.tx, b.ty); ctx.lineTo(gx, gy); ctx.stroke(); ctx.setLineDash([]);
    }
    // the pin: a point at the exact place and a round window on the rock
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#fff';
    const s = b.left ? -1 : 1;
    ctx.beginPath(); ctx.moveTo(b.tx, b.ty); ctx.lineTo(b.x - s * b.r * 0.55, b.y - b.r * 0.8); ctx.lineTo(b.x - s * b.r * 0.55, b.y + b.r * 0.8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r - 3, 0, 7); ctx.clip();
    ctx.fillStyle = '#e6dfd2'; ctx.fillRect(b.x - b.r, b.y - b.r, 2 * b.r, 2 * b.r);
    shown(ctx, b.x, b.y - 1, b.r * 2.2);
    ctx.restore();
    if (run) return;
    // the grip, at the depth chosen, and the depth and temperature there
    const g = goal(), gx = X(g.x), gy = Y(g.z);
    ctx.beginPath(); ctx.arc(gx, gy, 11, 0, 7); ctx.fillStyle = '#f59e0b'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.fillStyle = '#1c1200';
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(gx, gy + d * 7.5); ctx.lineTo(gx - 4, gy + d * 2.5); ctx.lineTo(gx + 4, gy + d * 2.5); ctx.fill(); }
    const l = label(ctx);
    ctx.fillStyle = 'rgba(20,16,12,0.88)'; ctx.beginPath(); ctx.roundRect(l.x, l.y, l.w, l.h, 6); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(l.text, l.x + 7, l.y + l.h * 0.7);
  }
  /** The label at the grip: beside it if there is room, else above or below, never on the rock or on the way it will go. */
  function label(ctx) {
    ctx.font = `700 ${view.narrow ? 11.5 : 13}px ${FONT}`;
    const g = goal(), b = badge(), gx = X(g.x), gy = Y(g.z), text = `${state.target} km · ${num(temperature(state.target), 0)} °C`, w = ctx.measureText(text).width + 14, h = 21;
    const mid = Math.max(3, Math.min(view.w - w - 3, gx - w / 2));
    const places = [[gx - 18 - w < 46 ? -99 : gx - 18 - w, gy - h / 2], [gx + 18, gy - h / 2], [mid, gy + 18], [mid, gy - 18 - h], [mid, b.y + b.r + 5], [mid, b.y - b.r - 5 - h]];
    const covers = (x, y, px, py, room) => px > x - room && px < x + w + room && py > y - room && py < y + h + room;
    const free = ([x, y]) => {
      if (x < 3 || x + w > view.w - 3 || y < 2 || y + h > view.h || covers(x, y, b.x, b.y, b.r - 1)) return false;
      for (let i = 0; i <= 20; i++) if (covers(x, y, b.tx + ((gx - b.tx) * i) / 20, b.ty + ((gy - b.ty) * i) / 20, 2)) return false;
      return true;
    };
    const [x, y] = places.find(free) ?? [mid, Math.max(2, Math.min(view.h - h - 2, gy - 18 - h))];
    return { text, x, y, w, h };
  }

  function lines(ctx, text, width) {
    const out = [''];
    for (const word of text.split(' ')) {
      const longer = out[out.length - 1] ? `${out[out.length - 1]} ${word}` : word;
      if (ctx.measureText(longer).width > width && out[out.length - 1]) out.push(word); else out[out.length - 1] = longer;
    }
    return out;
  }

  function closeUp(ctx) {
    const { card: c, narrow } = view, r = ROCKS[now.rock], fam = FAMILIES[r.family];
    const g = ctx.createLinearGradient(0, c.y, 0, c.y + c.h);
    g.addColorStop(0, '#efeae0'); g.addColorStop(1, '#d3c9b7');
    ctx.fillStyle = g; ctx.fillRect(c.x, c.y, c.w, c.h);
    const pw = narrow ? 132 : Math.min(c.w - 16, 300, ((c.h - 208) * CELL.w) / CELL.h), ph = (pw * CELL.h) / CELL.w, px = narrow ? 72 : c.x + c.w / 2, py = narrow ? c.y + c.h / 2 - 1 : c.y + 12 + ph / 2;
    ctx.save(); // the shadow on the table
    ctx.translate(px, py + ph * (['loose', 'magma'].includes(r.family) ? 0.3 : 0.37)); // the flat heaps end higher in their cell
    ctx.scale(1, 0.2);
    const sh = ctx.createRadialGradient(0, 0, 0, 0, 0, pw * 0.52);
    sh.addColorStop(0, 'rgba(50,38,22,0.55)'); sh.addColorStop(0.6, 'rgba(50,38,22,0.35)'); sh.addColorStop(1, 'rgba(50,38,22,0)');
    ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(0, 0, pw * 0.52, 0, 7); ctx.fill();
    ctx.restore();
    shown(ctx, px, py, pw);
    const x = narrow ? 150 : c.x + 16, width = c.x + c.w - x - (narrow ? 8 : 14);
    let y = narrow ? c.y + 22 : c.y + ph + 40;
    ctx.textAlign = 'left'; ctx.fillStyle = '#231a10';
    ctx.font = `700 ${narrow ? 17 : 21}px ${FONT}`; ctx.fillText(tr(r.name), x, y);
    ctx.font = `700 ${narrow ? 11 : 12.5}px ${FONT}`;
    const label = tr(fam.name), lw = ctx.measureText(label).width + 14; y += narrow ? 8 : 11;
    ctx.fillStyle = fam.color; ctx.beginPath(); ctx.roundRect(x, y, lw, narrow ? 18 : 21, 9); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(label, x + 7, y + (narrow ? 13 : 15)); y += narrow ? 34 : 42;
    ctx.fillStyle = '#3b2f20'; ctx.font = `${narrow ? 11.5 : 14}px ${FONT}`;
    for (const s of lines(ctx, tr(r.look), width)) { ctx.fillText(s, x, y); y += narrow ? 14.5 : 19; }
    if (narrow) return; // there the page says it, under the buttons
    ctx.fillStyle = '#6b5a43'; ctx.font = `italic 13.5px ${FONT}`; y += 7;
    for (const s of lines(ctx, tr(fam.made), width)) { ctx.fillText(s, x, y); y += 18; }
  }

  const HOW = {
    wear: { en: 'wears away', id: 'melapuk' }, cement: { en: 'cemented', id: 'tersemen' }, heat: { en: 'heat and pressure', id: 'panas dan tekanan' },
    melt: { en: 'melts', id: 'melebur' }, slow: { en: 'cools slowly', id: 'mendingin lambat' }, fast: { en: 'cools fast', id: 'mendingin cepat' },
  };
  function route(ctx) {
    const { strip: s, narrow } = view, item = narrow ? 66 : 92, gap = narrow ? 20 : 62, n = Math.max(2, Math.floor((s.w - 24 + gap) / (item + gap)));
    ctx.fillStyle = '#2b241c'; ctx.fillRect(s.x, s.y, s.w, s.h);
    const all = now.route, cut = Math.max(0, all.length - n), shown = all.slice(cut);
    ctx.textAlign = 'center';
    shown.forEach((q, i) => {
      const x = s.x + (cut ? 20 : 8) + item / 2 + i * (item + gap), y = s.y + (narrow ? 33 : 40), pw = narrow ? 62 : 78;
      ctx.fillStyle = '#e6dfd2'; ctx.beginPath(); ctx.roundRect(x - item / 2, s.y + 6, item, narrow ? 52 : 66, 8); ctx.fill();
      rockPic(ctx, q.rock, x, y, pw);
      ctx.fillStyle = FAMILIES[ROCKS[q.rock].family].color; ctx.fillRect(x - item / 2 + 8, s.y + (narrow ? 54.5 : 68), item - 16, 3);
      ctx.fillStyle = '#fff';
      let size = narrow ? 11 : 12.5; ctx.font = `600 ${size}px ${FONT}`;
      const name = tr(ROCKS[q.rock].name);
      while (ctx.measureText(name).width > item + gap - 6 && size > 10) { size -= 0.5; ctx.font = `600 ${size}px ${FONT}`; }
      const name2 = narrow ? lines(ctx, name, item + 10) : [name];
      name2.slice(0, 2).forEach((l, k) => ctx.fillText(l, x, s.y + (narrow ? (name2.length > 1 ? 67.5 : 72) : 87) + k * 10.5));
      if (!q.how || (i === 0 && cut)) return;
      const ax = x - item / 2 - gap / 2, ay = s.y + (narrow ? 32 : 52);
      ctx.strokeStyle = '#f5c46b'; ctx.fillStyle = '#f5c46b'; ctx.lineWidth = 2;
      const half = narrow ? 8 : 20;
      ctx.beginPath(); ctx.moveTo(ax - half, ay); ctx.lineTo(ax + half - 4, ay); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ax + half, ay); ctx.lineTo(ax + half - 7, ay - 4.5); ctx.lineTo(ax + half - 7, ay + 4.5); ctx.fill();
      if (!narrow) { ctx.font = `10.5px ${FONT}`; ctx.fillStyle = '#f3e3c4'; const w = lines(ctx, tr(HOW[q.how]), gap - 8); w.forEach((l, k) => ctx.fillText(l, ax, ay - 9 - (w.length - 1 - k) * 12)); }
    });
    if (cut) { ctx.fillStyle = '#f5c46b'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'left'; ctx.fillText('…', 4, s.y + 34); }
    if (all.length < 2) { ctx.fillStyle = '#d8c9ab'; ctx.font = `${narrow ? 11.5 : 13.5}px ${FONT}`; ctx.textAlign = 'left'; lines(ctx, T('Here you will see everything that the rock has been.', 'Di sini terlihat semua perubahan yang dialami batu ini.'), s.w - item - 44).forEach((l, k) => ctx.fillText(l, s.x + item + 26, s.y + s.h / 2 - 4 + k * 16)); }
    ctx.textAlign = 'left';
  }

  function draw() {
    const ctx = cv.ctx;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, view.w, view.h); ctx.clip();
    crust(ctx); rockHere(ctx);
    ctx.restore();
    closeUp(ctx); route(ctx);
  }

  // ---- What the page says
  const low = (s) => (getLocale() === 'id' || /^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
  const name = (id) => low(tr(ROCKS[id].name));
  function yearsText(y) {
    if (y < 0.05) return now.route.length > 1 ? T('a few years', 'beberapa tahun') : T('0 years', '0 tahun');
    const v = Math.round(y);
    return v <= 1 ? T('1\u00a0million years', '1\u00a0juta tahun') : T(`${num(v, 0)}\u00a0million years`, `${num(v, 0)}\u00a0juta tahun`);
  }

  /** The last journey in words: what changed the rock, and what did not. */
  function story() {
    const { steps, before, from, km, after } = now.last, hot = temperature(km), changes = steps.filter((s) => s.how), heats = changes.filter((s) => s.how === 'heat');
    const one = steps[0], out = [];
    if (one.how === 'wear') {
      return one.next === 'shells'
        ? T(`Rain slowly dissolved the ${name(before)}. The river carried the lime to the sea, and animals built their shells with it.`, `Air hujan perlahan melarutkan ${name(before)}. Sungai membawa kapurnya ke laut, lalu hewan laut memakainya untuk membuat cangkang.`)
        : T(`Sun, rain and roots broke up the ${name(before)}. The river carried the ${name(after)} to the sea.`, `Matahari, hujan, dan akar tumbuhan memecah ${name(before)}. Sungai membawa ${name(after)} itu ke laut.`);
    }
    if (one.how === 'fast') return T('The magma flowed out of the volcano as lava. It became hard within days to years. Crystals had no time to grow.', 'Magma keluar dari gunung api sebagai lava. Lava itu mengeras dalam beberapa hari sampai beberapa tahun. Kristalnya tidak sempat tumbuh.');
    if (one.how === 'slow') return T(`The magma rose and got stuck at ${km} km. It cooled very slowly, for about 1 million years. Large crystals had time to grow.`, `Magma naik dan tertahan di kedalaman ${km} km. Magma itu mendingin sangat lambat, sekitar 1 juta tahun. Kristalnya sempat tumbuh besar.`);
    if (!changes.length) {
      if (before === 'magma') return T('It is still hot enough here for the magma to stay liquid.', 'Di sini masih cukup panas, jadi magma tetap cair.');
      if (ROCKS[before].family === 'loose') return T(before === 'shells' ? `On the sea floor the ${name(before)} stay loose. Nothing presses them together.` : `On the sea floor the ${name(before)} stays loose. Nothing presses it together.`, `Di dasar laut, ${name(before)} tetap lepas. Tidak ada yang menekannya.`);
      if (km < from) return km === 0
        ? T(`The mountain rose and the rock above wore away. Now the ${name(before)} is at the surface. It has not changed on the way up.`, `Gunungnya terangkat dan batuan di atasnya terkikis. Sekarang ${name(before)} ada di permukaan. Selama naik, batuan ini tidak berubah.`)
        : T(`The ${name(before)} rose to ${km} km. It cooled, but it stayed ${name(before)}.`, `${tr(ROCKS[before].name)} naik ke kedalaman ${km} km. Suhunya turun, tetapi batunya tetap ${name(before)}.`);
      return T(`At ${km} km it is ${hot} °C. That is not enough to change ${name(before)}.`, `Di kedalaman ${km} km suhunya ${hot} °C. Itu belum cukup untuk mengubah ${name(before)}.`);
    }
    for (const s of changes) if (s.how === 'cement') out.push(T(`New layers pressed the ${name(s.rock)} together. Minerals in the water glued ${s.rock === 'shells' ? 'them' : 'it'} into ${name(s.next)}.`, `Lapisan baru menekan ${name(s.rock)}. Mineral di dalam air merekatkannya menjadi ${name(s.next)}.`));
    if (heats.length) {
      const list = heats.map((s) => name(s.next)), what = list.join(T(', then ', ', lalu ')), r = name(heats[0].rock);
      out.push(after === 'magma' ? T(`Heat and pressure changed the ${r} into ${what}.`, `Panas dan tekanan mengubah ${r} menjadi ${what}.`)
        : T(`Heat and pressure changed the ${r} into ${what}. It stayed solid all the time.`, `Panas dan tekanan mengubah ${r} menjadi ${what}. Batuannya tetap padat selama itu.`));
    }
    const melt = changes.find((s) => s.how === 'melt');
    if (melt) out.push(T(`At ${melt.to} km, at more than 800 °C, the ${name(melt.rock)} melted.`, `Di kedalaman ${melt.to} km, pada suhu lebih dari 800 °C, ${name(melt.rock)} melebur.`));
    return out.join(' ');
  }

  let told = '';
  function tell() {
    const km = Math.round(now.km), t = Math.round(temperature(now.km) / 5) * 5, p = pressure(now.km), press = now.km < 0.5 ? null : num(Math.round(p / 100) * 100, 0);
    const a = `<span>${T('Depth', 'Kedalaman')}: <b>${km}\u00a0km</b></span><span>${run && now.rock === 'magma' && t < MELTS ? T('Temperature around it', 'Suhu di sekitarnya') : T('Temperature', 'Suhu')}: <b>${num(run ? t : temperature(km), 0)}\u00a0°C</b></span>${press ? `<span>${T('Pressure', 'Tekanan')}: <b>${T(`${press} × air pressure`, `${press} × tekanan udara`)}</b></span>` : ''}<span>${T('Time so far', 'Waktu berlalu')}: <b>${yearsText(now.years)}</b></span>`;
    let say;
    if (run) say = T('Time passes …', 'Waktu berjalan …');
    else if (state.target !== now.km) say = T(`The ${name(now.rock)} ${now.rock === 'shells' ? 'are' : 'is'} still at ${now.km} km. Press “Let time pass”.`, `${tr(ROCKS[now.rock].name)} masih di kedalaman ${now.km} km. Tekan “Biarkan waktu berjalan”.`);
    else if (!now.last) say = T(`Here is a piece of ${name(now.rock)}. Drag the orange grip down, or use the slider. Then press “Let time pass”.`, `Ini sepotong ${name(now.rock)}. Seret pegangan oranye ke bawah, atau pakai slider. Lalu tekan “Biarkan waktu berjalan”.`);
    else say = story();
    const fam = FAMILIES[ROCKS[now.rock].family], how = view.narrow ? `<span style="flex-basis:100%">${tr(fam.name)}: ${low(tr(fam.made))}</span>` : ''; // on wide screens it stands on the card
    if (a + how + say === told) return;
    told = a + how + say;
    facts.innerHTML = a + how;
    if (message.textContent !== say) message.textContent = say;
  }
  function describe() {
    const r = ROCKS[now.rock];
    cv.canvas.setAttribute('aria-label', T(
      `A cut through the Earth's crust, 40 km deep, with a volcano, a mountain and the sea on top. The rock is ${name(now.rock)} (${low(tr(FAMILIES[r.family].name))}) at a depth of ${now.km} km. ${tr(r.look)} Its way so far: ${now.route.map((q) => name(q.rock)).join(', ')}.`,
      `Penampang kerak Bumi sedalam 40 km, dengan gunung api, pegunungan, dan laut di atasnya. Batunya ${name(now.rock)} (${low(tr(FAMILIES[r.family].name))}) di kedalaman ${now.km} km. ${tr(r.look)} Perjalanannya sejauh ini: ${now.route.map((q) => name(q.rock)).join(', ')}.`));
  }

  // ---- Touching the picture
  const KM = Array.from({ length: DEEPEST + 1 }, (_, i) => i);
  let held = null; // { y, grip }: where the finger and the grip were at the start
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (run) return null;
      const g = goal(), b = badge();
      return Math.hypot(x - X(g.x), y - Y(g.z)) < 26 || Math.hypot(x - b.x, y - b.y) < b.r + 4 ? 'rock' : null;
    },
    onStart(id, x, y) { held = { y, grip: Y(goal().z) }; },
    onDrag(id, x, y) {
      const way = y - held.y, to = held.grip + way, off = (km) => Math.abs(Y(goal(km).z) - to);
      if (drag.isDragging()) setTarget(KM.reduce((best, km) => (off(km) < off(best) ? km : best))); // the grip stays under the finger
      else setTarget(state.target + Math.sign(way) * (Math.abs(way) > 7 ? 5 : 1)); // an arrow key: 1 km, with Shift 5 km, however large the picture is
    },
    onEnd() { held = null; },
    handles: () => { if (run) return []; const g = goal(); return [{ id: 'rock', x: X(g.x), y: Y(g.z), label: T(`Depth of the rock, ${state.target} km`, `Kedalaman batu, ${state.target} km`) }]; },
    keyStep: 7,
    cursor: 'default', hoverCursor: 'grab',
  });
  function setTarget(km) {
    state.target = Math.max(0, Math.min(DEEPEST, Math.round(km)));
    depth.value = state.target;
    dirty = true;
  }

  // ---- Controls
  const depth = slider({
    label: { en: 'Take it to a depth of', id: 'Bawa ke kedalaman' }, key: 'depth', min: 0, max: DEEPEST, step: 1, value: 0, format: (v) => `${v} km`,
    onInput: (v) => { finish(); state.target = v; dirty = true; },
  });
  const goBtn = button({ label: GO, primary: true, onClick: go });
  const again = () => { restart(); depth.value = 0; describe(); };
  const againBtn = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: again });
  const start = select({
    label: { en: 'Rock to start with', id: 'Batu untuk memulai' }, key: 'start', value: state.start, options: STARTS.map((id) => ({ value: id, label: ROCKS[id].name })),
    onChange: (v) => { const km = now.last || run ? 0 : state.target; state.start = v; again(); setTarget(km); }, // a link may give rock and depth in any order
  });
  const note = document.createElement('p');
  note.style.cssText = 'margin:0;color:var(--color-muted);font-size:var(--type-xs)';
  note.textContent = T(
    'Simplified: here a rock moves 1 mm a year, which is 1 km in 1 million years; in nature it can be more than ten times faster or slower. Magma rises so fast that its way up counts as no time. Every rock melts at 800 °C here; in nature it depends on the rock, its water and the pressure. In nature there is much less magma, and granite and basalt come from different kinds of magma. The rock is drawn far too large. All pictures are computer drawings.',
    'Disederhanakan: di sini batuan bergerak 1 mm per tahun, atau 1 km dalam 1 juta tahun; di alam bisa lebih dari sepuluh kali lebih cepat atau lebih lambat. Magma naik begitu cepat sehingga waktu naiknya tidak dihitung. Di sini semua batuan melebur pada 800 °C; di alam itu tergantung pada jenis batuan, airnya, dan tekanannya. Di alam magmanya jauh lebih sedikit, dan granit serta basal berasal dari jenis magma yang berbeda. Batunya digambar jauh terlalu besar. Semua gambar dibuat dengan komputer.');
  const buttons = row(goBtn, againBtn);
  ctrlPanel.append(depth.el, buttons, start.el, note);
  /** On a phone the slider comes first and the text after it, so that picture and slider are on the screen together. */
  function placeStatus() {
    status.style.padding = view.narrow ? '0' : 'var(--space-3) var(--space-4)';
    if (view.narrow) buttons.after(status); else main.appendChild(status);
  }

  const lab = labPanel({
    title: { en: 'Lab: take a rock down', id: 'Lab: membawa batu ke dalam Bumi' },
    filename: 'rock-cycle-lab.csv',
    predict: {
      en: 'Shale is a soft rock made of old mud. We take one piece to 5 km, one to 10 km, and others to 20, 25 and 35 km. What do you think each piece looks like after millions of years down there? From which depth is it melted?',
      id: 'Batu serpih adalah batuan lunak dari lumpur tua. Satu potong kita bawa ke kedalaman 5 km, satu ke 10 km, dan yang lain ke 20, 25, dan 35 km. Menurutmu, seperti apa tiap potong setelah jutaan tahun di sana? Mulai kedalaman berapa batunya melebur?',
    },
    procedure: [
      { en: 'Choose “Shale”. Set the depth to 5 km, press “Let time pass”, look at the rock, then record.', id: 'Pilih “Batu serpih”. Atur kedalaman 5 km, tekan “Biarkan waktu berjalan”, amati batunya, lalu catat.' },
      { en: 'Press “Start again”, so that you begin with new shale. Do the same with 10 km.', id: 'Tekan “Mulai lagi” supaya mulai dengan batu serpih baru. Lakukan hal yang sama dengan 10 km.' },
      { en: 'Do the same with 20, 25 and 35 km. Always press “Start again” first.', id: 'Lakukan hal yang sama dengan 20, 25, dan 35 km. Selalu tekan “Mulai lagi” dulu.' },
      { en: 'Choose “Limestone” and test 5, 15 and 35 km in the same way.', id: 'Pilih “Batu gamping”, lalu uji 5, 15, dan 35 km dengan cara yang sama.' },
    ],
    columns: [
      { key: 'before', label: { en: 'Before', id: 'Awal' }, format: short },
      { key: 'km', label: { en: 'km', id: 'km' } },
      { key: 'temp', label: { en: '°C', id: '°C' } },
      { key: 'after', label: { en: 'After', id: 'Akhir' }, format: short },
    ],
    graph: false,
    sheetRows: 8,
    conclude: {
      en: 'Up to which depth does the shale stay shale? Between which depths does it change without melting? At which depths is it melted? Use the depths and temperatures from your table. What is the same for limestone, and what is different?',
      id: 'Sampai kedalaman berapa batu serpih tetap batu serpih? Di antara kedalaman berapa batu itu berubah tanpa melebur? Pada kedalaman berapa batu itu melebur? Pakai kedalaman dan suhu dari tabelmu. Apa yang sama pada batu gamping, dan apa yang berbeda?',
    },
    source: () => {
      if (run) throw new Error(T('Wait until the rock has arrived.', 'Tunggu sampai batunya tiba.'));
      if (state.target !== now.km || !now.last) throw new Error(T('Press “Let time pass” first.', 'Tekan “Biarkan waktu berjalan” dulu.'));
      return { before: now.last.before, km: now.km, temp: temperature(now.km), after: now.rock };
    },
  });
  ctrlPanel.appendChild(lab.el);
  function short(id) { return ROCKS[id] ? tr(ROCKS[id].name).replace(/^Batu (?!pasir)/, '').replace(/^./, (c) => c.toUpperCase()) : id; }

  // ---- Every frame
  let resizes = -1;
  const loopNow = loop((dt) => {
    if (run) advance(dt);
    if (fade) { fade.t += dt / 0.7; if (fade.t >= 1) fade = null; dirty = true; }
    if (resizes !== cv.resizes) { resizes = cv.resizes; view = layout(cv.width); placeStatus(); dirty = true; }
    if (!dirty) return;
    dirty = false;
    tell();
    draw();
  });
  restart();
  describe();
  loopNow.start();
  return () => { loopNow.stop(); drag.destroy(); cv.destroy(); };
}
