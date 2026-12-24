import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, slider, toggle, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { THINGS, TARIFF, CO2, byId, firstPlan, watts, hours, spans, isOn, powerNow, energy, total, sunPower, sunMade, sunUsed, fromGrid, bill, clock } from './model.js';
// Rendered with Blender for this sim: the house by daylight, the light of the 8 bulbs alone (added on top), the solar panels.
import dayPic from './house.webp';
import lampPic from './lamps.webp';
import panelPic from './panels.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const rp = (n) => `Rp\u00a0${num(Math.round(n))}`;
const time = (h) => clock(h).join(T(':', '.'));
const COLOR = { fan: '#1f9e8f', heater: '#e2643c', lights: '#e0a800', fridge: '#3f86d8', ac: '#8a63c9', tv: '#d0508a', standby: '#7c8594' };

// The rendered picture: 10.6 m wide and 7.95 m high, seen from the front and 8 degrees from above. x to the right, y to the back, z up.
const VIEW = { w: 10.6, h: 7.95, x: -5.3, y: -0.36, sin: Math.sin((8 * Math.PI) / 180), cos: Math.cos((8 * Math.PI) / 180) };
const up = (y, z) => z * VIEW.cos + y * VIEW.sin;
const BULBS = [[-3.1, 2.75], [-0.55, 2.75], [1.75, 2.75], [3.3, 2.75], [-1.95, 5.7], [0.25, 5.7], [1.35, 5.7], [3.05, 5.7]].map(([x, z]) => [x, up(1.2, z - 0.37)]);
// Where each thing is in the picture (metres): left, right, lower edge, upper edge; then the middle of its label with the watts.
const PLACE = {
  fan: { box: [-2.58, -1.98, 0.14, 1.78], tag: [-2.28, 1.98] },
  heater: { box: [1.76, 2.28, 4.83, 5.34], tag: [2.62, 4.72] },
  fridge: { box: [3.33, 4.09, 0.28, 1.99], tag: [3.68, 2.17] },
  ac: { box: [-3.52, -2.53, 5.19, 5.53], tag: [-3.56, 4.98] },
  tv: { box: [-1.38, -0.22, 0.9, 1.56], tag: [-0.8, 1.76] },
  standby: { box: [-1.76, 0.08, 0.76, 1.22], tag: [-0.8, 1.76] },
  lights: { box: null, tag: [-0.85, 5.42] },
};
/** Its name in the present plan: the bulbs change into LED bulbs. */
const nameOf = (plan, id) => (id === 'lights' && plan.led ? T('8 LED bulbs', '8 lampu LED') : tr(byId[id].name));
const THUMB = { fan: [-2.28, 1.35, 0.86], heater: [2.05, 5.0, 0.9], lights: [-3.1, 2.42, 0.7], fridge: [3.71, 1.12, 1.9], ac: [-3.02, 5.3, 1.1], tv: [-0.8, 1.2, 1.3], standby: [-1.57, 0.98, 0.62] };
const TOP = 2200; // W: the top of the dial and of the graph

const CSS = `
.seh{display:grid}.seh--wide{grid-template-columns:minmax(0,1.42fr) minmax(0,1fr)}
.seh__run{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--space-4);align-items:center;padding:var(--space-3) var(--space-4) 0}.seh__hours,.seh__run .seh__switches{grid-column:1/-1}.seh__switches{display:grid;gap:var(--space-3);justify-items:start}
.seh__side{padding:var(--space-3);display:grid;gap:var(--space-2);align-content:start;min-width:0}
.seh__meters{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2)}
.seh__meter{background:#e9ebee;color:#1b2430;border:1px solid #b9c0c9;border-radius:10px;padding:6px 8px 7px;text-align:center;font-size:12px;line-height:1.25;box-shadow:inset 0 1px 0 #fff,0 1px 3px rgba(0,0,0,.25)}
.seh__meter b{display:block;font-size:13px}.seh__meter svg{display:block;width:100%;max-width:150px;margin:2px auto}
.seh__lcd{margin:6px auto 5px;background:#a9b89c;color:#17200f;border-radius:5px;border:2px solid #5d6470;box-shadow:inset 0 2px 5px rgba(0,0,0,.35);padding:7px 4px;font:700 22px/1.1 ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:nowrap}
.seh__lcd small{font-size:13px}
.seh__list{display:grid;gap:2px}
.seh__row{display:grid;grid-template-columns:38px minmax(0,1fr) 68px;column-gap:8px;align-items:center;text-align:left;min-height:42px;padding:2px 6px 2px 2px;border:2px solid transparent;border-radius:8px;background:none;color:inherit;font:inherit;cursor:pointer}
.seh__row:hover{background:var(--color-surface-2,rgba(127,127,127,.12))}
.seh__row[aria-pressed=true]{border-color:currentColor;background:rgba(127,127,127,.12)}
.seh__row canvas{width:38px!important;height:38px!important;border-radius:6px;background:#cfd6dc!important}
.seh__name{font-size:13px;font-weight:600;line-height:1.2}.seh__name span{font-weight:400;color:var(--color-muted);white-space:nowrap}
.seh__bar{height:9px;margin-top:3px;border-radius:3px;background:rgba(127,127,127,.22);overflow:hidden}.seh__bar i{display:block;height:100%;width:0;border-radius:3px}
.seh__kwh{font-size:13px;font-weight:700;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.seh__sum{border-top:1px solid rgba(127,127,127,.4);padding:5px 8px 0 2px;font-size:13px;line-height:1.45}.seh__sum b{font-variant-numeric:tabular-nums}
.seh__text{padding:var(--space-2) var(--space-4) var(--space-3);display:grid;gap:4px;font-size:var(--type-sm)}
.seh__text p{margin:0}.seh__sumline{font-weight:600}.seh__note{color:var(--color-muted);font-size:var(--type-xs)}
.seh__warn{font-weight:700}`;

export function mount(rootEl) {
  const make = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e; };
  const main = make('div');
  const style = make('style'); style.textContent = CSS;
  const grid = make('div', 'seh'), left = make('div'), side = make('div', 'seh__side');
  const col = make('div'), run = make('div', 'seh__run');
  left.style.cssText = 'position:relative;min-width:0';
  col.style.minWidth = 0;
  col.append(left, run);
  grid.append(col, side);
  const text = make('div', 'seh__text');
  const formula = make('p', 'seh__sumline'), message = make('p'), note = make('p', 'seh__note');
  message.setAttribute('aria-live', 'polite');
  text.append(formula, message, note);
  main.append(style, grid, text);
  rootEl.appendChild(main);
  const ctrlPanel = make('div', 'sim-controls');
  rootEl.appendChild(ctrlPanel);

  let plan = firstPlan();
  const state = { T: 0, run: false, chosen: 'fan', did: null };
  const START = total(plan);
  let dirty = true, now = 0;

  let view = layout(main.clientWidth || 600);
  left.style.height = `${view.H}px`;
  const cv = createCanvas(left);
  cv.canvas.setAttribute('role', 'img');

  const pics = {};
  for (const [name, src] of Object.entries({ day: dayPic, lamp: lampPic, panel: panelPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; mixed = ''; if (name === 'day') thumbs(); };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  function layout(total_) {
    const wide = total_ >= 640;
    grid.classList.toggle('seh--wide', wide);
    const W = Math.round(left.clientWidth || total_), h = Math.round((W * VIEW.h) / VIEW.w), g = wide ? 128 : 122;
    return { all: total_, wide, W, h, H: h + g, k: W / VIEW.w, graph: { x: 54, y: h + 24, w: W - 54 - 18, h: g - 24 - 24 } };
  }
  const X = (m) => (m - VIEW.x) * view.k;
  const Y = (m) => view.h - (m - VIEW.y) * view.k;

  // ---- The meters and the list, beside or under the house
  const meters = make('div', 'seh__meters');
  const arc = (from, to, r = 40) => { const p = (f) => [50 - r * Math.cos(Math.PI * f), 50 - r * Math.sin(Math.PI * f)].map((v) => v.toFixed(1)).join(' '); return `M${p(from)}A${r} ${r} 0 0 1 ${p(to)}`; };
  meters.innerHTML = `<div class="seh__meter"><b>${T('Power now', 'Daya saat ini')}</b>
    <svg viewBox="0 0 100 62" aria-hidden="true"><path d="${arc(0, 1)}" fill="none" stroke="#c8cdd4" stroke-width="10"/><path data-arc d="${arc(0, 0.01)}" fill="none" stroke="#e2643c" stroke-width="10"/>${Array.from({ length: 12 }, (_, i) => `<path d="M50 12.5V${i % 5 ? 9 : 5}" transform="rotate(${-90 + (i * 200 * 180) / TOP} 50 50)" stroke="#1b2430" stroke-width="1"/>`).join('')}<path data-needle d="M48.4 50L50 15L51.6 50Z" fill="#1b2430" transform="rotate(-90 50 50)"/><circle cx="50" cy="50" r="4" fill="#1b2430"/><g font-size="8.4" fill="#1b2430" text-anchor="middle"><text x="10" y="60">0</text><text x="88" y="60">${num(TOP)}</text></g></svg>
    <span data-w style="font-weight:700;font-size:16px;font-variant-numeric:tabular-nums"></span><br>${T('how fast', 'seberapa cepat')}</div>
    <div class="seh__meter"><b data-lcdname></b><div class="seh__lcd"><span data-kwh></span> <small>kWh</small></div><span data-since></span><br>${T('how much so far', 'berapa banyak')}</div>`;
  const q = (sel) => meters.querySelector(sel);
  const list = make('div', 'seh__list');
  list.setAttribute('role', 'group');
  list.setAttribute('aria-label', T('Things in the house. Choose one.', 'Benda di rumah. Pilih satu.'));
  const rows = {};
  for (const a of THINGS) {
    const b = make('button', 'seh__row', `<canvas width="114" height="114" aria-hidden="true"></canvas><span><span class="seh__name"></span><span class="seh__bar" style="display:block"><i style="background:${COLOR[a.id]}"></i></span></span><span class="seh__kwh"></span>`);
    b.type = 'button';
    b.addEventListener('click', () => choose(a.id));
    rows[a.id] = { b, pic: b.querySelector('canvas'), name: b.querySelector('.seh__name'), bar: b.querySelector('i'), kwh: b.querySelector('.seh__kwh') };
    list.appendChild(b);
  }
  const sum = make('div', 'seh__sum');
  side.append(meters, list, sum);

  function thumbs() {
    for (const [id, [x, y, size]] of Object.entries(THUMB)) {
      const c = rows[id].pic.getContext('2d'), k = pics.day.width / VIEW.w;
      c.drawImage(pics.day, (x - size / 2 - VIEW.x) * k, pics.day.height - (y + size / 2 - VIEW.y) * k, size * k, size * k, 0, 0, 114, 114);
    }
  }

  // ---- The picture
  /** 1 = full daylight, 0 = night. Near the equator the sun rises at about 06:00 and sets at about 18:00 all year. */
  const daylight = (h) => {
    const s = (v, a, b) => { const u = Math.max(0, Math.min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u); };
    return Math.max(s(h, -1.2, 0.25) * (1 - s(h, 11.6, 13)), s(h, 22.8, 24.25));
  };
  const blend = (a, b, u) => a.map((v, i) => Math.round(v + (b[i] - v) * u));
  /** Where the sun is t hours after 06:00 (the full moon 12 hours later): up on the left, behind the house, down on the right. */
  const path = (t) => { const a = (Math.PI * t) / 12; return [view.W / 2 - view.W * 0.455 * Math.cos(a), view.h * 0.92 - view.h * 1.17 * Math.sin(a)]; };
  function sky(ctx) {
    const { W, h } = view, L = daylight(state.T), low = Math.max(0, 1 - Math.abs((state.T > 18 ? state.T - 24 : state.T > 6 ? state.T - 12 : state.T) - 0) / 1.4);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, `rgb(${blend([8, 13, 34], [108, 172, 226], L)})`);
    g.addColorStop(1, `rgb(${blend(blend([22, 30, 58], [206, 230, 246], L), [250, 176, 112], low * 0.75)})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, h);
    if (L < 0.5) {
      ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - 2 * L)})`;
      for (let i = 0; i < 46; i++) { const a = Math.sin(i * 91.7) * 43758.5, b = Math.sin(i * 47.3 + 1) * 24634.6; ctx.fillRect((a - Math.floor(a)) * W, (b - Math.floor(b)) * h * 0.8, 1.4, 1.4); }
      const [mx, my] = path(state.T - 12), r = view.k * 0.25; // a full moon: it rises when the sun sets and sets when the sun rises
      ctx.save(); ctx.globalAlpha = 1 - 2 * L; ctx.fillStyle = '#f4efd8';
      ctx.beginPath(); ctx.arc(mx, my, r, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(150,145,130,.35)';
      for (const [a, b, c] of [[-0.35, -0.3, 0.3], [0.25, -0.1, 0.24], [-0.1, 0.4, 0.2], [0.45, 0.4, 0.13]]) { ctx.beginPath(); ctx.arc(mx + a * r, my + b * r, c * r, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    const t = state.T > 23 ? state.T - 24 : state.T;
    if (t > -0.6 && t < 12.6) {
      const [sx, sy] = path(t), r = view.k * 0.27;
      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 4.5);
      glow.addColorStop(0, 'rgba(255,240,190,.95)'); glow.addColorStop(0.22, 'rgba(255,226,150,.55)'); glow.addColorStop(1, 'rgba(255,220,150,0)');
      ctx.fillStyle = glow; ctx.fillRect(sx - r * 5, sy - r * 5, r * 10, r * 10);
      ctx.fillStyle = '#fff6d6'; ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill();
    }
  }

  const mix = document.createElement('canvas'); // the house in the light of this moment, painted again only when that light changes
  let mixed = '';
  function house(ctx) {
    const { W, h } = view, dark = 1 - daylight(state.T), lit = isOn(plan, 'lights', state.T), dpr = cv.canvas.width / W;
    if (!pics.day) return plain(ctx, dark, lit);
    ctx.fillStyle = `rgb(${blend([88, 118, 58], [9, 14, 16], 0.87 * dark)})`; ctx.fillRect(0, Y(-0.2), W, h - Y(-0.2)); // grass down to the edge
    const key = `${W} ${dpr} ${dark.toFixed(2)} ${lit} ${plan.solar} ${Object.keys(pics)}`;
    if (key !== mixed) {
      mixed = key;
      mix.width = Math.round(W * dpr); mix.height = Math.round(h * dpr);
      const m = mix.getContext('2d');
      m.scale(dpr, dpr);
      m.drawImage(pics.day, 0, 0, W, h);
      if (plan.solar && pics.panel) m.drawImage(pics.panel, 0, 0, W, h);
      m.globalCompositeOperation = 'source-atop';
      m.fillStyle = `rgba(7,11,32,${0.87 * dark})`; m.fillRect(0, 0, W, h);
      if (lit && pics.lamp) { m.globalCompositeOperation = 'lighter'; m.globalAlpha = 0.3 + 0.7 * dark; m.drawImage(pics.lamp, 0, 0, W, h); m.globalAlpha *= 0.45; m.drawImage(pics.lamp, 0, 0, W, h); }
    }
    ctx.drawImage(mix, 0, 0, W, h);
  }
  /** Plain shapes while the pictures load, or if they never come. */
  function plain(ctx, dark, lit) {
    const box = (c, x0, x1, y0, y1) => { ctx.fillStyle = c; ctx.fillRect(X(x0), Y(y1), (x1 - x0) * view.k, (y1 - y0) * view.k); };
    ctx.fillStyle = '#a8553c'; ctx.beginPath(); ctx.moveTo(X(-4.9), Y(5.7)); ctx.lineTo(X(-3.4), Y(7.3)); ctx.lineTo(X(3.4), Y(7.3)); ctx.lineTo(X(4.9), Y(5.7)); ctx.fill();
    box('#8c4a36', -4.35, 4.35, -0.12, 5.75);
    for (const [c, ...r] of [['#bcd0da', -4.2, 0.94, 2.95, 5.62], ['#cfe3e8', 1.06, 4.2, 2.95, 5.62], ['#e2d3b4', -4.2, 0.64, 0, 2.7], ['#d6dfc8', 0.76, 4.2, 0, 2.7]]) box(c, ...r);
    if (plan.solar) box('#1b2f63', -1.1, 2.9, 6, 7);
    if (dark > 0.1) box(`rgba(7,11,32,${(lit ? 0.12 : 0.7) * dark})`, -4.2, 4.2, 0, 5.62);
    for (const a of THINGS) {
      const p = PLACE[a.id].box;
      if (p && a.id !== 'standby') box(a.id === 'tv' ? '#20242a' : '#f1f3f5', ...p);
    }
    for (const [x, y] of BULBS) { ctx.fillStyle = lit ? '#ffe9a8' : '#59616b'; ctx.beginPath(); ctx.arc(X(x), Y(y), 0.12 * view.k, 0, 7); ctx.fill(); }
    box('#5f8f45', -5.3, 5.3, -0.36, -0.12);
  }

  function motion(ctx) { // what moves or shines while it is on
    const { k } = view, dark = 1 - daylight(state.T);
    const at = (x, y, z) => [X(x), Y(up(y, z))];
    // blades of the fan
    const [fx, fy] = at(-2.28, 1.22, 1.32), on = isOn(plan, 'fan', state.T), R = 0.225 * k;
    ctx.save(); ctx.translate(fx, fy);
    if (on && !animator.reduceMotion) ctx.rotate(now * 9);
    ctx.fillStyle = dark > 0.6 && !isOn(plan, 'lights', state.T) ? 'rgba(70,100,140,.5)' : on ? 'rgba(70,140,205,.55)' : 'rgba(70,140,205,.8)';
    for (let i = 0; i < 3; i++) { ctx.rotate((2 * Math.PI) / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(R * 0.25, -R * 0.75, R * 0.95, -R * 0.7, R * 0.98, -R * 0.1); ctx.bezierCurveTo(R * 0.8, R * 0.12, R * 0.3, R * 0.1, 0, 0); ctx.fill(); }
    ctx.restore();
    // the picture on the television: a football match
    if (isOn(plan, 'tv', state.T)) {
      const [x0, y0] = at(-1.31, 2.295, 1.21), [x1, y1] = at(-0.29, 2.295, 0.64), w = x1 - x0, h = y1 - y0;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
      ctx.fillStyle = '#3f9a46'; ctx.fillRect(x0, y0, w, h);
      ctx.fillStyle = '#57b058'; for (let i = 0; i < 6; i += 2) ctx.fillRect(x0 + (i * w) / 6, y0, w / 6, h);
      ctx.fillStyle = '#6f86a8'; ctx.fillRect(x0, y0, w, h * 0.22);
      const s = animator.reduceMotion ? 1 : now;
      [['#e23b3b', 0.3], ['#fff', 0.5], ['#e23b3b', 0.68], ['#fff', 0.8]].forEach(([c, p], i) => { ctx.fillStyle = c; ctx.fillRect(x0 + w * (p + 0.07 * Math.sin(s * (1 + i * 0.3) + i * 2)), y0 + h * (0.42 + 0.1 * i), Math.max(1.5, w * 0.03), h * 0.17); });
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x0 + w * (0.5 + 0.25 * Math.sin(s * 1.3)), y0 + h * (0.68 + 0.06 * Math.sin(s * 2.9)), Math.max(1, w * 0.018), 0, 7); ctx.fill();
      ctx.restore();
      if (dark > 0.3) { const g = ctx.createRadialGradient((x0 + x1) / 2, (y0 + y1) / 2, w * 0.3, (x0 + x1) / 2, (y0 + y1) / 2, w * 1.5); g.addColorStop(0, `rgba(120,200,160,${0.22 * dark})`); g.addColorStop(1, 'rgba(120,200,160,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x0 - w, y0 - w * 0.6, w * 3, w * 1.75); ctx.globalCompositeOperation = 'source-over'; }
    }
    // small lamps: they tell that something is on
    const led = (x, y, z, c) => { const [a, b] = at(x, y, z), r = Math.max(1.6, 0.035 * k); const g = ctx.createRadialGradient(a, b, 0, a, b, r * 3); g.addColorStop(0, c); g.addColorStop(1, `${c}00`); ctx.fillStyle = g; ctx.fillRect(a - r * 3, b - r * 3, r * 6, r * 6); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(a, b, r, 0, 7); ctx.fill(); };
    if (isOn(plan, 'standby', state.T)) { led(-1.50, 2.18, 0.53, '#ff3b30'); led(-0.02, 2.22, 0.55, '#ff3b30'); led(-0.36, 2.29, 0.655, '#ff3b30'); }
    if (isOn(plan, 'heater', state.T)) led(1.93, 2.23, 4.63, '#ff7a1a');
    if (isOn(plan, 'fridge', state.T)) led(3.96, 1.85, 1.62, '#34d058');
    if (isOn(plan, 'ac', state.T)) {
      led(-2.68, 2.38, 5.07, '#34d058');
      const s = animator.reduceMotion ? 0.35 : now * 0.35;
      ctx.lineWidth = Math.max(1, 0.03 * k); ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const u = (s + i / 4) % 1, [x0, y0] = at(-2.86 + i * 0.11, 2.35, 4.93);
        ctx.strokeStyle = `rgba(150,210,255,${0.75 * Math.sin(Math.PI * u)})`;
        ctx.beginPath(); ctx.moveTo(x0, y0 + u * 0.45 * k); ctx.quadraticCurveTo(x0 + 0.05 * k, y0 + (u * 0.45 + 0.2) * k, x0 + 0.2 * k, y0 + (u * 0.45 + 0.36) * k); ctx.stroke();
      }
    }
  }

  function labels(ctx) {
    const small = view.W < 420, size = small ? 11 : 12;
    // a frame round the chosen thing
    ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 2.5; ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 3;
    const id = state.chosen, p = PLACE[id].box;
    if (p) { ctx.beginPath(); ctx.roundRect(X(p[0]) - 2, Y(p[3]) - 2, (p[1] - p[0]) * view.k + 4, (p[3] - p[2]) * view.k + 4, 6); ctx.stroke(); } else for (const [x, y] of BULBS) { ctx.beginPath(); ctx.arc(X(x), Y(y), 0.24 * view.k, 0, 7); ctx.stroke(); }
    ctx.shadowBlur = 0;
    // how many watts each thing takes at this moment
    ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center';
    for (const a of THINGS) {
      if (!isOn(plan, a.id, state.T)) continue;
      const [mx, my] = PLACE[a.id].tag, s = a.id === 'lights' ? `8 × ${watts(plan, 'lights') / 8} W` : `${watts(plan, a.id)} W`, w = ctx.measureText(s).width + 10, x = X(mx), y = Y(my);
      ctx.fillStyle = 'rgba(15,20,32,.88)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - size * 0.75, w, size * 1.5, 5); ctx.fill();
      ctx.fillStyle = '#ffe28a'; ctx.fillText(s, x, y + size * 0.36);
    }
    // the clock
    const s = time(state.T), cs = small ? 15 : 18;
    ctx.font = `700 ${cs}px ${FONT}`;
    const w = ctx.measureText(s).width + 14;
    ctx.fillStyle = 'rgba(15,20,32,.82)'; ctx.beginPath(); ctx.roundRect(8, 8, w, cs * 1.5, 6); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(s, 8 + w / 2, 8 + cs * 1.09);
  }

  /** Power through the day: height is power, width is time, so the area is energy. */
  function dayGraph(ctx) {
    const { W, H, h, graph: g } = view, gx = (t) => g.x + (t / 24) * g.w, gy = (p) => g.y + g.h - (p / TOP) * g.h, id = state.chosen;
    ctx.fillStyle = '#f7f8fa'; ctx.fillRect(0, h, W, H - h);
    ctx.fillStyle = '#e3e7f1'; ctx.fillRect(gx(12), g.y, g.w / 2, g.h); // the night
    ctx.font = `11px ${FONT}`; ctx.fillStyle = '#3b4454'; ctx.textAlign = 'right'; ctx.lineWidth = 1;
    for (const p of [0, 1000, 2000]) { ctx.strokeStyle = '#ccd2dc'; ctx.beginPath(); ctx.moveTo(g.x, gy(p)); ctx.lineTo(g.x + g.w, gy(p)); ctx.stroke(); ctx.fillText(`${num(p)} W`, g.x - 5, gy(p) + 4); }
    ctx.textAlign = 'center';
    for (const t of [0, 6, 12, 18, 24]) ctx.fillText(time(t), Math.min(gx(t), W - 18), g.y + g.h + 15);
    const steps = [...new Set([0, 24, ...THINGS.flatMap((a) => spans(plan, a.id).flat())])].sort((a, b) => a - b);
    const area = (to, color) => {
      ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(gx(0), gy(0));
      for (let i = 0; i < steps.length - 1 && steps[i] < to; i++) { const y = gy(powerNow(plan, steps[i])); ctx.lineTo(gx(steps[i]), y); ctx.lineTo(gx(Math.min(to, steps[i + 1])), y); }
      ctx.lineTo(gx(to), gy(0)); ctx.fill();
    };
    area(24, '#d3d8e2'); area(state.T, '#aeb7c6');
    const P = watts(plan, id), top = Math.min(gy(P), gy(0) - 2.5);
    for (const [a, b] of spans(plan, id)) {
      ctx.fillStyle = COLOR[id]; ctx.globalAlpha = 0.3; ctx.fillRect(gx(a), top, gx(b) - gx(a), gy(0) - top); ctx.globalAlpha = 1;
      if (state.T > a) ctx.fillRect(gx(a), top, gx(Math.min(b, state.T)) - gx(a), gy(0) - top);
      ctx.strokeStyle = COLOR[id]; ctx.lineWidth = 1.5; ctx.strokeRect(gx(a), top, gx(b) - gx(a), gy(0) - top);
    }
    if (plan.solar) {
      ctx.strokeStyle = '#d98200'; ctx.lineWidth = 2; ctx.setLineDash([5, 3]); ctx.beginPath();
      for (let t = 0; t <= 12; t += 0.25) ctx.lineTo(gx(t), gy(sunPower(t)));
      ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.strokeStyle = '#c81e1e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx(state.T), g.y - 3); ctx.lineTo(gx(state.T), gy(0)); ctx.stroke();
    if (plan.solar) {
      const s = T('solar panels', 'panel surya'), y = gy(sunPower(6)) - 6;
      ctx.lineWidth = 4; ctx.strokeStyle = '#f7f8fa'; ctx.strokeText(s, gx(6), y); ctx.fillStyle = '#8a4b00'; ctx.fillText(s, gx(6), y);
    }
    ctx.textAlign = 'left'; ctx.font = `600 12px ${FONT}`; ctx.fillStyle = '#1b2430';
    const name = nameOf(plan, id), all = T('grey: all together', 'abu-abu: semuanya');
    ctx.fillText(name, g.x + 13, h + 16);
    ctx.fillStyle = COLOR[id]; ctx.fillRect(g.x, h + 7, 9, 9);
    ctx.fillStyle = '#4a5364'; ctx.font = `11px ${FONT}`; ctx.textAlign = 'right'; ctx.fillText(all, W - 12, h + 16);
  }

  function draw() {
    const ctx = cv.ctx;
    ctx.lineJoin = 'round';
    sky(ctx); house(ctx); motion(ctx); labels(ctx); dayGraph(ctx);
    ctx.textAlign = 'left';
  }

  // ---- What the page says
  const dec = (v) => num(v, 2);
  const h1 = (v) => num(v, v % 1 ? 1 : 0);
  const hoursText = (v) => `${h1(v)}\u00a0${T(v === 1 ? 'hour' : 'hours', 'jam')}`;
  const put = (el, s) => { if (el.innerHTML !== s) el.innerHTML = s; };
  function numbers() {
    const { T: t } = state, W = powerNow(plan, t), done = t >= 24, scale = Math.max(7, ...THINGS.map((a) => energy(plan, a.id, t)));
    const f = Math.min(1, W / TOP);
    q('[data-needle]').setAttribute('transform', `rotate(${(-90 + 180 * f).toFixed(1)} 50 50)`);
    q('[data-arc]').setAttribute('d', arc(0, Math.max(0.004, f)));
    put(q('[data-w]'), `${num(W)}\u00a0W`);
    put(q('[data-lcdname]'), plan.solar ? T('Energy from PLN', 'Energi dari PLN') : T('Energy', 'Energi'));
    put(q('[data-kwh]'), dec(fromGrid(plan, t)));
    put(q('[data-since]'), T(`since 06:00`, `sejak 06.00`));
    for (const a of THINGS) {
      const r = rows[a.id], e = energy(plan, a.id, t), h = hours(plan, a.id);
      put(r.name, `${nameOf(plan, a.id)} <span>${watts(plan, a.id)}\u00a0W × ${h1(h)}\u00a0${T('h', 'jam')}</span>`);
      r.bar.style.width = `${(100 * e) / scale}%`;
      put(r.kwh, t > 0 ? `${dec(e)}\u00a0kWh` : '–');
      const on = String(state.chosen === a.id);
      if (r.b.getAttribute('aria-pressed') !== on) r.b.setAttribute('aria-pressed', on);
    }
    const all = total(plan, t), sun = sunUsed(plan, t), grid_ = fromGrid(plan, t);
    let s = `${T('All together', 'Semuanya')}: <b>${dec(all)}\u00a0kWh</b>`;
    if (plan.solar) s += `<br>${T('From the panels', 'Dari panel surya')}: <b>${dec(sun)}</b> ${T('of', 'dari')} ${dec(sunMade(t))}\u00a0kWh. ${T('From PLN', 'Dari PLN')}: <b>${dec(grid_)}\u00a0kWh</b>`;
    s += done ? `<br>${T('30 such days', '30 hari seperti ini')}: <b>${num(grid_ * 30, 1)}\u00a0kWh</b>, <b>${rp(bill(grid_))}</b>` : `<br>${T('30 such days: wait for the end of the day', '30 hari seperti ini: tunggu sampai hari selesai')}`;
    put(sum, s);
  }

  function words() {
    const { T: t, chosen } = state, a = byId[chosen], P = watts(plan, chosen), h = hours(plan, chosen), kW = num(P / 1000, P % 100 ? (P % 10 ? 3 : 2) : 1), done = t >= 24, e = energy(plan, chosen);
    const low = (s) => (/^(TV|AC|\d)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
    put(formula, `${nameOf(plan, chosen)}: ${num(P)}\u00a0W = ${kW}\u00a0kW. ${kW}\u00a0kW × ${hoursText(h)} = ${done ? `${dec(e)}\u00a0kWh ${T('a day', 'sehari')}. ${T('30 days', '30 hari')}: ${rp(bill(e))}` : '?\u00a0kWh'}`);
    const say = [], grid_ = fromGrid(plan);
    let warn = false;
    if (plan.hours.fridge < 24) { const off = 24 - plan.hours.fridge; say.push(T(`The fridge is off for ${hoursText(off)} a day. ${off > 4 ? 'The food in it can go bad.' : 'The food in it gets warmer every time.'}`, `Kulkas mati selama ${hoursText(off)} sehari. ${off > 4 ? 'Makanan di dalamnya bisa basi.' : 'Makanan di dalamnya menjadi kurang dingin.'}`)); warn = true; }
    if (state.did === 'led') say.push(plan.led ? T('LED bulbs: 8 × 5 W instead of 8 × 40 W, and just as bright.', 'Lampu LED: 8 × 5 W, bukan 8 × 40 W, dan sama terangnya.') : T('Old light bulbs: 8 × 40 W.', 'Bohlam lama: 8 × 40 W.'));
    if (state.did === 'led' && plan.hours.lights === 0) say.push(T('But the light is not used today.', 'Tetapi hari ini lampu tidak dipakai.'));
    if (state.did === 'unplug') say.push(plan.unplug ? T('Now the TV corner takes no power while the television is off.', 'Sekarang sudut TV tidak memakai daya saat televisi mati.') : T('The TV corner waits on standby again while the television is off.', 'Sudut TV kembali siaga saat televisi mati.'));
    if (state.did === 'unplug' && plan.hours.tv === 24) say.push(T('But the television is on all day, so there is no standby time.', 'Tetapi televisi menyala sepanjang hari, jadi tidak ada waktu siaga.'));
    if (state.did === 'solar' && plan.solar) say.push(T('The panels work from sunrise to sunset. The house uses what it needs at that moment; the rest flows into the PLN grid.', 'Panel bekerja dari matahari terbit sampai terbenam. Rumah memakai yang diperlukan saat itu; sisanya mengalir ke jaringan PLN.'));
    if (state.run) say.push(T('Watch the needle and the counter.', 'Perhatikan jarum dan angka di meteran.'));
    else if (done) {
      const part = (100 * grid_) / START;
      if (Math.abs(grid_ - START) > 0.004) say.push(grid_ <= START / 2 + 1e-9 && !warn ? T(`That is ${num(part, 0)}% of the first bill (${rp(bill(START))}): half or less.`, `Itu ${num(part, 0)}% dari tagihan pertama (${rp(bill(START))}): setengahnya atau kurang.`) : T(`That is ${num(part, 0)}% of the first bill (${rp(bill(START))}).`, `Itu ${num(part, 0)}% dari tagihan pertama (${rp(bill(START))}).`));
      say.push(T(`For 30 such days the power stations send out about ${num(grid_ * 30 * CO2, 0)} kg of CO₂.`, `Untuk 30 hari seperti ini, pembangkit listrik melepaskan sekitar ${num(grid_ * 30 * CO2, 0)} kg CO₂.`));
    } else if (t === 0) say.push(T('It is 6 in the morning. Tap a thing in the house or in the list, set its hours, and let the day pass.', 'Sekarang pukul 6 pagi. Ketuk benda di rumah atau di daftar, atur berapa jam dipakai, lalu jalankan satu hari.'));
    else say.push(T('The needle shows the power at this moment. The counter shows the energy since 06:00.', 'Jarum menunjukkan daya pada saat ini. Angka di meteran menunjukkan energi sejak 06.00.'));
    const html = say.map((s, i) => (warn && i === 0 ? `<span class="seh__warn">⚠ ${s}</span>` : s)).join(' ').replace(/(\d) (kWh|kg|W|%)/g, '$1\u00a0$2');
    put(message, html);
    put(note, `${T('In the graph the height is power and the width is time. The area is energy.', 'Pada grafik, tinggi adalah daya dan lebar adalah waktu. Luasnya adalah energi.')} ${chosen === 'fridge' ? T('A fridge motor of about 100 W switches itself on and off; 40 W is the average over the day.', 'Motor kulkas berdaya sekitar 100 W hidup dan mati sendiri; 40 W adalah rata-ratanya dalam sehari.') : chosen === 'ac' ? T('A real air conditioner pauses when the room is cool, so it often uses less than here.', 'AC sungguhan berhenti sebentar saat kamar sudah dingin, jadi energinya sering lebih sedikit daripada di sini.') : chosen === 'standby' ? T('The television, its box and its speakers wait for the remote control. They take power as long as the television is off.', 'Televisi, kotak TV, dan pengeras suara menunggu remote. Semuanya memakai daya selama televisi mati.') : ''} ${T(`Price: ${rp(TARIFF).replace(/\d[\d.,]*/, num(TARIFF, 2))} for 1 kWh (PLN, class R-1, 1,300 and 2,200 VA, October to December 2026), without local tax.`, `Harga: Rp\u00a0${num(TARIFF, 2)} untuk 1 kWh (PLN, golongan R-1, 1.300 dan 2.200 VA, Oktober–Desember 2026), belum termasuk pajak daerah.`)}`);
    const on = THINGS.filter((x) => isOn(plan, x.id, t)).map((x) => `${low(nameOf(plan, x.id))} ${watts(plan, x.id)} W`).join(', ');
    cv.canvas.setAttribute('aria-label', T(`A house cut open, with a bedroom and a bathroom upstairs and a living room and a kitchen downstairs. Time ${time(t)}. Switched on: ${on || 'nothing'}. Power now ${powerNow(plan, t)} W, energy since 06:00 ${dec(fromGrid(plan, t))} kWh. Under it a graph of the power through the day.`,
      `Rumah yang dibelah: kamar tidur dan kamar mandi di atas, ruang keluarga dan dapur di bawah. Pukul ${time(t)}. Yang menyala: ${on || 'tidak ada'}. Daya saat ini ${powerNow(plan, t)} W, energi sejak 06.00 ${dec(fromGrid(plan, t))} kWh. Di bawahnya grafik daya sepanjang hari.`));
  }

  // ---- Choosing
  function choose(id) {
    state.chosen = id; state.did = null;
    const s = hourS.el, input = s.querySelector('input'), a = byId[id], label = T(`${a.name.en}: hours a day`, `${a.name.id}: jam per hari`);
    s.querySelector('label').textContent = label; input.setAttribute('aria-label', label);
    input.step = a.step; input.disabled = id === 'standby';
    hourS.value = hours(plan, id);
    why.hidden = id !== 'standby';
    dirty = true;
  }
  function setHours(id, v) {
    if (id === 'standby') return;
    const a = byId[id];
    plan.hours[id] = Math.max(0, Math.min(24, Math.round(v / a.step) * a.step));
    state.did = null;
    hourS.value = hours(plan, state.chosen);
    dirty = true;
  }
  const onTap = (e) => {
    const p = cv.at(e);
    let best = null, near = 22; // px around the thing
    const test = (id, x0, x1, y0, y1) => { const d = Math.hypot(Math.max(x0 - p.x, 0, p.x - x1), Math.max(y0 - p.y, 0, p.y - y1)); if (d < near) { near = d; best = id; } };
    for (const [id, { box }] of Object.entries(PLACE)) if (box && id !== 'standby') test(id, X(box[0]), X(box[1]), Y(box[3]), Y(box[2]));
    for (const [x, y] of BULBS) test('lights', X(x - 0.18), X(x + 0.18), Y(y + 0.18), Y(y - 0.18));
    return best;
  };
  const click = (e) => { const id = onTap(e); if (id) choose(id); };
  const hover = (e) => { cv.canvas.style.cursor = onTap(e) ? 'pointer' : 'default'; };
  cv.canvas.addEventListener('click', click);
  cv.canvas.addEventListener('pointermove', hover);

  // ---- Controls
  const GO = { en: '▶ Let the day pass', id: '▶ Jalankan satu hari' }, STOP = { en: '❚❚ Pause', id: '❚❚ Jeda' }, AGAIN = { en: '▶ The day once more', id: '▶ Ulangi satu hari' };
  const setT = (v) => { state.T = Math.max(0, Math.min(24, v)); timeS.value = state.T; dirty = true; };
  const setRun = (on) => { state.run = on; dirty = true; };
  const play = button({ label: GO, primary: true, onClick: () => { state.did = null; if (!state.run && state.T >= 24) setT(0); setRun(!state.run); } });
  const reset = button({ label: { en: 'Start again', id: 'Mulai dari awal' }, onClick: () => { plan = firstPlan(); for (const x of [ledT, plugT, solarT]) x.value = false; setRun(false); setT(0); choose('fan'); } });
  for (const b of [play, reset]) b.el.style.minHeight = '44px';
  // links: how many hours each thing is used (0 = off), and which one is chosen
  for (const a of THINGS) if (a.hours) registerParam(a.id, { get: () => plan.hours[a.id], set: (v) => { if (Number.isFinite(Number(v))) setHours(a.id, Number(v)); }, initial: a.hours });
  registerParam('choose', { get: () => state.chosen, set: (v) => { if (byId[v]) choose(v); }, initial: 'fan' });
  const timeS = slider({ label: { en: 'Time of day', id: 'Waktu' }, key: 'time', min: 0, max: 24, step: 0.25, value: 0, format: (v) => time(v).replace('.', '\u2060.'), onInput: (v) => { setRun(false); state.did = null; state.T = v; dirty = true; } });
  const hourS = slider({ label: { en: 'Fan: hours a day', id: 'Kipas angin: jam per hari' }, key: 'hours', min: 0, max: 24, step: 1, value: 10, format: (v) => `${v} ${T('h', 'jam')}`, onInput: (v) => setHours(state.chosen, v) });
  const why = make('p', '', T('Standby lasts as long as the television is off. Change the hours of the television, or pull the plug.', 'Siaga berlangsung selama televisi mati. Ubah jam televisi, atau cabut stekernya.'));
  why.style.cssText = 'margin:0;font-size:var(--type-xs);color:var(--color-muted)'; why.hidden = true;
  const flip = (name) => (v) => { plan[name] = v; state.did = name; if (state.chosen === 'standby') hourS.value = hours(plan, 'standby'); dirty = true; };
  const ledT = toggle({ label: { en: 'LED bulbs in all rooms', id: 'Lampu LED di semua ruangan' }, key: 'led', onChange: flip('led') });
  const plugT = toggle({ label: { en: 'Pull the TV plug when it is off', id: 'Cabut steker TV saat mati' }, key: 'unplug', onChange: flip('unplug') });
  const solarT = toggle({ label: { en: 'Solar panels on the roof', id: 'Panel surya di atap' }, key: 'solar', onChange: flip('solar') });
  const hourBox = make('div', 'seh__hours');
  hourBox.append(hourS.el, why);
  run.append(play.el, timeS.el, hourBox); // under the graph: both sliders move something in it
  ctrlPanel.append(row(reset));
  const switches = make('div', 'seh__switches');
  switches.append(ledT.el, plugT.el, solarT.el);
  const place = () => { // on a phone directly under the sliders, so that the picture can be seen; else in the panel beside or under it
    const home = view.wide ? ctrlPanel : run;
    if (switches.parentNode !== home) home.insertBefore(switches, view.wide ? home.firstChild : null);
  };
  place();

  const lab = labPanel({
    title: { en: 'Lab: watts and kilowatt-hours', id: 'Lab: watt dan kilowatt-jam' },
    filename: 'save-energy-home-data.csv',
    sheetRows: 10,
    graph: false,
    predict: {
      en: 'The water heater and the air conditioner both take 800 W. The fridge takes only 40 W. Which of these three uses the most energy in a day, and which the least? Write your order and your reason.',
      id: 'Pemanas air dan AC sama-sama berdaya 800 W. Kulkas hanya 40 W. Mana dari ketiganya yang memakai energi paling banyak dalam sehari, dan mana yang paling sedikit? Tulis urutanmu dan alasannya.',
    },
    procedure: [
      { en: 'Press “Start again”, then let the whole day pass, from 06:00 to 06:00.', id: 'Tekan “Mulai dari awal”, lalu jalankan satu hari penuh, dari 06.00 sampai 06.00.' },
      { en: 'Tap the water heater and press Record. Do the same for the air conditioner, the fridge and the other four.', id: 'Ketuk pemanas air, lalu tekan Catat. Lakukan hal yang sama untuk AC, kulkas, dan empat yang lain.' },
      { en: 'Go back to the water heater. Change only its hours: 2, 3 and 4 hours a day. Record each time.', id: 'Kembali ke pemanas air. Ubah hanya jamnya: 2, 3, lalu 4 jam per hari. Catat setiap kali.' },
      { en: 'Find two rows with the same power but different energy. What else is different in them?', id: 'Cari dua baris dengan daya yang sama tetapi energinya berbeda. Apa lagi yang berbeda?' },
    ],
    columns: [
      { key: 'thing', label: { en: 'Thing', id: 'Benda' } },
      { key: 'watts', label: { en: 'W', id: 'W' } },
      { key: 'hours', label: { en: 'Hours', id: 'Jam' }, format: (v) => String(v) },
      { key: 'kwh', label: { en: 'kWh', id: 'kWh' }, format: (v) => v.toFixed(2) },
    ],
    conclude: {
      en: 'Budi says: “The thing with the most watts always costs the most.” Is he right? Use at least two rows of your table as proof. Which one thing would you use less in this house, and why?',
      id: 'Budi berkata, “Benda yang wattnya paling besar pasti biayanya paling mahal.” Benarkah itu? Pakai paling sedikit dua baris tabelmu sebagai bukti. Benda mana yang sebaiknya lebih jarang dipakai di rumah ini, dan mengapa?',
    },
    source: () => {
      if (state.T < 24) throw new Error(T('Let the day run to the end first.', 'Jalankan dulu satu hari sampai selesai.'));
      const id = state.chosen, e = energy(plan, id);
      return { thing: nameOf(plan, id), watts: watts(plan, id), hours: hours(plan, id), kwh: e };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let seen = '', label = '', told = 0;
  const animator = loop((dt, t) => {
    now = t;
    const W = main.clientWidth;
    if (W < 20) return;
    if (W !== view.all || left.clientWidth !== view.W) { view = layout(W); place(); dirty = true; }
    if (Math.abs(left.clientHeight - view.H) > 0.5) left.style.height = `${view.H}px`;
    const size = `${cv.width}x${cv.height}.${cv.resizes}`;
    if (size !== seen) { seen = size; dirty = true; }
    if (state.run) { setT(state.T + dt * 2); if (state.T >= 24) state.run = false; }
    const alive = !animator.reduceMotion && ['fan', 'tv', 'ac'].some((id) => isOn(plan, id, state.T));
    if ((!dirty && !alive) || Math.abs(cv.height - view.H) > 1) return;
    draw();
    if (!dirty) return;
    dirty = false;
    numbers();
    const l = state.run ? STOP : state.T >= 24 ? AGAIN : GO;
    if (l !== label) { label = l; play.label = l; }
    if (!state.run || t - told > 4) { told = t; words(); }
  });
  choose('fan');
  animator.start();
  return () => { animator.stop(); cv.canvas.removeEventListener('click', click); cv.canvas.removeEventListener('pointermove', hover); cv.destroy(); };
}
