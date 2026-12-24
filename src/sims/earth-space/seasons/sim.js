import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { createGlobe, loadMaps, EDGE } from './globe.js';
import { sunAt, frame, dot, daylight, noonHeight, sky, spread } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const TAU = Math.PI * 2, DEG = Math.PI / 180, DAY = 864e5, YEAR = 365;
const REAL = 23.4, TILT = 23.44; // what the page says, and what it calculates with

// In no order, so that the menu does not tell how the places differ.
const PLACES = [
  { id: 'jakarta', name: { en: 'Jakarta', id: 'Jakarta' }, lat: -6.2, lon: 106.8 },
  { id: 'tokyo', name: { en: 'Tokyo', id: 'Tokyo' }, lat: 35.7, lon: 139.7 },
  { id: 'sydney', name: { en: 'Sydney', id: 'Sydney' }, lat: -33.9, lon: 151.2 },
  { id: 'tromso', name: { en: 'Tromsø (Norway)', id: 'Tromsø (Norwegia)' }, short: 'Tromsø', lat: 69.6, lon: 19 },
  { id: 'pontianak', name: { en: 'Pontianak', id: 'Pontianak' }, lat: 0, lon: 109.3 },
  { id: 'london', name: { en: 'London', id: 'London' }, lat: 51.5, lon: -0.1 },
];
const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
};
const SHORT = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
};
const START = 79;                      // days after 1 January: 21 March
const KEYDAYS = [79, 171, 265, 355];   // 21 March, 21 June, 23 September, 22 December
const STARS = Array.from({ length: 150 }, (_, i) => [((i * 97 + 13) % 211) / 211, ((i * 53 + 7) % 157) / 157, 0.45 + (i % 4) * 0.25]);
const LINES = ['#fbbf24', '#7dd3fc', '#f0abfc']; // the graph: this place, the one before, and the one before that
const DASH = [[], [7, 4], [2, 3.5]];

const mod = (v, n) => ((v % n) + n) % n;
const dateOf = (d) => new Date(Date.UTC(2025, 0, 1 + d));
const longDate = (d) => { const x = dateOf(d); return `${x.getUTCDate()} ${tr(MONTHS)[x.getUTCMonth()]}`; };
const shortDate = (d) => { const x = dateOf(d); return `${x.getUTCDate()} ${tr(SHORT)[x.getUTCMonth()]}`; };
const hours = (h) => { const m = Math.round(h * 60), k = Math.floor(m / 60); return (m % 60 ? T(`${k} h ${m % 60} min`, `${k} jam ${m % 60} menit`) : T(`${k} hours`, `${k} jam`)).replace(/ /g, '\u00a0'); };
const hm = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}${T('h', 'j')} ${String(m % 60).padStart(2, '0')}`; };
const latText = (lat) => { const r = Math.round(lat * 10) / 10, a = num(Math.abs(r)); return r === 0 ? '0°' : r > 0 ? T(`${a}° N`, `${a}° LU`).replace(' ', '\u00a0') : T(`${a}° S`, `${a}° LS`).replace(' ', '\u00a0'); };
const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`;

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  main.append(canvasWrap, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 560 ? 0.62 : w < 740 ? 1.3 : 1.45) });
  cv.canvas.setAttribute('role', 'img');

  // day: 0 = 1 January. glide: how far the Earth on its orbit is between two days while the year runs.
  const state = { day: START, glide: 0, left: 0, playing: false, place: 'jakarta', lat: PLACES[0].lat, lon: PLACES[0].lon, tilt: REAL, speed: 30, maps: null, failed: false };
  const globe = createGlobe(), ghosts = KEYDAYS.map(createGlobe), star = sunPicture();
  let gone = false, dirty = true, meadow = null;
  loadMaps(new URL('./earth.webp', import.meta.url).href, new URL('./night.webp', import.meta.url).href)
    .then((maps) => { if (!gone) { state.maps = maps; dirty = true; } }, () => { state.failed = true; dirty = true; });
  const pic = new Image();
  pic.onload = () => { meadow = shaded(pic); dirty = true; };
  pic.src = new URL('./meadow.webp', import.meta.url).href;

  const here = () => PLACES.find((p) => p.id === state.place);
  const placeName = () => (here() ? here().short ?? tr(here().name) : '');
  /** Everything the page says about one day at one place, at noon there. */
  function look(day, lat = state.lat, tilt = state.tilt) {
    const sun = sunAt(day + 0.5 - state.lon / 360), f = frame(sun.lon, tilt === REAL ? TILT : tilt);
    return { dist: sun.dist, lon: sun.lon, f, light: daylight(lat, f.dec), high: noonHeight(lat, f.dec) };
  }

  // ---- The graph: a line for each place, drawn only for the days that the student has been to
  let line = null, older = [];
  const newLine = () => { const values = Array.from({ length: YEAR }, (_, d) => look(d).light); return { lat: state.lat, tilt: state.tilt, values, seen: new Uint8Array(YEAR) }; };
  function visit(from, to = from) { // walks the short way that the date went
    for (let d = Math.min(from, to); d <= Math.max(from, to); d++) line.seen[d] = 1;
  }
  function otherLine() { // the place or the tilt has changed
    if (line && line.lat === state.lat && line.tilt === state.tilt) return;
    const again = older.find((l) => l.lat === state.lat && l.tilt === state.tilt);
    const keep = line && line.seen.reduce((n, v) => n + v, 0) > 1 ? [line] : [];
    older = [...keep, ...older.filter((l) => l !== again)].slice(0, 2);
    line = again ?? newLine();
    visit(state.day);
  }
  otherLine();

  // ---- The picture
  let G = null, now = null;
  function layout() {
    const W = cv.width, H = cv.height, tall = W < 560;
    const h1 = Math.round(H * (tall ? 0.36 : 0.515)), h2 = tall ? Math.round(H * 0.39) : H - h1, w2 = tall ? W : Math.round(W * 0.57);
    const orbit = { x: 0, y: 0, w: W, h: h1 }, ground = { x: 0, y: h1, w: w2, h: h2 };
    const graph = tall ? { x: 0, y: h1 + h2, w: W, h: H - h1 - h2 } : { x: w2, y: h1, w: W - w2, h: h2 };
    const ball = Math.max(22, Math.min(44, W * 0.053)), rx = Math.min(W * 0.36, W / 2 - ball - 24);
    const top = tall ? ball * 1.4 + 38 : ball * 1.4 + 2, bottom = h1 - ball * 1.4 - 2, ry = (bottom - top) / 2;
    const R = Math.min((h2 - (tall ? 60 : 64)) / 1.53, w2 / 2 - 62);
    G = { W, H, tall, orbit, ground, graph, ball, rx, ry, cx: W / 2, cy: (top + bottom) / 2, e: Math.asin(Math.min(0.9, ry / rx)), sun: ball * 0.7, R, gx: ground.x + ground.w / 2, gy: ground.y + h2 - R * 0.53 - 14, words: [] };
    // where words will stand: a star beside a number looks like a decimal point
    for (const d of KEYDAYS) { const q = onOrbit(sunAt(d + 0.5).lon); G.words.push([q.x + (Math.abs(q.x - G.cx) < 60 ? 38 : 0), q.y + 26, 46, 26]); }
    G.words.push([G.cx, G.cy, G.sun + 80, 12], [G.gx, G.gy, R + 62, 34], [G.gx + R * 0.34, G.gy + R * 0.53 + 5, 32, 12], [G.gx, G.gy - R * 0.45, R + 62, R * 0.5]);
  }
  // The camera over the orbit stands still: right is Y, and the axis leans to the right all year.
  const seenFrom = (v) => { const s = Math.sin(G.e), c = Math.cos(G.e); return [v[1], -s * v[0] + c * v[2], c * v[0] + s * v[2]]; };
  const onOrbit = (lon) => ({ x: G.cx - Math.sin(lon * DEG) * G.rx, y: G.cy - Math.cos(lon * DEG) * G.ry });
  const eyeOf = (f) => ({ a: seenFrom(f.a), p: seenFrom(f.p), q: seenFrom(f.q), s: seenFrom(f.s) });

  function draw() {
    const { ctx } = cv;
    layout();
    if (G.W < 40) return;
    now = look(state.day);
    ctx.fillStyle = '#060a17';
    ctx.fillRect(0, 0, G.W, G.H);
    for (const [box, paint] of [[G.orbit, drawOrbit], [G.ground, drawSky], [G.graph, drawGraph]]) {
      ctx.save();
      ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
      paint(ctx, box);
      ctx.restore();
    }
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, G.ground.y - 1, G.W, 2);
    if (G.tall) ctx.fillRect(0, G.graph.y - 1, G.W, 2); else ctx.fillRect(G.graph.x - 1, G.graph.y, 2, G.graph.h);
    tell();
  }
  function stars(ctx, box, from = 50) {
    ctx.fillStyle = '#dbe4f5';
    for (const [a, b, r] of STARS) { if (b * box.h < from || G.words.some(([x, y, w, h]) => Math.abs(box.x + a * box.w - x) < w && Math.abs(box.y + b * box.h - y) < h)) continue; ctx.globalAlpha = 0.3 + r * 0.4; ctx.beginPath(); ctx.arc(box.x + a * box.w, box.y + b * box.h, r, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function heading(ctx, box, above, big) {
    ctx.textAlign = 'left';
    ctx.font = `600 ${G.tall ? 12 : 13}px system-ui, sans-serif`;
    outlined(ctx, above, box.x + 12, box.y + 19, '#cbd5e1');
    ctx.font = `700 ${G.tall ? 17 : 19}px system-ui, sans-serif`;
    outlined(ctx, big, box.x + 12, box.y + (G.tall ? 38 : 41), '#fff');
  }

  // Above: the way around the Sun, with the Earth as it stands on four days of the year.
  function drawOrbit(ctx, box) {
    const { cx, cy, rx, ry, ball: r } = G, on = state.glide ? sunAt(state.day + state.glide + 0.5 - state.lon / 360).lon : now.lon, f = frame(on, now.f === null ? 0 : tiltNow());
    stars(ctx, box);
    ctx.strokeStyle = 'rgba(148,178,220,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.stroke();
    const earth = onOrbit(on), small = r * 0.42;
    KEYDAYS.forEach((d, i) => {
      const o = look(d), p = onOrbit(o.lon);
      if (Math.hypot(p.x - earth.x, p.y - earth.y) < r * 1.4 + small + (G.tall ? 14 : 20)) return;
      ctx.globalAlpha = 0.85;
      planet(ctx, ghosts[i], p, small, o.f, 1.4, 1.4);
      ctx.globalAlpha = 1;
      ctx.font = `600 ${G.tall ? 11 : 12}px system-ui, sans-serif`;
      const side = i === 0 || i === 2;
      ctx.textAlign = side ? 'left' : 'center';
      outlined(ctx, shortDate(d), p.x + (side ? small * 1.4 + 6 : i === 1 ? -9 : 9), p.y + (side ? 18 : small * 1.4 + 13), '#cbd5e1');
    });
    // sunlight on its way to the Earth
    const far = Math.hypot(earth.x - cx, earth.y - cy), u = { x: (earth.x - cx) / far, y: (earth.y - cy) / far }, n = { x: -u.y, y: u.x };
    const ray = ctx.createLinearGradient(cx, cy, earth.x, earth.y);
    ray.addColorStop(0, 'rgba(255,224,130,0.5)'); ray.addColorStop(1, 'rgba(255,224,130,0.1)');
    ctx.fillStyle = ray;
    ctx.beginPath(); ctx.moveTo(cx + n.x * G.sun, cy + n.y * G.sun); ctx.lineTo(earth.x + n.x * r, earth.y + n.y * r); ctx.lineTo(earth.x - n.x * r, earth.y - n.y * r); ctx.lineTo(cx - n.x * G.sun, cy - n.y * G.sun); ctx.fill();
    shineSun(ctx, cx, cy, G.sun);
    ctx.font = `700 ${G.tall ? 11 : 12}px system-ui, sans-serif`;
    const left = earth.x > cx; // the name stands on the side away from the Earth
    ctx.textAlign = left ? 'right' : 'left';
    outlined(ctx, T('Sun', 'Matahari'), cx + (left ? -1 : 1) * (G.sun + 8), cy + 4, '#fde68a');
    // the way it goes
    const ahead = []; // it begins beside the Earth and is 40 long, however the orbit looks there
    for (let l = on + 1, long = 0; l < on + 90 && long < 40; l += 0.5) {
      const p = onOrbit(l), last = ahead[ahead.length - 1];
      if (!last && Math.hypot(p.x - earth.x, p.y - earth.y) < r + 9) continue;
      if (last) long += Math.hypot(p.x - last.x, p.y - last.y);
      ahead.push(p);
    }
    const [tail, tipOf] = ahead.slice(-2);
    ctx.strokeStyle = ctx.fillStyle = '#fff';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ahead.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
    head(ctx, tipOf, Math.atan2(tipOf.y - tail.y, tipOf.x - tail.x), 6);
    planet(ctx, globe, earth, r, f, 1.38, 2.2);
    // the way this place goes in one day, and the place itself at noon
    const at = (lon) => { const b = lon * DEG, c = Math.cos(state.lat * DEG), h = Math.sin(state.lat * DEG); return [0, 1, 2].map((i) => c * (Math.cos(b) * f.p[i] + Math.sin(b) * f.q[i]) + h * f.a[i]); };
    for (const [color, lit] of [['#fde047', true], ['#7aa2ff', false]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = G.tall ? 1.8 : 2.4;
      ctx.beginPath();
      let pen = false;
      for (let i = 0; i <= 180; i++) {
        const d = at(i * 2), v = seenFrom(d), show = v[2] > 0 && dot(d, f.s) > 0 === lit;
        if (show) { if (pen) ctx.lineTo(earth.x + v[0] * r, earth.y - v[1] * r); else ctx.moveTo(earth.x + v[0] * r, earth.y - v[1] * r); }
        pen = show;
      }
      ctx.stroke();
    }
    const noon = seenFrom(at(f.ra));
    const nx = earth.x + noon[0] * r, ny = earth.y - noon[1] * r;
    if (noon[2] > -0.02) disc(ctx, nx, ny, G.tall ? 3.5 : 4.5, '#ff6fb5');
    else for (const [color, w] of [['#0b1220', 4], ['#ff6fb5', 2]]) { ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(nx, ny, G.tall ? 3.5 : 4.5, 0, TAU); ctx.stroke(); } // behind the ball: a ring
    heading(ctx, box, T('The Earth on its way around the Sun', 'Bumi mengelilingi Matahari'), longDate(state.day));
    if (!state.maps) {
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.textAlign = 'left';
      outlined(ctx, state.failed ? T('Picture of the Earth missing', 'Gambar Bumi gagal dimuat') : T('Loading the Earth…', 'Memuat gambar Bumi…'), box.x + 12, box.y + box.h - 10, '#f1f5f9');
    }
  }
  const tiltNow = () => (state.tilt === REAL ? TILT : state.tilt);
  /** The Earth with its axis. The South Pole points away from us, so that half of the axis lies behind the ball. */
  function planet(ctx, view, at, r, f, long, wide) {
    const eye = eyeOf(f), end = (k) => [at.x + eye.a[0] * r * k, at.y - eye.a[1] * r * k];
    const stick = (a, b) => { ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = wide; ctx.beginPath(); ctx.moveTo(...end(a)); ctx.lineTo(...end(b)); ctx.stroke(); };
    stick(0, -long);
    ball(ctx, view, at.x, at.y, r, eye, f.ra);
    ctx.strokeStyle = 'rgba(160,190,240,0.4)'; ctx.lineWidth = 1; // the night side must not melt into the sky
    ctx.beginPath(); ctx.arc(at.x, at.y, r, 0, TAU); ctx.stroke();
    stick(1, long);
  }

  // Below on the left: the sky over the place, as a dome of glass over a round meadow. The path of the Sun is the real one.
  function drawSky(ctx, box) {
    const { R, gx, gy } = G, { dec } = now.f, lat = state.lat, high = now.high, up = high > -0.833;
    stars(ctx, box);
    const tip = 22 * DEG, sT = Math.sin(tip), cT = Math.cos(tip), sA = Math.sin(20 * DEG), cA = Math.cos(20 * DEG);
    // [east, north, up] to the picture; we stand in the east, a little to the south, and look down by 22°
    const at = ([e, n, z]) => ({ x: gx + (e * sA + n * cA) * R, y: gy + (e * cA - n * sA) * sT * R - z * cT * R, d: e * cA - n * sA });
    const rim = (from, to) => { for (let i = 0; i <= 60; i++) { const a = from + ((to - from) * i) / 60; ctx.lineTo(gx + Math.cos(a) * R, gy + Math.sin(a) * R * sT); } };
    const dome = () => { ctx.beginPath(); ctx.arc(gx, gy, R, Math.PI, TAU); rim(0, Math.PI); ctx.closePath(); };

    // the sky at noon: dark in the polar night, pale and yellow with a low Sun, blue with a high one
    const k = Math.min(1, Math.max(0, high) / 40), air = ctx.createLinearGradient(0, gy - R, 0, gy + R * 0.1);
    air.addColorStop(0, up ? mix([62, 98, 160], [28, 102, 196], k) : '#0b1534');
    air.addColorStop(0.6, up ? mix([150, 150, 170], [104, 172, 238], k) : '#152650');
    air.addColorStop(1, up ? mix([246, 190, 128], [205, 234, 255], k) : '#24386b');
    dome(); ctx.fillStyle = air; ctx.fill();
    if (!up) { ctx.save(); dome(); ctx.clip(); stars(ctx, { x: gx - R, y: gy - R, w: 2 * R, h: R }, 0); ctx.restore(); }

    let hull = null; // the outline of the sunbeam
    const path = Array.from({ length: 289 }, (_, i) => { const h = (i - 144) / 12, v = sky(lat, dec, h); return { h, v, ...at(v) }; });
    const way = (front) => { // yellow where the Sun is up
      ctx.lineCap = 'round';
      for (const [color, w] of [['rgba(120,70,0,0.45)', 4.6], [front ? '#ffd83d' : '#f6cf57', 2.6]]) {
        ctx.strokeStyle = color; ctx.lineWidth = w;
        ctx.beginPath();
        let pen = false;
        for (const p of path) { const on = p.v[2] > -0.0145 && p.d > 0 === front; if (on) { if (pen) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); } pen = on; }
        ctx.stroke();
      }
      ctx.lineCap = 'butt';
      for (const p of path) if (p.h && p.h > -12 && Number.isInteger(p.h) && p.v[2] > -0.0145 && p.d > 0 === front) disc(ctx, p.x, p.y, G.tall ? 2.6 : 3.2, '#fff7d6', 1);
    };
    const inBeam = (x, y) => hull?.length > 2 && hull.every((a, i) => { const b = hull[(i + 1) % hull.length]; return (b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x) >= 0; });
    /** The first of some places for a word (its middle, on the line of the letters) that covers neither the path of the Sun nor the beam. */
    const free = (spots, w, h) => spots.find(([x, y]) => !path.some((q) => q.v[2] > -0.0145 && Math.abs(q.x - x) < w + 3 && q.y > y - h - 3 && q.y < y + 4) && ![-1, -0.5, 0, 0.5, 1].some((k) => inBeam(x + k * w, y) || inBeam(x + k * w, y - h))) ?? spots[0];
    way(false);

    // the ground
    if (meadow) {
      const w = (2 * R * 1.08), hh = (w * pic.naturalHeight) / pic.naturalWidth;
      ctx.drawImage(meadow(up ? Math.max(0, 0.34 * (1 - Math.max(0, high) / 35)) : 0.62), gx - w / 2, gy - hh / 2, w, hh);
    } else {
      ctx.fillStyle = '#5b3a20';
      ctx.beginPath(); ctx.moveTo(gx - R, gy); rim(Math.PI, 0); ctx.lineTo(gx + R * 0.86, gy + R * 0.2); for (let i = 0; i <= 40; i++) { const a = (Math.PI * i) / 40; ctx.lineTo(gx + Math.cos(a) * R * 0.86, gy + R * 0.15 + Math.sin(a) * R * sT * 0.86); } ctx.closePath(); ctx.fill();
      ctx.fillStyle = up ? '#3f7d2c' : '#1c3a1c';
      ctx.beginPath(); ctx.ellipse(gx, gy, R, R * sT, 0, 0, TAU); ctx.fill();
    }

    // Sun at noon, its beam and what the beam lights on the ground
    const south = dec < lat, aim = sky(lat, dec, 0), sun = at(aim), rho = 0.115;
    const pole = at([0, 0, 0]), top = at([0, 0, 0.2]);
    if (up) {
      const s = Math.sin(Math.max(0.2, high) * DEG), spot = [];
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * TAU, e = Math.sin(a) * rho, reach = Math.sqrt(0.93 - e * e);
        spot.push(at([e, Math.max(-reach, Math.min(reach, (Math.cos(a) * rho) / s)), 0]));
      }
      const side = [0, -aim[2], aim[1]], sheaf = spot.slice(); // at right angles to the beam
      for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, v = [Math.sin(a) * rho, aim[1] * 0.98 + side[1] * Math.cos(a) * rho, Math.max(0, aim[2] * 0.98 + side[2] * Math.cos(a) * rho)]; sheaf.push(at(v)); }
      ctx.save();
      ctx.beginPath(); ctx.ellipse(gx, gy, R * 0.985, R * 0.985 * sT, 0, 0, TAU); ctx.clip();
      ctx.beginPath(); spot.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = `rgba(255,226,120,${0.12 + 0.62 * s})`; ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = 'rgba(255,244,190,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
      // the shadow of the pole
      const long = Math.min(0.93, 0.2 / Math.max(0.01, Math.tan(Math.max(0.2, high) * DEG))), tail = at([0, south ? long : -long, 0]);
      ctx.strokeStyle = 'rgba(8,16,8,0.72)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(pole.x, pole.y); ctx.lineTo(tail.x, tail.y); ctx.stroke(); ctx.lineCap = 'butt';
      ctx.restore();
      // the height as an angle
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.5;
      const level = at([0, (south ? -1 : 1) * 0.97, 0]);
      ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(pole.x, pole.y); ctx.lineTo(level.x, level.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath();
      for (let i = 0; i <= 30; i++) { const a = (Math.max(0, high) * DEG * i) / 30, p = at([0, (south ? -1 : 1) * Math.cos(a) * 0.5, Math.sin(a) * 0.5]); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
      ctx.stroke();
      hull = around(sheaf);
      const shine = ctx.createLinearGradient(sun.x, sun.y, pole.x, pole.y);
      shine.addColorStop(0, 'rgba(255,240,170,0.75)'); shine.addColorStop(1, 'rgba(255,236,150,0.16)');
      ctx.fillStyle = shine;
      ctx.beginPath(); hull.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath(); ctx.fill();
    }
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#3b2413'; ctx.lineWidth = G.tall ? 4 : 5; ctx.beginPath(); ctx.moveTo(pole.x, pole.y); ctx.lineTo(top.x, top.y); ctx.stroke();
    ctx.strokeStyle = '#c98a4b'; ctx.lineWidth = G.tall ? 1.6 : 2.2; ctx.beginPath(); ctx.moveTo(pole.x - 0.8, pole.y - 1); ctx.lineTo(top.x - 0.8, top.y); ctx.stroke();
    ctx.lineCap = 'butt';
    way(true);
    if (up) {
      ctx.font = `700 ${G.tall ? 11 : 12}px system-ui, sans-serif`; ctx.textAlign = 'center';
      const y = gy + R * rho * sT + 16, w = ctx.measureText(lit()).width / 2 + 3;
      outlined(ctx, lit(), free([0, -0.12, 0.12, -0.22, 0.22, -0.34, 0.34].map((k) => [gx + k * R, y]), w, 11)[0], y, '#fff3bf');
    }

    // the glass
    dome(); ctx.strokeStyle = 'rgba(214,234,255,0.55)'; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = R * 0.03; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(gx, gy, R * 0.93, Math.PI * 1.1, Math.PI * 1.3); ctx.stroke(); ctx.lineCap = 'butt';
    const [N, S, E, W] = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0]].map(at);
    for (const q of [N, S, E, W]) disc(ctx, q.x, q.y, 2.4, '#dbeafe', 1);
    if (up) shineSun(ctx, sun.x, sun.y, R * 0.085);

    // names
    const small = G.tall ? 11 : 12, edge = high < 16 ? 1 : 0;
    ctx.font = `700 ${small}px system-ui, sans-serif`;
    ctx.textAlign = 'left'; outlined(ctx, T('North', 'Utara'), gx + R + 7, N.y + 14 + (!south && edge ? 12 : 0), '#dbeafe');
    ctx.textAlign = 'right'; outlined(ctx, T('South', 'Selatan'), gx - R - 7, S.y + 4 + (south && edge ? 14 : 0), '#dbeafe');
    ctx.textAlign = 'center'; outlined(ctx, T('East', 'Timur'), E.x, gy + R * 0.53 + 9, '#dbeafe');
    const west = T('West', 'Barat'), turns = [0, -8, 8, -14, 14, -20, 20, -26, 26, -32, 32].map((k) => { const q = at([-Math.cos(k * DEG), Math.sin(k * DEG), 0]); return [q.x, q.y - 8]; });
    outlined(ctx, west, ...free(turns, ctx.measureText(west).width / 2, 10), '#eef6ff');
    if (up) {
      const right = sun.x >= gx;
      ctx.font = `700 ${G.tall ? 13 : 14}px system-ui, sans-serif`;
      ctx.textAlign = right ? 'left' : 'right';
      outlined(ctx, `${num(shownHeight(high), 1)}°`, sun.x + (right ? 1 : -1) * (R * 0.085 + 8), sun.y + 5, '#fff');
    } else {
      ctx.font = `600 ${G.tall ? 12 : 13}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      outlined(ctx, T('The Sun does not rise.', 'Matahari tidak terbit.'), gx, gy - R * 0.55, '#fff');
    }
    heading(ctx, box, `${T('Sky over', 'Langit di atas')} ${placeName() ? `${placeName()}, ` : lat ? '' : T('the Equator, ', 'khatulistiwa, ')}${latText(lat)}`, `${T('Daylight', 'Lama siang')} ${hours(now.light)}`);
  }

  // Below on the right (on a phone: at the bottom): how the daylight changes.
  function drawGraph(ctx, box) {
    const x0 = box.x + 44, x1 = box.x + box.w - 12, y0 = box.y + box.h - 24, y1 = box.y + (G.tall ? 44 : 66);
    const X = (d) => x0 + ((d + 0.5) / YEAR) * (x1 - x0), Y = (h) => y0 - (h / 24) * (y0 - y1);
    ctx.fillStyle = '#0b1226'; ctx.fillRect(box.x, box.y, box.w, box.h);
    ctx.font = `600 ${G.tall ? 12 : 13}px system-ui, sans-serif`;
    ctx.textAlign = 'left';
    outlined(ctx, T('Hours of daylight through the year', 'Lama siang sepanjang tahun (jam)'), box.x + 12, box.y + 19, '#cbd5e1');
    ctx.font = '500 10.5px system-ui, sans-serif';
    for (const h of [0, 6, 12, 18, 24]) {
      ctx.strokeStyle = h % 12 ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.5)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, Y(h)); ctx.lineTo(x1, Y(h)); ctx.stroke();
      ctx.textAlign = 'right'; ctx.fillStyle = '#cbd5e1';
      if (!G.tall || h % 12 === 0 || y0 - y1 > 60) ctx.fillText(h === 24 ? T('24 h', '24 jam') : String(h), x0 - 5, Y(h) + 4);
    }
    const each = (x1 - x0) / 12;
    for (let m = 0; m < 12; m++) {
      const a = X((Date.UTC(2025, m, 1) - Date.UTC(2025, 0, 1)) / DAY - 0.5);
      ctx.strokeStyle = 'rgba(148,163,184,0.28)'; ctx.beginPath(); ctx.moveTo(a, y0); ctx.lineTo(a, y0 + 5); ctx.stroke();
      if (each < 23 && m % 2) continue;
      ctx.textAlign = 'center'; ctx.fillStyle = '#cbd5e1';
      ctx.fillText(tr(SHORT)[m], a + each / 2, y0 + 16);
    }
    const all = [line, ...older], name = (l) => latText(l.lat) + (l.tilt !== REAL ? T(`, tilt ${num(l.tilt)}°`, `, miring ${num(l.tilt)}°`) : '');
    const mark = 16, gap = 9;
    ctx.font = '600 11px system-ui, sans-serif';
    while (all.length > 1 && all.reduce((w, l) => w + mark + 4 + ctx.measureText(name(l)).width + gap, 0) > box.w - 20) all.pop(); // a line without a name would tell nothing
    let at = x0;
    for (let i = all.length - 1; i >= 0; i--) {
      const l = all[i];
      ctx.strokeStyle = ctx.fillStyle = LINES[i];
      ctx.lineWidth = i ? 2 : 2.8;
      ctx.setLineDash(DASH[i]);
      for (let d = 0; d < YEAR; d++) {
        if (!l.seen[d]) continue;
        const from = d;
        while (d + 1 < YEAR && l.seen[d + 1]) d++;
        if (d === from) { ctx.beginPath(); ctx.arc(X(d), Y(l.values[d]), 3, 0, TAU); ctx.fill(); continue; }
        ctx.beginPath();
        for (let j = from; j <= d; j++) if (j > from) ctx.lineTo(X(j), Y(l.values[j])); else ctx.moveTo(X(j), Y(l.values[j]));
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    all.forEach((l, i) => { // the key
      const text = name(l), y = box.y + 36;
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.strokeStyle = LINES[i]; ctx.lineWidth = i ? 2 : 2.8; ctx.setLineDash(DASH[i]);
      if (!i) at = box.x + 12;
      ctx.beginPath(); ctx.moveTo(at, y - 4); ctx.lineTo(at + mark, y - 4); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = LINES[i]; ctx.fillText(text, at + mark + 4, y);
      at += mark + 4 + ctx.measureText(text).width + gap;
    });
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(X(state.day), y0); ctx.lineTo(X(state.day), y1); ctx.stroke();
    disc(ctx, X(state.day), Y(now.light), 5, '#ff6fb5');
  }

  function ball(ctx, view, x, y, r, eye, ra) {
    if (state.maps) {
      const w = 2 * r * EDGE, dpr = cv.canvas.width / cv.width;
      const got = view.paint(state.maps, eye, state.lon - ra, Math.min(260, w * dpr));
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
    glow.addColorStop(0.35, 'rgba(255,190,70,0.28)');
    glow.addColorStop(1, 'rgba(255,170,50,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y, r * 2.1, 0, TAU); ctx.fill();
    ctx.drawImage(star, x - r, y - r, 2 * r, 2 * r);
  }
  const head = (ctx, p, dir, s) => { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(dir); ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * 0.6, -s * 0.75); ctx.lineTo(-s * 0.6, s * 0.75); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const disc = (ctx, x, y, r, color, w = 1.5) => { ctx.fillStyle = color; ctx.strokeStyle = '#0b1220'; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke(); };
  const outlined = (ctx, text, x, y, color) => { ctx.lineJoin = 'round'; ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(6,10,23,0.8)'; ctx.strokeText(text, x, y); ctx.fillStyle = color; ctx.fillText(text, x, y); };

  // ---- What the page says
  const shownHeight = (h) => Math.max(0, h); // the middle of the Sun may stand just under the horizon while its edge is seen
  const facts = document.createElement('div');
  facts.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:4px var(--space-5);font-variant-numeric:tabular-nums';
  const season = document.createElement('details'), seasonText = document.createElement('p'), seasonTitle = document.createElement('summary');
  seasonTitle.style.cssText = 'cursor:pointer;font-weight:600;padding:6px 0';
  seasonTitle.textContent = T('Check: which season is it there on this date?', 'Periksa: di sana sedang musim apa pada tanggal ini?');
  seasonText.style.margin = '0 0 4px';
  season.append(seasonTitle, seasonText);

  function whereSun() {
    const { high, f } = now;
    if (high <= -0.833) return T('does not rise', 'tidak terbit');
    const side = Math.abs(high - 90) < 0.35 ? T('straight overhead', 'tepat di atas kepala') : f.dec > state.lat ? T('in the north', 'di utara') : T('in the south', 'di selatan');
    return T(`${num(shownHeight(high), 1)}° high, ${side}`, `tingginya ${num(shownHeight(high), 1)}°, ${side}`);
  }
  function lit() { // the ground that a sunbeam of 1 m² lights
    if (now.high < 2.9) return T('more than 20 m²', 'lebih dari 20 m²').replace(' m²', '\u00a0m²');
    const a = spread(now.high);
    return `${num(a, a < 10 ? 2 : 1)}\u00a0m²`;
  }
  const ground = () => (now.high <= -0.833 ? T('nothing: the Sun does not rise', 'tidak ada: Matahari tidak terbit') : T(`${lit()} of ground`, `tanah seluas ${lit()}`));
  function lightText() {
    return hours(now.light) + (now.light >= 24 ? T(', the Sun does not set', ', Matahari tidak terbenam') : '');
  }
  function seasonNow() {
    if (state.tilt !== REAL) return T('The seasons that we know belong to the real tilt of 23.4°. For another tilt, compare the daylight and the height of the Sun on 21 June and 22 December yourself.', 'Musim yang kita kenal terjadi pada kemiringan sebenarnya, 23,4°. Untuk kemiringan lain, bandingkan sendiri lama siang dan tinggi Matahari pada 21 Juni dan 22 Desember.');
    if (Math.abs(state.lat) <= REAL) {
      const asia = state.lat >= -11 && state.lat <= 6;
      return T('In the hot lands on both sides of the Equator there is no summer and winter: the Sun climbs high on every day of the year. People there speak of rainy and dry seasons, and these come from the wind and the rain clouds.', 'Di daerah tropis, di kedua sisi khatulistiwa, tidak ada musim panas dan musim dingin: Matahari naik tinggi setiap hari sepanjang tahun. Di sana orang mengenal musim hujan dan musim kemarau, yang bergantung pada angin dan awan hujan.')
        + (asia ? T(' In most of Indonesia moist wind from Asia brings the rain, most of it around December to February. Dry wind from Australia brings the dry season, around June to August.', ' Di sebagian besar Indonesia, angin lembap dari Asia membawa hujan, terutama sekitar Desember sampai Februari. Angin kering dari Australia membawa musim kemarau, sekitar Juni sampai Agustus.') : '');
    }
    const m = dateOf(state.day).getUTCMonth(), i = (Math.floor(((m + 1) % 12) / 3) + (state.lat < 0 ? 2 : 0)) % 4;
    const name = T(['winter', 'spring', 'summer', 'autumn'][i], ['musim dingin', 'musim semi', 'musim panas', 'musim gugur'][i]);
    return T(`${cap(name)}. This is how the weather service counts: whole months, three for each season. South of the Equator the seasons are the other way round.`, `${cap(name)}. Badan cuaca menghitungnya per bulan: tiga bulan untuk setiap musim. Di sebelah selatan khatulistiwa musimnya terbalik.`);
  }
  const cap = (s) => s[0].toUpperCase() + s.slice(1);

  let told = '', described = '';
  function tell() {
    const text = [
      [T('Daylight (sunrise to sunset)', 'Lama siang (Matahari terbit sampai terbenam)'), lightText()],
      [T('Sun at noon', 'Matahari pada tengah hari'), whereSun()],
      [T('At noon a sunbeam of 1 m² lights', 'Pada tengah hari, berkas sinar 1 m² menerangi'), ground()],
      [T('Distance to the Sun', 'Jarak ke Matahari'), `${num(now.dist, 1)}\u00a0${T('million km', 'juta km')}`],
    ].map(([a, b]) => `<span>${a}: <b>${b}</b></span>`).join('');
    if (text !== told) { told = text; facts.innerHTML = text; }
    const s = seasonNow();
    if (seasonText.textContent !== s) seasonText.textContent = s;
    if (state.playing) return; // a screen reader hears where it stopped, not every step on the way
    const where = `${placeName() ? `${placeName()}, ` : ''}${latText(state.lat)}`, key = `${state.day} ${where} ${state.tilt}`;
    if (key === described) return;
    described = key;
    cv.canvas.setAttribute('aria-label', T(
      `Three pictures for ${longDate(state.day)}. First: the Earth on its way around the Sun, seen from the side; its axis is tilted by ${num(state.tilt)} degrees and leans to the right on every date. Second: the sky over ${where}. The Sun at noon: ${whereSun()}. Daylight ${lightText()}. A sunbeam of 1 square metre lights ${ground()}. Third: a graph of the hours of daylight on the days visited so far.`,
      `Tiga gambar untuk ${longDate(state.day)}. Pertama: Bumi mengelilingi Matahari, dilihat dari samping; sumbunya miring ${num(state.tilt)} derajat dan condong ke kanan pada setiap tanggal. Kedua: langit di atas ${where}. Matahari pada tengah hari: ${whereSun()}. Lama siang ${lightText()}. Berkas sinar 1 meter persegi menerangi ${ground()}. Ketiga: grafik lama siang pada hari-hari yang sudah dilihat.`,
    ));
  }

  // ---- Controls
  const big = (b) => { b.el.style.minHeight = '46px'; return b; };
  function goTo(day, sweep) { // by hand
    stop();
    visit(sweep ? state.day : day, day);
    state.day = day;
    follow();
  }
  function stop() { state.playing = false; state.glide = 0; }
  function follow() {
    if (dayS.value !== state.day) dayS.value = state.day;
    runB.label = state.playing ? { en: '❚❚ Pause', id: '❚❚ Jeda' } : state.left > 0 ? { en: '▶ Go on', id: '▶ Lanjutkan' } : { en: '▶ Run the year', id: '▶ Jalankan setahun' };
    dirty = true;
  }
  const dayS = slider({ label: { en: 'Date', id: 'Tanggal' }, key: 'day-of-year', min: 0, max: YEAR - 1, step: 1, value: START, format: longDate, onInput: (v) => { state.left = 0; goTo(v, true); } });
  const jumps = KEYDAYS.map((d) => {
    const b = button({ label: { en: `${dateOf(d).getUTCDate()} ${SHORT.en[dateOf(d).getUTCMonth()]}`, id: `${dateOf(d).getUTCDate()} ${SHORT.id[dateOf(d).getUTCMonth()]}` }, onClick: () => { state.left = 0; goTo(d, false); } });
    b.el.style.minHeight = '40px';
    return b;
  });
  const play = (on) => { if (on) { if (state.left <= 0) state.left = YEAR; state.playing = true; } else stop(); follow(); };
  const runB = button({ label: { en: '▶ Run the year', id: '▶ Jalankan setahun' }, primary: true, onClick: () => play(!state.playing) });
  runB.el.style.minHeight = '40px';
  registerParam('auto-advance', { get: () => (state.playing ? 1 : 0), set: (v) => play(v === '1' || v === 'true' || v === true), initial: 0 }); // links from before 2027 can start the year

  const latFormat = () => latText(state.lat) + (state.lat === 0 ? T(' (Equator)', ' (khatulistiwa)') : '');
  const latS = slider({ label: { en: 'Latitude', id: 'Lintang' }, key: 'observer-latitude', min: -85, max: 85, step: 1, value: Math.round(PLACES[0].lat), format: () => latFormat(), onInput: (v) => { state.lat = v; state.place = 'own'; placeS.value = 'own'; latS.value = v; otherLine(); dirty = true; } });
  const placeS = select({ label: { en: 'Place', id: 'Tempat' }, key: 'place', value: 'jakarta',
    options: [...PLACES.map((p) => ({ value: p.id, label: p.name })), { value: 'own', label: { en: 'another latitude (move the slider)', id: 'lintang lain (geser slider)' } }],
    onChange: (v) => {
      state.place = v;
      const p = here();
      if (p) { state.lat = p.lat; state.lon = p.lon; latS.value = p.lat; } else { state.lat = latS.value; latS.value = state.lat; }
      otherLine();
      dirty = true;
    } });

  const hand = document.createElement('div'); // right under the picture, so that a phone shows both at once
  hand.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:var(--space-2) var(--space-5)';
  const left = document.createElement('div'), right = document.createElement('div');
  for (const box of [left, right]) box.style.cssText = 'display:grid;gap:var(--space-2);align-content:start';
  left.append(dayS.el, row(...jumps, runB));
  placeS.el.style.cssText = 'grid-template-columns:auto minmax(0,1fr)'; // the name and the menu in one line
  placeS.el.children[1].remove();
  placeS.el.querySelector('select').style.gridColumn = 'auto';
  right.append(placeS.el, latS.el);
  hand.append(left, right);
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
  note.append(
    `${T('Everything is shown for noon at the place. On the Earth, the pink dot is the place (a ring if it lies just behind the edge), and the line is the way it travels in one day: yellow in the light, blue in the dark. In the sky it is one hour from dot to dot. Not to scale: the Sun is really 109 times as wide as the Earth, and much farther away. The orbit is almost a circle; it only looks flat because we look from the side. Clouds and air are left out of the sunbeam.', 'Semua ditampilkan untuk tengah hari di tempat itu. Pada Bumi, titik merah muda adalah tempatnya (berupa cincin jika berada sedikit di balik tepi Bumi) dan garisnya adalah lintasan tempat itu dalam satu hari: kuning saat terang, biru saat gelap. Di langit, jarak antartitik adalah satu jam. Tidak sesuai skala: lebar Matahari sebenarnya 109 kali lebar Bumi dan jaraknya jauh lebih besar. Orbit Bumi hampir berbentuk lingkaran; tampak pipih karena kita melihat dari samping. Pengaruh awan dan udara pada berkas sinar tidak dihitung.')} ${T('Pictures of the Earth', 'Gambar Bumi')}: `,
    link('https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/', 'NASA Earth Observatory, Blue Marble'),
    T(' and ', ' dan '),
    link('https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/', 'Black Marble'),
    T(' (free to use under NASA’s media guidelines; colours made brighter).', ' (boleh dipakai sesuai pedoman media NASA; warnanya dicerahkan).'),
  );
  below.append(hand, facts, season, note);

  const tiltS = slider({ label: { en: 'Tilt of the axis', id: 'Kemiringan sumbu' }, key: 'axial-tilt', min: 0, max: 45, step: 0.6, value: REAL, format: (v) => (Math.round(v * 10) / 10 === REAL ? T('23.4° (real)', '23,4° (sebenarnya)') : `${(Math.round(v * 10) / 10).toFixed(1)}°`), onInput: (v) => { state.tilt = Math.round(v * 10) / 10; otherLine(); asReal(); dirty = true; } });
  const realB = button({ label: { en: 'Back to 23.4°', id: 'Kembali ke 23,4°' }, onClick: () => tiltS.apply(REAL) });
  function asReal() { const is = state.tilt === REAL; realB.el.style.opacity = is ? '0.5' : ''; realB.el.setAttribute('aria-disabled', is); } // nothing to go back from
  asReal();
  const speedS = slider({ label: { en: 'Speed (days per second)', id: 'Kecepatan (hari per detik)' }, key: 'days-second', min: 5, max: 120, step: 1, value: 30, onInput: (v) => { state.speed = v; } });
  const again = big(button({ label: { en: 'Start again', id: 'Ulangi dari awal' }, onClick: () => {
    stop(); state.left = 0; state.day = START;
    speedS.apply(30); tiltS.apply(REAL); placeS.apply('jakarta');
    season.open = false;
    line = null; older = []; otherLine();
    follow();
    again.el.dispatchEvent(new Event('change', { bubbles: true }));
  } }));
  ctrlPanel.append(speedS.el, row(again));
  // The tilt changes the picture: on a narrow screen it belongs right under it, on a wide one there is room beside it.
  const tiltBox = document.createElement('div');
  tiltBox.style.cssText = 'display:grid;gap:var(--space-2)';
  tiltBox.append(tiltS.el, row(realB));
  const beside = window.matchMedia('(min-width: 1024px)');
  const seat = () => { if (beside.matches) ctrlPanel.prepend(tiltBox); else right.append(tiltBox); };
  seat();
  beside.addEventListener('change', seat);

  // A phone has room for the name or for the latitude, not for both.
  const placeCell = (v) => { const p = PLACES.find((q) => q.lat === v && v); return p ? `${p.short ?? tr(p.name)}${window.innerWidth < 600 ? '' : ` ${latText(v)}`}` : latText(v); };
  const lab = labPanel({
    title: { en: 'Lab: daylight and the height of the Sun', id: 'Lab: lama siang dan tinggi Matahari' },
    filename: 'seasons-data.csv',
    predict: {
      en: 'Daylight is the time from sunrise to sunset. How much does it differ between 21 June and 22 December? Think of Jakarta, Tokyo, Sydney and London: where is the difference the greatest, and where is it the smallest? Give your reason.',
      id: 'Lama siang adalah waktu dari Matahari terbit sampai terbenam. Berapa selisihnya antara 21 Juni dan 22 Desember? Bayangkan Jakarta, Tokyo, Sydney, dan London: di mana selisihnya paling besar, dan di mana paling kecil? Tulis alasanmu.',
    },
    procedure: [
      { en: 'Press Start again. Choose Tokyo under Place. Press 21 Jun, then Record. The table gets the place, the date, the daylight in hours and minutes, and the height of the Sun at noon.', id: 'Tekan Ulangi dari awal. Pilih Tokyo pada menu Tempat. Tekan 21 Jun, lalu Catat. Tabel memuat tempat, tanggal, lama siang dalam jam dan menit, serta tinggi Matahari pada tengah hari.' },
      { en: 'Stay in Tokyo. Press 22 Dec, then Record.', id: 'Tetap di Tokyo. Tekan 22 Des, lalu Catat.' },
      { en: 'Measure Jakarta, London and Sydney on the same two dates.', id: 'Ukur juga Jakarta, London, dan Sydney pada dua tanggal yang sama.' },
      { en: 'For each place, work out the difference between the two daylight times. Choose the place again and write its latitude beside the difference.', id: 'Untuk setiap tempat, hitung selisih kedua lama siang itu. Pilih lagi tempatnya dan tulis lintangnya di samping selisih itu.' },
    ],
    columns: [
      { key: 'lat', label: { en: 'Place', id: 'Tempat' }, format: placeCell },
      { key: 'day', label: { en: 'Date', id: 'Tgl' }, format: shortDate },
      { key: 'light', label: { en: 'Daylight', id: 'Siang' }, format: hm },
      { key: 'high', label: { en: 'Height', id: 'Tinggi' }, format: (v) => (v < 0 ? '–' : `${v.toFixed(1)}°`) },
    ],
    graph: false, // June and December in one cloud of dots would show an X, not a pattern to read; the sim draws the graph
    sheetRows: 8,
    conclude: {
      en: 'Where is the difference the greatest, and where the smallest? What does the latitude have to do with it? Look at London and Sydney: on which date is the Sun high, and is the daylight long or short then? Use your numbers to explain why London and Sydney do not have summer at the same time.',
      id: 'Di mana selisihnya paling besar, dan di mana paling kecil? Apa hubungannya dengan lintang? Lihat London dan Sydney: pada tanggal berapa Matahari tinggi, dan apakah siangnya lama atau singkat? Pakai angka-angkamu untuk menjelaskan mengapa musim panas di London dan di Sydney tidak terjadi bersamaan.',
    },
    source: () => {
      if (state.playing) throw new Error(T('Press Pause first', 'Tekan Jeda dulu'));
      if (state.tilt !== REAL) throw new Error(T('Set the tilt back to 23.4°', 'Kembalikan kemiringan ke 23,4°'));
      const o = look(state.day);
      return { lat: state.lat, day: state.day, light: Math.round(o.light * 60) / 60, high: o.high <= -0.833 ? -1 : Math.round(shownHeight(o.high) * 10) / 10 };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- By hand in the picture: move the Earth along its orbit (the date slider does the same from the keyboard)
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (!G || !now) return null;
      const p = onOrbit(now.lon);
      return Math.hypot(x - p.x, y - p.y) < Math.max(26, G.ball * 1.2) ? 'earth' : null;
    },
    onStart() { state.left = 0; stop(); follow(); },
    onDrag(id, x, y) {
      const a = Math.atan2(-(x - G.cx) / G.rx, -(y - G.cy) / G.ry) / DEG; // where the Sun is seen from there
      let best = state.day, miss = 999;
      for (let d = 0; d < YEAR; d++) { const e = Math.abs(mod(sunAt(d + 0.5 - state.lon / 360).lon - a + 180, 360) - 180); if (e < miss) { miss = e; best = d; } }
      goTo(best, Math.abs(best - state.day) < 40);
    },
    cursor: 'default',
    hoverCursor: 'grab',
  });

  // ---- Time
  function step(dt) {
    let go = Math.min(state.left, dt * state.speed);
    state.left -= go;
    go += state.glide;
    const whole = Math.floor(go + 1e-9);
    state.glide = go - whole;
    for (let i = 0; i < whole; i++) { state.day = (state.day + 1) % YEAR; line.seen[state.day] = 1; }
    if (state.left <= 1e-9) { state.left = 0; if (state.glide > 0.5) { state.day = (state.day + 1) % YEAR; line.seen[state.day] = 1; } stop(); }
    follow();
  }
  let shown = '';
  const animator = loop((dt) => {
    if (state.playing) step(dt);
    if (dirty || String(cv.resizes) !== shown) { shown = String(cv.resizes); dirty = false; draw(); }
  });
  follow();
  animator.start();
  return () => { gone = true; beside.removeEventListener('change', seat); animator.stop(); drag.destroy(); cv.destroy(); };
}

/** The smallest outline around a cloud of points (Andrew's method). */
function around(points) {
  const p = points.slice().sort((a, b) => a.x - b.x || a.y - b.y), turn = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const half = (list) => { const h = []; for (const q of list) { while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...half(p), ...half(p.slice().reverse())];
}

/** The meadow in the light of the hour: `shaded(img)(0)` is the picture itself, 0.6 is deep dusk. */
function shaded(img) {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const ctx = c.getContext('2d');
  let last = -1;
  return (dark) => {
    const k = Math.round(dark * 40) / 40;
    if (k === last) return c;
    last = k;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0);
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = k ? `rgba(12,18,48,${k})` : 'rgba(255,250,200,0.08)';
    ctx.fillRect(0, 0, c.width, c.height);
    return c;
  };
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
