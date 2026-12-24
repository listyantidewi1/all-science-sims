import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import * as M from './model.js';
import { MOONS } from './calendar.js';
import { loadPictures, globePainter, moonPainter, eclipsedLight, makeSun, makeCorona } from './paint.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const TAU = Math.PI * 2, NBSP = ' ';
const NEAR = 357000, FAR = 407000, HIGH = 36000, HOURS = 3;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const STARS = Array.from({ length: 90 }, (_, i) => [((i * 97 + 13) % 211) / 211, ((i * 53 + 7) % 157) / 157, 0.45 + (i % 4) * 0.22]);
const GRAIN = Array.from({ length: 997 }, () => (Math.random() - 0.5) * 3);
const UMBRA = '#fda4af', PENUMBRA = '#93c5fd', YOU = '#fdba74';
const ANY_DAY = M.sunOn('2026-03-20T04:40'); // when no date is chosen: a day in March, noon in Kalimantan

const sideOf = (i) => (i % 2 ? 'new' : 'full'); // new and full Moon take turns in the calendar
const yearOf = (i) => Number(MOONS[i][0].slice(0, 4));
/** On which way the Moon crosses: +1 when it climbs, -1 when it sinks. */
const rising = (i) => Math.sign((MOONS[i + 2] ?? MOONS[i])[1] - (MOONS[i - 2] ?? MOONS[i])[1]);
const day = (iso, long) => new Date(`${iso}Z`).toLocaleDateString(getLocale() === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: long ? 'long' : 'short', ...(long ? { year: 'numeric' } : {}), timeZone: 'UTC' });
const km = (v) => `${num(Math.round(v / 100) * 100)}${NBSP}km`;

const KIND = {
  new: {
    total: ['Total solar eclipse', 'Gerhana matahari total'], ring: ['Ring-shaped (annular) solar eclipse', 'Gerhana matahari cincin'],
    partial: ['Partial solar eclipse', 'Gerhana matahari sebagian'], none: ['No eclipse', 'Tidak ada gerhana'],
  },
  full: {
    total: ['Total lunar eclipse', 'Gerhana bulan total'], partial: ['Partial lunar eclipse', 'Gerhana bulan sebagian'],
    faint: ['Faint (penumbral) lunar eclipse', 'Gerhana bulan penumbra (samar)'], none: ['No eclipse', 'Tidak ada gerhana'],
  },
};
const SHORT = { total: ['total', 'total'], ring: ['ring', 'cincin'], partial: ['partial', 'sebagian'], faint: ['faint', 'samar'], none: ['none', 'tidak ada'] };
const MARK = { total: '●', ring: '◎', partial: '◐', faint: '◌', none: '–' };

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  const below = el('div', 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4) var(--space-4);font-size:var(--type-sm)');
  main.append(canvasWrap, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 560 ? 0.82 : 1.43) });
  cv.canvas.setAttribute('role', 'img');

  const state = { side: 'new', h: 20000, d: 384000, away: 0, later: 0, playing: false, date: null, year: 2028, tour: null, pics: null, failed: false };
  const seen = new Map(); // dates that were looked at, with what was found
  let dirty = true, gone = false;
  loadPictures(new URL('./earth.webp', import.meta.url).href, new URL('./moon.webp', import.meta.url).href)
    .then((p) => { if (!gone) { state.pics = p; dirty = true; } }, () => { state.failed = true; dirty = true; });
  const sunPlain = makeSun(460, [[255, 248, 196], [255, 172, 44]], 0.72), sunGlasses = makeSun(400, [[255, 192, 78], [255, 124, 22]], 0.62), corona = makeCorona(520);
  const sideGlobe = globePainter('side'), frontGlobe = globePainter('sun'), smallMoon = moonPainter(), bigMoon = moonPainter(), shades = sheet(), circles = sheet();

  /** Everything that follows from the state, in km. */
  function now() {
    const { side, h, d, later, date } = state;
    const sun = date == null ? ANY_DAY : M.sunOn(MOONS[date][0]), far = date == null ? M.SUN_FAR : sun.far, earth = M.earthAt(sun);
    const slope = date == null ? 0 : rising(date) * Math.atan(0.0973 * Math.sqrt(Math.max(0, 1 - (h / Math.max(Math.abs(h), M.highest(d))) ** 2)));
    const start = M.offLine(side, h, d, 0, slope), off = M.offLine(side, h, d, later, slope), moon = M.moonAt(side, d, off, far);
    const place = M.placeAt(start, state.away), here = M.turned(place, earth, later);
    const kind = M.kindOf(side, h, d, far), out = { side, h, d, later, far, earth, off, moon, place, here, kind, start };
    if (side === 'new') {
      out.view = M.sky(here, moon, far);
      const o = Math.min(M.EARTH, Math.hypot(...start)), deep = Math.sqrt(M.EARTH ** 2 - o * o);
      out.cone = M.moonShadow(d, far);
      out.spot = out.cone(d - deep);
      out.wide = (2 * Math.abs(out.spot.umbra) * M.EARTH) / Math.max(deep, 600); // on the slanting ground
      out.part = out.view.up < -0.005 ? 0 : out.view.cover;
    } else {
      out.cone = M.earthShadow(far);
      out.spot = out.cone(d);
      out.part = M.covered(M.MOON, out.spot.umbra, Math.hypot(...off));
    }
    return out;
  }

  // ---- The picture
  let G = null;
  function layout() {
    const W = cv.width, H = cv.height, small = W < 560, top = Math.round(H * (small ? 0.56 : 0.585)), half = Math.round(W / 2);
    const R = (top / 2 - 7) / 5.95; // the Moon at its highest must fit: 36 000 km are 5.65 times the radius of the Earth
    const sun = small ? 30 : 74, r = (R * M.MOON) / M.EARTH, most = (W - sun - 2 * r - (small ? 22 : 44)) / 2, ex = sun + (small ? 12 : 24) + r + most;
    G = { W, H, small, top, half, R, r, sun, ex, cy: top / 2, along: (most - R) / (FAR - M.EARTH), y: R / M.EARTH };
  }
  const moonX = (side, d) => G.ex + (side === 'new' ? -1 : 1) * (G.R + (d - M.EARTH) * G.along);

  function draw() {
    layout();
    if (G.W < 40) return;
    const { ctx } = cv, s = now();
    if (state.tour) { drawSide(ctx, s, where(state.tour)); drawAbove(ctx, where(state.tour)); drawPhase(ctx, where(state.tour)); } else {
      drawSide(ctx, s, null);
      if (s.side === 'new') { drawEarth(ctx, s); drawSun(ctx, s); } else { drawShadow(ctx, s); drawMoon(ctx, s); }
    }
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, G.top - 1, G.W, 2);
    ctx.fillRect(G.half - 1, G.top, 2, G.H - G.top);
    tell(s);
  }

  /** The ring on which the Moon goes round: `turn` 0 at new Moon, π at full Moon. `up` -1: from new to full Moon it passes low in front of the Earth, as in the picture from above. */
  function ring({ h, d, side, up }, turn) {
    const atNew = side === 'new' ? h : -h, most = Math.max(Math.abs(h), M.highest(d));
    return { x: -Math.cos(turn), y: atNew * Math.cos(turn) + up * Math.sqrt(most * most - h * h) * Math.sin(turn), z: Math.sin(turn) };
  }
  const path = () => ({ h: state.h, d: state.d, side: state.side, up: state.date == null ? -1 : rising(state.date) * (state.side === 'new' ? 1 : -1) });
  function where({ from, to, p }) {
    const e = smooth(p), turn = (from.side === 'new' ? 0 : Math.PI) + e * Math.PI, a = ring(from, turn), b = ring(to, turn);
    return { turn, x: a.x, y: a.y * (1 - e) + b.y * e, z: a.z, d: from.d * (1 - e) + to.d * e, from, to, e };
  }
  const onPicture = (q, d) => ({ x: G.ex + q.x * (G.R + (d - M.EARTH) * G.along), y: G.cy - q.y * G.y });

  function drawSide(ctx, s, tour) {
    const { W, top, ex, cy, R, r, small } = G, k = G.y;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, top); ctx.clip();
    const at = tour ? onPicture(tour, tour.d) : { x: moonX(s.side, s.d), y: cy - s.off[0] * k };
    drawLight(ctx, s, at, tour);
    ctx.fillStyle = '#dbe4f5';
    for (const [a, b, q] of STARS) { const x = a * W, y = b * top; if (y < 26 || (Math.abs(y - cy) < R * 1.5)) continue; ctx.globalAlpha = 0.16 + q * 0.3; ctx.beginPath(); ctx.arc(x, y, q * 0.9, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;

    // the Sun: only its edge, it is far too large and too far away for this picture
    const big = top * (small ? 0.42 : 0.52), sx = G.sun - big;
    const glow = ctx.createRadialGradient(sx, cy, big * 0.96, sx, cy, big * 1.35);
    glow.addColorStop(0, 'rgba(255,190,90,0.9)'); glow.addColorStop(0.2, 'rgba(255,150,60,0.4)'); glow.addColorStop(0.55, 'rgba(190,110,70,0.13)'); glow.addColorStop(1, 'rgba(120,80,80,0)');
    ctx.fillStyle = glow;
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillRect(0, 0, G.sun + big, top);
    ctx.globalCompositeOperation = 'source-over';
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sunPlain, sx - big, cy - big, 2 * big, 2 * big);

    // the line from the Sun through the Earth
    ctx.strokeStyle = 'rgba(253,230,138,0.6)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(G.sun + 4, cy); ctx.lineTo(ex - R - 2, cy); ctx.moveTo(ex + R + 2, cy); ctx.lineTo(W, cy); ctx.stroke();
    ctx.setLineDash([]);

    // the path of the Moon: the far half first, then the Earth, then the near half
    const curve = (from, to, near) => {
      ctx.strokeStyle = near ? 'rgba(226,232,240,0.85)' : 'rgba(203,213,225,0.5)';
      ctx.lineWidth = near ? 1.8 : 1.1;
      ctx.setLineDash(near ? [] : [3, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const a = from + ((to - from) * i) / 48;
        let q = tour ? ring(tour.from, a) : ring(path(), a), d = tour ? tour.d : s.d;
        if (tour) { const b = ring(tour.to, a); q = { x: q.x, y: q.y * (1 - tour.e) + b.y * tour.e }; }
        const o = onPicture(q, d);
        if (i) ctx.lineTo(o.x, o.y); else ctx.moveTo(o.x, o.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    curve(Math.PI, TAU, false);
    if (tour && tour.z < 0) ball(ctx, at, tour, s);
    const dpr = cv.canvas.width / cv.width;
    ctx.drawImage(sideGlobe(state.pics, 2 * R * dpr, s.earth, tour ? 0 : s.later, null, ''), ex - R, cy - R, 2 * R, 2 * R);
    if (!tour) person(ctx, s);
    curve(0, Math.PI, true);
    if (!tour) cones(ctx, s, at);
    if (!tour || tour.z >= 0) ball(ctx, at, tour, s);

    // names
    const up = tour ? at.y < cy : s.h >= 0;
    ctx.font = `600 ${small ? 11.5 : 13}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    const edge = !tour && s.side === 'full' && Math.abs(s.h) < s.spot.penumbra ? s.spot.penumbra * k : 0; // outside the shadow of the Earth
    const nameY = up ? Math.min(at.y - r, cy - edge) - 7 : Math.max(at.y + r, cy + edge) + 17;
    if (nameY < 14 || nameY > top - 6) { // no room above or below: beside it
      ctx.textAlign = 'right';
      outlined(ctx, T('Moon', 'Bulan'), at.x - r - 6, at.y + 4, '#f8fafc');
      ctx.textAlign = 'center';
    } else outlined(ctx, T('Moon', 'Bulan'), Math.min(at.x, W - ctx.measureText(T('Moon', 'Bulan')).width / 2 - 5), nameY, '#f8fafc');
    outlined(ctx, T('Earth', 'Bumi'), ex, (s.side === 'new' && !tour && s.h < 0 ? cy - R - 7 : cy + R + 16), '#bfdbfe');
    ctx.textAlign = 'left';
    ctx.font = `700 ${small ? 12.5 : 14}px system-ui, sans-serif`;
    if (!tour && s.side === 'new' && s.h > 24000) { // the Moon stands in the left corner: over or under its shadow
      const wide = s.cone(kmBehind(W, at, s)).penumbra * k;
      ctx.textAlign = 'right';
      outlined(ctx, T('Seen from the side', 'Dilihat dari samping'), W - 12, at.y - wide > 30 ? 20 : at.y + wide + 20, '#f1f5f9');
    } else outlined(ctx, T('Seen from the side', 'Dilihat dari samping'), 12, 20, '#f1f5f9');
    ctx.textAlign = 'left';
    ctx.font = '600 11px system-ui, sans-serif';
    if (small) outlined(ctx, T('Sun', 'Matahari'), 6, !tour && s.side === 'new' && s.h < -20000 ? cy - big * 0.72 - 14 : cy + big * 0.72 + 28, '#fde68a');
    else { ctx.font = '700 13px system-ui, sans-serif'; ctx.fillStyle = '#5a2d06'; ctx.textAlign = 'center'; ctx.fillText(T('Sun', 'Matahari'), G.sun / 2 - 1, cy + 4); }
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'right';
    outlined(ctx, T('not to scale', 'tidak sesuai skala'), W - 10, !tour && s.side === 'full' && s.h < -24000 ? 20 : top - 10, '#cbd5e1');
    if (!tour && Math.abs(s.h) >= 9000) { // how high the Moon passes
      const x = at.x, dir = s.h > 0 ? -1 : 1, a = cy + dir * 3, b = at.y - dir * (r + 3), dx = s.side === 'new' ? 1 : -1;
      ctx.strokeStyle = ctx.fillStyle = '#fde68a';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x, a); ctx.lineTo(x, b); ctx.stroke();
      for (const [y, d] of [[a, -dir], [b, dir]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y - d * 7); ctx.lineTo(x + 4, y - d * 7); ctx.fill(); }
      ctx.textAlign = dx > 0 ? 'left' : 'right';
      ctx.font = `600 ${small ? 11.5 : 12.5}px system-ui, sans-serif`;
      const low = s.side === 'full' && Math.abs(s.h) < 20000; // beside the Moon, so that it does not lie in the shadow of the Earth
      outlined(ctx, km(Math.abs(s.h)), x + dx * (low ? r + 8 : 8), low ? at.y + (dir < 0 ? 0 : 10) : a + (b - a) * (s.side === 'full' ? 0.6 : small ? 0.24 : 0.5) + 4, '#fde68a');
    }
    ctx.restore();
  }

  // Space in this picture: blue where all of the Sun shines, darker where a part of it is hidden, black in the full shadow.
  function drawLight(ctx, s, at, tour) {
    const { W, top, ex, cy, R } = G, q = 2, w = Math.ceil(W / q), h = Math.ceil(top / q), c = shades;
    if (c.canvas.width !== w || c.canvas.height !== h) { c.canvas.width = w; c.canvas.height = h; }
    const image = c.ctx.createImageData(w, h), px = image.data, k = G.y;
    const moonCone = M.moonShadow(s.d, s.far), earthCone = M.earthShadow(s.far);
    const strength = tour ? 0 : 1 - smooth(clamp((Math.abs(s.off[1]) - 3000) / 9000, 0, 1)); // beside the plane of the picture
    for (let i = 0; i < w; i++) {
      const x = (i + 0.5) * q;
      const m = strength && x > at.x ? moonCone(kmBehind(x, at, s)) : null;
      const e = x > ex ? earthCone(M.EARTH + Math.max(0, x - ex - R) / G.along) : null;
      for (let j = 0; j < h; j++) {
        const y = (j + 0.5) * q;
        let l = 1;
        if (m) { const off = Math.abs(y - at.y) / k; if (off < m.penumbra) l *= 1 - strength * M.hidden(m, off); }
        if (e) { const off = Math.abs(y - cy) / k; if (off < e.penumbra) l = Math.min(l, 1 - M.hidden(e, off)); }
        const p = (j * w + i) * 4;
        l *= 1.12 - (0.3 * i) / w; // a little weaker towards the right, only for the look
        const g = GRAIN[(i * 7 + j * 131) % GRAIN.length]; // a little grain: without it the blue shows steps
        px[p] = 5 + 33 * l + g; px[p + 1] = 7 + 49 * l + g; px[p + 2] = 15 + 82 * l + g; px[p + 3] = 255;
      }
    }
    c.ctx.putImageData(image, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(c.canvas, 0, 0, w * q, h * q);
  }
  /** Real distance behind the Moon for a point of the picture; the ground of the Earth lies where it is drawn. */
  function kmBehind(x, at, s) {
    if (s.side === 'full') return Math.max(0, x - at.x) / G.along;
    const o = clamp((s.off[0] * G.y) / G.R, -1, 1), ground = G.ex - G.R * Math.sqrt(1 - o * o), real = s.d - M.EARTH * Math.sqrt(1 - o * o);
    return (real * (x - at.x)) / Math.max(1, ground - at.x);
  }

  // The edges of the shadow that matters, with their names
  function cones(ctx, s, at) {
    const { ex, cy, R, W, small } = G, k = G.y, fresh = s.side === 'new';
    if (fresh && Math.abs(s.off[1]) > 9000) return;
    const x0 = fresh ? at.x : ex, y0 = fresh ? at.y : cy, o = fresh ? clamp((s.off[0] * k) / R, -1, 1) : 0;
    const x1 = fresh ? (Math.abs(s.off[0]) < M.EARTH ? ex - R * Math.sqrt(1 - o * o) : W) : W;
    const width = (x) => s.cone(fresh ? kmBehind(x, at, s) : M.EARTH + Math.max(0, x - ex - R) / G.along);
    const line = (key, color, dash) => {
      ctx.strokeStyle = color; ctx.lineWidth = 1.3; ctx.setLineDash(dash);
      for (const way of [-1, 1]) {
        ctx.beginPath();
        for (let i = 0; i <= 30; i++) { const x = x0 + ((x1 - x0) * i) / 30; ctx.lineTo(x, y0 + way * width(x)[key] * k); }
        ctx.stroke();
      }
      ctx.setLineDash([]);
    };
    ctx.save();
    if (fresh) { ctx.beginPath(); ctx.rect(0, 0, W, G.top); ctx.arc(ex, cy, R, 0, TAU); ctx.clip('evenodd'); } // not across the Earth
    line('penumbra', PENUMBRA, [4, 4]);
    line('umbra', UMBRA, []);
    ctx.restore();
    ctx.font = `600 ${small ? 11 : 12.5}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    const name = (text, x, y, tx, ty, color) => { ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, ty > y ? ty - 11 : ty + 4); ctx.stroke(); outlined(ctx, text, tx, ty, color); };
    if (!fresh) {
      const a = ex + R + (moonX('full', NEAR) - G.r - ex - R) * 0.5;
      outlined(ctx, 'umbra', a, cy + 4, UMBRA);
      const p = width(a).penumbra * k;
      outlined(ctx, 'penumbra', a, s.h > 0 ? cy + p + 14 : cy - p - 6, PENUMBRA);
      return;
    }
    // both names on the side of the middle when the Moon stands high, else one above and one below
    const a = x0 + (ex - R - x0) * 0.32, b = x0 + (ex - R - x0) * (small ? 0.78 : 0.7), outer = y0 < cy ? -1 : 1, far = Math.abs(y0 - cy) > G.top * (small ? 0.22 : 0.3);
    const one = far ? -outer : outer, two = !far && small && Math.abs(s.h) >= 9000 ? outer : -outer, gap = small ? 22 : 26;
    name('umbra', a, y0, a, y0 + one * gap + (one > 0 ? 6 : 0), UMBRA);
    name('penumbra', b, y0 + two * width(b).penumbra * k * 0.7, b, y0 + two * gap + (two > 0 ? 6 : 0), PENUMBRA);
  }

  function ball(ctx, at, tour, s) {
    const { r } = G, dpr = cv.canvas.width / cv.width;
    const off = tour ? 1e9 : Math.hypot(...s.off), l = !tour && s.side === 'full' ? eclipsedLight(s.spot, off, s.part) : [1, 1, 1];
    const image = smallMoon(state.pics, 2 * r * dpr * 2, (a) => { const g = a < 0 ? 0.25 + 0.95 * Math.sqrt(-a) : 0.09; return [l[0] * g, l[1] * g, l[2] * g]; }, l.map((v) => v.toFixed(2)).join());
    ctx.drawImage(image, at.x - r, at.y - r, 2 * r, 2 * r);
    ctx.strokeStyle = 'rgba(226,232,240,0.5)'; ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.arc(at.x, at.y, r + 0.3, 0, TAU); ctx.stroke();
  }

  function person(ctx, s) {
    const p = s.side === 'new' ? s.here : [M.EARTH, 0, 0], front = Math.hypot(p[0], p[1]) / M.EARTH;
    if (p[2] < -M.EARTH * 0.5) return; // on the far side
    ctx.save();
    ctx.translate(G.ex + p[0] * G.y, G.cy - p[1] * G.y);
    ctx.rotate(Math.atan2(p[0], p[1]));
    figure(ctx, (G.small ? 12 : 15) * clamp(front, 0.7, 1));
    ctx.restore();
  }

  const frame = (ctx, right, title, fill) => {
    const box = { x: right ? G.half : 0, y: G.top, w: right ? G.W - G.half : G.half, h: G.H - G.top };
    ctx.save();
    ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
    ctx.fillStyle = fill; ctx.fillRect(box.x, box.y, box.w, box.h);
    box.title = () => { ctx.textAlign = 'left'; ctx.font = `700 ${G.small ? 12.5 : 14}px system-ui, sans-serif`; outlined(ctx, title, box.x + 10, box.y + 19, '#f1f5f9'); };
    box.foot = (text, color = '#e2e8f0', line = 0) => { ctx.textAlign = 'center'; ctx.font = `500 ${G.small ? 11 : 12.5}px system-ui, sans-serif`; outlined(ctx, text, box.x + box.w / 2, box.y + box.h - 9 - line * 15, color); };
    box.cx = box.x + box.w / 2; box.cy = box.y + 24 + (box.h - 24 - 24) / 2; box.r = Math.min(box.w / 2 - 8, (box.h - 52) / 2);
    return box;
  };
  const stars = (ctx, box, skip) => {
    ctx.fillStyle = '#e8eefc';
    for (const [a, b, q] of STARS) { const x = box.x + a * box.w, y = box.y + b * box.h; if (Math.hypot(x - box.cx, y - box.cy) < skip || y < box.y + 26 || y > box.y + box.h - 24) continue; ctx.globalAlpha = 0.25 + q * 0.4; ctx.beginPath(); ctx.arc(x, y, q, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;
  };

  // The Earth as the Sun sees it, with the shadow of the Moon on it
  function drawEarth(ctx, s) {
    const box = frame(ctx, false, T('The Earth from space', 'Bumi dari luar angkasa'), '#04060f'), cx = box.cx, cy = box.y + box.h / 2 + 1, R = Math.min(box.w / 2 - 8, box.h / 2 - 32), k = R / M.EARTH, dpr = cv.canvas.width / cv.width;
    stars(ctx, box, R + 4);
    const [y0, z0] = s.off, wide = s.spot.penumbra, dim = Array.from({ length: 201 }, (_, i) => 1 - 0.985 * M.hidden(s.spot, (i / 200) * wide) ** 0.9);
    const shade = (right, up) => { const q = Math.hypot(right * M.EARTH - z0, up * M.EARTH - y0) / wide; return q >= 1 ? 1 : dim[Math.floor(q * 200)]; };
    ctx.drawImage(frontGlobe(state.pics, 2 * R * dpr * (state.playing ? 0.7 : 1), s.earth, s.later, shade, `${y0} ${z0} ${s.d}`), cx - R, cy - R, 2 * R, 2 * R);
    ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y + 25, box.w, box.h - 49); ctx.clip(); // the words stay free
    const X = cx + z0 * k, Y = cy - y0 * k, near = Math.hypot(y0, z0) < M.EARTH + wide;
    if (Math.hypot(y0, z0) < M.EARTH + wide * 2.2) {
      ctx.strokeStyle = PENUMBRA; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(X, Y, wide * k, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      const u = Math.max(1.6, Math.abs(s.spot.umbra) * k);
      ctx.fillStyle = '#000'; ctx.strokeStyle = UMBRA; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(X, Y, u, 0, TAU); if (s.spot.umbra > 0) ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    if (s.here[0] < 0) { // you
      const x = cx + s.here[2] * k, y = cy - s.here[1] * k;
      ctx.lineWidth = 4.5; ctx.strokeStyle = 'rgba(6,10,23,0.8)'; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.stroke();
      ctx.lineWidth = 2.4; ctx.strokeStyle = YOU; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.stroke();
      ctx.textAlign = 'left'; ctx.font = `700 ${G.small ? 11.5 : 13}px system-ui, sans-serif`;
      outlined(ctx, T('you', 'kamu'), x + 11, Math.max(y + 4, box.y + 38), YOU);
    }
    box.title();
    box.foot(near ? T('dashed: edge of the penumbra', 'putus-putus: tepi penumbra') : s.h > 0 ? T('The shadow passes above.', 'Bayangannya lewat di atas.') : T('The shadow passes below.', 'Bayangannya lewat di bawah.'), near ? PENUMBRA : '#e2e8f0');
    ctx.restore();
  }

  // What you see by day: the Sun behind eclipse glasses, or the corona in a dark sky
  function drawSun(ctx, s) {
    const v = s.view, total = v.kind === 'total' && v.up >= -0.005, box = frame(ctx, true, T('What you see', 'Yang kamu lihat'), '#000'), { cx, cy } = box, R = box.r * 0.62, k = R / v.sun;
    if (v.up < -0.005) {
      const g = ctx.createLinearGradient(0, box.y, 0, box.y + box.h); g.addColorStop(0, '#0b1433'); g.addColorStop(1, '#7c4a3a');
      ctx.fillStyle = g; ctx.fillRect(box.x, box.y, box.w, box.h);
      ctx.fillStyle = '#0a0f1c'; ctx.fillRect(box.x, box.y + box.h * 0.8, box.w, box.h);
      box.title(); box.cy -= 10;
      words(ctx, [T('At your place the Sun', 'Di tempatmu, Matahari'), T('is below the horizon now.', 'sekarang di bawah cakrawala.')], box);
      ctx.restore();
      return;
    }
    const x = cx + v.x * k, y = cy - v.y * k, r = v.moon * k;
    if (total) {
      const g = ctx.createRadialGradient(cx, cy, R, cx, cy, box.w * 0.62); g.addColorStop(0, '#1b2a4e'); g.addColorStop(1, '#0a1226');
      ctx.fillStyle = g; ctx.fillRect(box.x, box.y, box.w, box.h);
      stars(ctx, box, R * 2.4);
      ctx.drawImage(corona, cx - R * 3.2, cy - R * 3.2, R * 6.4, R * 6.4);
      ctx.fillStyle = '#05070d'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    } else {
      ctx.drawImage(sunGlasses, cx - R, cy - R, 2 * R, 2 * R);
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      if (y > box.y + 26 - r && y < box.y + box.h - 26 + r && x > box.x - r && x < box.x + box.w + r) {
        ctx.save(); // the dark Moon cannot be seen beside the Sun: a dashed line shows where it is
        ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.arc(cx, cy, R + 1, 0, TAU); ctx.clip('evenodd');
        ctx.strokeStyle = 'rgba(203,213,225,0.7)'; ctx.lineWidth = 1.1; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
      } else {
        const way = Math.abs(v.y) >= Math.abs(v.x) ? [0, -Math.sign(v.y)] : [Math.sign(v.x), 0];
        arrow(ctx, cx + way[0] * (R + 8), cy + way[1] * (R + 5), way, 13);
        box.foot(way[1] ? (v.y > 0 ? T('The Moon passes above the Sun.', 'Bulan lewat di atas Matahari.') : T('The Moon passes below the Sun.', 'Bulan lewat di bawah Matahari.')) : T('The Moon is beside the Sun.', 'Bulan ada di samping Matahari.'), '#f8fafc', 1);
      }
    }
    box.title();
    box.foot(total ? T('dark sky, corona around the Sun', 'langit gelap, tampak korona') : T('through eclipse glasses', 'lewat kacamata gerhana'));
    ctx.restore();
  }

  // The shadow of the Earth where the Moon is. It cannot be seen in the sky, only on the Moon.
  function drawShadow(ctx, s) {
    const box = frame(ctx, false, T('Shadow of the Earth', 'Bayangan Bumi'), '#26385f'), { cx, cy } = box, k = (cy - box.y - 25) / 10900, r = M.MOON * k, q = 2, c = circles;
    const w = Math.ceil(box.w / q), h = Math.ceil(box.h / q), key = `${w} ${h} ${s.d} ${s.far}`;
    if (c.key !== key) {
      c.key = key; c.canvas.width = w; c.canvas.height = h;
      const image = c.ctx.createImageData(w, h), px = image.data;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const off = Math.hypot((i + 0.5) * q - box.w / 2, (j + 0.5) * q - (cy - box.y)) / k, l = off < s.spot.penumbra ? 1 - M.hidden(s.spot, off) : 1, p = (j * w + i) * 4;
        px[p] = 12 + 26 * l; px[p + 1] = 7 + 49 * l; px[p + 2] = 12 + 85 * l; px[p + 3] = 255;
      }
      c.ctx.putImageData(image, 0, 0);
    }
    ctx.drawImage(c.canvas, box.x, box.y, w * q, h * q);
    for (const [key2, color, dash] of [['penumbra', PENUMBRA, [4, 4]], ['umbra', UMBRA, []]]) { ctx.strokeStyle = color; ctx.lineWidth = 1.4; ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(cx, cy, s.spot[key2] * k, 0, TAU); ctx.stroke(); }
    ctx.setLineDash([]);
    const x = cx + s.off[1] * k, y = cy - s.off[0] * k;
    ctx.font = `600 ${G.small ? 11 : 12.5}px system-ui, sans-serif`; ctx.textAlign = 'center';
    const flip = s.h > 0 ? -1 : 1; // the names stand where the Moon is not
    outlined(ctx, 'umbra', cx, cy - flip * s.spot.umbra * k * 0.55 + 4, UMBRA);
    outlined(ctx, 'penumbra', cx, cy - flip * (s.spot.umbra + s.spot.penumbra) * k * 0.5 + 4, PENUMBRA);
    if (Math.abs(s.h) < 10900) {
      ctx.drawImage(eclipsed(s), x - r, y - r, 2 * r, 2 * r);
      ctx.strokeStyle = 'rgba(248,250,252,0.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
      if (Math.abs(x - cx) < box.w / 2 - 30) arrow(ctx, x - r - 6, y, [-1, 0], 9, '#e2e8f0');
    } else {
      box.foot(s.h > 0 ? T('The Moon passes above it.', 'Bulan lewat di atasnya.') : T('The Moon passes below it.', 'Bulan lewat di bawahnya.'));
    }
    box.title();
    ctx.restore();
  }
  const eclipsed = (s) => bigMoon(state.pics, G.small ? 260 : 300, (a, b) => eclipsedLight(s.spot, Math.hypot(s.off[0] + b * M.MOON, s.off[1] + a * M.MOON), s.part), `${s.off} ${s.d}`);

  function drawMoon(ctx, s) {
    const box = frame(ctx, true, T('What you see', 'Yang kamu lihat'), '#070d20'), { cx, cy } = box, R = box.r * 0.86;
    stars(ctx, box, R + 8);
    const bright = 1 - s.part, g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.7);
    g.addColorStop(0, `rgba(220,230,255,${0.05 + 0.2 * bright})`); g.addColorStop(1, 'rgba(220,230,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.7, 0, TAU); ctx.fill();
    ctx.drawImage(eclipsed(s), cx - R, cy - R, 2 * R, 2 * R);
    box.title();
    box.foot(T('the Moon at night', 'Bulan pada malam hari'));
    ctx.restore();
  }

  // On the way from new to full Moon and back
  function drawAbove(ctx, t) {
    const box = frame(ctx, false, T('Seen from above', 'Dilihat dari atas'), '#0a1226'), { cx, cy } = box, o = box.r * 0.8, x = cx + t.x * o, y = cy + t.z * o;
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = 'rgba(253,230,138,0.8)'; ctx.lineWidth = 1.5;
    for (const k of [-0.5, 0, 0.5]) arrow(ctx, box.x + 8, cy + k * box.r, [1, 0], 18, '#fde68a');
    ctx.strokeStyle = 'rgba(203,213,225,0.5)'; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(cx, cy, o, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    for (const [a, b, r, color, name] of [[cx, cy, box.r * 0.18, '#4a8fe0', T('Earth', 'Bumi')], [x, y, box.r * 0.09, '#d6d3cd', T('Moon', 'Bulan')]]) {
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(a, b, r, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(4,8,20,0.8)'; ctx.beginPath(); ctx.arc(a, b, r + 0.5, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.font = '600 11.5px system-ui, sans-serif'; ctx.textAlign = 'center';
      outlined(ctx, name, a, b + r + 13, '#f1f5f9');
    }
    box.title();
    ctx.restore();
  }
  function drawPhase(ctx, t) {
    const box = frame(ctx, true, T('What you see', 'Yang kamu lihat'), '#070d20'), { cx, cy } = box, R = box.r * 0.86;
    stars(ctx, box, R + 8);
    const sx = Math.sin(t.turn), sz = -Math.cos(t.turn);
    ctx.drawImage(bigMoon(state.pics, 200, (a, b, c) => { const l = clamp(a * sx + c * sz + 0.03, 0, 1) ** 0.5 + 0.03; return [l, l, l]; }, `phase ${t.turn}`), cx - R, cy - R, 2 * R, 2 * R);
    box.title();
    box.foot(T('The Moon is on its way.', 'Bulan sedang bergerak.'));
    ctx.restore();
  }

  const words = (ctx, lines, box) => { ctx.textAlign = 'center'; ctx.font = `600 ${G.small ? 11 : 13}px system-ui, sans-serif`; lines.forEach((l, i) => outlined(ctx, l, box.cx, box.cy + i * 17, '#f8fafc')); };
  function arrow(ctx, x, y, [dx, dy], long, color = '#e2e8f0') {
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx * (long - 4), y + dy * (long - 4)); ctx.stroke();
    ctx.save(); ctx.translate(x + dx * long, y + dy * long); ctx.rotate(Math.atan2(dy, dx));
    ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(-7, -4.5); ctx.lineTo(-7, 4.5); ctx.fill(); ctx.restore();
  }

  // ---- What the page says
  const result = el('div', 'display:grid;gap:4px;line-height:1.5'), kindEl = el('strong', 'font-size:var(--type-md, 1.05rem)'), why = el('span'), facts = el('span', 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums;color:var(--color-muted)');
  kindEl.setAttribute('role', 'status');
  result.append(kindEl, why, facts);
  const height = (h) => (Math.abs(h) < 50 ? T('on the line', 'tepat di garis') : `${km(Math.abs(h))} ${h > 0 ? T('above the line', 'di atas garis') : T('below the line', 'di bawah garis')}`);
  const said = { kind: '', why: '', facts: '', label: '' };
  const put = (key, node, text) => { if (said[key] !== text) { said[key] = text; node.textContent = text; } };

  function reason(s) {
    const above = s.h > 0;
    if (s.side === 'new') {
      if (s.kind === 'total') return T(`The umbra of the Moon reaches the Earth. In a strip about ${num(Math.max(10, Math.round(s.wide / 10) * 10))}${NBSP}km wide, people see the Sun fully covered.`, `Umbra Bulan mencapai Bumi. Di jalur selebar sekitar ${num(Math.max(10, Math.round(s.wide / 10) * 10))}${NBSP}km, orang melihat Matahari tertutup seluruhnya.`)
        + (state.date != null && MOONS[state.date][0].startsWith('2031-11-14') ? T(' At both ends of this strip only a ring is seen.', ' Di kedua ujung jalur ini hanya tampak cincin.') : '');
      if (s.kind === 'ring') return T('The umbra of the Moon ends before it reaches the Earth. In the middle of the shadow a ring of the Sun stays visible.', 'Umbra Bulan berakhir sebelum mencapai Bumi. Di tengah bayangan, cincin Matahari tetap terlihat.');
      if (s.kind === 'partial') return T('Only the penumbra of the Moon touches the Earth. Nobody on Earth sees the Sun fully covered.', 'Hanya penumbra Bulan yang menyentuh Bumi. Tidak ada orang di Bumi yang melihat Matahari tertutup seluruhnya.');
      return above ? T('The shadow of the Moon passes above the Earth.', 'Bayangan Bulan lewat di atas Bumi.') : T('The shadow of the Moon passes below the Earth.', 'Bayangan Bulan lewat di bawah Bumi.');
    }
    if (s.kind === 'total') return T('The whole Moon goes into the umbra of the Earth. A little red light still reaches it through the air of the Earth.', 'Seluruh Bulan masuk ke umbra Bumi. Sedikit cahaya merah tetap sampai ke Bulan lewat udara Bumi.');
    if (s.kind === 'partial') return T('Only a part of the Moon goes into the umbra of the Earth.', 'Hanya sebagian Bulan yang masuk ke umbra Bumi.');
    if (s.kind === 'faint') return T('The Moon only goes through the penumbra. It gets a little darker; most people do not notice it.', 'Bulan hanya melewati penumbra. Bulan sedikit lebih gelap; kebanyakan orang tidak menyadarinya.');
    return above ? T('The Moon passes above the shadow of the Earth.', 'Bulan lewat di atas bayangan Bumi.') : T('The Moon passes below the shadow of the Earth.', 'Bulan lewat di bawah bayangan Bumi.');
  }
  const percent = (p) => { const v = p * 100; return `${num(p > 0 && v < 1 ? 1 : p < 1 && v > 99 ? 99 : Math.round(v))}%`; };

  function tell(s) {
    const date = state.date == null ? '' : `${day(MOONS[state.date][0], true)}: `, kind = T(...KIND[s.side][s.kind]), moving = !!state.tour;
    put('kind', kindEl, moving ? T('The Moon goes on along its path…', 'Bulan bergerak di jalurnya…') : date + (date ? kind[0].toLowerCase() + kind.slice(1) : kind));
    put('why', why, moving ? T('Its path is a little tilted. Watch how high it is when it reaches the other side.', 'Jalurnya agak miring. Perhatikan tingginya saat sampai di sisi lain.') : reason(s));
    const hour = s.later ? ` (${clock(s.later)})` : '';
    const list = moving ? [] : [
      [s.side === 'new' ? T('New Moon', 'Bulan baru') : T('Full Moon', 'Purnama'), height(s.h)],
      s.side === 'new' ? [T('Sun covered at your place', 'Matahari tertutup di tempatmu') + hour, percent(s.part)] : [T('Moon in the umbra', 'Bulan di dalam umbra') + hour, percent(s.part)],
    ];
    const text = list.map(([a, b]) => `<span>${a}: <b style="color:var(--color-fg)">${b}</b></span>`).join('');
    if (said.facts !== text) { said.facts = text; facts.innerHTML = text; }
    const label = state.playing || moving ? said.label : `${s.side === 'new'
      ? T('The Moon stands between the Sun and the Earth', 'Bulan berada di antara Matahari dan Bumi')
      : T('The Earth stands between the Sun and the Moon', 'Bumi berada di antara Matahari dan Bulan')}, ${height(s.h)}. ${kind}. ${reason(s)} ${list[1][0]}: ${list[1][1]}.`;
    if (label !== said.label) { said.label = label; cv.canvas.setAttribute('aria-label', label); }
    if (state.date != null && !moving && !seen.has(state.date)) { seen.set(state.date, s.kind); }
    strip();
  }
  const clock = (v) => {
    const m = Math.round(Math.abs(v) * 60), h = Math.floor(m / 60), r = m % 60;
    if (!m) return T('0 h, the middle', '0 jam, tepat di tengah');
    return `${v < 0 ? '−' : '+'}${h ? `${h}${NBSP}${T('h', 'jam')}` : ''}${h && r ? NBSP : ''}${r ? `${r}${NBSP}${T('min', 'menit')}` : ''}`;
  };

  // ---- Changing the state
  const stop = () => { if (state.playing) play(false); if (state.later) { state.later = 0; timeS.value = 0; } state.tour = null; };
  function show() { // the controls follow the state
    heightS.value = state.h; distS.value = state.d;
    sideBtns.forEach(({ b, side }) => { const on = side === state.side; b.setAttribute('aria-pressed', String(on)); b.style.borderColor = on ? 'var(--accent)' : ''; b.style.boxShadow = on ? 'inset 0 0 0 1px var(--accent)' : ''; });
    placeS.el.style.display = state.side === 'full' ? 'none' : ''; night.style.display = state.side === 'new' ? 'none' : '';
    dirty = true;
  }
  /** Leaves the calendar: from here on the numbers are those of the sliders. */
  function free(next) {
    stop();
    if (state.date != null) { state.date = null; state.h = heightS.value; state.d = distS.value; }
    Object.assign(state, next);
    show();
  }
  function pick(i, travel = false) {
    const from = path();
    stop();
    Object.assign(state, { date: i, side: sideOf(i), h: MOONS[i][1], d: MOONS[i][2], year: yearOf(i) });
    yearS.value = String(state.year);
    if (travel) go(from);
    show();
  }
  function setSide(side, travel = true) {
    if (side === state.side) return;
    if (state.date != null) { pick(MOONS[state.date + 1] ? state.date + 1 : state.date - 1, travel); return; }
    const from = path();
    stop();
    state.side = side; state.h = -state.h;
    if (travel) go(from, { ...path(), up: from.up });
    show();
  }
  function go(from, to = { ...path(), up: from.up }) {
    if (!animator.reduceMotion) state.tour = { from, to, p: 0 };
  }

  // ---- Controls
  const sideBtns = [['new', T('New Moon', 'Bulan baru')], ['full', T('Full Moon', 'Purnama')]].map(([side, name]) => {
    const b = el('button', 'flex:1;min-height:44px', name);
    b.type = 'button'; b.className = 'btn';
    b.addEventListener('click', () => { setSide(side); b.dispatchEvent(new Event('change', { bubbles: true })); });
    return { b, side };
  });
  const sides = el('div', 'display:flex;gap:var(--space-2)');
  sides.setAttribute('role', 'group'); sides.setAttribute('aria-label', T('Moon', 'Bulan'));
  sides.append(...sideBtns.map((x) => x.b));
  registerParam('moon', { get: () => state.side, initial: 'new', set: (v) => { if (v === 'new' || v === 'full') setSide(v, false); } });
  const heightS = slider({ label: { en: 'Height of the Moon', id: 'Tinggi Bulan' }, key: 'height', min: -HIGH, max: HIGH, step: 1000, value: state.h, format: height, onInput: (v) => free({ h: v }) });
  const distS = slider({ label: { en: 'Distance from the Earth', id: 'Jarak dari Bumi' }, key: 'distance', min: NEAR, max: FAR, step: 1000, value: state.d, format: km, onInput: (v) => free({ d: v }) });
  const placeS = slider({ label: { en: 'You stand', id: 'Kamu berdiri' }, key: 'place', min: 0, max: 5000, step: 100, value: 0,
    format: (v) => (v ? `${km(v)} ${T('from the best place', 'dari tempat terbaik')}` : T('at the best place', 'di tempat terbaik')), onInput: (v) => { state.away = v; dirty = true; } });
  const night = el('p', 'margin:0;color:var(--color-muted);font-size:var(--type-sm)', T('Everybody who has night sees the same Moon now. So it does not matter where you stand.', 'Semua orang yang sedang mengalami malam melihat Bulan yang sama. Jadi, tempat kamu berdiri tidak berpengaruh.'));
  // links from before: a larger Moon had a longer umbra; now a nearer Moon looks larger
  registerParam('moon-size', { get: () => '', initial: '', set: (v) => { const a = Number(v); if (v !== '' && Number.isFinite(a)) free({ d: Math.round(clamp(FAR - ((a - 5) / 15) * (FAR - NEAR), NEAR, FAR) / 1000) * 1000 }); } });

  const playName = () => (state.playing ? { en: '❚❚ Pause', id: '❚❚ Jeda' } : { en: '▶ Let the Moon pass', id: '▶ Biarkan Bulan lewat' });
  const playBtn = button({ label: playName(), primary: true, onClick: () => play(!state.playing) });
  playBtn.el.style.cssText = 'min-height:44px;min-width:11.5em';
  function play(on) {
    if (on && !state.playing) { state.tour = null; if (state.later === 0 || state.later >= HOURS) state.later = -HOURS; }
    state.playing = on; playBtn.label = playName(); dirty = true;
  }
  const timeS = slider({ label: { en: 'Time', id: 'Waktu' }, key: 'time', min: -HOURS, max: HOURS, step: 0.05, value: 0, format: clock, onInput: (v) => { if (state.playing) play(false); state.tour = null; state.later = v; dirty = true; } });
  const time = el('div', 'display:flex;flex-wrap:wrap;align-items:end;gap:var(--space-2) var(--space-4)');
  timeS.el.style.flex = '1 1 230px';
  time.append(playBtn.el, timeS.el);

  // The calendar: one button for each new (or full) Moon of a year. What was found is written on it.
  const yearS = select({ label: { en: 'Real Moon, year', id: 'Bulan sungguhan, tahun' }, key: 'year', value: String(state.year), options: [2026, 2027, 2028, 2029, 2030, 2031].map((y) => ({ value: String(y), label: String(y) })), onChange: (v) => { state.year = Number(v); dirty = true; } });
  yearS.el.style.cssText = 'display:flex;align-items:center;gap:var(--space-2);flex-wrap:wrap';
  yearS.el.querySelector('select').style.minHeight = '40px';
  const calendar = el('div', 'display:grid;gap:var(--space-2)'), chips = el('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:6px'), found = el('span', 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5');
  chips.setAttribute('role', 'group');
  calendar.append(yearS.el, chips, found);
  let striped = '';
  function strip() {
    const list = MOONS.map((_, i) => i).filter((i) => sideOf(i) === state.side && yearOf(i) === state.year), key = `${state.side} ${state.year} ${state.date} ${list.map((i) => seen.get(i) ?? '').join()}`;
    if (key === striped) return;
    const again = document.activeElement?.dataset?.moon;
    striped = key;
    chips.setAttribute('aria-label', state.side === 'new' ? T(`New Moons of ${state.year}`, `Bulan baru tahun ${state.year}`) : T(`Full Moons of ${state.year}`, `Purnama tahun ${state.year}`));
    chips.replaceChildren(...list.map((i) => {
      const b = el('button', 'padding:5px 2px;min-height:46px;display:grid;justify-items:center;line-height:1.25;font-size:12.5px;white-space:nowrap');
      b.type = 'button'; b.className = 'btn'; b.dataset.moon = i;
      const kind = seen.get(i);
      const mark = el('span', 'font-size:15px;line-height:1.1', kind ? MARK[kind] : '?');
      mark.setAttribute('aria-hidden', 'true');
      b.append(el('span', '', day(MOONS[i][0])), mark);
      b.setAttribute('aria-label', `${day(MOONS[i][0], true)}${kind ? `, ${T(...KIND[state.side][kind])}` : ''}`);
      b.setAttribute('aria-pressed', String(i === state.date));
      if (i === state.date) { b.style.borderColor = 'var(--accent)'; b.style.boxShadow = 'inset 0 0 0 1px var(--accent)'; }
      b.addEventListener('click', () => { pick(i); b.dispatchEvent(new Event('change', { bubbles: true })); });
      return b;
    }));
    if (again) chips.querySelector(`[data-moon="${again}"]`)?.focus();
    const done = list.filter((i) => seen.has(i)), hits = done.filter((i) => seen.get(i) !== 'none').length;
    const what = state.side === 'new' ? T('new Moons', 'bulan baru') : T('full Moons', 'purnama');
    const keys = (state.side === 'new' ? ['total', 'ring', 'partial', 'none'] : ['total', 'partial', 'faint', 'none']).map((k) => `${MARK[k]}${NBSP}${T(...SHORT[k])}`).join('  ');
    found.textContent = `${done.length ? T(`Looked at ${done.length} of ${list.length} ${what}, eclipses found: ${hits}.`, `Sudah melihat ${done.length} dari ${list.length} ${what}, gerhana ditemukan: ${hits}.`) : T(`This year has ${list.length} ${what}. Press a date to look at it.`, `Tahun ini ada ${list.length} ${what}. Tekan satu tanggal untuk melihatnya.`)} ${keys}`;
  }

  const note = el('div', 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5');
  const safe = el('p', 'margin:0;padding:var(--space-2) var(--space-3);border-left:4px solid #f59e0b;background:var(--color-surface-2);line-height:1.5');
  safe.append(el('strong', '', T('Never look at the Sun without real eclipse glasses.', 'Jangan pernah menatap Matahari tanpa kacamata gerhana yang asli.')), ` ${T('Sunglasses do not protect your eyes. Looking at the Moon is always safe, also during a lunar eclipse.', 'Kacamata hitam biasa tidak melindungi matamu. Melihat Bulan selalu aman, juga saat gerhana bulan.')}`);
  note.append(
    T('Not to scale: the Moon and the Earth have the right size next to each other, but there is really room for 30 Earths between them. So the path looks steeper than it is; it is tilted by only about 5°. Its dashed half lies behind the Earth. The Sun is really 109 times as wide as the Earth and almost 400 times as far away as the Moon. North is at the top.', 'Tidak sesuai skala: ukuran Bulan dibandingkan Bumi benar, tetapi jarak keduanya sebenarnya kira-kira 30 kali lebar Bumi. Karena itu, jalur Bulan tampak lebih curam; kemiringan sebenarnya hanya sekitar 5°. Bagian yang putus-putus berada di belakang Bumi. Matahari sebenarnya 109 kali lebih lebar daripada Bumi dan hampir 400 kali lebih jauh daripada Bulan. Utara ada di atas.'),
    ` ${T('Pictures: Earth by', 'Gambar: Bumi dari')} `, link('https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/', 'NASA Earth Observatory, Blue Marble'),
    T('; Moon by ', '; Bulan dari '), link('https://science.nasa.gov/svs/cgi-moon-kit/', "NASA's Scientific Visualization Studio, CGI Moon Kit"),
    T(', used under ', ', dipakai sesuai '), link('https://www.nasa.gov/nasa-brand-center/images-and-media/', T('NASA’s media guidelines', 'pedoman media NASA')), T('. Dates checked with ', '. Tanggal dicocokkan dengan '), link('https://eclipse.gsfc.nasa.gov/', T('the eclipse lists of NASA', 'daftar gerhana NASA')), '.',
  );
  // Beside the picture there is room only for the Moon; under it (phone, tablet) the sliders come first, the rest after them.
  const stacked = () => ctrlPanel.offsetTop > main.offsetTop + 40;
  let under = true;
  function arrange() {
    if (stacked() === under) return;
    under = !under;
    if (under) { below.append(result); ctrlPanel.prepend(sides, heightS.el, distS.el, placeS.el, night, time, calendar, safe, note); } else {
      below.append(result, time, safe, calendar); ctrlPanel.prepend(sides, heightS.el, distS.el, placeS.el, night, note);
    }
  }
  below.append(result);
  ctrlPanel.append(sides, heightS.el, distS.el, placeS.el, night, time, calendar, safe, note);
  registerParam('date', { get: () => (state.date == null ? '' : MOONS[state.date][0].slice(0, 10)), initial: '', set: (v) => { const i = MOONS.findIndex(([iso]) => iso.startsWith(v)); if (v && i >= 0) pick(i); } });

  const lab = labPanel({
    title: { en: 'Lab: when does the shadow hit?', id: 'Lab: kapan bayangan mengenai sasarannya?' },
    filename: 'eclipses-lab.csv',
    predict: {
      en: 'The Earth is about 12,700 km wide. At new Moon the Moon passes 8,000 km above the line from the Sun to the Earth. Does its shadow still touch the Earth? How high can the Moon pass at most, so that there is still an eclipse? Write down a number and why you think so.',
      id: 'Lebar Bumi sekitar 12.700 km. Saat bulan baru, Bulan lewat 8.000 km di atas garis dari Matahari ke Bumi. Apakah bayangannya masih menyentuh Bumi? Paling tinggi berapa Bulan boleh lewat agar masih terjadi gerhana? Tulis angkanya dan alasanmu.',
    },
    procedure: [
      { en: 'Press New Moon. Set the distance to 360,000 km and the height to 0. Press Record.', id: 'Tekan Bulan baru. Atur jarak 360.000 km dan tinggi 0. Tekan Catat.' },
      { en: 'Change only the height: record 4,000, 8,000 and 12,000 km above the line. Then look for the greatest height that still brings an eclipse. Record it too.', id: 'Ubah tingginya saja: catat 4.000, 8.000, dan 12.000 km di atas garis. Lalu cari tinggi terbesar yang masih menghasilkan gerhana. Catat juga.' },
      { en: 'Go back to height 0. Change only the distance: record 380,000 and 400,000 km.', id: 'Kembali ke tinggi 0. Ubah jaraknya saja: catat 380.000 dan 400.000 km.' },
      { en: 'Press Full Moon. Set the distance to 360,000 km. Record the heights 0, 4,000, 8,000 and 12,000 km. “Covered” is now the part of the Moon that is in the umbra.', id: 'Tekan Purnama. Atur jarak 360.000 km. Catat tinggi 0, 4.000, 8.000, dan 12.000 km. “Tertutup” sekarang berarti bagian Bulan yang berada di umbra.' },
    ],
    columns: [
      { key: 'moon', label: { en: 'Moon', id: 'Bulan' } },
      { key: 'h', label: { en: 'Height (km)', id: 'Tinggi (km)' }, format: (v) => num(v) },
      { key: 'd', label: { en: 'Distance (km)', id: 'Jarak (km)' }, format: (v) => num(v) },
      { key: 'kind', label: { en: 'Eclipse', id: 'Gerhana' } },
      { key: 'part', label: { en: 'Covered (%)', id: 'Tertutup (%)' }, format: (v) => num(v) },
    ],
    graph: false,
    sheetRows: 11,
    conclude: {
      en: 'Up to which height did you find an eclipse at new Moon, and up to which height at full Moon? The real Moon can pass up to about 36,000 km above or below the line. Why is there not an eclipse every month? Use your numbers.',
      id: 'Sampai tinggi berapa kamu menemukan gerhana saat bulan baru, dan sampai tinggi berapa saat purnama? Bulan yang sebenarnya bisa lewat sampai sekitar 36.000 km di atas atau di bawah garis. Mengapa tidak ada gerhana setiap bulan? Pakai angkamu.',
    },
    source() {
      if (state.tour) throw new Error(T('Wait until the Moon has arrived.', 'Tunggu sampai Bulan tiba.'));
      if (state.playing || state.later) throw new Error(T('Set the time back to 0 h first.', 'Kembalikan waktu ke 0 jam dulu.'));
      if (state.side === 'new' && state.away) throw new Error(T('Stand at the best place first (0 km).', 'Berdirilah di tempat terbaik dulu (0 km).'));
      const s = now(), p = s.part * 100;
      return { moon: s.side === 'new' ? T('new', 'baru') : T('full', 'purnama'), h: Math.round(s.h / 100) * 100, d: Math.round(s.d / 100) * 100, kind: T(...SHORT[s.kind]), part: p > 99 && p < 100 ? 99 : Math.round(p) };
    },
  });
  // On a phone the table is only 326 px wide: its cells may take two lines there, so that nothing has to be scrolled.
  const narrow = el('style', '', '@media (max-width:640px){.ec-lab .lab-table th,.ec-lab .lab-table td{white-space:normal;padding:4px 3px;font-family:var(--font-sans);line-height:1.25}.ec-lab .lab-table-wrap{max-height:none}}');
  lab.el.classList.add('ec-lab');
  lab.el.appendChild(narrow);
  ctrlPanel.appendChild(lab.el);

  // ---- Moving the Moon by hand
  const moonPlace = () => (G ? { x: moonX(state.side, state.d), y: G.cy - state.h * G.y } : null);
  const drag = dragHandle(cv.canvas, {
    hitTest: (x, y) => { const m = moonPlace(); return m && !state.tour && Math.hypot(x - m.x, y - m.y) < Math.max(24, G.r + 14) ? 'moon' : null; },
    onDrag(_, x, y) {
      const side = x < G.ex ? 'new' : 'full', far = (Math.abs(x - G.ex) - G.R) / G.along + M.EARTH;
      free({ side, h: clamp(Math.round((G.cy - y) / G.y / 1000) * 1000, -HIGH, HIGH), d: clamp(Math.round(far / 5000) * 5000, NEAR, FAR) });
    },
    handles: () => { const m = moonPlace(); return m ? [{ id: 'moon', ...m, label: T('Move the Moon: up and down for its height, left and right for its distance (arrow keys)', 'Gerakkan Bulan: atas dan bawah untuk tingginya, kiri dan kanan untuk jaraknya (tombol panah)') }] : []; },
    cursor: 'default',
    hoverCursor: 'grab',
  });

  let shown = -1;
  const animator = loop((dt) => {
    if (state.tour) {
      state.tour.p += dt / 2.8;
      if (state.tour.p >= 1) state.tour = null;
      dirty = true;
    } else if (state.playing) {
      const v = state.side === 'new' ? now().view : null; // the few minutes of the total or ring-shaped part pass more slowly
      state.later += dt * (v && v.kind !== 'partial' && v.kind !== 'none' ? 0.045 : v && v.cover > 0.85 ? 0.16 : 0.5);
      if (state.later >= HOURS) { state.later = 0; play(false); }
      timeS.value = Math.round(state.later * 60) / 60;
      dirty = true;
    }
    if (dirty || cv.resizes !== shown) { shown = cv.resizes; dirty = false; arrange(); draw(); }
  });
  show();
  animator.start();
  return () => { gone = true; animator.stop(); drag.destroy(); cv.destroy(); };
}

function el(tag, css = '', text = null) {
  const e = document.createElement(tag);
  if (css) e.style.cssText = css;
  if (text != null) e.textContent = text;
  return e;
}
function link(href, text) {
  const a = el('a', '', text);
  a.href = href; a.target = '_blank'; a.rel = 'noopener';
  return a;
}
function sheet() {
  const canvas = document.createElement('canvas');
  return { canvas, ctx: canvas.getContext('2d'), key: '' };
}
function outlined(ctx, text, x, y, color) {
  ctx.lineJoin = 'round'; ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(6,10,23,0.85)';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}
/** A person who stands at the origin, head up. */
function figure(ctx, h) {
  ctx.lineCap = ctx.lineJoin = 'round';
  for (const [color, more] of [['#060a17', 3], [YOU, 0]]) {
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = Math.max(2, h * 0.14) + more;
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.62); ctx.lineTo(0, -h * 0.34);
    ctx.moveTo(-h * 0.17, 0); ctx.lineTo(0, -h * 0.34); ctx.lineTo(h * 0.17, 0);
    ctx.moveTo(-h * 0.24, -h * 0.42); ctx.lineTo(0, -h * 0.6); ctx.lineTo(h * 0.24, -h * 0.42);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -h * 0.82, h * 0.18 + more / 2, 0, TAU); ctx.fill();
  }
}
