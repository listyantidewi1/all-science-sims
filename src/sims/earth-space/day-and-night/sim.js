import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { createGlobe, loadMaps, project } from './globe.js';
import { drawGround, sunAt, sunHeight, shadowLength } from './ground.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

// `utc`: hours between the clock there and Universal Time (standard time, so without summer time).
const UNIFORM = [[250, 250, 246], [196, 42, 46], [196, 42, 46]];
const CITIES = [
  { id: 'jakarta', name: 'Jakarta', zone: 'WIB', lat: -6.2, lon: 106.8, utc: 7, color: '#ff9ed2', clothes: UNIFORM },
  { id: 'makassar', name: 'Makassar', zone: 'WITA', lat: -5.1, lon: 119.4, utc: 8, color: '#ffd166', clothes: UNIFORM },
  { id: 'jayapura', name: 'Jayapura', zone: 'WIT', lat: -2.5, lon: 140.7, utc: 9, color: '#9be564', clothes: UNIFORM },
  { id: 'london', name: 'London', zone: '', lat: 51.5, lon: -0.1, utc: 0, color: '#ffb27a', clothes: [[84, 130, 190], [64, 70, 88], null] },
  { id: 'new-york', name: 'New York', zone: '', lat: 40.7, lon: -74, utc: -5, color: '#8be9e0', clothes: [[226, 176, 60], [58, 84, 134], null] },
];
const SIDE = 12;      // degrees: from the side we look a little from the north, so that the pole can be seen
const LIMIT = 2000;   // cm: a longer shadow cannot be measured in a yard
const TAU = Math.PI * 2;
const STARS = Array.from({ length: 90 }, (_, i) => [((i * 97 + 13) % 211) / 211, ((i * 53 + 7) % 157) / 157, 0.45 + (i % 4) * 0.25]);
const wrap = (v, n) => ((v % n) + n) % n;
const clock = (h, dot = T(':', '.')) => { const m = Math.round(h * 60); return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}${dot}${String(m % 60).padStart(2, '0')}`; };

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  main.appendChild(canvasWrap);
  const below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-2);padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const clocks = document.createElement('div');
  clocks.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:var(--space-2)';
  clocks.setAttribute('role', 'group');
  clocks.setAttribute('aria-label', T('Clocks: choose a city', 'Jam dunia: pilih kota'));
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
  note.append(
    `${T('A day around 21 March or 23 September, with standard time on the clocks. Not to scale: the Sun is really much larger and much farther away. Clouds are left out.', 'Hari di sekitar 21 Maret atau 23 September, dengan waktu standar pada jam. Tidak sesuai skala: Matahari sebenarnya jauh lebih besar dan jauh lebih jauh. Awan tidak digambar.')} `,
    `${T('Pictures of the Earth', 'Gambar Bumi')}: `,
    link('https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/', 'NASA Earth Observatory, Blue Marble'),
    T(' and ', ' dan '),
    link('https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/', 'Black Marble'),
    T(' (free to use under NASA’s media guidelines; colours made brighter).', ' (boleh dipakai sesuai pedoman media NASA; warnanya dicerahkan).'),
  );
  below.append(facts, clocks, note); // the time comes before them, see the controls
  main.appendChild(below);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const width = canvasWrap.clientWidth || 600;
  const cv = createCanvas(canvasWrap, { aspect: width < 540 ? 0.61 : width < 760 ? 1.5 : 1.72 });
  cv.canvas.setAttribute('role', 'img');

  // now: Universal Time in hours. 08:00 there is 15:00 in Jakarta, when Indonesia faces us.
  const state = { city: 0, now: 8, view: 'side', tilt: SIDE, playing: false, maps: null, failed: false };
  const city = () => CITIES[state.city];
  const clockOf = (c) => wrap(state.now + c.utc, 24);
  const solar = (c) => wrap(state.now + c.lon / 15, 24); // hours by the Sun: 12 when it is highest
  const sunOver = (c) => sunAt(c.lat, solar(c));
  const facing = () => wrap((18 - state.now) * 15 + 180, 360) - 180; // the longitude in the middle: 18:00 by the Sun
  const word = (c) => (sunOver(c).u > 0 ? T('day', 'siang') : T('night', 'malam'));

  const globe = createGlobe(), small = createGlobe();
  let gone = false, dirty = true;
  loadMaps(new URL('./earth.webp', import.meta.url).href, new URL('./night.webp', import.meta.url).href)
    .then((maps) => { if (!gone) { state.maps = maps; dirty = true; } }, () => { state.failed = true; dirty = true; });

  // ---- The picture
  let G = null;
  function layout() {
    const W = cv.width, H = cv.height, tall = W < H;
    const space = tall ? { x: 0, y: 0, w: W, h: Math.round(H * 0.55) } : { x: 0, y: 0, w: Math.round(W * 0.54), h: H };
    const land = tall ? { x: 0, y: space.h, w: W, h: H - space.h } : { x: space.w, y: 0, w: W - space.w, h: H };
    const R = Math.min(space.w * 0.3, space.h * 0.325), r = Math.max(32, R * 0.36);
    G = {
      W, H, tall, space, land, R, cx: space.x + space.w * 0.535, cy: space.y + space.h * (tall ? 0.475 : 0.46),
      small: { R: r, cx: space.x + space.w - r - 12, cy: space.y + space.h - r - 24 },
    };
  }
  const spot = (lat, lon, g = G, tilt = state.tilt) => { const p = project(lat, lon, facing(), tilt); return { x: g.cx + p.x * g.R, y: g.cy - p.y * g.R, z: p.z, dx: p.x, dy: p.y }; };

  function draw() {
    layout();
    const { ctx } = cv, { space, land, R, cx, cy } = G;
    if (G.W < 40) return;
    drawSpace(ctx, space, cx, cy, R);
    const c = city(), sun = sunOver(c);
    const { dark } = drawGround(ctx, land, c, sun, T);
    ctx.fillStyle = dark ? '#f8fafc' : '#0b1220';
    ctx.textAlign = 'left';
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillText(c.name, land.x + 12, land.y + 22);
    ctx.font = '700 26px system-ui, sans-serif';
    ctx.fillText(clock(clockOf(c)), land.x + 12, land.y + 48);
    const cw = ctx.measureText(clock(clockOf(c))).width;
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.fillText([c.zone, word(c)].filter(Boolean).join(' · '), land.x + 20 + cw, land.y + 47);
    ctx.fillStyle = '#334155';
    if (G.tall) ctx.fillRect(0, land.y - 1, G.W, 2); else ctx.fillRect(land.x - 1, 0, 2, G.H);
    tell(c, sun);
  }

  function drawSpace(ctx, box, cx, cy, R) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(box.x, box.y, box.w, box.h);
    ctx.clip();
    ctx.fillStyle = '#060a17';
    ctx.fillRect(box.x, box.y, box.w, box.h);
    ctx.fillStyle = '#dbe4f5';
    for (const [a, b, r] of STARS) { if (b * box.h < 48 || (b * box.h > box.h - 30 && a > 0.2)) continue; ctx.globalAlpha = 0.35 + r * 0.4; ctx.beginPath(); ctx.arc(box.x + a * box.w, box.y + b * box.h, r, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;

    // the Sun at the edge, and its light: the rays run side by side because the Sun is so far away
    const sx = box.x - R * 0.12, sr = R * 0.42;
    const glow = ctx.createRadialGradient(sx, cy, sr * 0.7, sx, cy, sr * 2.3);
    glow.addColorStop(0, 'rgba(255,226,130,0.95)');
    glow.addColorStop(0.3, 'rgba(255,190,70,0.4)');
    glow.addColorStop(1, 'rgba(255,170,50,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(box.x, cy - sr * 2.4, sr * 2.6, sr * 4.8);
    const face = ctx.createRadialGradient(sx, cy, 0, sx, cy, sr);
    face.addColorStop(0, '#fffbe6');
    face.addColorStop(0.75, '#ffe07a');
    face.addColorStop(1, '#ffb938');
    ctx.fillStyle = face;
    ctx.beginPath(); ctx.arc(sx, cy, sr, 0, TAU); ctx.fill();
    ctx.strokeStyle = ctx.fillStyle = 'rgba(255,214,102,0.8)';
    ctx.lineWidth = 1.6;
    const rays = [];
    for (const k of [-0.8, -0.4, 0, 0.4, 0.8]) {
      const y = cy + k * R, from = box.x + (Math.abs(k) < 0.42 ? sr * 1.05 : sr * 0.55) + 4, to = cx - Math.sqrt(1 - k * k) * R - 9;
      if (to - from < 12) continue;
      rays.push([from, y - 4, to - from, 8]);
      ctx.beginPath(); ctx.moveTo(from, y); ctx.lineTo(to - 5, y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(to, y); ctx.lineTo(to - 8, y - 4); ctx.lineTo(to - 8, y + 4); ctx.fill();
    }

    const taken = [];
    axis(ctx, G, state.tilt, true, taken);
    ball(ctx, globe, G, state.tilt, 600);
    axis(ctx, G, state.tilt, false, taken);
    if (state.tilt < 60) indonesia(ctx, taken);
    pins(ctx, taken, rays);

    // the same moment, seen from the other place
    const other = state.view === 'side' ? 90 : SIDE, s = G.small;
    ball(ctx, small, s, other, 200);
    ctx.strokeStyle = 'rgba(148,163,184,0.8)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(s.cx, s.cy, s.R + 3, 0, TAU); ctx.stroke();
    const p = spot(city().lat, city().lon, s, other), rim = Math.hypot(p.dx, p.dy) > 0.9 ? 1 : 0;
    if (p.z > 0 || (other === 90 && rim)) dot(ctx, p.x, p.y, 4.5, city().color);
    else ring(ctx, p.x, p.y, 4, city().color);

    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(other === 90 ? T('the same, from above the North Pole', 'Bumi yang sama, dari atas Kutub Utara') : T('the same, from the side', 'Bumi yang sama, dari samping'), box.x + box.w - 10, box.y + box.h - 8);
    ctx.textAlign = 'left';
    ctx.font = '700 14px system-ui, sans-serif';
    ctx.fillStyle = '#f1f5f9';
    ctx.fillText(state.view === 'side' ? T('The Earth from the side', 'Bumi dari samping') : T('The Earth from above the North Pole', 'Bumi dari atas Kutub Utara'), box.x + 12, box.y + 21);
    if (!state.maps) {
      ctx.font = '600 12px system-ui, sans-serif';
      outlined(ctx, state.failed ? T('The picture of the Earth did not load.', 'Gambar Bumi gagal dimuat.') : T('Loading the picture of the Earth…', 'Memuat gambar Bumi…'), box.x + 12, box.y + box.h - (box.w < 540 ? 24 : 8), '#f1f5f9');
    }
    ctx.restore();
  }

  function ball(ctx, view, g, tilt, most) {
    if (state.maps) {
      const w = 2 * g.R * view.EDGE, dpr = cv.canvas.width / cv.width;
      const moving = state.playing || Math.abs(state.tilt - goal()) > 0.01;
      const seen = view.paint(state.maps, facing(), tilt, Math.min(most, w * dpr, moving ? most * 0.75 : most));
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(seen, g.cx - w / 2, g.cy - w / 2, w, w);
      return;
    }
    // without the map: a plain ball, lit on the right side
    ctx.fillStyle = '#0b1b3a';
    ctx.beginPath(); ctx.arc(g.cx, g.cy, g.R, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath(); ctx.arc(g.cx, g.cy, g.R, Math.PI / 2, Math.PI * 1.5); ctx.fill();
  }

  // The line the Earth turns about, with an arrow for the direction of the turn.
  function axis(ctx, g, tilt, behind, taken) {
    const a = (tilt * Math.PI) / 180, up = Math.cos(a), top = 1.16;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    if (behind) { // the far end sticks out below
      ctx.beginPath(); ctx.moveTo(g.cx, g.cy); ctx.lineTo(g.cx, g.cy + g.R * top * up); ctx.stroke();
      return;
    }
    const pole = { x: g.cx, y: g.cy - g.R * up }, end = { x: g.cx, y: g.cy - g.R * top * up };
    ctx.beginPath(); ctx.moveTo(pole.x, pole.y); ctx.lineTo(end.x, end.y); ctx.stroke();
    dot(ctx, pole.x, pole.y, 3.5, '#f8fafc');
    const flat = Math.sin(a), rx = g.R * (0.24 + 0.88 * flat ** 2), ry = rx * Math.max(0.3, flat);
    const y = end.y + g.R * 0.03 * (1 - flat);
    // seen from the north the turn is anticlockwise: near us it goes to the right
    ctx.strokeStyle = ctx.fillStyle = '#7dd3fc';
    ctx.lineWidth = 2.5;
    const [from, to] = flat > 0.7 ? [Math.PI * 0.98, Math.PI * 0.16] : [Math.PI * 1.05, Math.PI * 0.06];
    const arcAt = (k) => ({ x: g.cx + Math.cos(k) * rx, y: y + Math.sin(k) * ry });
    const half = flat > 0.7 ? 1 : 0;
    ctx.beginPath();
    if (half) ctx.ellipse(g.cx, g.cy, rx, rx, 0, -Math.PI * 0.06, -Math.PI * 0.34, true); else ctx.ellipse(g.cx, y, rx, ry, 0, from, to, true);
    ctx.stroke();
    const k = half ? -Math.PI * 0.34 : to, tip = half ? { x: g.cx + Math.cos(k) * rx, y: g.cy + Math.sin(k) * rx } : arcAt(k);
    const dir = half ? k - Math.PI / 2 : Math.atan2(-Math.cos(k) * ry, Math.sin(k) * rx);
    ctx.save();
    ctx.translate(tip.x, tip.y);
    ctx.rotate(dir);
    ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-4, -5.5); ctx.lineTo(-4, 5.5); ctx.fill();
    ctx.restore();
    ctx.font = '600 12px system-ui, sans-serif';
    const text = T('turns to the east', 'berputar ke timur'), tw = ctx.measureText(text).width;
    const tx = Math.min(tip.x + (half ? 6 : 14), G.space.x + G.space.w - tw - 8), ty = half ? Math.max(tip.y - 10, G.space.y + 39) : tip.y + 1;
    outlined(ctx, text, tx, ty, '#bae6fd');
    taken.push([tx, ty - 12, tw, 16], ...(half ? [[g.cx + rx * 0.72 - 14, g.cy - rx * 0.72 - 14, 28, 28], [g.cx + rx - 14, g.cy - rx * 0.45, 14, 24]] : []));
    ctx.font = '600 11px system-ui, sans-serif';
    const np = T('North Pole', 'Kutub Utara'), nw = ctx.measureText(np).width;
    let nx = g.cx - rx - 8 - nw, ny = end.y + 4;
    if (half) { // beside the pole, where no city is
      const dots = CITIES.map((c) => spot(c.lat, c.lon));
      [nx, ny] = [[8, -7], [-nw - 8, -7], [8, 17], [-nw - 8, 17]].map(([a, b]) => [pole.x + a, pole.y + b])
        .find(([a, b]) => !dots.some((d) => d.x > a - 8 && d.x < a + nw + 8 && d.y > b - 19 && d.y < b + 10)) ?? [pole.x + 8, pole.y - 7];
    }
    outlined(ctx, np, nx, ny, '#f8fafc');
    taken.push([nx, ny - 11, nw, 14], [pole.x - 6, pole.y - 6, 12, 12]);
  }

  // A frame on the ball around the islands from Sabang to Merauke.
  function indonesia(ctx, taken) {
    const pts = [];
    for (let l = 95; l <= 141; l += 2) pts.push([6, l]);
    for (let a = 6; a >= -11; a -= 1) pts.push([a, 141]);
    for (let l = 141; l >= 95; l -= 2) pts.push([-11, l]);
    for (let a = -11; a <= 6; a += 1) pts.push([a, 95]);
    ctx.strokeStyle = 'rgba(253,224,71,0.95)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    let pen = false;
    for (const [a, l] of pts) {
      const p = spot(a, l);
      if (p.z <= 0) { pen = false; continue; }
      if (pen) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y);
      pen = true;
    }
    ctx.stroke();
    ctx.setLineDash([]);
    const mid = spot(-13.5, 118);
    if (mid.z < 0.3) return;
    ctx.font = '700 13px system-ui, sans-serif';
    const w = ctx.measureText('Indonesia').width;
    outlined(ctx, 'Indonesia', mid.x - w / 2, mid.y + 12, '#fde047');
    taken.push([mid.x - w / 2, mid.y, w, 16]);
  }

  // Cities: the chosen one has a name tag, the others a small name where there is room.
  function pins(ctx, taken, rays) {
    const above = state.tilt > 60;
    const list = CITIES.map((c, i) => {
      const p = spot(c.lat, c.lon), r = Math.hypot(p.dx, p.dy);
      // From above the North Pole, Indonesia lies just past the edge: its pins stick out there.
      const edge = above && r > 0.95 && p.z < 0.05, k = edge ? 1.035 / r : 1;
      return { c, i, x: G.cx + p.dx * k * G.R, y: G.cy - p.dy * k * G.R, seen: p.z > 0 || edge, dx: p.dx, dy: p.dy };
    });
    for (const p of list) taken.push([p.x - 5, p.y - 5, 10, 10]);
    for (const p of [...list].sort((a, b) => (b.i === state.city) - (a.i === state.city))) {
      const chosen = p.i === state.city;
      if (!p.seen && !chosen) continue;
      const text = p.seen ? p.c.name : T(`${p.c.name}: on the far side`, `${p.c.name}: di sisi belakang`);
      ctx.font = `${chosen ? 700 : 600} ${chosen ? 13 : 11}px system-ui, sans-serif`;
      const pad = chosen ? 7 : 2, w = ctx.measureText(text).width + pad * 2, h = chosen ? 22 : 14;
      const spots = [[12, -h - 8], [-w - 12, -h - 8], [12, 8], [-w - 12, 8], [-w / 2, -h - 14], [-w / 2, 14], [-w / 2, -h - 32], [-w / 2, 32], [12, -h - 30], [-w - 12, -h - 30], [12, 30], [-w - 12, 30]];
      if (above && !p.seen) spots.reverse();
      // Jakarta lies west of the others: with its tag on the left there is room for their names, but not over the Sun
      if (p.i === 0 && p.seen && !above && p.x - w - 12 > G.space.x + G.R * 0.34) spots.unshift(spots[1]);
      const free = spots.map(([a, b]) => [p.x + a, p.y + b, w, h]).filter((q) => inside(q) && !taken.some((t) => over(q, t)));
      // a name belongs beside its own dot, not beside that of another city
      const others = list.filter((o) => o !== p && o.seen), beside = (q) => others.every((o) => gap(q, p) + 3 < gap(q, o));
      const at = chosen ? free[0] : free.find((q) => beside(q) && !rays.some((t) => over(q, t))) ?? free.find(beside) ?? free[0];
      if (at) {
        taken.push(at);
        if (chosen || gap(at, p) > 18 || !beside(at)) {
          ctx.strokeStyle = p.c.color;
          ctx.lineWidth = chosen ? 1.5 : 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(Math.max(at[0], Math.min(p.x, at[0] + w)), Math.max(at[1], Math.min(p.y, at[1] + h))); ctx.stroke();
        }
        if (chosen) {
          ctx.fillStyle = p.c.color;
          ctx.beginPath(); ctx.roundRect(...at, 7); ctx.fill();
          ctx.fillStyle = '#0b1220';
          ctx.fillText(text, at[0] + pad, at[1] + 15.5);
        } else outlined(ctx, text, at[0] + pad, at[1] + 11, p.c.color);
      }
      if (p.seen) dot(ctx, p.x, p.y, chosen ? 7 : 4, p.c.color); else ring(ctx, p.x, p.y, 6, p.c.color);
    }
  }
  const inside = ([x, y, w, h]) => x > G.space.x + 4 && y > G.space.y + 28 && x + w < G.space.x + G.space.w - 4 && y + h < G.space.y + G.space.h - 4 && Math.hypot(Math.max(x, Math.min(G.small.cx, x + w)) - G.small.cx, Math.max(y, Math.min(G.small.cy, y + h)) - G.small.cy) > G.small.R + 4;
  const over = ([a, b, c, d], [x, y, w, h]) => a < x + w + 2 && a + c + 2 > x && b < y + h + 2 && b + d + 2 > y;
  const gap = ([x, y, w, h], p) => Math.hypot(Math.max(x - p.x, 0, p.x - x - w), Math.max(y - p.y, 0, p.y - y - h)); // from a box to a dot
  const dot = (ctx, x, y, r, color) => { ctx.fillStyle = color; ctx.strokeStyle = '#0b1220'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke(); };
  const ring = (ctx, x, y, r, color) => { ctx.strokeStyle = color; ctx.lineWidth = 1.8; ctx.setLineDash([3, 2.5]); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.setLineDash([]); };
  const outlined = (ctx, text, x, y, color) => { ctx.lineJoin = 'round'; ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(6,10,23,0.85)'; ctx.strokeText(text, x, y); ctx.fillStyle = color; ctx.fillText(text, x, y); };

  // ---- What the page says
  const shadowText = (cm) => (cm == null ? T('none', 'tidak ada') : cm > LIMIT ? T('longer than 20 m', 'lebih dari 20 m') : `${num(Math.round(cm))} cm`);
  let told = '', described = '';
  function tell(c, sun) {
    const cm = shadowLength(sun), high = sunHeight(sun);
    const parts = [
      [T('City', 'Kota'), `${c.name}, ${clock(clockOf(c))} ${c.zone}`.trim()],
      [T('Height of the Sun', 'Tinggi Matahari'), sun.u > 0 ? `${num(Math.round(high))}° ${T('above the horizon', 'di atas cakrawala')}` : T('below the horizon', 'di bawah cakrawala')],
      [T('Shadow of the 1 m stick', 'Bayangan tongkat 1 m'), shadowText(cm)],
    ].map(([a, b]) => `<span>${a}: <b>${b}</b></span>`).join('');
    if (parts !== told) { told = parts; facts.innerHTML = parts; }
    for (const [i, b] of clockBtns.entries()) {
      const o = CITIES[i], days = Math.floor((clockOf(c) + o.utc - c.utc) / 24);
      const when = days < 0 ? T('yesterday', 'kemarin') : days > 0 ? T('tomorrow', 'besok') : '';
      const up = sunOver(o).u > 0, text = `${o.name}|${o.zone}|${clock(clockOf(o))}|${up}|${when}|${i === state.city}`;
      if (b.dataset.text === text) continue;
      b.dataset.text = text;
      b.innerHTML = `<span style="font-weight:600">${o.name}${o.zone ? ` <small>(${o.zone})</small>` : ''}</span><span style="font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.15">${clock(clockOf(o))}</span><span style="font-size:12px">${up ? '☀' : '☾'} ${word(o)}${when ? `, ${when}` : ''}</span>`;
      b.setAttribute('aria-pressed', String(i === state.city));
      b.style.borderColor = i === state.city ? 'var(--accent)' : '';
      b.style.boxShadow = i === state.city ? 'inset 0 0 0 1px var(--accent)' : '';
    }
    // for students who cannot see the picture: while the Earth turns a new text at each full hour, not at each frame
    const key = `${c.id} ${state.playing ? Math.floor(clockOf(c)) : clock(clockOf(c))} ${sun.u > 0} ${state.view}`;
    if (key !== described) {
      described = key;
      const others = CITIES.filter((o) => o !== c).map((o) => `${o.name}: ${word(o)}`).join(', ');
      cv.canvas.setAttribute('aria-label', T(
        `The Sun shines from the left on the turning Earth. In ${c.name} it is ${clock(clockOf(c))}, ${word(c)}. Shadow of the stick: ${shadowText(cm)}. ${others}.`,
        `Matahari bersinar dari kiri ke Bumi yang berputar. Di ${c.name} pukul ${clock(clockOf(c))}, ${word(c)}. Bayangan tongkat: ${shadowText(cm)}. ${others}.`,
      ));
    }
  }

  // ---- Controls
  const clockBtns = CITIES.map((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn';
    b.style.cssText = 'display:grid;gap:1px;justify-items:start;align-content:start;text-align:left;padding:8px 10px;min-height:64px;line-height:1.3';
    b.addEventListener('click', () => { choose(i); b.dispatchEvent(new Event('change', { bubbles: true })); }); // the shared link follows
    clocks.appendChild(b);
    return b;
  });
  function choose(i) { // the moment stays the same; only the place changes
    state.city = i;
    timeS.value = clockOf(city());
    dirty = true;
  }
  registerParam('city', {
    get: () => city().id, initial: CITIES[0].id,
    // a link says what the clock there shows, so here the time stays and not the moment
    set: (v) => { const i = CITIES.findIndex((c) => c.id === v), h = timeS.value; if (i >= 0) { state.city = i; setClock(h); timeS.value = h; dirty = true; } },
  });
  const setClock = (h) => { state.now = wrap(h - city().utc, 24); };
  const timeS = slider({ label: { en: 'Time in the chosen city', id: 'Waktu di kota yang dipilih' }, key: 'time', min: 0, max: 24, step: 0.25, value: 15, format: (h) => clock(h),
    onInput: (v) => { pause(); setClock(v); } });
  const viewS = select({ label: { en: 'Look at the Earth', id: 'Lihat Bumi' }, key: 'view', value: 'side',
    options: [
      { value: 'side', label: { en: 'from the side', id: 'dari samping' } },
      { value: 'pole', label: { en: 'from above the North Pole', id: 'dari atas Kutub Utara' } },
    ],
    onChange: (v) => { state.view = v; if (animator.reduceMotion) state.tilt = goal(); } });
  const goal = () => (state.view === 'side' ? SIDE : 90);
  const big = (b) => { b.el.style.minHeight = '46px'; return b; };
  const label = () => (state.playing ? { en: '❚❚ Pause', id: '❚❚ Jeda' } : { en: '▶ Let the Earth turn', id: '▶ Putar Bumi' });
  const playBtn = big(button({ label: label(), primary: true, onClick: () => { state.playing = !state.playing; playBtn.label = label(); } }));
  function pause() { if (state.playing) { state.playing = false; playBtn.label = label(); } }
  const presets = [[7, 'Morning', 'Pagi'], [12, 'Midday', 'Tengah hari'], [17, 'Late afternoon', 'Sore'], [21, 'Evening', 'Malam']]
    .map(([h, en, id]) => big(button({ label: { en: `${en} ${clock(h, ':')}`, id: `${id} ${clock(h, '.')}` }, onClick: () => { pause(); setClock(h); timeS.value = h; } })));
  const time = document.createElement('div'); // right under the picture, so that a phone shows both at once
  time.style.cssText = 'display:grid;gap:var(--space-2)';
  time.append(timeS.el, row(playBtn));
  below.prepend(time);
  ctrlPanel.append(row(...presets), viewS.el);

  const lab = labPanel({
    title: { en: 'Lab: the shadow of a stick', id: 'Lab: bayangan sebuah tongkat' },
    filename: 'day-and-night-lab.csv',
    predict: {
      en: 'The stick is 1 metre long. When is its shadow shortest: at 9 in the morning, at 12 noon or at 3 in the afternoon? Why do you think so?',
      id: 'Panjang tongkat 1 meter. Kapan bayangannya paling pendek: pukul 9 pagi, pukul 12 siang, atau pukul 3 sore? Mengapa menurutmu begitu?',
    },
    procedure: [
      { en: 'Choose Jakarta. Set the time to 07:00 and press Record.', id: 'Pilih Jakarta. Atur waktu ke 07.00, lalu tekan Catat.' },
      { en: 'Stay in Jakarta. Do the same at 09:00, 12:00, 15:00 and 17:00.', id: 'Tetap di Jakarta. Lakukan hal yang sama pada 09.00, 12.00, 15.00, dan 17.00.' },
      { en: 'Now set 21:00 and record.', id: 'Sekarang atur ke 21.00, lalu catat.' },
      { en: 'Do not touch the time. Choose New York and record.', id: 'Jangan ubah waktunya. Pilih New York, lalu catat.' },
    ],
    columns: [
      { key: 'city', label: { en: 'City', id: 'Kota' } },
      { key: 'time', label: { en: 'Clock there', id: 'Jam di sana' }, format: (v) => (typeof v === 'number' ? clock(v) : v) },
      { key: 'shadow', label: { en: 'Shadow (cm)', id: 'Bayangan (cm)' }, format: (v) => (typeof v === 'number' ? v.toFixed(0) : v) },
      { key: 'dn', label: { en: 'Day or night', id: 'Siang atau malam' } }, // last: on a phone the table scrolls sideways
    ],
    graph: { x: 'time', y: 'shadow' },
    conclude: {
      en: 'When is the shadow longest and when is it shortest? Where is the Sun at those times? Use two numbers from your table.',
      id: 'Kapan bayangan paling panjang dan kapan paling pendek? Di mana Matahari pada waktu itu? Pakai dua angka dari tabelmu.',
    },
    source: () => {
      const c = city(), cm = shadowLength(sunOver(c));
      return { city: c.name, time: Math.round(clockOf(c) * 60) / 60, dn: word(c), shadow: cm != null && cm <= LIMIT ? Math.round(cm) : null };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Turning the Earth by hand
  let last = null;
  const nearSmall = (x, y) => G && Math.hypot(x - G.small.cx, y - G.small.cy) < Math.max(24, G.small.R + 6);
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (!G) return null;
      if (nearSmall(x, y)) return 'swap';
      return Math.hypot(x - G.cx, y - G.cy) < G.R * 1.1 ? 'earth' : null;
    },
    onStart(id, x, y) {
      if (id === 'swap') { viewS.apply(state.view === 'side' ? 'pole' : 'side'); viewS.el.dispatchEvent(new Event('change', { bubbles: true })); return; }
      pause();
      last = { x, y };
    },
    onDrag(id, x, y) {
      if (id !== 'earth') return;
      let turn; // hours
      if (state.view === 'pole') {
        const a = Math.atan2(last.y - G.cy, last.x - G.cx), b = Math.atan2(y - G.cy, x - G.cx);
        turn = -((wrap(b - a + Math.PI, TAU) - Math.PI) / TAU) * 24; // y points down, so anticlockwise is minus
      } else turn = ((x - last.x) / G.R) * (24 / TAU);
      last = { x, y };
      state.now = wrap(state.now + turn, 24);
      timeS.value = clockOf(city());
    },
    handles: () => (G ? [
      { id: 'earth', x: G.cx, y: G.cy + G.R * 0.8, label: T('Turn the Earth (left and right arrow)', 'Putar Bumi (panah kiri dan kanan)') },
    ] : []),
    cursor: 'default',
    hoverCursor: 'grab',
  });

  // On a phone the picture fills the screen: a finger beside the Earth must still scroll the page.
  cv.canvas.style.touchAction = 'pan-y';
  cv.canvas.addEventListener('touchstart', (e) => { if (drag.isDragging()) e.preventDefault(); }, { passive: false });

  // Draw again only when something changed.
  let shown = '';
  const animator = loop((dt) => {
    if (state.playing) { state.now = wrap(state.now + dt * 1.5, 24); timeS.value = clockOf(city()); }
    const to = goal();
    if (state.tilt !== to) { const d = to - state.tilt, s = 110 * dt; state.tilt = Math.abs(d) <= s ? to : state.tilt + Math.sign(d) * s; }
    const now = `${state.city} ${state.now} ${state.tilt} ${state.playing} ${cv.resizes}`;
    if (dirty || now !== shown) { shown = now; dirty = false; draw(); }
  });
  animator.start();
  return () => { gone = true; animator.stop(); drag.destroy(); cv.destroy(); };
}

function link(href, text) {
  const a = document.createElement('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = text;
  return a;
}
