import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, select, slider, toggle } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { SPOONS, ROOM, MELT, DEPTH, END, SKIN, rod, touch } from './model.js';
// Rendered with Blender for this sim, all with the same camera: 1 unit = 1 cm.
import dryPic from './dry.webp';
import wetPic from './wet.webp';
import clayPic from './clay.webp';
import smallPic from './small.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

// The picture in cm: x from the middle of the dish, v upwards from the middle of the table under it.
const XS = [-8.8, -4.4, 0, 4.4, 8.8];                      // the middle of each spoon
const V0 = -2.5, V1 = 21.1, WIDE = 26;                     // what is shown of the height, and the width of the part with the spoons
const along = (s) => 0.944 + 0.9925 * s;                   // height in the picture of a place s cm from the tip of a spoon
const DRY = { x: -14.5, v: 22.6, w: 43, h: 25.2 }, WET = { x: -13, v: 9.5, w: 26, h: 10.5 }, CLAY = { x: -11, v: 18.5, w: 22, h: 18.5 };
const SURFACE = along(DEPTH);
const STEP = 0.25;                                         // s, of the model
const SPEED = 20, FAST = 4;
const SPOT = 9;                                            // cm from the water: where the finger touches

// Colour of a warm spoon: none at room temperature, then yellow, orange, red.
const HEAT = [[25, 250, 214, 60, 0], [28, 250, 210, 50, 0.4], [35, 250, 200, 30, 0.82], [50, 249, 140, 28, 0.9], [70, 230, 66, 34, 0.92], [90, 184, 18, 30, 0.94], [100, 130, 4, 28, 0.96]];
function heat(temp) {
  const c = Math.max(25, Math.min(100, temp));
  const i = Math.max(1, HEAT.findIndex((h) => h[0] >= c)), a = HEAT[i - 1], b = HEAT[i], f = (c - a[0]) / (b[0] - a[0]);
  return a.slice(1).map((v, k) => v + f * (b[k + 1] - v));
}
const css = ([r, g, b, a]) => `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a.toFixed(3)})`;
const clock = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
const NEVER = `> ${clock(END)}`;
const C = '\u00a0°C';

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  main.appendChild(canvasWrap);
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:2px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm);min-height:4.6em;align-content:start';
  const facts = document.createElement('div');
  facts.style.fontVariantNumeric = 'tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.fontWeight = '600';
  status.append(message, facts);
  main.appendChild(status);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const shape = (w) => (w < 600 ? w / (((V1 - V0) * w) / WIDE + 174) : 1.72);
  const cv = createCanvas(canvasWrap, { aspect: shape });
  cv.canvas.setAttribute('role', 'img');
  cv.canvas.style.cursor = 'pointer';

  // phase: 'dry' (empty dish, new butter), 'pour', 'run', 'done'
  const state = { mode: 'water', phase: 'dry', waterC: 90, cm: 4, roomC: 25, fast: false, still: false, chosen: 1, time: 0, rest: 0, level: 0 };
  let spoons = [], felt = {}, finger = 1, now = 0, dirty = true, resizes = -1, refused = false;
  const chosen = () => SPOONS[state.chosen];
  const lower = (s) => tr(s.name).toLowerCase();

  function fresh() {
    spoons = SPOONS.map((s) => ({ rod: rod(s), fell: null, drop: 0 }));
    Object.assign(state, { phase: 'dry', time: 0, rest: 0, level: 0 });
    dirty = true;
  }
  fresh();

  const pics = {};
  for (const [name, src] of Object.entries({ dry: dryPic, wet: wetPic, clay: clayPic, small: smallPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; if (name === 'clay') prepare(img); dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  let view = null;
  function layout() {
    const W = cv.width, H = cv.height, narrow = W < 600;
    const u = narrow ? W / WIDE : H / (V1 - V0), sceneH = (V1 - V0) * u, sceneW = WIDE * u;
    const panel = narrow ? { x: 8, y: sceneH + 6, w: W - 16, h: H - sceneH - 14 } : { x: sceneW + 6, y: 10, w: W - sceneW - 16, h: H - 20 };
    view = { W, H, u, narrow, sceneW, sceneH, panel, size: narrow ? 10.5 : 12.5 };
  }
  const X = (cm) => (cm + WIDE / 2) * view.u;
  const Y = (v) => (V1 - v) * view.u;
  const placeOf = (cm) => Y(along(DEPTH + cm));

  // ---- The heat, painted on the spoons: colour from the model, light and shade from a picture of the same spoons in white
  const paint = document.createElement('canvas'), shade = document.createElement('canvas');
  function prepare(img) {
    for (const c of [paint, shade]) { c.width = img.width; c.height = img.height; }
    const ctx = shade.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    try {
      const data = ctx.getImageData(0, 0, img.width, img.height), d = data.data;
      for (let i = 0; i < d.length; i += 4) { const dark = Math.max(0, 1 - d[i + 1] / 205); d[i] = 40; d[i + 1] = 8; d[i + 2] = 10; d[i + 3] = Math.round(d[i + 3] * dark * 0.9); }
      ctx.putImageData(data, 0, 0);
    } catch { ctx.clearRect(0, 0, img.width, img.height); } // no shade then
  }
  function gradient(ctx, r, y0, y1) {
    const g = ctx.createLinearGradient(0, y0, 0, y1); // from the tip up to the end of the handle
    for (let k = 0; k <= 34; k++) g.addColorStop(k / 34, css(heat(r.at(k / 2 - DEPTH))));
    return g;
  }
  function drawHeat(ctx) {
    if (pics.clay) {
      const c = paint.getContext('2d'), q = paint.width / CLAY.w, y = (v) => (CLAY.v - v) * q;
      c.globalCompositeOperation = 'source-over';
      c.clearRect(0, 0, paint.width, paint.height);
      spoons.forEach((s, i) => { c.fillStyle = gradient(c, s.rod, y(along(0)), y(along(17))); c.fillRect((XS[i] - 2.1 - CLAY.x) * q, 0, 4.2 * q, paint.height); });
      c.globalCompositeOperation = 'source-atop';
      c.drawImage(shade, 0, 0);
      c.globalCompositeOperation = 'destination-in';
      c.drawImage(pics.clay, 0, 0);
      picture(ctx, paint, CLAY);
      return;
    }
    spoons.forEach((s, i) => { ctx.fillStyle = gradient(ctx, s.rod, Y(along(0)), Y(along(17))); ctx.fill(outline(i)); });
  }
  function outline(i) {
    const { u } = view, p = new Path2D(), x = X(XS[i]);
    p.ellipse(x, Y(along(2.5)), 1.66 * u, 2.5 * u, 0, 0, 2 * Math.PI);
    p.roundRect(x - 0.52 * u, Y(along(17)), 1.04 * u, 12.6 * u, 0.5 * u);
    return p;
  }

  // ---- The picture
  function picture(ctx, img, at) { ctx.drawImage(img, X(at.x), Y(at.v), at.w * view.u, at.h * view.u); }
  function scene(ctx) {
    const { W, u, sceneH } = view;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, sceneH); ctx.clip();
    if (pics.dry) picture(ctx, pics.dry, DRY);
    else { // plain shapes
      ctx.fillStyle = '#33505a'; ctx.fillRect(0, 0, W, sceneH);
      ctx.fillStyle = '#6f4a30'; ctx.fillRect(0, Y(1.6), W, sceneH);
      SPOONS.forEach((s, i) => { ctx.fillStyle = s.color; ctx.fill(outline(i)); });
      ctx.strokeStyle = '#d5e6e6'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(X(-12.2), Y(7), 24.4 * u, 7.6 * u, [4, 4, 16, 16]); ctx.stroke();
    }
    if (state.level > 0) {
      const top = Y(-0.6 + state.level * (SURFACE + 0.9));
      ctx.save();
      ctx.beginPath(); ctx.rect(X(-12.1), top, 24.2 * u, sceneH); ctx.clip();
      if (pics.wet) picture(ctx, pics.wet, WET);
      else { ctx.fillStyle = 'rgba(120,190,215,0.4)'; ctx.beginPath(); ctx.roundRect(X(-11.9), Y(SURFACE), 23.8 * u, (SURFACE + 0.4) * u, [0, 0, 14, 14]); ctx.fill(); }
      ctx.restore();
      if (state.level < 1) { ctx.fillStyle = 'rgba(215,240,250,0.55)'; ctx.fillRect(X(-11.7), top, 23.4 * u, 2); } else { // the surface, seen a little from above
        ctx.beginPath(); ctx.roundRect(X(-11.75), Y(SURFACE + 0.1), 23.5 * u, 1.15 * u, [0.35 * u, 0.35 * u, 0.6 * u, 0.6 * u]);
        ctx.fillStyle = 'rgba(205,238,250,0.16)'; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(225,246,255,0.32)'; ctx.stroke();
      }
    }
    ctx.restore();
  }

  /** The water in front of the spoons: a little blue over them, so that one sees that they stand in water. */
  function tint(ctx) {
    if (!state.level) return;
    const { u } = view, low = Y(-0.05), y = low - state.level * (low - Y(SURFACE));
    ctx.fillStyle = 'rgba(120,200,235,0.13)';
    ctx.beginPath(); ctx.roundRect(X(-11.75), y, 23.5 * u, low - y, [0.35 * u, 0.35 * u, 0.9 * u, 0.9 * u]); ctx.fill();
  }

  function steam(ctx) {
    if (state.level < 1 || state.waterC < 50) return;
    const { u } = view, strong = (state.waterC - 40) / 60, t = now;
    for (let k = 0; k < 12; k++) {
      const life = (t * 0.13 + k * 0.377) % 1, r = (0.7 + 1.5 * life) * u, x = X(-10.6 + ((k * 4.4 + 1.1) % 21.6) + Math.sin(t * 0.7 + k * 2) * 0.5 * life), y = Y(SURFACE + 0.4 + life * 6.5);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r), a = 0.15 * strong * Math.sin(Math.PI * life);
      g.addColorStop(0, `rgba(240,248,250,${a.toFixed(3)})`); g.addColorStop(1, 'rgba(240,248,250,0)');
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
  }

  /** The dashed line that shows how high the water will stand. */
  function mark(ctx) {
    if (state.level > 0) return;
    ctx.save();
    ctx.setLineDash([5, 5]); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(150,215,240,0.9)';
    ctx.beginPath(); ctx.moveTo(X(-11.7), Y(SURFACE)); ctx.lineTo(X(11.7), Y(SURFACE)); ctx.stroke();
    ctx.restore();
  }

  const SPRITES = { bead: 0, butter: 1, finger: 2 };
  function sprite(ctx, name, x, y, sx = 1, sy = 1) {
    const { u } = view, img = pics.small;
    if (!img) return false;
    const q = img.height / 8.5, w = name === 'finger' ? 2.6 : 2, h = name === 'finger' ? 8.5 : 2, from = 2.05 * SPRITES[name] * q;
    ctx.drawImage(img, from, 0, w * q, h * q, x - (w / 2) * u * sx, y - (name === 'finger' ? 8.2 : 1) * u * sy, w * u * sx, h * u * sy);
    return true;
  }
  function beads(ctx) {
    const { u } = view, y = placeOf(state.cm);
    spoons.forEach((s, i) => {
      const x = X(XS[i]), soft = s.fell == null ? Math.max(0, Math.min(1, (s.rod.at(state.cm) - 28) / (MELT - 28))) : 1;
      if (s.fell == null) {
        if (!sprite(ctx, 'butter', x, y + 0.18 * soft * u, 1.15 + 0.1 * soft, 1.2 + 0.2 * soft)) { ctx.fillStyle = '#f3cf5b'; ctx.beginPath(); ctx.ellipse(x, y, 0.85 * u, 0.82 * u, 0, 0, 7); ctx.fill(); }
      } else { // melted butter runs down the handle
        const long = (0.6 + 2.2 * Math.min(1, s.drop * 1.5)) * u, g = ctx.createLinearGradient(x - 0.4 * u, 0, x + 0.4 * u, 0);
        g.addColorStop(0, 'rgba(214,150,30,0.75)'); g.addColorStop(0.35, 'rgba(255,238,150,0.9)'); g.addColorStop(1, 'rgba(226,166,40,0.8)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x - 0.44 * u, y - 0.35 * u); ctx.quadraticCurveTo(x, y - 0.65 * u, x + 0.44 * u, y - 0.35 * u);
        ctx.bezierCurveTo(x + 0.46 * u, y + 0.5 * long, x + 0.16 * u, y + 0.6 * long, x + 0.2 * u, y + long);
        ctx.quadraticCurveTo(x, y + long + 0.4 * u, x - 0.16 * u, y + long);
        ctx.bezierCurveTo(x - 0.1 * u, y + 0.5 * long, x - 0.46 * u, y + 0.5 * long, x - 0.44 * u, y - 0.35 * u);
        ctx.fill();
      }
      const at = beadAt(s, x, y + 0.18 * soft * u);
      if (!sprite(ctx, 'bead', at.x, at.y)) { ctx.fillStyle = '#c81e2b'; ctx.beginPath(); ctx.arc(at.x, at.y, 0.55 * u, 0, 7); ctx.fill(); }
    });
  }
  /** The bead: on the butter, falling into the water (faster and faster), then sinking beside the spoon to the bottom of the dish. */
  function beadAt(s, x, y) {
    if (s.fell == null) return { x, y };
    const water = Y(SURFACE - 0.6), floor = Y(1.2), fall = Math.min(1, s.drop / 0.5), sink = Math.max(0, (s.drop - 0.5) / 0.5);
    return sink > 0 ? { x: x + 2.2 * view.u * Math.sin((sink * Math.PI) / 2), y: water + (floor - water) * sink } : { x, y: y + (water - y) * fall * fall };
  }

  function write(ctx, text, x, y, { size = view.size, bold = false, color = '#fff', align = 'center' } = {}) {
    ctx.font = `${bold ? 700 : 500} ${size}px ${FONT}`; ctx.fillStyle = color; ctx.textAlign = align;
    ctx.fillText(text, x, y);
  }
  function tag(ctx, text, x, y, back = 'rgba(8,22,28,0.82)', color = '#fff') {
    ctx.font = `700 ${view.size}px ${FONT}`;
    const w = ctx.measureText(text).width + 6, h = view.size + 6;
    ctx.fillStyle = back;
    ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, 4); ctx.fill();
    write(ctx, text, x + 3, y + view.size * 0.36, { bold: true, align: 'left', color });
  }
  function ruler(ctx) {
    const { u, narrow } = view, x0 = X(-12.75), x1 = X(-11.15), top = placeOf(12.6), low = placeOf(-0.4);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(x0 + 2, top + 3, x1 - x0, low - top, 3); ctx.fill();
    ctx.fillStyle = '#f4e7c3'; ctx.beginPath(); ctx.roundRect(x0, top, x1 - x0, low - top, 3); ctx.fill();
    ctx.strokeStyle = '#3f3420';
    for (let cm = 0; cm <= 12; cm++) {
      const y = placeOf(cm);
      ctx.lineWidth = cm % 2 ? 0.8 : 1.3;
      ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x1 - (cm % 2 ? 0.25 : 0.4) * u, y); ctx.stroke();
      if (cm % 2 === 0) write(ctx, String(cm), x1 - 0.5 * u, y + (narrow ? 3.7 : 4.2), { size: narrow ? 10 : 11.5, bold: true, color: '#33291a', align: 'right' });
    }
    write(ctx, 'cm', (x0 + x1) / 2, low + (narrow ? 11 : 13), { size: narrow ? 10 : 11.5, bold: true, color: '#f4e7c3' });
    ctx.save();
    ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(255,240,190,0.95)';
    ctx.beginPath(); ctx.moveTo(x1, placeOf(state.cm)); ctx.lineTo(X(XS[0] - 0.8), placeOf(state.cm)); ctx.stroke();
    ctx.restore();
  }

  function top(ctx) { // clock, water and room, and the colours
    const { narrow, sceneW, size } = view, h = narrow ? 27 : 34, big = narrow ? 18 : 24;
    if (state.mode === 'touch') {
      tag(ctx, T(`Room and spoons: ${num(state.roomC)}${C}`, `Ruangan dan sendok: ${num(state.roomC)}${C}`), 8, 20);
      return;
    }
    ctx.font = `700 ${big}px ui-monospace, Menlo, Consolas, monospace`;
    const w = ctx.measureText('00:00').width + 12;
    ctx.fillStyle = '#e6ebe4'; ctx.beginPath(); ctx.roundRect(8, 8, w, h, 5); ctx.fill();
    ctx.strokeStyle = '#8b958c'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#15211c'; ctx.textAlign = 'center'; ctx.fillText(clock(state.time), 8 + w / 2, 8 + h / 2 + big * 0.35);
    write(ctx, T(`water ${state.waterC}${C}`, `air ${state.waterC}${C}`), 16 + w, 8 + h / 2 - 3, { align: 'left', bold: true, color: '#bfe6f7' });
    write(ctx, T(`room ${ROOM}${C}`, `ruangan ${ROOM}${C}`), 16 + w, 8 + h / 2 + size - 1, { align: 'left', color: '#e5ece9' });
    const bw = narrow ? 132 : Math.min(200, sceneW - 274), x0 = sceneW - bw - (narrow ? 16 : 24), g = ctx.createLinearGradient(x0, 0, x0 + bw, 0);
    for (let k = 0; k <= 15; k++) g.addColorStop(k / 15, css(heat(25 + 5 * k)));
    ctx.fillStyle = '#9aa6a8'; ctx.beginPath(); ctx.roundRect(x0, 9, bw, 10, 5); ctx.fill();
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, 9, bw, 10, 5); ctx.fill();
    for (const c of [25, 50, 75, 100]) write(ctx, c === 100 ? `100${C}` : String(c), x0 + ((c - 25) / 75) * bw - (c === 100 ? 8 : 0), 22 + size, { color: '#f1f5f4' });
  }

  function names(ctx) {
    const y = Y(-1.62);
    SPOONS.forEach((s, i) => {
      const text = tr(s.name), x = X(XS[i]), on = i === state.chosen;
      ctx.font = `700 ${view.size}px ${FONT}`;
      const wide = ctx.measureText(text).width, w = wide + Math.max(6, Math.min(14, 4 * view.u - wide)), h = view.size + (view.narrow ? 6 : 9);
      ctx.fillStyle = on ? '#fff4c7' : 'rgba(20,14,8,0.62)';
      ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 5); ctx.fill();
      if (on) { ctx.lineWidth = 1.5; ctx.strokeStyle = '#1c1917'; ctx.stroke(); }
      write(ctx, text, x, y + view.size * 0.36, { bold: true, color: on ? '#1c1917' : '#fff' });
    });
  }

  function card(ctx, p, title, small) {
    ctx.fillStyle = 'rgba(7,20,26,0.9)'; ctx.strokeStyle = 'rgba(190,220,228,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 8); ctx.fill(); ctx.stroke();
    const size = view.narrow ? 12 : 14;
    write(ctx, title, p.x + 10, p.y + size + 6, { size, bold: true, align: 'left' });
    write(ctx, small, p.x + 10, p.y + size + (view.narrow ? 19 : 23), { size: view.narrow ? 10.5 : 11.5, color: '#b9cdd4', align: 'left' });
  }

  /** Particles in the chosen spoon. Beside the picture they stand at the same height as in the spoon; on a phone the strip lies on its side. */
  function particles(ctx) {
    const { panel: p, u, narrow } = view, r = spoons[state.chosen].rod, lines = narrow ? 4 : 6;
    card(ctx, p, T(`Inside the ${lower(chosen())} spoon`, `Di dalam sendok ${lower(chosen())}`), T('hugely enlarged, jiggling exaggerated', 'diperbesar, getaran dilebihkan'));
    const long = narrow ? (p.w - 24) / 17 : 0.9925 * u, gap = narrow ? 18 : 0.92 * u, wide = lines * gap;
    const a0 = narrow ? p.x + 12 : Y(along(0)), b0 = narrow ? p.y + p.h - wide - 28 : p.x + p.w - wide - 50;
    const at = (s, b) => (narrow ? [a0 + s * long, b0 + b] : [b0 + b, a0 - s * long]);
    const strip = narrow ? [a0, b0, 17 * long, wide] : [b0, a0 - 17 * long, wide, 17 * long];
    ctx.save();
    ctx.beginPath(); ctx.roundRect(...strip, 10); ctx.fillStyle = 'rgba(226,236,240,0.12)'; ctx.fill(); ctx.strokeStyle = chosen().color; ctx.lineWidth = 2; ctx.stroke(); ctx.clip();
    if (state.level === 1) { ctx.fillStyle = 'rgba(90,180,220,0.22)'; if (narrow) ctx.fillRect(a0, b0, DEPTH * long, wide); else ctx.fillRect(b0, a0 - DEPTH * long, wide, DEPTH * long); }
    const count = Math.round((17 * long) / gap), step = 17 / count;
    for (let i = 0; i < count; i++) for (let j = 0; j < lines; j++) {
      const s = (i + 0.5) * step, temp = r.at(s - DEPTH), c = heat(temp), k = i * lines + j, far = gap * (0.035 + 0.2 * Math.max(0, (temp - 25) / 75));
      const [x, y] = at(s, (j + 0.5) * gap), t = anim.reduceMotion ? k : now;
      const dx = far * Math.sin(t * (15 + (k % 5)) + k * 2.4), dy = far * Math.sin(t * (17 - (k % 4)) + k * 1.7);
      ctx.beginPath(); ctx.arc(x + dx, y + dy, gap * 0.27, 0, 2 * Math.PI);
      ctx.fillStyle = '#aebcc2'; ctx.fill(); ctx.fillStyle = css(c); ctx.fill();
      ctx.lineWidth = 0.8; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.stroke();
    }
    ctx.restore();
    const size = narrow ? 10.5 : 12, spot = DEPTH + state.cm;
    let far = DEPTH; // the heat has come as far as the spoon is at least 1 degree warmer than the room
    while (far < 16.6 && r.at(far - DEPTH) >= ROOM + 1) far += 0.1;
    const flows = state.level === 1 && far > DEPTH;
    ctx.fillStyle = ctx.strokeStyle = '#ff8a5c';
    if (narrow) {
      if (flows) {
        const y = b0 + wide + 13, from = a0 + 44, to = Math.max(from + 24, a0 + far * long);
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(from, y); ctx.lineTo(to - 10, y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(to - 11, y - 7); ctx.lineTo(to, y); ctx.lineTo(to - 11, y + 7); ctx.fill();
        write(ctx, T('heat', 'panas'), a0 + 2, y + 4, { size, bold: true, color: '#ffb595', align: 'left' });
      }
      write(ctx, T('in the water', 'di dalam air'), a0 + 2, b0 - 5, { size, bold: true, color: '#bfe6f7', align: 'left' });
      const x = a0 + spot * long;
      write(ctx, T('at the bead', 'di manik'), Math.min(x, p.x + p.w - 40), b0 - 5, { size, bold: true, color: '#ffe9a3' });
      ctx.strokeStyle = '#ffe9a3'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, b0 - 3); ctx.lineTo(x, b0 + wide); ctx.stroke();
    } else {
      const y = a0 - spot * long, w = a0 - DEPTH * long;
      write(ctx, T('at the bead', 'di manik'), b0 - 12, y + 4, { size, bold: true, color: '#ffe9a3', align: 'right' });
      ctx.strokeStyle = '#ffe9a3'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(b0 - 8, y); ctx.lineTo(b0 + wide, y); ctx.stroke();
      write(ctx, T('in the', 'di dalam'), b0 - 12, w + 2.4 * u, { size, bold: true, color: '#bfe6f7', align: 'right' });
      write(ctx, T('water', 'air'), b0 - 12, w + 2.4 * u + size + 3, { size, bold: true, color: '#bfe6f7', align: 'right' });
      ctx.strokeStyle = '#8fd0ea'; ctx.beginPath(); ctx.moveTo(b0 - 8, w); ctx.lineTo(b0 + wide, w); ctx.stroke();
      if (flows) {
        const x = b0 + wide + 22, from = a0 - 1.6 * long, to = Math.min(from - 24, a0 - far * long);
        ctx.strokeStyle = '#ff8a5c'; ctx.fillStyle = '#ff8a5c'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(x, from); ctx.lineTo(x, to + 12); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - 10, to + 13); ctx.lineTo(x, to); ctx.lineTo(x + 10, to + 13); ctx.fill();
        write(ctx, T('heat', 'panas'), x + 2, from + size + 4, { size, bold: true, color: '#ffb595' });
      }
    }
  }

  /** What a finger feels: the temperature of the skin where it touches each spoon. */
  function skin(ctx) {
    const { panel: p, narrow } = view;
    card(ctx, p, T('The skin of your finger', 'Kulit jarimu'), T('its temperature while it touches', 'suhunya saat menyentuh sendok'));
    const x0 = p.x + (narrow ? 72 : 84), x1 = p.x + p.w - 16, y0 = p.y + (narrow ? 52 : 78), y1 = p.y + p.h - (narrow ? 18 : 44);
    const at = (c) => x0 + ((c - 15) / 30) * (x1 - x0), size = narrow ? 10.5 : 12, lane = (y1 - y0) / 5;
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(190,220,228,0.25)';
    for (let c = 15; c <= 45; c += 5) { ctx.beginPath(); ctx.moveTo(at(c), y0); ctx.lineTo(at(c), y1); ctx.stroke(); if (c % 10 === 5) write(ctx, c === 45 ? `45${C}` : String(c), Math.min(at(c), x1 - 4), y1 + size + 3, { size, color: '#b9cdd4' }); }
    ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.strokeStyle = '#ffcfb0'; ctx.beginPath(); ctx.moveTo(at(SKIN), y0 - 3); ctx.lineTo(at(SKIN), y1); ctx.stroke(); ctx.setLineDash([]);
    write(ctx, T(`before: ${SKIN}${C}`, `sebelumnya: ${SKIN}${C}`), at(SKIN), y0 - 7, { size, bold: true, color: '#ffcfb0' });
    SPOONS.forEach((s, i) => {
      const y = y0 + (i + 0.5) * lane, f = felt[s.id];
      write(ctx, tr(s.name), x0 - 6, y + 4, { size: narrow ? 10.5 : 12, bold: i === state.chosen, align: 'right', color: i === state.chosen ? '#fff4c7' : '#e5ece9' });
      if (!f) { write(ctx, '?', at(SKIN) - 14, y + 4, { size: size + 1, bold: true, color: '#8ea6ae' }); return; }
      const c = SKIN + (touch(s, state.roomC) - SKIN) * f, x = at(c), text = `${num(c, 1)}${C}`;
      ctx.strokeStyle = 'rgba(255,207,176,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(at(SKIN), y); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = '#ff9d6b'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.strokeStyle = '#3b1708'; ctx.lineWidth = 1; ctx.stroke();
      const up = c > SKIN + 0.05; // the number stands on the free side of the line for 33 °C, never on a name or beyond the edge
      write(ctx, text, at(SKIN) + (up ? -9 : 9), y + 4, { size, bold: true, align: up ? 'right' : 'left' });
    });
  }

  function draw() {
    const ctx = cv.ctx;
    layout();
    ctx.clearRect(0, 0, view.W, view.H);
    if (view.narrow) { ctx.fillStyle = '#0b1f27'; ctx.fillRect(0, 0, view.W, view.H); }
    scene(ctx);
    const touching = state.mode === 'touch';
    if (!touching) { drawHeat(ctx); tint(ctx); mark(ctx); steam(ctx); beads(ctx); ruler(ctx); }
    names(ctx);
    const tagX = touching ? 0.75 : 0.95;
    spoons.forEach((s, i) => tag(ctx, `${num(Math.round(touching ? state.roomC : s.rod.at(state.cm)))}${C}`, X(XS[i] + tagX), placeOf(touching ? 4 : state.cm)));
    if (touching) {
      const x = X(XS[state.chosen]), y = placeOf(SPOT) - (1 - finger) * 1.6 * view.u;
      if (!sprite(ctx, 'finger', x, y)) { ctx.fillStyle = '#b97f5c'; ctx.beginPath(); ctx.roundRect(x - 0.8 * view.u, -20, 1.6 * view.u, y + 20, 0.8 * view.u); ctx.fill(); }
    }
    top(ctx);
    if (touching) skin(ctx); else particles(ctx);
    ctx.textAlign = 'left';
  }

  // ---- Texts
  const list = (items) => items.map((i) => tr(SPOONS[i].name)).join(', ');
  /** Something has changed: a “Wait.” beside the Record button is over. */
  function settle() {
    if (!refused) return;
    refused = false;
    lab.el.dispatchEvent(new CustomEvent('lab:said', { bubbles: true, detail: '' }));
  }
  function say() {
    const off = spoons.map((s, i) => [s.fell, i]).filter(([f]) => f != null).sort((a, b) => a[0] - b[0]), on = spoons.map((s, i) => i).filter((i) => spoons[i].fell == null);
    let text = '', more = '', see = '';
    if (state.mode === 'touch') {
      const s = chosen(), c = touch(s, state.roomC), d = c - SKIN, n = tr(s.name);
      const feel = d < -5 ? T('It feels cold.', 'Rasanya dingin.') : d < -0.5 ? T('It feels a little cool.', 'Rasanya agak sejuk.') : d <= 0.5 ? T('It feels neither cold nor warm.', 'Rasanya tidak dingin dan tidak hangat.') : d <= 5 ? T('It feels a little warm.', 'Rasanya agak hangat.') : T('It feels hot.', 'Rasanya panas.');
      const from = `${SKIN}${C}`, to = `${num(c, 1)}${C}`;
      text = `${n}: ${Math.abs(d) < 0.05 ? T('the skin keeps its temperature.', 'suhu kulit tidak berubah.') : d < 0 ? T(`the skin cools from ${from} to ${to}.`, `suhu kulit turun dari ${from} menjadi ${to}.`) : T(`the skin warms from ${from} to ${to}.`, `suhu kulit naik dari ${from} menjadi ${to}.`)} ${feel}`;
      more = T('Tap another spoon to touch it. The label on each spoon shows its own temperature.', 'Ketuk sendok lain untuk menyentuhnya. Label pada tiap sendok menunjukkan suhu sendok itu.');
      see = T(`Five spoons in an empty glass dish, all at ${state.roomC} °C. A finger touches one of them. ${text}`, `Lima sendok di wadah kaca kosong, semuanya bersuhu ${state.roomC} °C. Satu jari menyentuh salah satunya. ${text}`);
    } else {
      if (state.phase === 'dry') text = T('A bead sticks to each spoon with butter. Pour in the hot water when you have written your prediction.', 'Di tiap sendok menempel satu manik dengan mentega. Tuang air panas setelah kamu menulis prediksimu.');
      else if (state.phase === 'done') text = `${T('10 minutes are over.', '10 menit sudah lewat.')} ${on.length ? `${T('Still on the spoon:', 'Masih menempel:')} ${list(on)}.` : T('All beads have fallen.', 'Semua manik sudah jatuh.')}`;
      else if (state.still) text = T('Paused.', 'Dijeda.');
      else text = T(`The clock runs ${SPEED * (state.fast ? FAST : 1)} times as fast as a real one.`, `Jam di sini berjalan ${SPEED * (state.fast ? FAST : 1)} kali lebih cepat daripada jam sungguhan.`);
      more = off.length ? `${T('Bead fell after (min:s):', 'Manik jatuh setelah (menit:detik):')} ${off.map(([f, i]) => `${tr(SPOONS[i].name)}\u00a0${clock(f)}`).join(' · ')}` : state.phase === 'dry' ? '' : T('No bead has fallen yet.', 'Belum ada manik yang jatuh.');
      see = `${T(`Five spoons in a glass dish: ${list([0, 1, 2, 3, 4])}. The beads stick ${state.cm} cm above the water.`, `Lima sendok di wadah kaca: ${list([0, 1, 2, 3, 4])}. Manik menempel ${state.cm} cm di atas air.`)} ${state.phase === 'dry' ? T('The dish is still empty.', 'Wadahnya masih kosong.') : `${T(`Water: ${state.waterC} °C.`, `Air: ${state.waterC} °C.`)} ${more}`}`;
    }
    if (message.textContent !== text) message.textContent = text;
    if (facts.textContent !== more) facts.textContent = more;
    if (cv.canvas.getAttribute('aria-label') !== see) cv.canvas.setAttribute('aria-label', see);
    pourB.el.textContent = state.phase === 'dry' ? T('Pour in the hot water', 'Tuang air panas') : T('Start again', 'Ulangi dari awal');
    stillB.el.textContent = state.still ? T('Continue', 'Lanjutkan') : T('Pause', 'Jeda');
    stillB.el.disabled = anim.reduceMotion && !['pour', 'run'].includes(state.phase);
    dirty = true;
  }

  function choose(i) {
    state.chosen = i; spoonS.value = SPOONS[i].id;
    if (state.mode === 'touch') { for (const id in felt) felt[id] = 1; finger = anim.reduceMotion ? 1 : 0; felt[SPOONS[i].id] = anim.reduceMotion ? 1 : 0.001; }
    settle();
    say();
  }
  function renew() { fresh(); state.still = false; settle(); say(); }

  // ---- Controls
  const waterS = slider({ label: { en: 'Temperature of the water', id: 'Suhu air' }, key: 'water-c', min: 40, max: 100, step: 10, value: state.waterC, format: (v) => `${v}${C}`, onInput: (v) => { if (v === state.waterC) return; state.waterC = v; renew(); } });
  const heightS = slider({ label: { en: 'Bead above the water', id: 'Tinggi manik di atas air' }, key: 'butter-cm', min: 2, max: 8, step: 1, value: state.cm, format: (v) => `${v}\u00a0cm`, onInput: (v) => { if (v === state.cm) return; state.cm = v; renew(); } });
  const roomS = slider({ label: { en: 'Temperature of the room and the spoons', id: 'Suhu ruangan dan sendok' }, key: 'room-c', min: 15, max: 45, step: 1, value: state.roomC, format: (v) => `${v}${C}`, onInput: (v) => { if (v === state.roomC) return; state.roomC = v; felt = { [chosen().id]: 1 }; say(); } });
  const pourB = button({ label: { en: 'Pour in the hot water', id: 'Tuang air panas' }, primary: true, onClick: () => { if (state.phase === 'dry') { state.phase = 'pour'; state.still = false; if (anim.reduceMotion) { state.level = 1; state.phase = 'run'; } settle(); say(); } else renew(); } });
  const stillB = button({ label: { en: 'Pause', id: 'Jeda' }, onClick: () => { state.still = !state.still; say(); } });
  const fastT = toggle({ label: { en: `Fast (×${FAST})`, id: `Cepat (×${FAST})` }, key: 'fast', value: false, onChange: (v) => { state.fast = v; say(); } });
  const spoonS = select({ label: { en: 'Choose a spoon (or tap it)', id: 'Pilih sendok (atau ketuk)' }, key: 'spoon', value: SPOONS[state.chosen].id, options: SPOONS.map((s) => ({ value: s.id, label: s.name })), onChange: (v) => choose(SPOONS.findIndex((s) => s.id === v)) });
  const modeS = select({
    label: { en: 'Experiment', id: 'Percobaan' }, key: 'experiment', value: 'water',
    options: [{ value: 'water', label: { en: 'Spoons in hot water', id: 'Sendok di air panas' } }, { value: 'touch', label: { en: 'Touch the spoons in the room', id: 'Sentuh sendok di ruangan' } }],
    onChange: (v) => { if (v === state.mode) return; state.mode = v; felt = {}; show(); fresh(); state.still = false; choose(state.chosen); },
  });
  const buttons = row(pourB, stillB, fastT);
  function show() {
    const touching = state.mode === 'touch';
    for (const el of [waterS.el, heightS.el, buttons]) el.style.display = touching ? 'none' : '';
    roomS.el.style.display = touching ? '' : 'none';
    note.textContent = touching
      ? T('Simplified: the skin is at 33 °C, and we look at the first moment of the touch.', 'Disederhanakan: suhu kulit 33 °C, dan kita melihat saat pertama menyentuh.')
      : T('Hot water burns the skin. Try this with real water only together with an adult. Simplified: all spoons have the same size, and the water keeps its temperature.', 'Air panas melukai kulit. Lakukan dengan air sungguhan hanya bersama orang dewasa. Disederhanakan: semua sendok sama ukurannya, dan suhu air tetap.');
  }
  const note = document.createElement('p');
  note.style.cssText = 'margin:0;color:var(--color-muted);font-size:var(--type-xs);line-height:1.45';
  ctrlPanel.append(waterS.el, heightS.el, roomS.el, buttons, spoonS.el, modeS.el, note);

  const lab = labPanel({
    title: { en: 'Which spoon carries heat best?', id: 'Sendok mana yang paling baik menghantarkan panas?' },
    filename: 'hot-spoon-conduction-data.csv',
    graph: false,
    sheetRows: 9,
    columns: [
      { key: 'material', label: { en: 'Spoon', id: 'Sendok' } },
      { key: 'waterC', label: { en: 'Water', id: 'Air' }, format: (v) => `${v}${C}` },
      { key: 'cm', label: { en: 'Bead', id: 'Manik' }, format: (v) => `${v}\u00a0cm` },
      { key: 'time', label: { en: 'Time', id: 'Waktu' }, format: (v) => (typeof v === 'number' ? clock(v) : v) },
    ],
    predict: {
      en: 'Five spoons (wood, steel, plastic, aluminium, ceramic) stand in the same hot water. A bead is stuck to each one with butter. In which order will the beads fall? Will some stay on?',
      id: 'Lima sendok (kayu, baja, plastik, aluminium, keramik) berdiri di air panas yang sama. Di tiap sendok menempel satu manik dengan mentega. Bagaimana urutan jatuhnya manik? Adakah yang tetap menempel?',
    },
    procedure: [
      { en: 'Set the water to 90\u00a0°C and the beads to 4\u00a0cm. Press “Pour in the hot water”.', id: 'Atur suhu air 90\u00a0°C dan tinggi manik 4\u00a0cm. Tekan “Tuang air panas”.' },
      { en: `Wait until the clock shows 10:00. (“Fast” helps.) Then tap each spoon and press Record: 5 rows. The time is in minutes:seconds; “${NEVER}” means that the bead was still on after 10 minutes.`, id: `Tunggu sampai jam menunjukkan 10:00. (“Cepat” membantu.) Lalu ketuk tiap sendok dan tekan Catat: 5 baris. Waktunya dalam menit:detik; “${NEVER}” berarti manik masih menempel setelah 10 menit.` },
      { en: 'Now tap the steel spoon and test only this one. Change only the height: 2, 3, 5 and 6\u00a0cm. Each time pour, wait until its bead falls, and record: 4 rows.', id: 'Sekarang ketuk sendok baja dan uji sendok ini saja. Ubah tingginya saja: 2, 3, 5, dan 6\u00a0cm. Setiap kali: tuang air, tunggu sampai maniknya jatuh, lalu catat: 4 baris.' },
    ],
    conclude: {
      en: 'Which materials carry heat well, and which carry it badly? How does the height change the time for steel? Give numbers from your table.',
      id: 'Bahan mana yang menghantarkan panas dengan baik, dan mana yang buruk? Bagaimana tinggi manik mengubah waktunya pada baja? Sebutkan angka dari tabelmu.',
    },
    source: () => {
      refused = true; // until it is known better
      const s = spoons[state.chosen], n = lower(chosen());
      if (state.mode === 'touch') throw new Error(T('Choose the experiment “Spoons in hot water”.', 'Pilih percobaan “Sendok di air panas”.'));
      if (state.phase === 'dry' || state.phase === 'pour') throw new Error(T('First pour in the hot water.', 'Tuang air panas dulu.'));
      if (s.fell == null && state.phase !== 'done') throw new Error(T(`The ${n} spoon still has its bead. Wait.`, `Manik di ${n} masih menempel. Tunggu.`));
      refused = false;
      return { material: tr(chosen().name), waterC: state.waterC, cm: state.cm, time: s.fell == null ? NEVER : clock(s.fell) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // Tap a spoon. A click does not come after a finger that scrolled.
  const tap = (e) => {
    const at = cv.at(e), x = at.x / view.u - WIDE / 2, i = XS.findIndex((c) => Math.abs(c - x) < 2.2);
    if (at.y < view.sceneH && i >= 0) choose(i);
  };
  cv.canvas.addEventListener('click', tap);

  function advance(dt) {
    if (state.phase === 'pour') {
      state.level = Math.min(1, state.level + dt / 0.9);
      if (state.level === 1) { state.phase = 'run'; say(); }
    } else if (state.phase === 'run') {
      state.rest += dt * SPEED * (state.fast ? FAST : 1);
      let news = false;
      while (state.rest >= STEP && state.phase === 'run') {
        state.rest -= STEP; state.time += STEP;
        for (const s of spoons) {
          s.rod.step(STEP, state.waterC);
          if (s.fell == null && s.rod.at(state.cm) >= MELT) { s.fell = state.time; if (anim.reduceMotion) s.drop = 1; news = true; }
        }
        if (state.time >= END) { state.time = END; state.phase = 'done'; news = true; }
      }
      if (news) { if (state.phase === 'done' || spoons[state.chosen].fell != null) settle(); say(); }
      dirty = true;
    }
    for (const s of spoons) if (s.fell != null && s.drop < 1) { s.drop = Math.min(1, s.drop + dt / 0.9); dirty = true; }
  }

  const anim = loop((dt) => {
    if (state.mode === 'touch') {
      if (finger < 1) { finger = Math.min(1, finger + dt / 0.25); dirty = true; }
      const id = chosen().id;
      if (finger === 1 && felt[id] < 1) { felt[id] = Math.min(1, felt[id] + (1 - felt[id]) * dt * 5 + 0.002); dirty = true; }
    } else if (!state.still) {
      now += dt;
      advance(dt);
      if (!anim.reduceMotion) dirty = true;
    }
    if (cv.resizes !== resizes) {
      resizes = cv.resizes; dirty = true;
      if (cv.width < 600) modeS.el.after(note); else status.append(note); // on a phone the sliders stay close to the picture
    }
    if (dirty && cv.width > 10) { dirty = false; draw(); }
  });
  show();
  say();
  anim.start();
  return () => { anim.stop(); cv.canvas.removeEventListener('click', tap); cv.destroy(); };
}
