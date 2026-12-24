import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { SUN, PLANETS, EARTH_DIST, LIGHT, PICTURES } from './data.js';
import planetsUrl from './planets.webp';

const FONT = 'system-ui, -apple-system, Roboto, sans-serif', TAU = 2 * Math.PI;
const BY = Object.fromEntries([SUN, ...PLANETS].map((b) => [b.id, b]));
const far = (b) => b.dist / EARTH_DIST; // distance from the Sun, Earth = 1
const wideOf = (b) => b.diam / BY.earth.diam;
const mkm = (d) => num(d, d < 1000 ? 1 : 0); // million km
const times = (n) => num(n, n < 1.2 ? 2 : n < 100 ? 1 : 0); // “1.05 times”: with one digit Venus would be “1.1 times”
const LAP_SECONDS = 8, FLIGHT = 3, BLUR = 0.14; // BLUR: laps from one picture to the next; faster than that a planet seems to jump about or to run backwards

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const name = (b) => tr(b.name);
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div');
  below.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-3);padding:var(--space-3) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);
  const cv = createCanvas(picture, { aspect: (w) => (w < 600 ? 360 / 560 : 830 / 600) });
  cv.canvas.setAttribute('role', 'img');
  cv.canvas.style.cursor = 'pointer';

  const state = {
    view: 'orbit', planet: 'earth', dwarf: false, orbits: true, labels: true,
    t: 0, yearsPerSec: 0.5, playing: true, stopAt: null, lapOf: null, // the clock runs in Earth years
    real: false, mix: 0, zoom: 31, // real: true distances; mix goes from 0 (even rings) to 1 (true distances)
    cam: 0, from: 0, to: 0, fly: 1, stop: 0, // the flight: where the camera is, in million km
  };
  let dirty = true, size = -1, hits = [], frame = 1 / 60;
  const bands = new Set(), fast = (b) => state.playing && bands.has(b), blurred = () => list().filter(fast);
  /** Which planets are too fast to see now? With a margin, so that a planet near the limit does not flicker. True if that changed. */
  function sort() {
    let changed = false;
    for (const b of PLANETS) { const step = (frame * state.yearsPerSec) / b.year, on = step > (bands.has(b) ? 0.8 : 1) * BLUR; if (on !== bands.has(b)) { changed = true; if (on) bands.add(b); else bands.delete(b); } }
    return changed;
  }
  const sides = {}; // on which side of its planet each name stands: it stays there as long as there is room
  const list = () => PLANETS.filter((b) => state.dwarf || !b.dwarf), stops = () => [SUN, ...list()];

  let photo = null;
  const img = new Image();
  img.onload = () => { photo = img; dirty = true; };
  img.src = planetsUrl;

  // ---- Small things to draw
  const phone = () => cv.width < 600;
  function text(ctx, s, x, y, { px = 13, bold = false, align = 'left', color = '#f2f5ff' } = {}) { ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align; ctx.fillStyle = color; ctx.fillText(s, x, y); return ctx.measureText(s).width; }
  /** The body with its middle at (x, y) and the radius r of its ball. */
  function ball(ctx, b, x, y, r) {
    if (b === SUN) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, '#fffdf0'); g.addColorStop(0.55, '#fff0b8'); g.addColorStop(0.86, '#ffd45e'); g.addColorStop(1, '#f7a823');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      return;
    }
    if (!photo || r < 1.6) {
      ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      if (b.ring && r >= 1.6) { ctx.strokeStyle = b.color; ctx.lineWidth = Math.max(1, r * 0.3); ctx.beginPath(); ctx.ellipse(x, y, r * 1.95, r * 0.3, 0, 0, TAU); ctx.stroke(); }
      return;
    }
    const w = 2 * r * (b.ring?.wide ?? 1), h = (w * b.pic.h) / b.pic.w;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(photo, b.pic.x, 0, b.pic.w, b.pic.h, x - w * (b.ring?.x ?? 0.5), y - h * (b.ring?.y ?? 0.5), w, h);
  }
  const STARS = Array.from({ length: 150 }, (_, i) => { const r = (k) => { const v = Math.sin((i + 1) * k) * 43758.5453; return v - Math.floor(v); }; return [r(12.9898), r(78.233), 0.4 + 0.9 * r(37.719), 0.25 + 0.5 * r(4.581)]; });
  function sky(ctx, W, H, shift = 0, streak = 0) {
    ctx.fillStyle = '#060917'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    for (const [x, y, r, a] of STARS) { const free = y < 0.56 && Math.abs(y - 0.33) > 0.035, X = ((((x * W - (free ? shift : 0) * (0.4 + r)) % W) + W) % W), L = free ? streak * (0.4 + r) : 0; if (shift && !free && y < 0.56) continue; ctx.globalAlpha = a; ctx.fillRect(X - L / 2, y * H, Math.max(r, L), r); }
    ctx.globalAlpha = 1;
  }

  // ---- 1. Seen from above: all planets go round against the clock, the start line points up
  function orbitPlan() {
    const W = cv.width, H = cv.height, p = phone(), R = p ? W / 2 - 14 : H / 2 - 26, n = list().length;
    return { cx: p ? W / 2 : R + 34, cy: p ? R + 24 : H / 2 + 4, R, k: p ? 0.6 * (W / 360) : H / 600, ring: (b, i) => { const first = R * 0.165, even = first + (i * (R - first)) / (n - 1), real = (far(b) / state.zoom) * R; return even + (real - even) * state.mix; } };
  }
  function drawOrbits(ctx, W, H) {
    const { cx, cy, R, k, ring } = orbitPlan(), p = phone(), all = list(), px = 12.5;
    sky(ctx, W, H);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R + 13, 0, TAU); ctx.clip();
    ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - R - 13); ctx.stroke(); ctx.setLineDash([]);
    const chosen = BY[state.planet], spots = [];
    all.forEach((b, i) => {
      const r = ring(b, i), a = (TAU * state.t) / b.year;
      if (state.orbits) { ctx.strokeStyle = b === chosen ? 'rgba(255,255,255,.6)' : 'rgba(160,180,225,.32)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); }
      if (b === chosen && state.t > 0) { ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = r < 30 ? 1.5 : 3; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 - Math.min(TAU, a), true); ctx.stroke(); } // the way since the start line
      const show = b.show * k * (1 - 0.35 * state.mix), rr = state.mix > 0.5 ? Math.min(show, Math.max(1.8, r * 0.22)) : show;
      spots.push({ b, r, x: cx - r * Math.sin(a), y: cy - r * Math.cos(a), rr, inside: r <= R + 2 });
    });
    const sunR = (p ? 13 : 26) * (1 - 0.84 * state.mix), glow = ctx.createRadialGradient(cx, cy, sunR * 0.6, cx, cy, sunR * 2);
    glow.addColorStop(0, 'rgba(255,205,90,.55)'); glow.addColorStop(1, 'rgba(255,190,60,0)'); ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, sunR * 2, 0, TAU); ctx.fill();
    ball(ctx, SUN, cx, cy, sunR);
    ctx.restore();
    hits = [{ b: SUN, x: cx, y: cy, r: sunR }];
    for (const s of spots) if (fast(s.b) && s.inside) { ctx.save(); ctx.globalAlpha = 0.45; ctx.strokeStyle = s.b.color; ctx.lineWidth = 1.4 * s.rr; ctx.beginPath(); ctx.arc(cx, cy, s.r, 0, TAU); ctx.stroke(); ctx.restore(); } // too fast to see: a band along the orbit
    const seen = spots.filter((s) => s.inside && !fast(s.b));
    for (const s of seen) {
      ball(ctx, s.b, s.x, s.y, s.rr);
      if (s.b === chosen) { ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(s.x, s.y, s.rr * (s.b.ring ? 2.4 : 1) + 4, 0, TAU); ctx.stroke(); }
      hits.push({ b: s.b, x: s.x, y: s.y, r: s.rr });
    }
    const lineY = cy - R - 13, lx = cx - R * 0.52;
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(cx, lineY); ctx.lineTo(lx + 5, lineY); ctx.stroke(); ctx.setLineDash([]);
    text(ctx, T('Start line', 'Garis mulai'), lx, lineY + 4, { px: 12, align: 'right', color: '#cdd6f3' });
    if (state.labels) {
      // those that crowd around the Sun get one name together
      const crowd = seen.filter((s) => s.r < 24 && state.mix > 0.5), alone = seen.filter((s) => !crowd.includes(s)), taken = [...seen.map((s) => [s.x - s.rr - 2, s.y - s.rr - 2, s.x + s.rr + 2, s.y + s.rr + 2]), [cx - sunR, cy - sunR, cx + sunR, cy + sunR]];
      if (crowd.length) { const w = crowd.length > 1 ? T(`${name(crowd[0].b)} to ${name(crowd.at(-1).b)}`, `${name(crowd[0].b)} sampai ${name(crowd.at(-1).b)}`) : name(crowd[0].b); text(ctx, w, cx, cy + 42, { px, bold: true, align: 'center' }); taken.push([cx - 70, cy + 28, cx + 70, cy + 46]); }
      ctx.font = `600 ${px}px ${FONT}`;
      const right = p ? W : cx + R + 60;
      for (const s of alone) {
        const w = ctx.measureText(name(s.b)).width, g = s.rr * (s.b.ring ? 2.3 : 1) + 7;
        const at = { e: [s.x + g, s.y - 8], w: [s.x - g - w, s.y - 8], s: [s.x - w / 2, s.y + s.rr + 5], n: [s.x - w / 2, s.y - s.rr - 21] };
        const free = ([x, y]) => x > 2 && x + w < right - 2 && y > 1 && y + 16 < H && !taken.some((q) => x < q[2] && x + w > q[0] && y < q[3] && y + 16 > q[1]);
        const side = [sides[s.b.id] ?? 'e', 'e', 'w', 's', 'n'].find((q) => free(at[q])) ?? sides[s.b.id] ?? 'e';
        sides[s.b.id] = side;
        let [x, y] = at[side]; x = Math.max(2, Math.min(right - w - 2, x));
        taken.push([x, y, x + w, y + 16]);
        ctx.font = `600 ${px}px ${FONT}`; ctx.textAlign = 'left'; ctx.lineWidth = 3; ctx.strokeStyle = '#060917'; ctx.lineJoin = 'round'; ctx.strokeText(name(s.b), x, y + 12); ctx.fillStyle = s.b === chosen ? '#ffd24a' : '#f2f5ff'; ctx.fillText(name(s.b), x, y + 12);
      }
    }
    card(ctx, chosen, W, H, cx, cy, R);
  }
  /** The real look of the chosen one, beside the orbits (on a phone below them). */
  function card(ctx, b, W, H, cx, cy, R) {
    const p = phone(), top = cy + R + 22, x = p ? 74 : (cx + R + 40 + W) / 2, y = p ? (top + H) / 2 : 170, r = Math.min((p ? 50 : 78) / (b.ring ? 1.55 : 1), (p ? x : W - x - 8) / (b.ring?.wide ?? 1));
    ball(ctx, b, x, y, r);
    const lines = [T(`${num(b.diam, 0)} km wide`, `Lebarnya ${num(b.diam, 0)} km`)];
    if (b.ring) lines.push(T('without the rings', 'tanpa cincinnya'));
    if (b !== SUN) lines.push(T(`${mkm(b.dist)} million km`, `${mkm(b.dist)} juta km`), T('from the Sun', 'dari Matahari'), ...(p ? [T(`= ${num(far(b), 2)} × Earth’s distance`, `= ${num(far(b), 2)} × jarak Bumi`)] : [T(`= ${num(far(b), 2)} times the`, `= ${num(far(b), 2)} kali`), T('Earth’s distance', 'jarak Bumi')]));
    const lx = p ? 156 : x, ly = p ? y - (b.ring ? 43 : 34) : y + 122, align = p ? 'left' : 'center';
    text(ctx, name(b), lx, ly, { px: p ? 17 : 21, bold: true, align });
    lines.forEach((s, i) => text(ctx, s, lx, ly + (p ? 20 : 26) + i * (p ? 18 : 20), { px: p ? 13 : 14.5, align, color: '#d5ddf5' }));
  }

  // ---- 2. All sizes with one scale, and Earths side by side across the chosen one
  function drawSizes(ctx, W, H) {
    sky(ctx, W, H);
    const p = phone(), s = p ? W / 41 : W / 66, all = list(), chosen = BY[state.planet], half = (b) => (s * wideOf(b) * (b.ring?.wide ?? 1)) / 2;
    const y1 = p ? H * 0.155 : H * 0.235, rows = p ? [all.slice(0, 5), all.slice(5)] : [all], edge = p ? 26 : 46;
    hits = [];
    const sunR = (s * wideOf(SUN)) / 2;
    const top = p ? H * 0.525 : H * 0.44;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, top); ctx.clip(); ball(ctx, SUN, edge - sunR, y1, sunR);
    if (chosen === SUN) { ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(edge - sunR, y1, sunR + 2, -0.3, 0.3); ctx.stroke(); }
    ctx.restore();
    hits.push({ b: SUN, x: 0, y: y1, r: edge + 4 });
    ctx.save(); ctx.translate(edge - 14, y1); ctx.rotate(-Math.PI / 2); text(ctx, name(SUN), 0, 4, { px: 13, bold: true, align: 'center', color: '#5a3200' }); ctx.restore();
    rows.forEach((bodies, k) => {
      const y = y1 + k * H * 0.235, x0 = k ? 6 : edge + 8, sum = bodies.reduce((q, b) => q + 2 * half(b), 0), gap = (W - x0 - 8 - sum) / bodies.length;
      let x = x0 + gap / 2;
      bodies.forEach((b, i) => {
        const h = half(b), X = x + h, r = (s * wideOf(b)) / 2, small = 2 * h < 40, up = small && i % 2 === 0 && k === 0;
        x += 2 * h + gap;
        ball(ctx, b, X, y, r);
        if (b === chosen) { ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X, y, Math.max(r, 5) + 5, 0, TAU); ctx.stroke(); }
        hits.push({ b, x: X, y, r: Math.max(r, 12) });
        if (!state.labels) return;
        const reach = small && !k ? (!p && W < 780 && i === 0 ? 50 : 34) : r + 20, ty = up ? y - reach : y + reach;
        if (small && !k) { ctx.strokeStyle = 'rgba(210,220,250,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X, y + (up ? -1 : 1) * (r + 6)); ctx.lineTo(X, up ? ty + 5 : ty - 12); ctx.stroke(); }
        ctx.font = `700 12.5px ${FONT}`;
        const wide = ctx.measureText(name(b)).width / 2 + 5;
        text(ctx, name(b), Math.max(k ? wide : edge + 3 + wide, Math.min(X, W - wide)), ty, { px: 12.5, bold: true, align: 'center', color: b === chosen ? '#ffd24a' : '#f2f5ff' });
      });
    });
    // below: the chosen one with Earths side by side, or the Earth with the chosen one side by side
    const D = Math.min(p ? 200 : 260, H - top - 64, (W - 16) / (chosen.ring?.wide ?? 1)), x = W / 2, y = top + 44 + D / 2, k = wideOf(chosen), big = k >= 1 ? chosen : BY.earth, little = k >= 1 ? BY.earth : chosen, n = k >= 1 ? k : 1 / k;
    ctx.strokeStyle = 'rgba(160,180,225,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(12, top); ctx.lineTo(W - 12, top); ctx.stroke();
    text(ctx, chosen === BY.earth ? name(BY.earth) : T(`${big === SUN ? 'The Sun' : name(big)} is as wide as ${times(n)} × ${name(little)}`, `Lebar ${name(big)} = ${times(n)} × ${name(little)}`), x, top + 25, { px: p ? 14 : 16, bold: true, align: 'center' });
    ball(ctx, big, x, y, D / 2);
    if (chosen === BY.earth) return;
    const d = D / n;
    ctx.save(); ctx.beginPath(); if (d > D / 4) ctx.arc(x, y, D / 2, 0, TAU); else ctx.rect(x - D / 2, y - d / 2 - 2, D, d + 4); ctx.clip(); // the last one is cut where the big one ends
    if (d > 7) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, D / 2, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(4,8,22,.55)'; ctx.fillRect(x - D / 2, y - d / 2 - 1, D, d + 2); ctx.restore(); }
    for (let i = 0; i < n; i++) ball(ctx, little, x - D / 2 + d * (i + 0.5), y, (d / 2) * 0.96);
    ctx.restore();
  }

  // ---- 3. Sizes and distances with one scale: a flight through a picture that is almost empty
  const LEAST = 0.8; // smaller dots cannot be seen; the note under the picture says so
  function drawFlight(ctx, W, H) {
    const p = phone(), k = (p ? 170 : 250) / 1.3914, y = H * (p ? 0.3 : 0.34), all = stops(), flying = state.fly < 1, speed = flying ? Math.sin(Math.PI * state.fly) : 0;
    sky(ctx, W, H, flying ? state.fly * W * 9 : 0, speed * 46);
    hits = [];
    for (const b of all) {
      const x = W / 2 + (b.dist - state.cam) * k, r = Math.max(LEAST, (b.diam * 1e-6 * k) / 2);
      if (x < -2 * r - 40 || x > W + 2 * r + 40 || (flying && b !== SUN)) continue;
      ball(ctx, b, x, y, r);
      if (b.id === 'earth') { ctx.fillStyle = '#c9ccd4'; ctx.beginPath(); ctx.arc(x - 0.3844 * k, y, Math.max(LEAST, (3475e-6 * k) / 2), 0, TAU); ctx.fill(); text(ctx, T('Moon', 'Bulan'), x - 0.3844 * k, y + 22, { px: 12, align: 'center', color: '#d5ddf5' }); }
      if (b === SUN) { text(ctx, name(b), x, y + r + 24, { px: 16, bold: true, align: 'center' }); continue; }
      // a ring to find it, and a magnifying glass
      const R = Math.max(12, r * (b.ring ? 2.4 : 1) + 7), gx = x + (p ? 98 : 190), gr = p ? 50 : 70, gy = Math.max(gr + 6, y - (p ? 88 : 108)), a = Math.atan2(gy - y, gx - x);
      ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.moveTo(x + R * Math.cos(a), y + R * Math.sin(a)); ctx.lineTo(gx - gr * Math.cos(a), gy - gr * Math.sin(a)); ctx.stroke();
      ctx.fillStyle = '#0b1026'; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, TAU); ctx.fill(); ctx.stroke();
      ball(ctx, b, gx, gy, gr * (b.ring ? 0.4 : 0.82));
      text(ctx, T('magnified', 'diperbesar'), gx, gy + gr + 16, { px: 12, align: 'center', color: '#d5ddf5' });
      text(ctx, name(b), x, y + R + 20, { px: 16, bold: true, align: 'center' });
    }
    if (flying) text(ctx, T('nothing but empty space', 'hanya ruang kosong'), W / 2, y + 4, { px: p ? 15 : 18, align: 'center', color: 'rgba(235,240,255,.75)' });
    if (state.cam > 0) text(ctx, T(`${mkm(state.cam)} million km from the Sun`, `${mkm(state.cam)} juta km dari Matahari`), W / 2, H * 0.66, { px: p ? 16 : 20, bold: true, align: 'center', color: '#ffd24a' });
    // the whole way as a line, true to scale
    const L = 26, end = all.at(-1).dist, X = (d) => L + ((W - 2 * L) * d) / end, Y = H - (p ? 82 : 74), low = p ? 60 : 40;
    text(ctx, T('The whole way, true to scale:', 'Seluruh perjalanan, sesuai skala:'), L - 8, Y - (p ? 46 : 42), { px: 13, color: '#d5ddf5' });
    ctx.strokeStyle = 'rgba(200,212,250,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(0), Y); ctx.lineTo(X(end), Y); ctx.stroke();
    for (const b of all) { ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(X(b.dist), Y, b === SUN ? 4 : 3, 0, TAU); ctx.fill(); hits.push({ b, x: X(b.dist), y: Y, r: 6 }); }
    const near = all.filter((b) => b !== SUN && X(b.dist) < X(0) + 50 && b.dist < 400);
    text(ctx, T(`${name(SUN)}, ${name(near[0])} to ${name(near.at(-1))}`, `${name(SUN)}, ${name(near[0])} sampai ${name(near.at(-1))}`), L - 8, Y + low, { px: 12 });
    ctx.strokeStyle = 'rgba(200,212,250,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo((X(0) + X(near.at(-1).dist)) / 2, Y + 7); ctx.lineTo((X(0) + X(near.at(-1).dist)) / 2, Y + low - 13); ctx.stroke();
    let end0 = 0;
    all.filter((b) => b !== SUN && !near.includes(b)).forEach((b) => { // a name that would touch the one before stands one line lower
      const w = ctx.measureText(name(b)).width, x = Math.min(X(b.dist), W - 4 - w / 2), under = x - w / 2 < end0 + 6;
      if (under) { ctx.beginPath(); ctx.moveTo(x, Y + 7); ctx.lineTo(x, Y + 27); ctx.stroke(); }
      text(ctx, name(b), x, Y + (under ? 40 : 20), { px: 12, align: 'center' });
      if (!under) end0 = x + w / 2;
    });
    const m = X(state.cam); ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.moveTo(m, Y - 6); ctx.lineTo(m - 7, Y - 20); ctx.lineTo(m + 7, Y - 20); ctx.closePath(); ctx.fill();
  }

  // ---- Under the picture
  const sayBox = document.createElement('div'), say = document.createElement('div'), sayMore = document.createElement('div'), clock = document.createElement('div'), laps = document.createElement('div'), note = document.createElement('div'), about = document.createElement('div');
  sayBox.setAttribute('role', 'status');
  sayBox.style.cssText = 'display:grid;gap:4px;min-height:4.4em;align-content:start';
  say.style.cssText = 'font-weight:700;font-size:var(--type-md)';
  sayBox.append(say, sayMore);
  clock.style.cssText = 'font-weight:700;font-variant-numeric:tabular-nums';
  laps.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px 16px;font-variant-numeric:tabular-nums;font-size:var(--type-sm)';
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  const lapOut = {};
  const lapsHead = document.createElement('span');
  lapsHead.textContent = T('Laps since the start line:', 'Putaran sejak garis mulai:');
  lapsHead.style.width = '100%';
  laps.append(lapsHead);
  for (const b of PLANETS) { const s = document.createElement('span'); s.append(`${name(b)}\u00a0`); lapOut[b.id] = document.createElement('b'); s.append(lapOut[b.id]); laps.append(s); lapOut[b.id].box = s; }

  const credits = document.createElement('details');
  credits.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  const summary = document.createElement('summary'), creditText = document.createElement('p');
  summary.textContent = T('Pictures of the planets: NASA', 'Gambar planet: NASA');
  creditText.style.margin = '4px 0 0';
  PLANETS.forEach((b, i) => {
    const a = document.createElement('a'), [id, who] = PICTURES[i];
    a.href = id === 'epic' ? 'https://epic.gsfc.nasa.gov/?date=2016-04-18' : `https://images.nasa.gov/details/${id}`; a.target = '_blank'; a.rel = 'noopener'; a.textContent = who;
    creditText.append(`${i ? '; ' : ''}${name(b)}: `, a);
  });
  creditText.append(T(
    '. Free to use under NASA’s media guidelines. The colours of Venus are strengthened. The picture of Neptune is bluer than the planet: its real colour is a pale blue, almost like Uranus. Jupiter was put together from four pictures. The black dot on it is the shadow of its moon Europa. The small dot at the lower left of Saturn is its moon Titan, and the dark gap in the rings is the shadow of Saturn. The Earth was taken on 18 April 2016, with Indonesia near the middle. The Sun is drawn by the simulation.',
    '. Boleh dipakai sesuai pedoman media NASA. Warna Venus dipertegas. Gambar Neptunus lebih biru daripada aslinya: warna aslinya biru pucat, hampir seperti Uranus. Jupiter disusun dari empat gambar. Titik hitam di atasnya adalah bayangan bulannya, Europa. Titik kecil di kiri bawah Saturnus adalah bulannya, Titan, dan celah gelap pada cincinnya adalah bayangan Saturnus. Bumi dipotret pada 18 April 2016, dengan Indonesia di dekat tengah. Matahari digambar oleh simulasi.',
  ));
  credits.append(summary, creditText);

  const yearsText = (v) => T(`${num(v, 2)} years`, `${num(v, 2)} tahun`);
  function words() {
    const b = BY[state.planet];
    if (state.view === 'size') {
      const k = wideOf(b);
      const more = b === BY.earth ? T('Tap another planet or the Sun to compare it with the Earth.', 'Ketuk planet lain atau Matahari untuk membandingkannya dengan Bumi.')
        : k >= 1 ? T(`${times(k)} Earths side by side are as wide.`, `Lebarnya sama dengan ${times(k)} Bumi yang dijajarkan.`)
          : T(`The Earth is ${times(1 / k)} times as wide.`, `Lebar Bumi ${times(1 / k)} kali lebar ${name(b)}.`);
      const bare = b.ring ? T(' without the rings', ' tanpa cincinnya') : '';
      return [T(`${name(b)}: ${num(b.diam, 0)} km wide${bare}.`, `${name(b)}: lebarnya ${num(b.diam, 0)} km${bare}.`), `${more} ${tr(b.about)}`];
    }
    if (state.view === 'flight') {
      const all = stops(), here = all[state.stop];
      if (state.fly < 1) return [T(`On the way to ${name(here)}`, `Menuju ${name(here)}`), state.to > state.from ? T('The distance is counting up. Watch the line at the bottom of the picture.', 'Jaraknya terus bertambah. Perhatikan garis di bagian bawah gambar.') : T('You are coming closer to the Sun. Watch the line at the bottom of the picture.', 'Kamu makin dekat ke Matahari. Perhatikan garis di bagian bawah gambar.')];
      if (here === SUN) return [T('Here sizes and distances are true at the same time.', 'Di sini ukuran dan jarak sama-sama sesuai skala.'), T('This is how large the Sun is in our picture. Fly to the first planet.', 'Sebesar inilah Matahari dalam gambar kita. Terbanglah ke planet pertama.')];
      const before = all[state.stop - 1], min = here.dist / LIGHT;
      return [T(`${name(here)}: ${mkm(here.dist)} million km from the Sun`, `${name(here)}: ${mkm(here.dist)} juta km dari Matahari`),
        `${T(`${num(here.dist / 1.3914, 0)} Suns side by side would fill this gap.`, `Celah ini sama dengan ${num(here.dist / 1.3914, 0)} Matahari yang dijajarkan.`)} ${T(`Light needs ${min < 60 ? `${num(min, min < 10 ? 1 : 0)} minutes` : `${num(min / 60, 1)} hours`} for the way.`, `Cahaya memerlukan ${min < 60 ? `${num(min, min < 10 ? 1 : 0)} menit` : `${num(min / 60, 1)} jam`} untuk menempuhnya.`)} ${before === SUN ? '' : T(`Between the orbits of ${name(before)} and ${name(here)}: ${mkm(here.dist - before.dist)} million km.`, `Di antara orbit ${name(before)} dan ${name(here)}: ${mkm(here.dist - before.dist)} juta km.`)}`];
    }
    const out = state.real ? list().filter((q) => far(q) > state.zoom * 1.007) : [], miss = out.length ? T(` Outside the picture: ${out.map(name).join(', ')}.`, ` Di luar gambar: ${out.map(name).join(', ')}.`) : '';
    const quick = blurred(), rush = quick.length ? T(` Too fast to see, drawn as a band: ${quick.map(name).join(', ')}.`, ` Terlalu cepat untuk dilihat, digambar sebagai pita: ${quick.map(name).join(', ')}.`) : '';
    if (state.lapOf && state.lapOf === state.planet) return [T(`${name(b)} is back at the start line after ${yearsText(state.t)}.`, `${name(b)} kembali ke garis mulai setelah ${yearsText(state.t)}.`), T(`Its distance from the Sun: ${num(far(b), 2)} (Earth = 1). You can record this lap.`, `Jaraknya dari Matahari: ${num(far(b), 2)} (Bumi = 1). Kamu bisa mencatat putaran ini.`) + miss];
    if (b === SUN) return [T('The Sun stays in the middle.', 'Matahari tetap di tengah.'), T('Choose a planet to time a lap.', 'Pilih sebuah planet untuk mengukur satu putaran.') + miss];
    if (state.playing) return [state.stopAt ? T(`Timing one lap of ${name(b)}`, `Mengukur satu putaran ${name(b)}`) : T('The planets go round the Sun.', 'Planet-planet mengelilingi Matahari.'), T(`You look down from above the North Pole. 1 second here is ${yearsText(state.yearsPerSec)}.`, `Kamu melihat dari atas Kutub Utara. 1 detik di sini sama dengan ${yearsText(state.yearsPerSec)}.`) + rush + miss];
    if (!state.t) return [T('All planets stand on the start line.', 'Semua planet berada di garis mulai.'), T('This makes laps easy to time. In the real sky the planets never stand in one line like this.', 'Dengan begitu waktu putaran mudah diukur. Di langit sebenarnya planet tidak pernah berjajar seperti ini.') + miss];
    return [T('Paused', 'Dijeda'), `${name(b)}: ${tr(b.about)}${miss}`];
  }
  const notes = () => (state.view === 'size' ? T('The sizes are true to each other, but the distances are not: in space the planets are very far apart.', 'Ukurannya sesuai satu sama lain, tetapi jaraknya tidak: di luar angkasa planet-planet sangat berjauhan.')
    : state.view === 'flight' ? T('Sizes and distances use the same scale. That is why the planets are only dots and the picture is empty almost everywhere. Mercury, Mars, Pluto and the Moon would be even smaller than the dots you see. The streaks during the flight only show that you are moving: the real stars are so far away that they would seem to stand still. Distances are averages from middle to middle.', 'Ukuran dan jarak memakai skala yang sama. Karena itu planet hanya tampak sebagai titik dan gambarnya hampir selalu kosong. Merkurius, Mars, Pluto, dan Bulan sebenarnya lebih kecil lagi daripada titik yang terlihat. Garis-garis putih saat terbang hanya menunjukkan bahwa kamu bergerak: bintang yang sebenarnya begitu jauh sehingga akan tampak diam. Jaraknya adalah rata-rata, dari pusat ke pusat.')
      : state.real ? T('Times and distances are true. The Sun and the planets are drawn far too large: at this scale even the Sun would be no more than a tiny dot.', 'Waktu dan jaraknya sesuai kenyataan. Matahari dan planet digambar jauh terlalu besar: pada skala ini Matahari pun hanya setitik kecil.')
        : T('Only the times are true here. The distances are squeezed and the planets are drawn far too large, because otherwise you would see almost nothing. Real orbits are slightly oval.', 'Di sini hanya waktunya yang sesuai kenyataan. Jaraknya dimampatkan dan planet digambar jauh terlalu besar, karena kalau tidak, hampir tidak ada yang terlihat. Orbit sebenarnya agak lonjong.'));

  const set = (el, k, v) => { if (el[`_${k}`] !== v) { el[`_${k}`] = v; el[k] = v; } };
  function live() { // numbers that change all the time
    const b = BY[state.planet];
    set(clock, 'textContent', T(`Time: ${yearsText(state.t)}`, `Waktu: ${yearsText(state.t)}`));
    for (const q of PLANETS) { const v = state.t / q.year; set(lapOut[q.id], 'textContent', num(v, v < 100 ? 2 : 0)); lapOut[q.id].box.style.display = q.dwarf && !state.dwarf ? 'none' : ''; lapOut[q.id].box.style.color = q === b ? 'var(--color-accent, inherit)' : ''; }
  }
  // a button without a use stays reachable, so that the keyboard does not lose its place
  const shut = (b, on) => { b.el.setAttribute('aria-disabled', on); b.el.style.opacity = on ? 0.5 : ''; };
  function said() {
    dirty = true;
    const [a, b] = words(), orbit = state.view === 'orbit', flight = state.view === 'flight', planet = BY[state.planet], all = stops();
    set(say, 'textContent', a); set(sayMore, 'textContent', b); set(note, 'textContent', notes());
    const show = (el, on, how = '') => { el.style.display = on ? how : 'none'; };
    show(laps, orbit, 'flex');
    for (const el of [clock, lapB.el, playB.el, speedS.el, realT.el, orbitsT.el]) show(el, orbit);
    show(zoomS.el, orbit && state.real); show(labelsT.el, !flight); show(flyB.el, flight); show(backB.el, flight); show(againB.el, state.view !== 'size');
    set(lapB, 'label', planet === SUN ? T('Time one lap', 'Ukur satu putaran') : T(`Time one lap of ${name(planet)}`, `Ukur satu putaran ${name(planet)}`)); lapB.el.disabled = planet === SUN;
    set(playB, 'label', state.playing ? T('Pause', 'Jeda') : T('Play', 'Putar'));
    const next = all[state.stop + 1]; shut(flyB, !next); set(flyB, 'label', next ? T(`Fly to ${name(next)}`, `Terbang ke ${name(next)}`) : T('This was the last one', 'Ini yang terakhir')); shut(backB, !state.stop);
    live();
    const label = state.view === 'orbit' ? T(`The Sun with ${list().map(name).join(', ')} on rings around it, seen from above the North Pole. The planets move anticlockwise.`, `Matahari dengan ${list().map(name).join(', ')} pada lingkaran di sekelilingnya, dilihat dari atas Kutub Utara. Planet bergerak berlawanan arah jarum jam.`)
      : state.view === 'size' ? T(`The edge of the Sun and ${list().map(name).join(', ')} with one scale for the sizes.`, `Tepi Matahari dan ${list().map(name).join(', ')} dengan satu skala untuk ukurannya.`)
        : T('Black space with sizes and distances to one scale, and below it the whole way as a line.', 'Ruang gelap dengan ukuran dan jarak dalam satu skala, dan di bawahnya seluruh perjalanan sebagai garis.');
    const full = `${label} ${a}`;
    if (cv.canvas.getAttribute('aria-label') !== full) cv.canvas.setAttribute('aria-label', full);
  }

  // ---- What the reader can do
  function setView(v) { state.view = v; if (v === 'flight') { state.fly = 1; state.cam = stops()[state.stop].dist; state.planet = stops()[state.stop].id; planetS.value = state.planet; } state.playing = false; said(); }
  function choose(id) {
    const b = BY[id];
    if (b.dwarf && !state.dwarf) { state.dwarf = true; dwarfT.value = true; }
    if (state.planet !== id) state.stopAt = null;
    state.planet = id;
    planetS.value = id;
    if (state.view === 'flight') flyTo(stops().indexOf(b));
    said();
  }
  function flyTo(i) {
    if (i < 0 || i >= stops().length || (i === state.stop && state.fly >= 1)) return;
    Object.assign(state, { stop: i, from: state.cam, to: stops()[i].dist, fly: 0, planet: stops()[i].id });
    planetS.value = state.planet;
    if (anim.reduceMotion) { state.fly = 1; state.cam = state.to; }
    said();
  }
  function restart() { Object.assign(state, { t: 0, playing: false, stopAt: null, lapOf: null }); }

  const viewS = select({
    label: { en: 'What do you want to see?', id: 'Apa yang ingin kamu lihat?' }, key: 'view', value: 'orbit',
    options: [{ value: 'orbit', label: { en: '1. The way round the Sun', id: '1. Mengelilingi Matahari' } }, { value: 'size', label: { en: '2. The sizes', id: '2. Ukurannya' } }, { value: 'flight', label: { en: '3. Everything true to scale', id: '3. Semua sesuai skala' } }],
    onChange: setView,
  });
  const planetS = select({ label: { en: 'Planet or Sun', id: 'Planet atau Matahari' }, key: 'planet', value: 'earth', options: [SUN, ...PLANETS].map((b) => ({ value: b.id, label: b.name })), onChange: choose });
  const speedS = slider({ label: { en: 'Years per second', id: 'Tahun per detik' }, key: 'years-per-second', min: 0.05, max: 25, step: 0.05, value: state.yearsPerSec, format: (v) => v.toFixed(2), onInput: (v) => { state.yearsPerSec = v; said(); } });
  const realT = toggle({ label: { en: 'True distances', id: 'Jarak sesuai skala' }, key: 'true-distances', value: false, onChange: (v) => { state.real = v; if (anim.reduceMotion) state.mix = v ? 1 : 0; said(); } });
  const zoomS = slider({ label: { en: 'Picture reaches to (Earth = 1)', id: 'Gambar sampai jarak (Bumi = 1)' }, key: 'reach', min: 2, max: 40, step: 1, value: state.zoom, onInput: (v) => { state.zoom = v; said(); } });
  const dwarfT = toggle({ label: { en: 'Show the dwarf planet Pluto', id: 'Tampilkan planet kerdil Pluto' }, key: 'pluto', value: false, onChange: (v) => {
    state.dwarf = v;
    if (!v && state.planet === 'pluto') { state.planet = 'earth'; planetS.value = 'earth'; state.stopAt = null; }
    if (state.stop > list().length) { state.stop = 0; state.cam = 0; state.fly = 1; if (state.view === 'flight') { state.planet = 'sun'; planetS.value = 'sun'; } }
    said();
  } });
  const orbitsT = toggle({ label: { en: 'Show orbits', id: 'Tampilkan orbit' }, key: 'show-orbits', value: state.orbits, onChange: (v) => { state.orbits = v; said(); } });
  const labelsT = toggle({ label: { en: 'Show names', id: 'Tampilkan nama' }, key: 'show-labels', value: state.labels, onChange: (v) => { state.labels = v; said(); } });

  const lapB = button({ label: '', primary: true, onClick: () => {
    const b = BY[state.planet];
    restart();
    // a lap takes about 8 seconds on the screen; all planets keep their own pace against each other
    const pace = Math.max(0.05, Math.min(25, Math.round((b.year / LAP_SECONDS) * 20) / 20));
    state.yearsPerSec = pace; speedS.value = pace;
    if (anim.reduceMotion) { state.t = b.year; state.lapOf = b.id; } else { state.stopAt = b.year; state.playing = true; }
    said();
  } });
  const playB = button({ label: '', onClick: () => { state.playing = !state.playing; if (state.playing) state.lapOf = null; said(); } });
  const flyB = button({ label: '', primary: true, onClick: () => flyTo(state.stop + 1) });
  const backB = button({ label: { en: 'One back', id: 'Mundur satu' }, onClick: () => flyTo(state.stop - 1) });
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { if (state.view === 'flight') { state.fly = 1; state.stop = 0; state.cam = 0; state.planet = 'sun'; planetS.value = 'sun'; } else restart(); said(); } });
  for (const b of [lapB, playB, flyB, backB, againB]) b.el.style.minHeight = '44px';
  ctrlPanel.append(dwarfT.el, orbitsT.el, labelsT.el);
  // where the panel does not stand beside the picture (phone, tablet, embedded page) it lies far below, so what changes the picture stands right under it
  const picks = document.createElement('div'), tune = document.createElement('div');
  for (const el of [picks, tune]) el.style.cssText = 'display:grid;gap:var(--space-2)';
  below.append(picks, sayBox, clock, row(lapB, flyB, playB, backB, againB), tune, laps, note, credits);
  const column = window.matchMedia('(min-width: 1024px)');
  function arrange() {
    const p = !column.matches || document.body.classList.contains('is-embed');
    if (p === arrange.last) return;
    arrange.last = p;
    if (p) { picks.append(viewS.el, planetS.el); tune.append(speedS.el, realT.el, zoomS.el); } else ctrlPanel.prepend(viewS.el, planetS.el, speedS.el, realT.el, zoomS.el);
    picks.hidden = tune.hidden = !p;
    picks.style.display = tune.style.display = p ? 'grid' : 'none';
  }
  arrange();
  column.addEventListener('change', arrange);

  cv.canvas.addEventListener('click', (e) => {
    const { x, y } = cv.at(e);
    let best = null, near = 28;
    for (const h of hits) { const d = Math.max(0, Math.hypot(h.x - x, h.y - y) - h.r); if (d < near) { near = d; best = h.b; } }
    if (best) choose(best.id);
  });

  const labTexts = {
    title: { en: 'Lab: how long is one lap?', id: 'Lab: berapa lama satu putaran?' },
    filename: 'solar-system-lab.csv',
    sheetRows: 5,
    graph: { x: 'a', y: 'T' },
    predict: {
      en: 'Jupiter is about 5 times as far from the Sun as the Earth. So its way round the Sun is about 5 times as long. The Earth needs 1 year for one lap. Will Jupiter need about 5 years, less, or more? Say why.',
      id: 'Jarak Jupiter dari Matahari sekitar 5 kali jarak Bumi. Jadi lintasannya mengelilingi Matahari juga sekitar 5 kali lebih panjang. Bumi memerlukan 1 tahun untuk satu putaran. Apakah Jupiter memerlukan sekitar 5 tahun, kurang, atau lebih? Jelaskan alasanmu.',
    },
    procedure: [
      { en: 'Choose “1. The way round the Sun” and the planet Earth. Press “Time one lap of Earth”. When it is back at the start line, press Record.', id: 'Pilih “1. Mengelilingi Matahari” dan planet Bumi. Tekan “Ukur satu putaran Bumi”. Setelah Bumi kembali ke garis mulai, tekan Catat.' },
      { en: 'Do the same with Saturn, Mercury, Mars and Jupiter. Only the planet changes.', id: 'Lakukan hal yang sama dengan Saturnus, Merkurius, Mars, dan Jupiter. Yang berubah hanya planetnya.' },
      { en: 'For each planet divide the time by the distance. With the Earth you get 1. A planet as fast as the Earth would get 1 too.', id: 'Untuk setiap planet, bagilah waktunya dengan jaraknya. Untuk Bumi hasilnya 1. Planet yang secepat Bumi juga akan mendapat 1.' },
    ],
    columns: [
      { key: 'planet', label: { en: 'Planet', id: 'Planet' }, format: (v) => { const b = PLANETS.find((q) => [q.name.en, q.name.id].includes(v)); return b ? name(b) : v; } }, // also for rows saved in the other language
      { key: 'a', label: { en: 'Distance (Earth=1)', id: 'Jarak (Bumi=1)' }, format: (v) => v.toFixed(2) },
      { key: 'T', label: { en: 'Years', id: 'Tahun' }, format: (v) => v.toFixed(2) },
    ],
    conclude: {
      en: 'Do the far planets need longer only because their way is longer? Or do they also move more slowly? Use the numbers of two planets.',
      id: 'Apakah planet yang jauh memerlukan waktu lebih lama hanya karena lintasannya lebih panjang? Atau geraknya juga lebih lambat? Gunakan angka dari dua planet.',
    },
    source: () => {
      const b = BY[state.planet];
      if (state.view !== 'orbit') throw new Error(T('First choose “1. The way round the Sun”.', 'Pilih dulu “1. Mengelilingi Matahari”.'));
      if (state.playing && state.stopAt) throw new Error(T('Wait until the lap is complete.', 'Tunggu sampai putarannya selesai.'));
      if (!state.lapOf || state.lapOf !== b.id) throw new Error(T('First press “Time one lap”.', 'Tekan dulu “Ukur satu putaran”.'));
      return { planet: name(b), a: Number(far(b).toFixed(2)), T: Number(b.year.toFixed(2)) };
    },
  };
  const lab = labPanel(labTexts);
  ctrlPanel.appendChild(lab.el);

  const anim = loop((dt) => {
    frame += (dt - frame) * 0.05;
    if (state.playing && state.view === 'orbit') {
      if (sort()) said();
      state.t += dt * state.yearsPerSec;
      dirty = true;
      if (state.stopAt && state.t >= state.stopAt) { Object.assign(state, { t: state.stopAt, stopAt: null, playing: false, lapOf: state.planet }); said(); } else live();
    }
    const goal = state.real ? 1 : 0;
    if (state.mix !== goal) { state.mix = Math.abs(goal - state.mix) < dt * 1.2 ? goal : state.mix + Math.sign(goal - state.mix) * dt * 1.2; dirty = true; }
    if (state.fly < 1) {
      state.fly = Math.min(1, state.fly + dt / FLIGHT);
      const e = state.fly < 0.5 ? 4 * state.fly ** 3 : 1 - (2 - 2 * state.fly) ** 3 / 2;
      state.cam = state.fly >= 1 ? state.to : state.from + (state.to - state.from) * e;
      dirty = true;
      if (state.fly >= 1) said();
    }
    if (size !== cv.resizes) { size = cv.resizes; dirty = true; }
    if (!dirty || cv.width < 200) return; // while the page is printed the picture can be a few pixels wide
    dirty = false;
    (state.view === 'size' ? drawSizes : state.view === 'flight' ? drawFlight : drawOrbits)(cv.ctx, cv.width, cv.height);
  });
  if (anim.reduceMotion) state.playing = false;
  said();
  anim.start();
  return () => { anim.stop(); column.removeEventListener('change', arrange); cv.destroy(); };
}
