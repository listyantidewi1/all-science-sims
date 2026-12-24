import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { createGlobe, loadMaps, EDGE } from './globe.js';
import { LAP, TILT, sunAt, frame, dot, noonAt, daylight, isDay } from './sky.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const TAU = Math.PI * 2, DEG = Math.PI / 180, DAY = 864e5, NEW_YEAR = Date.UTC(2025, 0, 1);

// `utc`: hours between the clock there and Universal Time (standard time, so without summer time). From north to south.
const CITIES = [
  { name: 'London', lat: 51.5, lon: -0.1, utc: 0, color: '#ffb27a' },
  { name: 'Jakarta', lat: -6.2, lon: 106.8, utc: 7, color: '#ff9ed2' },
  { name: 'Sydney', lat: -33.9, lon: 151.2, utc: 10, color: '#9be564' },
];
const [LONDON, JAKARTA, SYDNEY] = CITIES;
const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
};
const SHORT = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
};
const START = 8 / 24;                 // 1 January 2025, 15:00 in Jakarta
const STARS = Array.from({ length: 110 }, (_, i) => [((i * 97 + 13) % 211) / 211, ((i * 53 + 7) % 157) / 157, 0.45 + (i % 4) * 0.25]);
const SLANT = { orbit: 40, near: 10 }; // degrees: how high we stand above the plane of the orbit
const mod = (v, n) => ((v % n) + n) % n;
const clock = (h, dot = T(':', '.')) => { const m = Math.round(h * 60); return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}${dot}${String(m % 60).padStart(2, '0')}`; };
const hours = (h) => { const m = Math.round(h * 60); return T(`${Math.floor(m / 60)} h ${m % 60} min`, `${Math.floor(m / 60)} jam ${m % 60} menit`).replace(/ /g, '\u00a0'); };
const hm = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}${T('h', 'j')} ${String(m % 60).padStart(2, '0')}`; };
const calendar = (days, zone = 0) => new Date(Math.round((NEW_YEAR + (days + zone / 24) * DAY) / 6e4) * 6e4); // whole minutes
const dayOfYear = (d) => Math.floor((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY) + 1;
const shortDate = (iso) => { if (!iso) return T('old', 'lama'); const d = new Date(iso); return T(`${d.getUTCDate()} ${SHORT.en[d.getUTCMonth()]}`, `${d.getUTCDate()} ${SHORT.id[d.getUTCMonth()]}`); };

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  main.append(canvasWrap, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 560 ? 0.575 : w < 620 ? 1.45 : 1.72) });
  cv.canvas.setAttribute('role', 'img');

  // t: the moment in days (see sky.js). from: where the stopwatch began. glide: part of a day by which the Earth on its
  // orbit is ahead of the clock while a year runs, so that it moves smoothly.
  const state = { t: START, from: START, glide: 0, run: null, playing: false, look: 0, above: false, tilt: TILT, speed: 3, maps: null, failed: false };
  const jakarta = () => calendar(state.t, JAKARTA.utc);
  const passed = () => state.t - state.from;
  const globe = createGlobe(), small = createGlobe(), star = sunPicture();
  let gone = false, dirty = true;
  loadMaps(new URL('./earth.webp', import.meta.url).href, new URL('./night.webp', import.meta.url).href)
    .then((maps) => { if (!gone) { state.maps = maps; dirty = true; } }, () => { state.failed = true; dirty = true; });

  // ---- The picture
  let G = null, sky = null;
  function layout() {
    const W = cv.width, H = cv.height, tall = W < H, split = tall ? Math.round(H * 0.515) : Math.round(W * 0.53);
    const orbit = tall ? { x: 0, y: 0, w: W, h: split } : { x: 0, y: 0, w: split, h: H };
    const near = tall ? { x: 0, y: split, w: W, h: H - split } : { x: split, y: 0, w: W - split, h: H };
    const top = tall ? 48 : 50, e = (SLANT.orbit + (90 - SLANT.orbit) * state.look) * DEG;
    // the same width of the orbit in both views where there is room for it
    const ball = Math.max(16, Math.min(26, orbit.w * 0.056)), out = ball * 1.45 + 9; // how far outside the orbit the months stand
    const r = Math.min(orbit.w * 0.5 - out - 15, (orbit.h - top - 14) / 2 - out);
    G = {
      W, H, tall, orbit, near, r, ball, out, e, cx: orbit.x + orbit.w / 2, cy: orbit.y + top + (orbit.h - top) / 2, sun: r * 0.185,
      R: Math.min(near.w * 0.32, (near.h - 60) * 0.36),
    };
    G.gx = near.x + near.w * 0.55; G.gy = near.y + 52 + (near.h - 52 - 20) / 2;
  }
  // The camera over the orbit stands still. The camera beside the Earth travels with it, so that the Sun is always on the left.
  function cameras(f) {
    const s = Math.sin(G.e), c = Math.cos(G.e), e = (SLANT.near + (90 - SLANT.near) * state.look) * DEG;
    const side = [-f.s[1], f.s[0], 0];
    const orbit = [[0, 1, 0], [-s, 0, c], [c, 0, s]];
    const near = [[-f.s[0], -f.s[1], 0], [-side[0] * Math.sin(e), -side[1] * Math.sin(e), Math.cos(e)], [side[0] * Math.cos(e), side[1] * Math.cos(e), Math.sin(e)]];
    const through = (cam) => (v) => cam.map((axis) => dot(axis, v));
    return { orbit: through(orbit), near: through(near), side };
  }
  const seen = (f, look) => ({ a: look(f.a), p: look(f.p), q: look(f.q), s: look(f.s) });
  const place = (f, lat, lon) => { // a place on the ball, as a direction
    const b = (lon - noonAt(state.t) + f.ra) * DEG, c = Math.cos(lat * DEG), h = Math.sin(lat * DEG);
    return [0, 1, 2].map((i) => c * (Math.cos(b) * f.p[i] + Math.sin(b) * f.q[i]) + h * f.a[i]);
  };
  const onOrbit = (lon) => ({ x: G.cx - Math.sin(lon * DEG) * G.r, y: G.cy - Math.cos(lon * DEG) * G.r * Math.sin(G.e) });

  function draw() {
    const { ctx } = cv;
    layout();
    if (G.W < 40) return;
    const sun = sunAt(state.t), f = frame(sun.lon, state.tilt); // for the close-up and the numbers
    const on = state.glide ? sunAt(state.t + state.glide) : sun;
    sky = { sun, f, cam: cameras(f), on, onF: state.glide ? frame(on.lon, state.tilt) : f };
    ctx.fillStyle = '#060a17';
    ctx.fillRect(0, 0, G.W, G.H);
    for (const box of [G.orbit, G.near]) {
      ctx.save();
      ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
      stars(ctx, box);
      if (box === G.orbit) drawOrbit(ctx, box); else drawNear(ctx, box);
      ctx.restore();
    }
    ctx.fillStyle = '#334155';
    if (G.tall) ctx.fillRect(0, G.near.y - 1, G.W, 2); else ctx.fillRect(G.near.x - 1, 0, 2, G.H);
    tell();
  }
  function stars(ctx, box) {
    ctx.fillStyle = '#dbe4f5';
    for (const [a, b, r] of STARS) { if (b * box.h < 52) continue; ctx.globalAlpha = 0.3 + r * 0.4; ctx.beginPath(); ctx.arc(box.x + a * box.w, box.y + b * box.h, r, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function heading(ctx, box, small1, big) {
    ctx.textAlign = 'left';
    ctx.font = '600 13px system-ui, sans-serif';
    outlined(ctx, small1, box.x + 12, box.y + 20, '#cbd5e1');
    ctx.font = '700 19px system-ui, sans-serif';
    outlined(ctx, big, box.x + 12, box.y + 42, '#fff');
  }

  // Left (on a phone: above): the way around the Sun.
  function drawOrbit(ctx, box) {
    const { cx, cy, r } = G, { on: sun, onF: f, cam } = sky, flat = Math.sin(G.e), now = jakarta();
    const year = now.getUTCFullYear();
    ctx.strokeStyle = 'rgba(148,178,220,0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(cx, cy, r, r * flat, 0, 0, TAU); ctx.stroke();
    // the part of the lap that the stopwatch has seen
    const went = passed() + state.glide;
    if (went > 0.5) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      const steps = Math.min(120, Math.ceil(went / 3)), begin = state.t + state.glide - Math.min(went, LAP);
      for (let i = 0; i <= steps; i++) { const p = onOrbit(sunAt(begin + (Math.min(went, LAP) * i) / steps).lon); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
      ctx.stroke();
    }
    // months: a mark where each one begins, the name in its middle
    ctx.font = `600 ${G.tall ? 11 : 12}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    for (let m = 0; m < 12; m++) {
      const first = (Date.UTC(year, m, 1) - NEW_YEAR) / DAY - 7 / 24, next = (Date.UTC(year, m + 1, 1) - NEW_YEAR) / DAY - 7 / 24;
      const a = onOrbit(sunAt(first).lon), b = onOrbit(sunAt((first + next) / 2).lon);
      ctx.strokeStyle = 'rgba(203,213,225,0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx + (a.x - cx) * 0.965, cy + (a.y - cy) * 0.965); ctx.lineTo(cx + (a.x - cx) * 1.035, cy + (a.y - cy) * 1.035); ctx.stroke();
      const l = Math.hypot(b.x - cx, (b.y - cy) / flat);
      outlined(ctx, T(SHORT.en[m], SHORT.id[m]), cx + ((b.x - cx) / l) * (r + G.out), cy + ((b.y - cy) / flat / l) * (r * flat + G.out) + 4, m === now.getUTCMonth() ? '#fde047' : '#aebdd2');
    }
    // Sun, and a line from it to the Earth
    const earth = onOrbit(sun.lon), far = Math.hypot(earth.x - cx, earth.y - cy);
    const u = { x: (earth.x - cx) / far, y: (earth.y - cy) / far };
    ctx.strokeStyle = 'rgba(255,214,102,0.75)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 5]);
    ctx.beginPath(); ctx.moveTo(cx + u.x * G.sun, cy + u.y * G.sun); ctx.lineTo(earth.x - u.x * G.ball, earth.y - u.y * G.ball); ctx.stroke();
    ctx.setLineDash([]);
    shineSun(ctx, cx, cy, G.sun);
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    outlined(ctx, T('Sun', 'Matahari'), cx, cy + G.sun + 15, '#fde68a');
    // the way it goes: an arrow ahead of the Earth
    const ahead = [0, 1, 2, 3, 4, 5, 6].map((i) => onOrbit(sun.lon + 13 + i * 2.6));
    ctx.strokeStyle = ctx.fillStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath(); ahead.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
    head(ctx, ahead[6], Math.atan2(ahead[6].y - ahead[5].y, ahead[6].x - ahead[5].x), 7);
    // the Earth, lit from the side of the Sun
    const eye = seen(f, cam.orbit), ax = eye.a;
    const pole = (k) => [earth.x + ax[0] * G.ball * k, earth.y - ax[1] * G.ball * k];
    const line = (k0, k1) => { ctx.beginPath(); ctx.moveTo(...pole(k0)); ctx.lineTo(...pole(k1)); ctx.stroke(); };
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 2;
    line(0, -1.45);
    ball(ctx, small, earth.x, earth.y, G.ball, eye, f.ra, 160);
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 2;
    line(1, 1.45);
    heading(ctx, box, T('Revolution: around the Sun', 'Revolusi: mengelilingi Matahari'), longDate(now));
    if (!state.maps) {
      ctx.font = '600 12px system-ui, sans-serif';
      outlined(ctx, state.failed ? T('The picture of the Earth did not load.', 'Gambar Bumi gagal dimuat.') : T('Loading the picture of the Earth…', 'Memuat gambar Bumi…'), box.x + 12, box.y + 60, '#f1f5f9');
    }
  }

  // Right (on a phone: below): the same Earth from close by, with the Sun on the left.
  function drawNear(ctx, box) {
    const { R, gx, gy } = G, { f, cam } = sky, eye = seen(f, cam.near), up = Math.max(0, eye.a[2]);
    const sx = box.x - R * 0.2, sr = R * 0.44;
    shineSun(ctx, sx, gy, sr);
    ctx.strokeStyle = ctx.fillStyle = 'rgba(255,214,102,0.85)';
    ctx.lineWidth = 1.6;
    for (const k of [-0.84, -0.42, 0, 0.42, 0.84]) {
      const y = gy + k * R, x0 = Math.max(box.x + 4, sx + Math.sqrt(Math.max(0, sr * sr - (k * R) ** 2)) + 5), x1 = gx - Math.sqrt(1 - k * k) * R - 9;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1 - 5, y); ctx.stroke();
      head(ctx, { x: x1, y }, 0, 6);
    }
    const p2 = (v, k = 1) => ({ x: gx + v[0] * R * k, y: gy - v[1] * R * k, z: v[2] });
    const axis = (from, to) => { const a = p2(eye.a, from), b = p2(eye.a, to); ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
    if (eye.a[2] < 0) axis(0, 1.24); else axis(0, -1.24);
    ball(ctx, globe, gx, gy, R, eye, f.ra, 640);
    // the way each city goes in one day: bright by day, dark by night
    for (const c of CITIES) {
      for (const [color, lit] of [[c.color, true], ['#5b77b8', false]]) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        let pen = false;
        for (let i = 0; i <= 180; i++) {
          const d = place(f, c.lat, i * 2), v = cam.near(d), on = v[2] > 0 && dot(d, f.s) > 0 === lit;
          if (on) { const q = p2(v); if (pen) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }
          pen = on;
        }
        ctx.stroke();
      }
    }
    if (eye.a[2] < 0) axis(-1, -1.24); else { axis(1, 1.24); const n = p2(eye.a); disc(ctx, n.x, n.y, 3, '#f8fafc'); }
    const ring = turnArrow(ctx, p2);

    // names, each where there is room
    const taken = [], tag = (text, at, spots, color, size = 12, bold = 600) => {
      ctx.font = `${bold} ${size}px system-ui, sans-serif`;
      ctx.textAlign = 'left';
      const w = ctx.measureText(text).width, h = size + 3;
      const q = spots(w).map(([a, b]) => [at.x + a, at.y + b, w, h]).find(([x, y]) => x > box.x + 4 && x + w < box.x + box.w - 4 && y > box.y + 48 && y + h < box.y + box.h - 22 && !taken.some(([a, b, c, d]) => x < a + c + 3 && x + w + 3 > a && y < b + d + 2 && y + h + 2 > b));
      if (!q) return;
      taken.push(q);
      outlined(ctx, text, q[0], q[1] + size - 1, color);
    };
    const pins = CITIES.map((c) => { const v = cam.near(place(f, c.lat, c.lon)); return { c, ...p2(v), seen: v[2] > -0.02 }; });
    for (const p of pins) taken.push([p.x - 7, p.y - 7, 14, 14]);
    if (up < 0.6) { const xs = ring.map((q) => q.x), ys = ring.map((q) => q.y); taken.push([Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)]); }
    const n = p2(eye.a, 1.24), beside = (w) => [[9, -10], [-w - 9, -10], [9, 4], [-w - 9, 4], [-w / 2, -22], [12, -30], [-w - 12, -30], [R * 0.34, -4], [R * 0.34, -14], [-w - R * 0.34, -4], [-w - R * 0.34, -14]];
    if (eye.a[2] > -0.35) tag(T('North Pole', 'Kutub Utara'), n, beside, '#f8fafc', 12);
    const around = (w) => [[11, -7], [-w - 11, -7], [-w / 2, -25], [-w / 2, 11], [11, -25], [-w - 11, 11], [11, 12], [-w - 11, -25]];
    for (const p of [pins[1], pins[0], pins[2]]) {
      if (p.seen) { disc(ctx, p.x, p.y, p.c === JAKARTA ? 6 : 4.5, p.c.color); tag(p.c.name, p, around, p.c.color, p.c === JAKARTA ? 13 : 12, 700); continue; }
      if (p.c !== JAKARTA) continue;
      ctx.strokeStyle = p.c.color; ctx.lineWidth = 1.8; ctx.setLineDash([3, 2.5]);
      ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      tag(T('Jakarta: on the far side', 'Jakarta: di sisi belakang'), p, around, p.c.color, 12, 700);
    }
    ctx.textAlign = 'center';
    ctx.font = '700 12px system-ui, sans-serif';
    const foot = Math.min(box.y + box.h - 9, gy + R * 1.27 + 16);
    outlined(ctx, T('day side', 'sisi siang'), gx - R * 0.55, foot, '#fde68a');
    outlined(ctx, T('night side', 'sisi malam'), gx + R * 0.55, foot, '#a5b4fc');
    ctx.textAlign = 'left';
    const d = jakarta();
    heading(ctx, box, T('Rotation: turning on its axis', 'Rotasi: berputar pada porosnya'), T(`${clock(d.getUTCHours() + d.getUTCMinutes() / 60)} in Jakarta`, `Pukul ${clock(d.getUTCHours() + d.getUTCMinutes() / 60)} di Jakarta`));
    if (state.playing && state.run?.kind === 'year' && state.t < state.run.to - 0.26) {
      ctx.font = '600 12px system-ui, sans-serif';
      outlined(ctx, T('one picture for each day', 'satu gambar untuk setiap hari'), box.x + 12, box.y + 59, '#bae6fd');
    }

    // An arrow that shows which way the Earth turns: a ring above the pole, or around the ball when we look from above.
    function turnArrow(c2, at) {
      const k = Math.min(1, Math.max(0, (up - 0.55) / 0.3)), rho = 0.3 + 0.86 * k, h = 1.13 * (1 - k), wide = 150 - 95 * k;
      const b0 = Math.atan2(dot(cam.side, f.q), dot(cam.side, f.p)) / DEG;
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const b = (b0 - wide + (2 * wide * i) / 40) * DEG;
        const v = cam.near([0, 1, 2].map((j) => h * f.a[j] + rho * (Math.cos(b) * f.p[j] + Math.sin(b) * f.q[j])));
        pts.push(at(v));
      }
      c2.strokeStyle = c2.fillStyle = '#7dd3fc';
      c2.lineWidth = 3;
      c2.beginPath(); pts.forEach((q, i) => (i ? c2.lineTo(q.x, q.y) : c2.moveTo(q.x, q.y))); c2.stroke();
      const [y, z] = pts.slice(-2);
      head(c2, z, Math.atan2(z.y - y.y, z.x - y.x), 8);
      return pts;
    }
  }

  function ball(ctx, view, x, y, r, eye, ra, most) {
    if (state.maps) {
      const w = 2 * r * EDGE, dpr = cv.canvas.width / cv.width, moving = state.playing || state.look !== goal() || drag?.isDragging();
      const got = view.paint(state.maps, eye, noonAt(state.t) - ra, Math.min(most * (moving ? 0.6 : 1), w * dpr));
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(got, x - w / 2, y - w / 2, w, w);
      return;
    }
    // without the map: a plain ball, bright on the side of the Sun
    const a = Math.atan2(-eye.s[1], eye.s[0]), l = Math.hypot(eye.s[0], eye.s[1]);
    ctx.fillStyle = '#12264d';
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.save();
    ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath(); ctx.arc(0, 0, r, -TAU / 4, TAU / 4); ctx.ellipse(0, 0, r * Math.abs(eye.s[2]) * (l ? 1 : 0), r, 0, TAU / 4, -TAU / 4, eye.s[2] < 0); ctx.fill();
    ctx.restore();
  }
  function shineSun(ctx, x, y, r) {
    const glow = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 2.1);
    glow.addColorStop(0, 'rgba(255,214,110,0.75)');
    glow.addColorStop(0.35, 'rgba(255,180,60,0.25)');
    glow.addColorStop(1, 'rgba(255,160,40,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y, r * 2.1, 0, TAU); ctx.fill();
    ctx.drawImage(star, x - r, y - r, 2 * r, 2 * r);
  }
  const head = (ctx, p, dir, s) => { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(dir); ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * 0.6, -s * 0.75); ctx.lineTo(-s * 0.6, s * 0.75); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const disc = (ctx, x, y, r, color) => { ctx.fillStyle = color; ctx.strokeStyle = '#0b1220'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke(); };
  const outlined = (ctx, text, x, y, color) => { ctx.lineJoin = 'round'; ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(6,10,23,0.85)'; ctx.strokeText(text, x, y); ctx.fillStyle = color; ctx.fillText(text, x, y); };
  const longDate = (d) => `${d.getUTCDate()} ${MONTHS[getLocale() === 'id' ? 'id' : 'en'][d.getUTCMonth()]} ${d.getUTCFullYear()}`;

  // ---- What the page says
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const bars = document.createElement('div');
  bars.style.cssText = 'display:grid;gap:6px';
  const barTitle = document.createElement('div');
  barTitle.style.cssText = 'font-weight:600';
  barTitle.textContent = T('From midnight to midnight: how long is it light on this date?', 'Dari tengah malam ke tengah malam: berapa lama terang pada tanggal ini?');
  bars.appendChild(barTitle);
  const rows = CITIES.map((c) => {
    const r = document.createElement('div');
    r.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px var(--space-3);font-variant-numeric:tabular-nums';
    const who = document.createElement('span'), long = document.createElement('b'), bar = document.createElement('div'), light = document.createElement('div'), mark = document.createElement('div');
    bar.style.cssText = 'grid-column:1/-1;position:relative;height:16px;border-radius:4px;background:#1e2a4a;overflow:hidden;border:1px solid var(--color-border)';
    light.style.cssText = 'position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#f59e0b,#fde047 12%,#fef08a 50%,#fde047 88%,#f59e0b)';
    mark.style.cssText = 'position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:#e11d48;border:1px solid #fff;border-width:0 1px';
    bar.append(light, mark);
    bar.setAttribute('aria-hidden', 'true');
    r.append(who, long, bar);
    bars.appendChild(r);
    return { c, who, long, light, mark };
  });
  const under = document.createElement('div');
  under.style.cssText = 'display:flex;justify-content:space-between;color:var(--color-muted);font-size:var(--type-xs);font-variant-numeric:tabular-nums';
  const barHours = ['0', '6', '12', '18', '24'].map((h) => { const s = document.createElement('span'); under.appendChild(s); return [s, h]; });
  bars.appendChild(under);

  const watch = () => { const m = Math.round(passed() * 1440), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60); return { d, h, text: T(`${num(d)} ${d === 1 ? 'day' : 'days'} ${h} ${h === 1 ? 'hour' : 'hours'}`, `${num(d)} hari ${h} jam`).replace(/ /g, '\u00a0') }; };
  let told = '', described = '';
  function tell() {
    barHours.forEach(([el, h]) => set(el, `${h}${T(':', '.')}00`));
    const { sun, f } = sky, w = watch(), laps = Math.floor(passed() / LAP * 100 + 1e-6) / 100;
    const text = [
      [T('Distance to the Sun', 'Jarak ke Matahari'), `${num(sun.dist, 1)}\u00a0${T('million km', 'juta km')}`],
      [T('Stopwatch', 'Stopwatch'), w.text],
      [T('Turns', 'Putaran'), num(Math.round(passed() * 100) / 100, 2)],
      [T('Laps around the Sun', 'Keliling Matahari'), num(laps, 2)],
    ].map(([a, b]) => `<span>${a}: <b>${b}</b></span>`).join('');
    if (text !== told) { told = text; facts.innerHTML = text; }
    for (const { c, who, long, light, mark } of rows) {
      const len = daylight(c.lat, f.dec), noon = 12 - c.lon / 15 + c.utc, day = isDay(c.lat, c.lon, state.t, f.dec), here = mod((state.t + c.utc / 24) * 24, 24);
      set(who, `${c.name} ${clock(here)} ${day ? '☀' : '☾'} ${day ? T('day', 'siang') : T('night', 'malam')}`);
      set(long, hours(len));
      light.style.left = `${((noon - len / 2) / 24) * 100}%`;
      light.style.width = `${(len / 24) * 100}%`;
      mark.style.left = `${(here / 24) * 100}%`;
    }
    if (state.playing) return; // a screen reader hears where it stopped, not every step on the way
    const d = jakarta(), key = `${Math.round(state.t * 96)} ${state.above} ${state.tilt} ${w.text}`;
    if (key === described) return;
    described = key;
    const time = clock(d.getUTCHours() + d.getUTCMinutes() / 60), list = CITIES.map((c) => `${c.name} ${isDay(c.lat, c.lon, state.t, f.dec) ? T('day', 'siang') : T('night', 'malam')}`).join(', ');
    cv.canvas.setAttribute('aria-label', T(
      `The Earth on its orbit around the Sun on ${longDate(d)}, seen ${state.above ? 'from above the north' : 'from the side'}. Beside it the same Earth from close by, lit by the Sun from the left, at ${time} in Jakarta: ${list}. Distance to the Sun ${num(sun.dist, 1)} million km. The axis is ${state.tilt ? 'tilted' : 'upright'}. Stopwatch ${w.text}.`,
      `Bumi di orbitnya mengelilingi Matahari pada ${longDate(d)}, dilihat ${state.above ? 'dari atas, dari utara' : 'dari samping'}. Di sebelahnya Bumi yang sama dari dekat, disinari Matahari dari kiri, pukul ${time} di Jakarta: ${list}. Jarak ke Matahari ${num(sun.dist, 1)} juta km. Poros Bumi ${state.tilt ? 'miring' : 'tegak'}. Stopwatch ${w.text}.`,
    ));
  }
  const set = (el, text) => { if (el.textContent !== text) el.textContent = text; };

  // ---- Controls
  const goal = () => (state.above ? 1 : 0);
  const big = (b) => { b.el.style.minHeight = '46px'; return b; };
  function moveTo(t) { // by hand: the stopwatch starts again
    state.t = state.from = t;
    state.glide = 0;
    state.run = null;
    state.playing = false;
    follow();
  }
  /** The sliders and buttons show the moment of the picture. */
  function follow() {
    const d = jakarta(), leap = new Date(Date.UTC(d.getUTCFullYear(), 1, 29)).getUTCMonth() === 1;
    dateInput.max = leap ? 366 : 365;
    const n = dayOfYear(d), h = d.getUTCHours() + d.getUTCMinutes() / 60;
    if (dateS.value !== n || shownYear !== d.getUTCFullYear()) { shownYear = d.getUTCFullYear(); dateS.value = n; }
    if (Math.abs(shownHour - h) > 1e-6) timeS.value = shownHour = h;
    for (const b of runs) {
      const mine = state.run?.kind === b.kind;
      b.btn.label = mine && state.playing ? { en: '❚❚ Pause', id: '❚❚ Jeda' } : mine && state.run.to - state.t > 1e-6 ? { en: '▶ Go on', id: '▶ Lanjutkan' } : b.label;
    }
    dirty = true;
  }
  let shownYear = 2025, shownHour = 15;
  const midnight = (n) => (Date.UTC(jakarta().getUTCFullYear(), 0, n) - NEW_YEAR) / DAY - JAKARTA.utc / 24; // in Jakarta, day n of this year
  const hourNow = () => { const d = jakarta(); return d.getUTCHours() + d.getUTCMinutes() / 60; };
  const dateOf = (n) => { const d = new Date(Date.UTC(shownYear, 0, n)); return `${d.getUTCDate()} ${tr({ en: MONTHS.en, id: MONTHS.id })[d.getUTCMonth()]}`; };
  const dateS = slider({ label: { en: 'Date', id: 'Tanggal' }, key: 'date', min: 1, max: 365, step: 1, value: 1, format: dateOf, onInput: (n) => moveTo(midnight(n) + hourNow() / 24) });
  const dateInput = dateS.el.querySelector('input');
  const timeS = slider({ label: { en: 'Clock in Jakarta', id: 'Jam di Jakarta' }, key: 'time', min: 0, max: 23.75, step: 0.25, value: 15, format: (h) => clock(h), onInput: (h) => { shownHour = h; moveTo(midnight(dayOfYear(jakarta())) + h / 24); } });
  const jumps = [[2, 21], [5, 21], [8, 23], [11, 22]].map(([m, d]) => {
    const b = button({ label: { en: `${d} ${SHORT.en[m]}`, id: `${d} ${SHORT.id[m]}` }, onClick: () => moveTo((Date.UTC(jakarta().getUTCFullYear(), m, d) - NEW_YEAR) / DAY - JAKARTA.utc / 24 + hourNow() / 24) });
    b.el.style.minHeight = '40px';
    return b;
  });
  function run(kind) {
    const r = state.run;
    if (r?.kind === kind && state.playing) { state.playing = false; settle(); follow(); return; }
    if (r?.kind !== kind) state.from = state.t; // another kind of run: a new measurement
    if (r?.kind !== kind || r.to - state.t <= 1e-6) state.run = { kind, begin: state.t, to: state.t + (kind === 'day' ? 1 : LAP) };
    state.playing = true;
    follow();
  }
  const settle = () => { state.glide = 0; };
  const runs = [
    { kind: 'day', label: { en: '▶ Run 1 day', id: '▶ 1 hari' } },
    { kind: 'year', label: { en: '▶ Run 1 lap', id: '▶ 1 keliling' } },
  ].map((r) => ({ ...r, btn: big(button({ label: r.label, primary: true, onClick: () => run(r.kind) })) }));

  const hand = document.createElement('div'); // right under the picture, so that a phone shows both at once
  hand.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:var(--space-2) var(--space-5)';
  const left = document.createElement('div'), right = document.createElement('div');
  for (const box of [left, right]) box.style.cssText = 'display:grid;gap:var(--space-2);align-content:start';
  left.append(dateS.el, row(...jumps));
  right.append(timeS.el, row(...runs.map((r) => r.btn)));
  hand.append(left, right);
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
  note.append(
    `${T('Not to scale: the Sun is really 109 times as wide as the Earth, and about 11,700 Earths would fit side by side between them. The orbit is almost a circle; from the side it only looks flat. In the close-up we travel along with the Earth, so that the Sun stays on the left; the axis itself keeps its direction. Clocks show standard time. One lap is rounded to 365¼ days.', 'Tidak sesuai skala: lebar Matahari sebenarnya 109 kali lebar Bumi, dan di antara keduanya muat sekitar 11.700 Bumi yang dijajarkan. Orbit Bumi hampir berbentuk lingkaran; dari samping hanya tampak pipih. Pada gambar jarak dekat, kita ikut bergerak bersama Bumi sehingga Matahari selalu di kiri; arah poros Bumi sendiri tetap. Jam menunjukkan waktu standar. Satu keliling dibulatkan menjadi 365¼ hari.')} ${T('Pictures of the Earth', 'Gambar Bumi')}: `,
    link('https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/', 'NASA Earth Observatory, Blue Marble'),
    T(' and ', ' dan '),
    link('https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/', 'Black Marble'),
    T(' (free to use under NASA’s media guidelines; colours made brighter).', ' (boleh dipakai sesuai pedoman media NASA; warnanya dicerahkan).'),
  );
  below.append(hand, facts, bars, note);

  const viewS = select({ label: { en: 'We look', id: 'Arah pandang' }, key: 'view', value: 'side',
    options: [{ value: 'side', label: { en: 'from the side', id: 'dari samping' } }, { value: 'above', label: { en: 'from above, from the north', id: 'dari atas, dari utara' } }],
    onChange: (v) => { state.above = v === 'above'; if (animator.reduceMotion) state.look = goal(); dirty = true; } });
  const axisS = select({ label: { en: 'Axis of the Earth', id: 'Poros Bumi' }, key: 'axis', value: 'tilted',
    options: [{ value: 'tilted', label: { en: 'tilted by 23.4°, as it really is', id: 'miring 23,4°, seperti sebenarnya' } }, { value: 'upright', label: { en: 'upright: what if?', id: 'tegak: bagaimana jika?' } }],
    onChange: (v) => { state.tilt = v === 'upright' ? 0 : TILT; dirty = true; } });
  const speedS = slider({ label: { en: 'Speed', id: 'Kecepatan' }, key: 'speed', min: 1, max: 10, step: 1, value: 3, format: (v) => `${v}×`, onInput: (v) => { state.speed = v; } });
  const again = big(button({ label: { en: 'Start again', id: 'Ulangi dari awal' }, onClick: () => { viewS.apply('side'); axisS.apply('tilted'); speedS.apply(3); moveTo(START); again.el.dispatchEvent(new Event('change', { bubbles: true })); } }));
  ctrlPanel.append(viewS.el, axisS.el, speedS.el, row(again));

  const lab = labPanel({
    title: { en: 'Lab: summer, winter and the distance to the Sun', id: 'Lab: musim panas, musim dingin, dan jarak ke Matahari' },
    filename: 'earth-rotation-revolution-data.csv',
    predict: {
      en: 'In London it is hot in July and cold in January. When is the Earth closer to the Sun: in January, in July, or is it equally far in both? Give your reason.',
      id: 'Di London bulan Juli panas dan bulan Januari dingin. Kapan Bumi lebih dekat ke Matahari: pada bulan Januari, pada bulan Juli, atau sama jauhnya? Tulis alasanmu.',
    },
    procedure: [
      { en: 'Press Start again, then 21 Mar, then Record. The table gets the date, the distance to the Sun in million km, and how long it is light in London and in Sydney.', id: 'Tekan Ulangi dari awal, lalu 21 Mar, lalu Catat. Tabel memuat tanggal, jarak ke Matahari dalam juta km, serta lama terang di London dan di Sydney.' },
      { en: 'Do the same for 21 Jun, 23 Sep and 22 Dec.', id: 'Lakukan hal yang sama untuk 21 Jun, 23 Sep, dan 22 Des.' },
      { en: 'Use the date slider to find a day when the Earth is farthest from the Sun. Record it.', id: 'Geser tanggal dan cari hari ketika Bumi paling jauh dari Matahari. Catat.' },
      { en: 'Compare London and Sydney in every row.', id: 'Bandingkan London dan Sydney di setiap baris.' },
    ],
    columns: [
      { key: 'date', label: { en: 'Date', id: 'Tanggal' }, format: shortDate },
      { key: 'dist', label: { en: 'Million km', id: 'Juta km' }, format: (v) => (typeof v === 'number' ? v.toFixed(1) : v) },
      { key: 'london', label: 'London', format: (v) => (typeof v === 'number' ? hm(v) : v) },
      { key: 'sydney', label: 'Sydney', format: (v) => (typeof v === 'number' ? hm(v) : v) },
    ],
    graph: false, // London against the distance would look as if the distance made the days longer
    sheetRows: 5,
    conclude: {
      en: 'Can the distance to the Sun be the reason for summer and winter? Use the distance on two dates, and compare London with Sydney on one date.',
      id: 'Apakah jarak ke Matahari dapat menjadi penyebab musim panas dan musim dingin? Pakai jarak pada dua tanggal, lalu bandingkan London dengan Sydney pada satu tanggal.',
    },
    source: () => {
      if (state.playing) throw new Error(T('Wait until it stops', 'Tunggu sampai berhenti'));
      const sun = sunAt(state.t), { dec } = frame(sun.lon, state.tilt), round = (v, n) => Math.round(v * n) / n, minutes = (h) => round(round(h, 60), 100);
      if (!state.tilt) throw new Error(T('Tilt the axis first (step 1)', 'Miringkan dulu porosnya (langkah 1)'));
      return { date: jakarta().toISOString().slice(0, 10), dist: round(sun.dist, 10), london: minutes(daylight(LONDON.lat, dec)), sydney: minutes(daylight(SYDNEY.lat, dec)) };
    },
  });
  // rows that a student saved with the earlier version of this lab, which measured other things
  if (lab.getRows().some((r) => r.date == null)) lab.setRows(lab.getRows().map((r) => ({ date: '', ...r })));
  ctrlPanel.appendChild(lab.el);

  // ---- By hand in the picture: turn the Earth, or move it along its orbit
  let last = null;
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (!G || !sky) return null;
      const p = onOrbit(sky.sun.lon);
      if (Math.hypot(x - p.x, y - p.y) < Math.max(24, G.ball * 1.6)) return 'lap';
      return Math.hypot(x - G.gx, y - G.gy) < G.R * 1.05 ? 'turn' : null;
    },
    onStart(id, x, y) { last = { x, y }; if (state.playing) { state.playing = false; settle(); follow(); } },
    onDrag(id, x, y) {
      if (id === 'lap') {
        const a = Math.atan2(-(x - G.cx), -(y - G.cy) / Math.sin(G.e)) / DEG; // where the Sun is seen from there
        let best = 1, miss = 999;
        const h = hourNow() / 24, zero = midnight(0) + h;
        for (let n = 1; n <= Number(dateInput.max); n++) { const d = Math.abs(mod(sunAt(zero + n).lon - a + 180, 360) - 180); if (d < miss) { miss = d; best = n; } }
        moveTo(zero + best);
        return;
      }
      let turn; // hours
      if (state.above) turn = -((mod(Math.atan2(y - G.gy, x - G.gx) - Math.atan2(last.y - G.gy, last.x - G.gx) + Math.PI, TAU) - Math.PI) / TAU) * 24; // y points down, so anticlockwise is minus
      else turn = ((x - last.x) / G.R) * (24 / TAU);
      last = { x, y };
      const quarter = Math.round((state.t + turn / 24) * 1440) / 1440;
      moveTo(quarter);
    },
    onEnd() { dirty = true; },
    handles: () => (G ? [{ id: 'turn', x: G.gx, y: G.gy + G.R * 0.8, label: T('Turn the Earth (left and right arrow)', 'Putar Bumi (panah kiri dan kanan)') }] : []),
    cursor: 'default',
    hoverCursor: 'grab',
  });

  // ---- Time
  function step(dt) {
    const r = state.run;
    if (r.kind === 'day') state.t = Math.min(r.to, state.t + (state.speed * dt) / 24);
    else if (state.t < r.begin + 365 - 1e-6) { // whole days, each shown at the same hour; the last quarter of a turn slowly
      const at = Math.min(365, state.t + state.glide - r.begin + (8 + 4 * state.speed) * dt), whole = Math.floor(at + 1e-9);
      state.t = r.begin + whole;
      state.glide = whole >= 365 ? 0 : at - whole;
    } else state.t = Math.min(r.to, state.t + (3 * dt) / 24);
    if (r.to - state.t < 1e-6) { state.t = r.to; state.glide = 0; state.playing = false; }
    follow();
  }
  let shown = '';
  const animator = loop((dt) => {
    if (state.playing) step(dt);
    if (state.look !== goal()) { const d = goal() - state.look, s = 1.3 * dt; state.look = Math.abs(d) <= s ? goal() : state.look + Math.sign(d) * s; dirty = true; }
    if (dirty || String(cv.resizes) !== shown) { shown = String(cv.resizes); dirty = false; draw(); }
  });
  animator.start();
  return () => { gone = true; animator.stop(); drag.destroy(); cv.destroy(); };
}

/** The face of the Sun: brighter in the middle, with grains, as in photographs. Drawn once. */
function sunPicture() {
  const n = 220, c = document.createElement('canvas');
  c.width = c.height = n;
  const ctx = c.getContext('2d'), image = ctx.createImageData(n, n), d = image.data;
  const wave = (x, y) => Math.sin(x * 1.7 + Math.sin(y * 2.3) * 1.4) * Math.sin(y * 1.9 + Math.sin(x * 2.1) * 1.3);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) / (n / 2) - 1, y = (j + 0.5) / (n / 2) - 1, r = Math.hypot(x, y), k = (j * n + i) * 4;
    if (r > 1.02) continue;
    const mu = Math.sqrt(Math.max(0, 1 - r * r)), bright = 0.52 + 0.48 * mu + 0.07 * (wave(x * 9, y * 9) * 0.6 + wave(x * 23 + 3, y * 23) * 0.4);
    d[k] = 255; d[k + 1] = Math.min(255, 128 + 122 * bright); d[k + 2] = Math.min(255, 215 * bright ** 2.4); d[k + 3] = 255 * Math.min(1, Math.max(0, (1 - r) * (n / 2) + 0.5));
  }
  ctx.putImageData(image, 0, 0);
  return c;
}

function link(href, text) {
  const a = document.createElement('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = text;
  return a;
}
