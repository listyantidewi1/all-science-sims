import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { get as storeGet, set as storeSet } from '../../../lib/store.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { WAYS, travel, loudness } from './model.js';
// All pictures were rendered with Blender for this sim.
import thingsUrl from './things.webp';
import fieldUrl from './field.webp';
import poolUrl from './pool.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const SLOW = 50;        // 1 second of the picture is 1/50 second of the real thing
const WAIT = 5;         // seconds until we say that nothing arrives

// place of every picture in things.webp: x, y, width, height
const PIC = { kid: [0, 0, 400, 400], clock: [410, 0, 193, 263], cup: [410, 275, 148, 123], stand: [620, 0, 128, 291], stool: [760, 0, 152, 292], astro: [0, 410, 520, 436], beam: [0, 855, 912, 78], pipe: [0, 945, 912, 58] };

const TEXT = {
  air: { name: { en: 'Air', id: 'Udara' }, row: { en: 'air', id: 'udara' }, by: { en: 'air', id: 'udara' }, dots: { en: 'far apart', id: 'berjauhan' } },
  steel: { name: { en: 'Steel pipe', id: 'Pipa baja' }, row: { en: 'steel pipe', id: 'pipa baja' }, by: { en: 'the steel', id: 'baja' }, dots: { en: 'firmly joined', id: 'terikat kuat' } },
  string: { name: { en: 'Nylon string with two cups', id: 'Benang nilon dengan dua gelas' }, row: { en: 'string', id: 'benang' }, by: { en: 'the string', id: 'benang' }, dots: { en: 'joined in long chains', id: 'terikat seperti rantai panjang' } },
  vacuum: { name: { en: 'Empty space, no air', id: 'Ruang hampa, tanpa udara' }, row: { en: 'empty space', id: 'ruang hampa' }, by: { en: 'empty space', id: 'ruang hampa' }, dots: { en: 'none', id: 'tidak ada' } },
  water: { name: { en: 'Water', id: 'Air' }, row: { en: 'water', id: 'air' }, by: { en: 'the water', id: 'air' }, dots: { en: 'close together', id: 'berdekatan' } },
  wood: { name: { en: 'Wooden beam', id: 'Balok kayu' }, row: { en: 'wooden beam', id: 'balok kayu' }, by: { en: 'the wood', id: 'kayu' }, dots: { en: 'joined', id: 'terikat' } },
};
const TOUCH = {
  string: { en: 'The string is tight', id: 'Benangnya kencang' },
  solid: { en: 'The ear touches the end', id: 'Telinga menempel di ujungnya' },
  around: { en: 'The ear is right in it', id: 'Telinga berada di dalamnya' },
  nothing: { en: 'Nothing here to touch', id: 'Tidak ada yang bisa ditempel' },
};

export function mount(rootEl) {
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div');
  picture.style.position = 'relative';
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const START = { way: 'air', d: 100, loud: 3, pitch: 3, touch: true, sound: true };
  const st = { ...START };
  let t = -1, paused = false, dirty = true;             // t = seconds since the ring, -1 = it has not rung
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const way = () => WAYS[st.way], solid = () => Boolean(way().gap), broken = () => solid() && !st.touch;
  const slack = () => st.way === 'string' && !st.touch;
  const level = () => loudness(st.way, st.d, st.loud, st.touch);
  const arrive = () => travel(st.way, st.d) * SLOW;     // in seconds of the picture
  const heard = () => t >= arrive() && level() > 0;
  const answer = () => (level() || (solid() && !slack()) ? arrive() : WAIT);   // seconds until the answer is there
  const over = () => t >= 0 && t >= answer();
  const ended = () => t >= 0 && t >= answer() + 1.2;                           // nothing moves any more
  const ms = () => Math.round(travel(st.way, st.d) * 1000);

  // Until the pictures are there, and if they fail, plain shapes are drawn.
  const pics = {};
  for (const [name, url] of Object.entries({ things: thingsUrl, field: fieldUrl, pool: poolUrl })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = url;
  }

  // ---- Layout: the scene, a ruler, the particles on the same way, the two instruments
  function layout(W) {
    const big = W >= 600, s = big ? 8 : Math.max(4.9, Math.min(6.4, W / 72)); // s = pixels for one centimetre of the things
    const P = Math.round(s * (big ? 18.6 : 19.6)), sceneH = Math.round(P + s * 16.1), x0 = big ? 112 : Math.round(s * 13.4), ear = Math.round(W - s * (big ? 21.5 : 20.3));
    const ruler = sceneH + (big ? 14 : 12), strip = ruler + (big ? 50 : 46), stripH = big ? 74 : 58, box = strip + stripH + (big ? 10 : 8), boxH = big ? 58 : 54;
    return { W, big, s, P, sceneH, x0, ear, cx: x0 - s * 5.75, ruler, strip, stripH, box, boxH, H: box + boxH + (big ? 10 : 8) };
  }
  const cv = createCanvas(picture, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  let L = layout(600);
  const gap = () => (broken() && !slack() ? L.s * 5 : 0);
  const end = () => L.ear - gap();                      // where the beam or pipe ends
  const front = () => (t < 0 || !Number.isFinite(arrive()) ? null : L.x0 + (L.ear - L.x0) * (t / arrive()));
  const stripe = () => [0, 24, 20, 16, 12.5, 9.5][st.pitch] * (L.big ? 1 : 0.72); // distance between two stripes
  const CYCLES = 3;
  const fades = (x) => (slack() ? Math.max(0, 1 - (x - L.x0) / ((L.ear - L.x0) * 0.3)) : 1); // in a loose string it dies away

  const write = (ctx, text, x, y, px, { align = 'center', color = '#0f172a', bold = true, halo = null } = {}) => {
    ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align;
    if (halo) { ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = halo; ctx.strokeText(text, x, y); }
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  };
  function put(ctx, name, x, y, w, h = null, flip = false) {
    const [sx, sy, sw, sh] = PIC[name], hh = h ?? (w * sh) / sw;
    if (!pics.things) return;
    if (flip) { ctx.save(); ctx.translate(2 * x + w, 0); ctx.scale(-1, 1); }
    ctx.drawImage(pics.things, sx, sy, sw, sh, x, y, w, hh);
    if (flip) ctx.restore();
  }
  const plain = (ctx, x, y, w, h, color) => { ctx.fillStyle = color; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fill(); ctx.stroke(); };
  function cover(ctx, img, W, H, up = 0.5) {            // fills the scene with a background, cut at the sides or above and below
    const k = Math.max(W / img.width, H / img.height), w = W / k, h = H / k;
    ctx.drawImage(img, (img.width - w) / 2, (img.height - h) * up, w, h, 0, 0, W, H);
  }

  // ---- The scene
  const STARS = Array.from({ length: 90 }, (_, i) => [((i * 0.7548776662) % 1), ((i * 0.5698402909) % 1), 0.5 + ((i * 7) % 5) / 4]);
  function backdrop(ctx) {
    const { W, sceneH: H } = L;
    if (st.way === 'vacuum') {
      ctx.fillStyle = '#05070f'; ctx.fillRect(0, 0, W, H);
      for (const [x, y, r] of STARS) { ctx.fillStyle = `rgba(255,255,255,${0.35 + r * 0.35})`; ctx.beginPath(); ctx.arc(x * W, y * H, r * 0.75, 0, 7); ctx.fill(); }
      const R = W * 1.15, ex = W * 0.42, ey = H * (L.big ? 0.83 : 0.86) + R, g = ctx.createRadialGradient(ex, ey, R * 0.965, ex, ey, R * 1.035); // the edge of the Earth
      g.addColorStop(0, '#0b3f7d'); g.addColorStop(0.36, '#2f7fc4'); g.addColorStop(0.5, '#a8dcf7'); g.addColorStop(0.62, 'rgba(70,150,230,0.42)'); g.addColorStop(1, 'rgba(40,100,200,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, R * 1.035, 0, 7); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, R * 0.996, 0, 7); ctx.clip(); ctx.filter = 'none';
      for (let i = 0; i < 26; i++) { ctx.fillStyle = 'rgba(255,255,255,0.13)'; ctx.beginPath(); ctx.ellipse(((i * 0.7548776662) % 1) * W, ey - R + H * (0.03 + ((i * 0.5698402909) % 1) * 0.2), 18 + ((i * 13) % 50), 2 + (i % 4), 0.05, 0, 7); ctx.fill(); }
      ctx.restore();
      return;
    }
    const pic = pics[st.way === 'water' ? 'pool' : 'field'];
    if (pic) cover(ctx, pic, W, H, 0.62);
    else { const g = ctx.createLinearGradient(0, 0, 0, H); if (st.way === 'water') { g.addColorStop(0, '#2b7fa8'); g.addColorStop(1, '#4fa9c8'); } else { g.addColorStop(0, '#a9cbe2'); g.addColorStop(0.5, '#dcebf3'); g.addColorStop(0.53, '#5d9a48'); g.addColorStop(1, '#4b8a3a'); } ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    if (st.way === 'water') {                           // the surface above the heads
      const y = L.big ? 13 : 9, g = ctx.createLinearGradient(0, 0, 0, y * 3); g.addColorStop(0, 'rgba(220,246,255,0.75)'); g.addColorStop(1, 'rgba(160,220,240,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, y * 3);
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 0; x <= W; x += 6) ctx.lineTo(x, y + Math.sin(x / 23) * 2.4 + Math.sin(x / 9.5) * 1.1); ctx.stroke();
    }
  }

  function drawStand(ctx, x, top) { const w = L.s * 12.8; if (pics.things) put(ctx, 'stand', x - w / 2, top - w * 0.039, w); else plain(ctx, x - L.s * 5, top, L.s * 10, 8, '#8a5a34'); }

  /** The thing that leads the sound: string with cups, beam or pipe. */
  function drawLead(ctx) {
    const { s, P, x0 } = L, e = end();
    if (st.way === 'string') {
      const w = s * 10.6, h = s * 8.8, l0 = x0 + s * 0.4, r1 = L.ear + s * 0.7, a = l0 + s * 9.5, b = r1 - s * 9.5;
      drawStand(ctx, l0 + s * 4.9, P + s * 3.6); drawStand(ctx, r1 - s * 4.9, P + s * 3.6);
      L.a = a; L.b = b; L.sag = slack() ? s * 7 : 0;
      for (const [c, lw] of [['rgba(15,23,42,0.75)', L.big ? 4.6 : 3.6], ['#ffffff', L.big ? 2.4 : 1.8]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const q = i / 40; ctx.lineTo(a + (b - a) * q, stringY(q)); } ctx.stroke(); }
      if (pics.things) { put(ctx, 'cup', l0 - s * 0.6, P - h / 2, w, h, true); put(ctx, 'cup', r1 - s * 10, P - h / 2, w, h); } else { plain(ctx, l0, P - h / 2, s * 9.5, h, '#f3ead8'); plain(ctx, r1 - s * 9.5, P - h / 2, s * 9.5, h, '#f3ead8'); }
      return;
    }
    const h = s * (st.way === 'wood' ? 7.8 : 5.8), low = P + s * (st.way === 'wood' ? 3.35 : 2.05), k = (e - x0) / 90;
    drawStand(ctx, x0 + (e - x0) * 0.24, low); drawStand(ctx, x0 + (e - x0) * 0.76, low);
    if (pics.things) put(ctx, st.way === 'wood' ? 'beam' : 'pipe', x0 - 0.6 * k, P - h * (st.way === 'wood' ? 0.5128 : 0.5), 91.2 * k, h);
    else plain(ctx, x0, P - (low - P), e - x0, 2 * (low - P), st.way === 'wood' ? '#d9a066' : '#b8bfca');
  }
  const stringY = (q) => L.P + L.sag * 4 * q * (1 - q);

  /** The ring on its way: stripes that go to all sides in air and water, and along the string, beam or pipe. */
  function drawRing(ctx) {
    const f = front(); if (f === null) return;
    const { s, P, x0 } = L, step = stripe(), power = 0.45 + 0.11 * st.loud;
    if (!solid()) {
      const r0 = s * 5.9, far = L.ear - L.cx + s * 3;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, L.W, L.sceneH); ctx.clip();
      const last = still ? Math.floor((L.ear - x0) / step) : CYCLES;
      for (let i = 0; i <= last; i++) {
        const r = (still ? L.ear : f) - i * step - L.cx; if (r < r0 || r > far) continue;
        const a = Math.max(0.16, Math.min(1, power + 0.15) * (still ? 0.6 : 1) * (1 - 0.45 * ((r - r0) / (far - r0))));
        for (const [c, w] of [[`rgba(10,40,80,${(a * 0.45).toFixed(2)})`, L.big ? 5.5 : 4.2], [`rgba(255,255,255,${a.toFixed(2)})`, L.big ? 2.8 : 2.2]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(L.cx, P, r, 0, 7); ctx.stroke(); }
      }
      ctx.restore();
      return;
    }
    const from = st.way === 'string' ? L.a : x0, to = st.way === 'string' ? L.b : end(), half = st.way === 'string' ? s * 1.35 : s * (st.way === 'wood' ? 3.1 : 1.95);
    const all = still ? Math.floor((to - from) / step) : CYCLES * 1.6;
    for (let i = 0; i <= all; i++) {
      const x = (still ? Math.min(f, to) : f) - i * step; if (x < from || x > to) continue;
      const a = Math.min(1, power + 0.1) * fades(x) * (still ? 0.7 : 1 - i / (CYCLES * 2)); if (a < 0.04) continue;
      const y = st.way === 'string' ? stringY((x - from) / (to - from)) : P;
      for (const [c, w] of [[`rgba(15,45,100,${(a * 0.75).toFixed(2)})`, 0.5], [`rgba(255,247,170,${a.toFixed(2)})`, 0.26]]) { ctx.strokeStyle = c; ctx.lineWidth = Math.max(2, step * w); ctx.beginPath(); ctx.moveTo(x, y - half); ctx.lineTo(x, y + half); ctx.stroke(); }
    }
    if (gap() && f > end() && f < L.ear + 6 * step) {    // a little leaves the end and goes through the air
      for (let i = 0; i < 3; i++) { const r = Math.min(f, L.ear) - end() - i * 6; if (r > 2) { ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(end(), P, r, -0.7, 0.7); ctx.stroke(); } }
    }
  }

  function drawClock(ctx) {
    const { s, P, cx } = L, w = s * 13.8, h = (w * 263) / 193, on = t >= 0 && t < 0.9 && !still, a = on ? Math.sin(t * 75) * 0.035 : 0;
    if (st.way !== 'vacuum') { const sw = s * 15.2, top = P + s * 7.3; if (pics.things) put(ctx, 'stool', cx - sw / 2, top - sw * 0.075, sw); else plain(ctx, cx - s * 7, top, s * 14, 8, '#8a5a34'); }
    ctx.save(); ctx.translate(cx + (st.way === 'vacuum' ? s * 1.2 : 0), P); ctx.rotate(a + (st.way === 'vacuum' ? -0.12 : 0));
    if (pics.things) put(ctx, 'clock', -w / 2, -h * 0.5851, w); else { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, s * 5.2, 0, 7); ctx.fill(); ctx.stroke(); }
    if (t >= 0 && (t < 0.9 || still)) {
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = (L.big ? 1.6 : 1.2) + st.loud * 0.4; ctx.lineCap = 'round'; ctx.beginPath();
      for (const q of [-1, 1]) for (let i = 0; i < (st.loud > 1 ? 2 : 1); i++) { const r = s * (3.5 + i * 0.85), m = q < 0 ? Math.PI : 0; ctx.moveTo(q * s * 3.1 + r * Math.cos(m - 0.6 * q), -s * 6.4 + r * Math.sin(m - 0.6 * q)); ctx.arc(q * s * 3.1, -s * 6.4, r, m - 0.6 * q, m, q < 0); }
      ctx.stroke(); ctx.lineCap = 'butt';
    }
    ctx.restore();
    Object.assign(tap.style, { left: `${cx - w / 2}px`, top: `${P - h * 0.585}px`, width: `${w}px`, height: `${h}px` });
  }

  function drawListener(ctx) {
    const { s, P, ear } = L;
    if (st.way === 'vacuum') { const w = s * 52 * 0.74; if (pics.things) put(ctx, 'astro', ear - w * 0.2808, P - w * (436 / 520) * 0.289, w); else { ctx.fillStyle = '#f1f5f9'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ear + s * 9, P, s * 9, 0, 7); ctx.fill(); ctx.stroke(); } return; }
    const w = s * 28;
    if (pics.things) put(ctx, 'kid', ear - w * 0.2217, P - w * 0.4179, w); else { ctx.fillStyle = '#c68a5e'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(ear + s * 7, P, s * 7, s * 9, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  }

  // ---- The ruler with the yellow mark
  function drawRuler(ctx) {
    const { x0, ear, ruler: y, big } = L, n = st.d / 20;
    ctx.fillStyle = '#eef2f6'; ctx.fillRect(0, L.sceneH, L.W, L.H - L.sceneH);
    ctx.fillStyle = '#fef9c3'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.rect(x0, y - 4, ear - x0, 8); ctx.fill(); ctx.stroke();
    ctx.beginPath(); for (let i = 0; i <= n * 2; i++) { const x = x0 + ((ear - x0) * i) / (n * 2); ctx.moveTo(x, y - 4); ctx.lineTo(x, y + (i % 2 ? 1 : 4)); } ctx.stroke();
    for (let i = 0; i <= n; i++) { if (!big && i > 0 && i < n) continue; write(ctx, i === n ? `${st.d}\u00a0m` : String(i * 20), x0 + ((ear - x0) * i) / n, y + 18, big ? 12.5 : 11.5, { color: '#334155' }); }
    const f = front(); if (f === null || slack() && fades(f) <= 0) return;
    const x = Math.min(f, ear); ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#713f12'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y + 3); ctx.lineTo(x - 7, y - 11); ctx.lineTo(x + 7, y - 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // ---- The particles on the same way
  let grains = [], grainsFor = '';
  const noise = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v) - 0.5; };
  function particles() {
    const key = [st.way, broken(), L.W].join('|'); if (key === grainsFor) return grains;
    grainsFor = key; grains = [];
    const { x0, ear, strip: y, stripH: h, big } = L, e = end(), r = big ? 3.6 : 2.9;
    const scatter = (from, to, g, wild) => { let i = 0; const rows = Math.round(h / g); for (let k = 0; k < rows; k++) for (let x = from + g * (k % 2 ? 0.95 : 0.45); x < to - r; x += g) { i++; grains.push([Math.max(from + r + 1, Math.min(to - r - 1, x + noise(i) * g * wild)), y + ((k + 0.5) * h) / rows + noise(i + 0.37) * g * wild * 0.8, k, 0]); } };
    if (st.way === 'air') scatter(x0, ear, big ? 25 : 19, 0.75);
    else if (st.way === 'water') scatter(x0, ear, big ? 10.4 : 8.4, 0.34);
    else if (solid()) {
      const g = big ? 12.3 : 9.6, rows = Math.round(h / g), n = Math.round((e - x0 - 2 * r) / g), gx = (e - x0 - 2 * r) / n; // from end to end
      for (let k = 0; k < rows; k++) for (let i = 0; i <= n; i++) grains.push([x0 + r + i * gx, y + ((k + 0.5) * h) / rows, k, i + 1]);
      if (gap()) scatter(e + 3, ear, big ? 20 : 15, 0.5);
    }
    // three of them are red, spread along the way, so that the eye can follow them
    for (const q of [0.2, 0.5, 0.8]) { let best = null, far = 1e9; for (const p of grains) { const d = Math.hypot(p[0] - (x0 + (e - x0) * q), (p[1] - (y + h / 2)) * 1.6); if (d < far) { far = d; best = p; } } if (best) best.red = true; }
    return grains;
  }
  function moved(x) {
    const f = front(); if (f === null) return 0;
    const step = stripe(), u = f - x, len = CYCLES * step, A = Math.min(step * 0.32, L.big ? 5.5 : 3.6) * (0.4 + 0.12 * st.loud) * fades(x);
    if (still) return x < f ? A * 0.8 * Math.sin((2 * Math.PI * x) / step) : 0;
    return u <= 0 || u >= len ? 0 : A * Math.sin((2 * Math.PI * u) / step) * Math.sin((Math.PI * u) / len) ** 0.5;
  }
  function drawStrip(ctx) {
    const { x0, ear, strip: y, stripH: h, big } = L, W = L.W, ps = particles(), R = big ? 3.6 : 2.9, at = ps.map((p) => Math.max(x0 + R, Math.min(ear - R, p[0] + moved(p[0]) * (p[3] === 0 && solid() ? 0.35 : 1)))); // they stay between the clock and the eardrum
    write(ctx, `${T('Particles', 'Partikel')}: ${tr(TEXT[st.way].dots)}`, x0, y - 7, big ? 13 : 12, { align: 'left', color: '#0f172a' });
    ctx.fillStyle = { air: '#e0f2fe', water: '#bae6fd', steel: '#e2e8f0', wood: '#fbe5c8', string: '#fdf6e3', vacuum: '#0b1020' }[st.way];
    ctx.fillRect(x0, y, ear - x0, h);
    if (gap()) { ctx.fillStyle = '#e0f2fe'; ctx.fillRect(end(), y, ear - end(), h); }
    const f = front(), len = CYCLES * stripe();           // a yellow light where the sound is now
    if (f !== null && !still && f - len < ear) { const a = 0.75 * fades(f - len / 2), from = Math.max(x0, f - len), to = Math.min(ear, f); if (to > from && a > 0.03) { ctx.fillStyle = `rgba(250,204,21,${(a * 0.6).toFixed(2)})`; ctx.fillRect(from, y, to - from, h); } }
    const color = { air: '#5b8db0', water: '#1d6fa5', steel: '#64748b', wood: '#a5642c', string: '#8a7a55' }[st.way];
    if (solid()) {
      ctx.strokeStyle = color; ctx.lineWidth = big ? 1.6 : 1.2; ctx.globalAlpha = 0.65; ctx.beginPath();
      const last = {};
      ps.forEach((p, i) => { if (!p[3]) return; const k = p[2]; if (last[k] !== undefined && p[3] > 1) { ctx.moveTo(at[last[k]], ps[last[k]][1]); ctx.lineTo(at[i], p[1]); } last[k] = i; });
      if (st.way !== 'string') { const place = new Map(ps.map((p, i) => [`${p[2]}|${p[3]}`, i])); ps.forEach((p, i) => { const j = p[3] ? place.get(`${p[2] + 1}|${p[3]}`) : undefined; if (j !== undefined) { ctx.moveTo(at[i], p[1]); ctx.lineTo(at[j], ps[j][1]); } }); }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    const r = R;
    for (const air of [false, true]) { ctx.fillStyle = air ? '#5b8db0' : color; ctx.beginPath(); ps.forEach((p, i) => { if (p.red || air !== (solid() && !p[3])) return; ctx.moveTo(at[i] + r, p[1]); ctx.arc(at[i], p[1], r, 0, 7); }); ctx.fill(); }
    ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.3; ps.forEach((p, i) => { if (!p.red) return; ctx.beginPath(); ctx.arc(at[i], p[1], r * 1.35, 0, 7); ctx.fill(); ctx.stroke(); });
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1; ctx.strokeRect(x0, y, ear - x0, h);
    // the wall of the clock on one side, the eardrum on the other
    const push = t >= 0 && t < 0.9 && !still ? Math.sin(t * 40) * 2 : 0, hit = heard() && t < arrive() + 0.9 && !still ? Math.sin((t - arrive()) * 40) * 0.35 * level() : 0;
    ctx.fillStyle = '#b91c1c'; ctx.fillRect(x0 - (big ? 9 : 7) + push, y, big ? 8 : 6, h);
    ctx.strokeStyle = '#9a5a34'; ctx.lineWidth = big ? 4 : 3; ctx.beginPath(); ctx.moveTo(ear + 5, y); ctx.quadraticCurveTo(ear + 9 + hit * (big ? 2 : 0.8), y + h / 2, ear + 5, y + h); ctx.stroke();
    if (big) { write(ctx, T('clock', 'jam'), x0 - 14, y + h / 2 + 4, 12.5, { align: 'right', color: '#7f1d1d' }); write(ctx, T('eardrum', 'gendang telinga'), ear + 16, y + h / 2 + 4, 12.5, { align: 'left', color: '#7c3f1d' }); }
    else { write(ctx, T('clock', 'jam'), x0 - 10, y + h / 2 + 4, 11, { align: 'right', color: '#7f1d1d' }); const [a, b] = T('eardrum', 'gendang|telinga').split('|'); write(ctx, a, ear + 13, y + h / 2 + (b ? -3 : 4), 11, { align: 'left', color: '#7c3f1d' }); if (b) write(ctx, b, ear + 13, y + h / 2 + 10, 11, { align: 'left', color: '#7c3f1d' }); }
  }

  // ---- Stopwatch and loudness
  const reading = () => (t < 0 ? '0' : over() ? (level() ? num(ms()) : '–') : num(Math.round((t / SLOW) * 1000)));
  function drawBoxes(ctx) {
    const { W, box: y, boxH: h, big } = L, m = big ? 12 : 8, g = big ? 12 : 8, w1 = big ? Math.min(230, W * 0.3) : Math.round((W - 2 * m - g) * 0.4), w2 = W - 2 * m - g - w1, x2 = m + w1 + g;
    for (const [x, w] of [[m, w1], [x2, w2]]) { ctx.fillStyle = '#1f2937'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 9); ctx.fill(); }
    const px = big ? 12.5 : 11;
    write(ctx, T('Stopwatch', 'Stopwatch'), m + 10, y + (big ? 18 : 16), px, { align: 'left', color: '#cbd5e1' });
    write(ctx, reading() === '–' ? '–' : `${reading()} ms`, m + 10, y + h - (big ? 12 : 11), big ? 26 : 22, { align: 'left', color: '#fde047' });
    write(ctx, T('Loudness at the ear', 'Keras bunyi di telinga'), x2 + 10, y + (big ? 18 : 16), px, { align: 'left', color: '#cbd5e1' });
    const now = over() ? level() : 0, room = w2 - 20 - (big ? 46 : 34), c = Math.min(big ? 26 : 20, room / 10), lh = big ? 18 : 15, ly = y + h - lh - (big ? 11 : 10);
    for (let i = 0; i < 10; i++) { ctx.fillStyle = i < now ? '#4ade80' : '#374151'; ctx.strokeStyle = i < now ? '#bbf7d0' : '#64748b'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(x2 + 10 + i * c, ly, c - 4, lh, 3); ctx.fill(); ctx.stroke(); }
    write(ctx, t >= 0 && over() ? String(now) : '–', x2 + 10 + 10 * c + 6, ly + lh - (big ? 1 : 0), big ? 22 : 19, { align: 'left', color: '#86efac' });
  }

  function draw() {
    const ctx = cv.ctx;
    L = layout(cv.width);
    if (st.way === 'string') { const l0 = L.x0 + L.s * 0.4, r1 = L.ear + L.s * 0.7; L.a = l0 + L.s * 9.5; L.b = r1 - L.s * 9.5; L.sag = slack() ? L.s * 7 : 0; }
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, L.W, L.sceneH); ctx.clip();
    backdrop(ctx);
    if (!solid()) drawRing(ctx);
    drawListener(ctx);
    if (solid()) drawLead(ctx);
    if (solid()) drawRing(ctx);
    drawClock(ctx);
    if (st.way === 'water') { ctx.fillStyle = 'rgba(24,110,150,0.26)'; ctx.fillRect(0, 0, L.W, L.sceneH); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.4; for (const [x, y, r] of [[15.5, -4.5, 0.5], [16.6, -7.4, 0.75], [15.2, -10.6, 0.45], [17, -13, 0.6]]) { ctx.beginPath(); ctx.arc(L.ear + x * L.s, L.P + (y + 4) * L.s, r * L.s, 0, 7); ctx.stroke(); } }
    ctx.restore();
    drawRuler(ctx); drawStrip(ctx); drawBoxes(ctx);
  }

  // ---- Sound: what the ear hears, at the moment when it arrives. Never before somebody has pressed the button.
  let audio = null, playing = [];
  function silence() { const now = audio?.currentTime ?? 0; for (const [o, g] of playing) { try { g.gain.cancelScheduledValues(now); g.gain.setTargetAtTime(0, now, 0.02); o.stop(now + 0.15); } catch { /* it has ended already */ } } playing = []; }
  function play() {
    if (!audio || !st.sound || !level()) return;
    try {
      const out = 0.25 * 10 ** ((-(10 - level()) * 3) / 20), t0 = audio.currentTime + 0.01, hz = [0, 330, 440, 590, 790, 1050][st.pitch]; // 3 dB for one step, so that a small loudspeaker can still play the quiet ones
      for (const [times, share] of [[1, 0.6], [2.76, 0.28], [5.4, 0.12]]) {
        const o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = hz * times; g.gain.setValueAtTime(0, t0);
        for (let i = 0; i < 9; i++) { g.gain.linearRampToValueAtTime(out * share, t0 + i * 0.09 + 0.006); g.gain.linearRampToValueAtTime(out * share * 0.35, t0 + i * 0.09 + 0.08); }
        g.gain.linearRampToValueAtTime(0, t0 + 1.3); o.connect(g); g.connect(audio.destination); o.start(t0); o.stop(t0 + 1.35); playing.push([o, g]);
      }
    } catch { /* no sound on this device: the picture still works */ }
  }
  function ring() {
    silence(); t = still ? answer() + 2 : 0; paused = false;
    if (st.sound) { try { audio ??= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume().catch(() => {}); } catch { audio = null; } }
    if (still) play();
    refresh();
  }
  /** After a change of any setting the old measurement is gone, so that it cannot be mixed up with the new setting. */
  function changed() { silence(); t = -1; paused = false; refresh(); }

  const tap = document.createElement('button');         // the clock itself rings, too
  tap.type = 'button'; tap.setAttribute('aria-label', T('Alarm clock: ring', 'Jam beker: bunyikan')); tap.style.cssText = 'position:absolute;background:transparent;border:0;border-radius:12px;cursor:pointer;padding:0';
  tap.addEventListener('click', ring);
  picture.appendChild(tap);

  // ---- Under the picture
  const say = document.createElement('div'), note = document.createElement('div');
  say.setAttribute('aria-live', 'polite'); say.style.cssText = 'font-weight:600;min-height:4.3em';
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  note.textContent = T('ms means thousandths of a second. The sound is shown 50 times slower than it is. The picture is not to scale: clock, child and particles are much too big, the shaking is much too strong, and the stripes are not at their real distance. The speeds are real: air and water at 20 °C, a nylon rod, wood along the grain (3,300 to 5,000 m/s, here 4,000) and a stainless steel rod. The loudness is worked out with a simple model; one step is 6 decibels. Only the sound that takes the chosen way is shown. In real life a little also comes through the air, a bit later.',
    'ms berarti milidetik, yaitu seperseribu detik. Bunyi ditampilkan 50 kali lebih lambat daripada aslinya. Gambarnya tidak berskala: jam, anak, dan partikel jauh terlalu besar, getarannya jauh terlalu kuat, dan jarak antargaris bukan jarak sebenarnya. Kecepatannya nyata: udara dan air pada 20 °C, batang nilon, kayu searah serat (3.300 sampai 5.000 m/s, di sini 4.000), dan batang baja tahan karat. Keras bunyi dihitung dengan model sederhana; satu langkah sama dengan 6 desibel. Yang ditampilkan hanya bunyi yang lewat jalur yang dipilih. Dalam kenyataan ada sedikit bunyi yang juga lewat udara, dan tiba sedikit lebih lambat.');
  const ringB = button({ label: { en: 'Ring the clock', id: 'Bunyikan jam' }, primary: true, onClick: ring }).el;
  const pauseB = button({ label: '', onClick: () => { paused = !paused; refresh(); } }).el;
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => {
    Object.assign(st, START); /* a new way always starts with a good connection */ wayS.value = st.way; distS.value = st.d; loudS.value = st.loud; pitchS.value = st.pitch; soundT.value = true; names(); changed();
  } }).el;
  for (const b of [ringB, pauseB, againB]) b.style.minHeight = '44px';
  const near = document.createElement('div');
  near.style.cssText = 'display:grid;gap:var(--space-3)';
  below.append(row(ringB, pauseB, againB), near, say, note);

  function sentence() {
    const by = tr(TEXT[st.way].by), n = level();
    if (t < 0) return T(`Between the clock and the ear: ${st.d} m of ${by.replace(/^the /, '')}. Guess first: when will the ring arrive, and how loud? Then press “Ring the clock”.`, `Di antara jam dan telinga: ${st.d} m ${by}. Tebak dulu: kapan bunyinya tiba, dan seberapa keras? Lalu tekan “Bunyikan jam”.`);
    if (paused) return T('Paused. Look at the yellow mark and at the red particles.', 'Dijeda. Perhatikan tanda kuning dan partikel merah.');
    if (!over()) return T('The clock has rung. Watch the scene, the red particles and the stopwatch.', 'Jam sudah berbunyi. Perhatikan gambar, partikel merah, dan stopwatch.');
    if (st.way === 'vacuum') return T('The ear hears nothing. The clock shook, but there are no particles that could pass the push on. However long you wait, nothing will arrive.', 'Telinga tidak mendengar apa-apa. Jamnya bergetar, tetapi tidak ada partikel yang bisa meneruskan dorongan itu. Selama apa pun kamu menunggu, tidak akan ada bunyi yang tiba.');
    if (slack()) return T('The ear hears nothing. In a loose string the shaking dies away after a short way.', 'Telinga tidak mendengar apa-apa. Di benang yang kendur, getarannya menghilang setelah jarak pendek.');
    if (!n) return T(`The ear hears nothing. The sound did reach the end of ${st.way === 'wood' ? 'the beam' : 'the pipe'}, but too little of it got out into the air.`, `Telinga tidak mendengar apa-apa. Bunyinya sampai di ujung ${st.way === 'wood' ? 'balok' : 'pipa'}, tetapi terlalu sedikit yang keluar ke udara.`);
    const base = T(`Heard after ${num(ms())} ms. At this speed the sound goes ${num(way().v)} m through ${by} in one second. Loudness at the ear: ${n} of 10.`, `Terdengar setelah ${num(ms())} ms. Dengan kecepatan ini, dalam satu detik bunyi menempuh ${num(way().v)} m lewat ${by}. Keras bunyi di telinga: ${n} dari 10.`);
    return broken() ? `${base} ${T(`Between the end and the ear there are 5 cm of air.`, `Di antara ujungnya dan telinga ada 5 cm udara.`)}` : base;
  }
  let told = '';
  function tell() {
    const text = sentence(), key = [text, paused, over(), ended(), st.way, st.d, st.touch, st.loud].join('|');
    if (key === told) return;
    told = key;
    if (say.textContent !== text) say.textContent = text;
    pauseB.textContent = paused ? T('Go on', 'Lanjutkan') : T('Pause', 'Jeda'); const idle = t < 0 || still || (ended() && !paused);
    if (idle && document.activeElement === pauseB) ringB.focus({ preventScroll: true }); // a button that is switched off cannot keep the focus
    pauseB.disabled = idle;
    pauseB.style.opacity = pauseB.disabled ? '0.45' : ''; pauseB.style.cursor = pauseB.disabled ? 'default' : '';
    const who = st.way === 'vacuum' ? T('an astronaut', 'seorang astronaut') : T('a child who listens', 'seorang anak yang mendengarkan'), how = solid() ? `, ${st.way === 'string' ? (st.touch ? T('the string is tight', 'benangnya kencang') : T('the string hangs loose', 'benangnya kendur')) : st.touch ? T('the ear touches the end', 'telinga menempel di ujungnya') : T('the ear does not touch the end', 'telinga tidak menempel di ujungnya')}` : '';
    const seen = over() ? ` ${level() ? T(`Stopwatch: ${num(ms())} ms. Loudness at the ear: ${level()} of 10.`, `Stopwatch: ${num(ms())} ms. Keras bunyi di telinga: ${level()} dari 10.`) : T('Nothing is heard.', 'Tidak ada yang terdengar.')}` : '';
    cv.canvas.setAttribute('aria-label', `${T(`An alarm clock, ${st.d} m away ${who}. Between them: ${tr(TEXT[st.way].row)}`, `Sebuah jam beker, dan ${st.d} m dari situ ${who}. Di antaranya: ${tr(TEXT[st.way].row)}`)}${how}. ${T('Particles', 'Partikel')}: ${tr(TEXT[st.way].dots)}.${seen}`);
  }
  function refresh() { dirty = true; tell(); }

  // ---- Controls. The ways do not stand in the order of their speeds.
  const wayS = select({ label: { en: 'What is between clock and ear?', id: 'Apa yang ada di antara jam dan telinga?' }, key: 'medium', value: START.way, options: Object.keys(WAYS).map((value) => ({ value, label: TEXT[value].name })), onChange: (v) => { st.way = v; st.touch = true; names(); changed(); } });
  const distS = slider({ label: { en: 'Distance', id: 'Jarak' }, key: 'distance', min: 20, max: 100, step: 20, value: START.d, format: (v) => `${v} m`, onInput: (v) => { st.d = v; changed(); } });
  const touchT = toggle({ label: TOUCH.around, key: 'touch', value: true, onChange: (v) => { if (solid()) st.touch = v; names(); changed(); } });
  const loudS = slider({ label: { en: 'How loud is the ring?', id: 'Seberapa keras bunyi jamnya?' }, key: 'loud', min: 1, max: 5, value: START.loud, format: (v) => (v === 1 ? T('1 (quiet)', '1 (pelan)') : v === 5 ? T('5 (loud)', '5 (keras)') : v), onInput: (v) => { st.loud = v; changed(); } });
  const pitchS = slider({ label: { en: 'How high is the ring?', id: 'Seberapa tinggi nadanya?' }, key: 'pitch', min: 1, max: 5, value: START.pitch, format: (v) => (v === 1 ? T('1 (low)', '1 (rendah)') : v === 5 ? T('5 (high)', '5 (tinggi)') : v), onInput: (v) => { st.pitch = v; changed(); } });
  const soundT = toggle({ label: { en: 'Play what the ear hears', id: 'Putar bunyi yang didengar telinga' }, key: 'sound', value: true, onChange: (v) => { st.sound = v; if (!v) silence(); } });
  /** The switch says what it does for this way, and is off duty where there is nothing to switch. */
  function names() {
    const input = touchT.el.querySelector('input');
    touchT.el.querySelector('span').textContent = tr(solid() ? (st.way === 'string' ? TOUCH.string : TOUCH.solid) : st.way === 'vacuum' ? TOUCH.nothing : TOUCH.around);
    if (!solid()) st.touch = true;
    input.disabled = !solid(); touchT.value = st.way === 'vacuum' ? false : st.touch;
    touchT.el.style.opacity = solid() ? '' : '0.6';
  }
  names();
  ctrlPanel.append(wayS.el, distS.el, touchT.el, loudS.el, pitchS.el, soundT.el);

  // ---- Lab. Every row keeps its settings in `set`, so that a row saved in one language can be read in the other ("air" is
  // water in Indonesian). Rows saved with the older version have the time in seconds for 1 km.
  const rowName = ([w, touch, loud, pitch]) => [tr(TEXT[w].row), touch ? '' : w === 'string' ? T('loose', 'kendur') : T('not touching', 'tidak menempel'), loud === START.loud ? '' : T(`ring ${loud}`, `bunyi ${loud}`), pitch === START.pitch ? '' : T(`pitch ${pitch}`, `nada ${pitch}`)].filter(Boolean).join(', ');
  const oldWay = (r) => ({ Water: 'water', Udara: 'air', Air: r.time > 1 ? 'air' : 'water', 'Steel rod': 'steel', 'Batang baja': 'steel', 'Vacuum jar': 'vacuum', 'Tabung hampa': 'vacuum' })[r.medium] ?? r.medium;
  const KEPT = 'lab.sound-through-materials-data.csv', before = storeGet(KEPT, null);
  if (Array.isArray(before?.rows) && before.rows.length) {
    const old = before.rows.some((r) => r?.heard !== undefined);
    storeSet(KEPT, { ...before, ...(old ? { checks: [] } : {}), rows: before.rows.map((r) => {
      if (Array.isArray(r?.set) && TEXT[r.set[0]]) return { ...r, medium: rowName(r.set) };
      if (r?.heard === undefined) return r;
      const w = oldWay(r);
      return { medium: TEXT[w] ? tr(TEXT[w].row) : w, dist: 1000, time: Number.isFinite(r.time) ? Math.round(r.time * 1000) : null, loud: r.heard === 'no' ? 0 : null };
    }) });
  }
  const lab = labPanel({
    title: { en: 'Lab: how does sound get to the ear?', id: 'Lab: bagaimana bunyi sampai ke telinga?' },
    filename: 'sound-through-materials-data.csv',
    predict: { en: 'The clock rings 100 m away from the ear. In between there is air, water, a nylon string, a wooden beam, a steel pipe or empty space. Write them in the order in which you think the sound arrives, the first one first.', id: 'Jam berbunyi 100 m dari telinga. Di antaranya ada udara, air, benang nilon, balok kayu, pipa baja, atau ruang hampa. Tulis urutannya menurut dugaanmu: lewat mana bunyi tiba paling dulu, lalu berikutnya?' },
    procedure: [
      { en: 'Press “Start again”. The distance is 100 m. Ring the clock, wait for the answer and record.', id: 'Tekan “Mulai lagi”. Jaraknya 100 m. Bunyikan jam, tunggu hasilnya, lalu catat.' },
      { en: 'Change only what is between clock and ear. Ring and record each of the other five.', id: 'Ubah hanya apa yang ada di antara jam dan telinga. Bunyikan jam dan catat untuk kelima yang lain.' },
      { en: 'Choose the steel pipe again. Take the ear off the end: switch off “The ear touches the end”. Ring and record.', id: 'Pilih lagi pipa baja. Jauhkan telinga dari ujungnya: matikan “Telinga menempel di ujungnya”. Bunyikan jam dan catat.' },
      { en: 'Choose air again. Set the loudness of the ring to 5. Ring and record.', id: 'Pilih lagi udara. Atur keras bunyi jam ke 5. Bunyikan jam dan catat.' },
      { en: 'Set the loudness back to 3 and the distance to 40 m. Ring and record.', id: 'Kembalikan keras bunyi jam ke 3 dan ubah jarak menjadi 40 m. Bunyikan jam dan catat.' },
    ],
    columns: [
      { key: 'medium', label: { en: 'Way', id: 'Lewat' } },
      { key: 'dist', label: { en: 'Metres', id: 'Meter' } },
      { key: 'time', label: { en: 'Time (ms)', id: 'Waktu (ms)' } },
      { key: 'loud', label: { en: 'Loudness (of 10)', id: 'Keras (dari 10)' } },
    ],
    graph: false,
    sheetRows: 9,
    conclude: { en: 'Use numbers from your table. Through what was the sound fastest, and through what slowest? What changed the loudness but not the time? What does a sound need to get to an ear?', id: 'Pakai angka dari tabelmu. Lewat apa bunyi paling cepat, dan lewat apa paling lambat? Apa yang mengubah kerasnya bunyi tetapi tidak mengubah waktunya? Apa yang diperlukan bunyi untuk sampai ke telinga?' },
    source: () => {
      if (t < 0) throw new Error(T('First press “Ring the clock”.', 'Tekan dulu “Bunyikan jam”.'));
      if (!over()) throw new Error(T('Wait until you have an answer.', 'Tunggu sampai ada hasilnya.'));
      const set = [st.way, st.touch, st.loud, st.pitch];
      return { medium: rowName(set), dist: st.d, time: level() ? ms() : null, loud: level(), set };
    },
  });
  // On a phone the table is only 326 px wide: its cells may take two lines there, so that nothing has to be scrolled.
  const narrow = document.createElement('style');
  narrow.textContent = '.stm-lab .lab-table th,.stm-lab .lab-table td{white-space:normal;font-family:var(--font-sans)}.stm-lab .lab-table-wrap{max-height:none}@media (max-width:640px){.stm-lab .lab-table th,.stm-lab .lab-table td{padding:5px 4px;line-height:1.25}}';
  lab.el.classList.add('stm-lab'); lab.el.appendChild(narrow);
  ctrlPanel.appendChild(lab.el);

  // Where the panel stands below the picture (phone, tablet), the controls of the lab move up to the picture.
  function arrange() {
    const beside = ctrlPanel.getBoundingClientRect().left > main.getBoundingClientRect().left + 50;
    if (beside === (wayS.el.parentElement === ctrlPanel)) return;
    if (beside) ctrlPanel.prepend(wayS.el, distS.el, touchT.el, loudS.el); else near.append(wayS.el, distS.el, touchT.el, loudS.el);
  }
  arrange();

  refresh();
  let size = 0;
  const animator = loop((dt) => {
    if (t >= 0 && !still && !paused && !ended()) { const was = over(); t += dt; dirty = true; if (!was && over()) play(); }
    if (cv.resizes !== size) { size = cv.resizes; dirty = true; arrange(); }
    if (dirty) { dirty = false; draw(); }
    tell();
  });
  animator.start();
  return () => { animator.stop(); silence(); if (audio) audio.close().catch(() => {}); cv.destroy(); };
}
