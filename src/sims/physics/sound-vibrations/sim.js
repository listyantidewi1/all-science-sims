import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { get as storeGet, set as storeSet } from '../../../lib/store.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { THINGS, play } from './sound.js';
import sheetUrl from './things.webp'; // rendered with Blender for this sim

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const SLOW = 50;          // the shaking is shown 50 times slower: 1 second of the picture is 1/50 second of the sound
const SQUARES = 5;        // the screen has 5 squares above and 5 below the middle

// place of every picture in things.webp: x, y, width, height
const PIC = { guitar: [0, 0, 690, 274], head: [700, 0, 340, 340], drum: [0, 280, 367, 367], gong: [372, 345, 396, 403], fork0: [775, 345, 150, 403], fork1: [927, 345, 150, 403], fork2: [1079, 345, 150, 403] };
const KIND = {
  string: {
    name: { en: 'Guitar string', id: 'Senar gitar' }, the: { en: 'the string', id: 'senar' }, act: { en: 'Pluck the string', id: 'Petik senar' },
    sizes: [{ en: 'long, 64 cm', id: 'panjang, 64 cm' }, { en: 'shorter, 48 cm', id: 'lebih pendek, 48 cm' }, { en: 'short, 32 cm', id: 'pendek, 32 cm' }],
    rows: [{ en: 'string 64 cm', id: 'senar 64 cm' }, { en: 'string 48 cm', id: 'senar 48 cm' }, { en: 'string 32 cm', id: 'senar 32 cm' }],
  },
  drum: {
    name: { en: 'Drum', id: 'Drum' }, the: { en: 'the skin of the drum', id: 'kulit drum' }, act: { en: 'Hit the drum', id: 'Pukul drum' },
    sizes: [{ en: 'big', id: 'besar' }, { en: 'medium', id: 'sedang' }, { en: 'small', id: 'kecil' }],
    rows: [{ en: 'big drum', id: 'drum besar' }, { en: 'medium drum', id: 'drum sedang' }, { en: 'small drum', id: 'drum kecil' }],
  },
  fork: {
    name: { en: 'Tuning fork', id: 'Garpu tala' }, the: { en: 'the fork', id: 'garpu tala' }, act: { en: 'Tap the fork', id: 'Ketuk garpu tala' },
    sizes: [{ en: 'long', id: 'panjang' }, { en: 'medium', id: 'sedang' }, { en: 'short', id: 'pendek' }],
    rows: [{ en: 'long fork', id: 'garpu panjang' }, { en: 'medium fork', id: 'garpu sedang' }, { en: 'short fork', id: 'garpu pendek' }],
  },
  gong: {
    name: { en: 'Gong', id: 'Gong' }, the: { en: 'the gong', id: 'gong' }, act: { en: 'Strike the gong', id: 'Pukul gong' },
    sizes: [{ en: 'big', id: 'besar' }, { en: 'medium', id: 'sedang' }, { en: 'small', id: 'kecil' }],
    rows: [{ en: 'big gong', id: 'gong besar' }, { en: 'medium gong', id: 'gong sedang' }, { en: 'small gong', id: 'gong kecil' }],
  },
};
const LENGTH = [64, 48, 32];                       // cm of the string that can shake
const SCALE = { drum: [1, 0.76, 0.54], gong: [1, 0.82, 0.66] };
const PASS = { open: 1, dome: 0.5, empty: 0 };     // what reaches the ear: glass holds back a part, and without air nothing arrives

const loudWord = (h) => (h <= 1 ? T('very quiet', 'sangat pelan') : h <= 2 ? T('quiet', 'pelan') : h <= 3 ? T('fairly loud', 'agak keras') : T('loud', 'keras'));
const highWord = (hz) => (hz <= 150 ? T('low', 'rendah') : hz < 300 ? T('fairly high', 'agak tinggi') : T('high', 'tinggi'));

export function mount(rootEl) {
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div');
  picture.style.position = 'relative';
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const START = { thing: 'string', size: 0, force: 3, air: 'open', sound: true };
  const st = { ...START };
  let t = -1, held = Infinity, paused = false, dirty = true;    // t = seconds since the hit, -1 = nobody has hit it
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kind = () => KIND[st.thing], hz = () => THINGS[st.thing].hz[st.size], waves = () => hz() / SLOW;
  const height = () => st.force * PASS[st.air];

  let sheet = null;
  const img = new Image();
  img.onload = () => { sheet = img; dirty = true; };
  img.src = sheetUrl; // until it is there, and if it fails, plain shapes are drawn

  // ---- Layout. The scene stands above the screen that shows the sound at the ear.
  function layout(W) {
    const big = W >= 600, sceneH = big ? 330 : 236, table = sceneH - (big ? 30 : 24), sq = big ? 13 : 11, top = sceneH + (big ? 34 : 28);
    const zone = big ? 420 : Math.min(204, W * 0.58), cx = big ? Math.max(222, W * 0.29) : zone / 2 + 4, head = big ? 196 : Math.min(112, W * 0.31);
    const hx = W - head * (big ? 0.95 : 0.84), hy = table - head + (big ? 22 : 18);
    return { W, big, sceneH, table, sq, zone, cx, head, hx, hy, ear: { x: hx + head * 0.45, y: hy + head * 0.42 }, screen: { x: big ? 40 : 24, y: top, w: W - (big ? 56 : 34), h: sq * 2 * SQUARES }, H: top + sq * 2 * SQUARES + (big ? 15 : 11), speed: big ? 600 : 300, gap: big ? 9 : 6.4, swing: big ? 1.7 : 0.95 };
  }
  const cv = createCanvas(picture, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  let L = layout(600);

  // ---- The shaking
  const env = (u) => (u <= 0 ? 0 : (still ? 1 : (1 - Math.exp(-u / 0.03)) * Math.exp(-u / THINGS[st.thing].fade)) * (u > held ? Math.exp(-(u - held) / 0.05) : 1));
  const shake = (u) => (u <= 0 ? 0 : env(u) * Math.sin(2 * Math.PI * waves() * u));          // -1..1, u = seconds since the hit
  const arrive = () => Math.max(0.05, (Math.hypot(L.ear.x - L.from.x, L.ear.y - L.from.y) - L.from.r) / L.speed);
  const drawn = () => (t < 0 ? 0 : Math.min(1, Math.max(0, t - arrive())));                  // how much of the screen is filled
  const cut = () => held + arrive();                                                         // when the end of a held sound reaches the ear
  const full = () => t >= 0 && drawn() >= 1 && held >= 1;                                    // a whole screen without a break

  // the same dots of air every time, spread evenly
  let dots = [], dotsFor = '';
  const noise = (i) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v) - 0.5; };
  function air() {
    const key = `${L.W}|${L.H}`;
    if (key === dotsFor) return dots;
    dotsFor = key; dots = [];
    const n = Math.round((L.W * L.table) / L.gap ** 2);
    for (let i = 1; i <= n; i++) dots.push([((i * 0.7548776662) % 1) * L.W + noise(i) * L.gap, ((i * 0.5698402909) % 1) * L.table + noise(i + 0.5) * L.gap]);
    return dots;
  }
  const domeTop = () => L.table - (L.big ? 280 : 197);
  function inDome(x, y) {
    const r = L.zone / 2, dy = domeTop() + r - y, dx = x - L.cx;
    return Math.abs(dx) < r && (dy <= 0 || dx * dx + dy * dy < r * r);
  }

  function drawAir(ctx) {
    const { x: fx, y: fy, r } = L.from, a = (st.force / 5), S = L.swing * st.force, ph = 2 * Math.PI * waves(), groups = [[], [], [], [], []];
    const covered = st.air !== 'open';
    const go = (x, y) => {                                                                   // where a dot is now, and how crowded it is there
      const inside = covered && inDome(x, y);
      if (inside && st.air === 'empty') return null;
      if (t < 0) return [x, y, 0];
      const dx = x - fx, dy = y - fy, d = Math.hypot(dx, dy) || 1, u = t - Math.max(0, d - r) / L.speed;
      if (u <= 0) return [x, y, 0];
      const k = env(u) * (inside || !covered ? 1 : PASS[st.air]), s = k * S * Math.sin(ph * u);
      return [x + (dx / d) * s, y + (dy / d) * s, k * a * Math.cos(ph * u)];
    };
    for (const [x, y] of air()) { const p = go(x, y); if (p) groups[Math.max(0, Math.min(4, Math.round(p[2] * 2.6 + 2)))].push(p); }
    const looks = [['#a9c6d8', 0.75], ['#8fb5cd', 0.9], ['#6d9dbd', 1], ['#3576a6', 1.2], ['#164f80', 1.45]], w0 = L.big ? 2.1 : 1.6;
    groups.forEach((g, i) => { const w = w0 * looks[i][1]; ctx.fillStyle = looks[i][0]; ctx.beginPath(); for (const p of g) ctx.rect(p[0] - w / 2, p[1] - w / 2, w, w); ctx.fill(); });
    // three marked dots on the way to the ear
    const ex = L.ear.x, ey = L.ear.y, x0 = L.cx + L.zone / 2, x1 = L.hx + L.head * 0.12;
    ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2;
    for (const q of [0.22, 0.52, 0.82]) { const x = x0 + (x1 - x0) * q, y = fy + ((ey - fy) * (x - fx)) / (ex - fx), p = go(x, y); if (p) { ctx.beginPath(); ctx.arc(p[0], p[1], L.big ? 4.2 : 3, 0, 7); ctx.fill(); ctx.stroke(); } }
  }

  const put = (ctx, name, x, y, w) => { const [sx, sy, sw, sh] = PIC[name], h = (w * sh) / sw; if (sheet) ctx.drawImage(sheet, sx, sy, sw, sh, x, y, w, h); return h; };
  const plain = (ctx, x, y, w, h, color) => { ctx.fillStyle = color; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); ctx.stroke(); };
  const shadow = (ctx, x, w) => { const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(40,28,10,0.5)'); g.addColorStop(1, 'rgba(40,28,10,0)'); ctx.save(); ctx.translate(x, L.table + 3); ctx.scale(w, L.big ? 9 : 6); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill(); ctx.restore(); };

  /** Size and place of the thing; also says where the sound starts. */
  function thingBox() {
    const z = L.zone, foot = L.table + (L.big ? 8 : 6);
    if (st.thing === 'string') { const w = z * 0.93, h = (w * 274) / 690, y = foot - h * 0.97 - (L.big ? 26 : 14), x = L.cx - w / 2, nx = x + w * 0.2153, bx = x + w * 0.8278, sy = y + h * 0.4988, cx = bx - ((bx - nx) * LENGTH[st.size]) / 64; return { x, y, w, h, nx, bx, sy, cap: cx, from: { x: (cx + bx) / 2, y: sy, r: 0 } }; }
    if (st.thing === 'drum') { const w = z * 0.62 * SCALE.drum[st.size], y = foot - w * 0.96, x = L.cx - w / 2; return { x, y, w, h: w, from: { x: L.cx, y: y + w * 0.2286, r: w * 0.3 } }; }
    if (st.thing === 'gong') { const w = z * 0.62 * SCALE.gong[st.size], h = (w * 403) / 396, y = foot - h * 0.97, x = L.cx - w / 2; return { x, y, w, h, from: { x: x + w * 0.53, y: y + h * 0.519, r: w * 0.2 } }; }
    const h = L.big ? 262 : 176, w = (h * 150) / 403, y = foot - h * 0.985, x = L.cx - w / 2; return { x, y, w, h, from: { x: L.cx, y: y + h * [0.2, 0.3, 0.34][st.size], r: w * 0.2 } };
  }

  function drawThing(ctx, b) {
    const s = (t < 0 ? 0 : shake(t)) * (st.force / 5), [x, y, w, h] = [b.x, b.y, b.w, b.h], ghost = still && t >= 0 && held === Infinity;
    if (st.thing === 'string') {
      const legs = L.big ? 26 : 14; // the guitar lies in a small stand
      for (const [q, e] of [[0.56, 0.80], [0.87, 0.9]]) { const X = x + w * q, Y = y + h * e; ctx.fillStyle = '#6b4a2f'; ctx.beginPath(); ctx.moveTo(X - 8, Y); ctx.lineTo(X + 8, Y); ctx.lineTo(X + 13, L.table + 5); ctx.lineTo(X - 13, L.table + 5); ctx.fill(); }
      shadow(ctx, x + w * 0.7, w * 0.3 + legs);
      if (sheet) put(ctx, 'guitar', x, y, w); else { plain(ctx, x, y + h * 0.42, w * 0.6, h * 0.15, '#4b352b'); plain(ctx, x + w * 0.52, y, w * 0.47, h * 0.96, '#e0b070'); }
      const A = (L.big ? 17 : 10), line = (amp, color, wide) => { ctx.strokeStyle = color; ctx.lineWidth = wide; ctx.beginPath(); ctx.moveTo(b.nx, b.sy); ctx.lineTo(b.cap, b.sy); for (let i = 1; i <= 30; i++) ctx.lineTo(b.cap + ((b.bx - b.cap) * i) / 30, b.sy - amp * Math.sin((Math.PI * i) / 30)); ctx.stroke(); };
      ctx.lineJoin = 'round';
      if (ghost) { line(-A * st.force / 5, 'rgba(30,64,175,0.5)', 2); line(A * st.force / 5, '#1e3a8a', L.big ? 4.4 : 3.4); line(A * st.force / 5, '#ffffff', L.big ? 2 : 1.5); } else { line(A * s, '#1e3a8a', L.big ? 4.6 : 3.4); line(A * s, '#ffffff', L.big ? 2 : 1.5); }
      if (st.size) { const cw = L.big ? 11 : 8, ch = h * 0.2 + (L.big ? 12 : 8), g = ctx.createLinearGradient(b.cap - cw, 0, b.cap, 0); g.addColorStop(0, '#0f172a'); g.addColorStop(0.45, '#64748b'); g.addColorStop(1, '#0f172a'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(b.cap - cw + 1, b.sy - ch / 2, cw, ch, 3); ctx.fill(); }
      return;
    }
    if (st.thing === 'fork') {
      shadow(ctx, L.cx, w * 0.6);
      const name = `fork${st.size}`, yb = 0.6792, yt = [0.0542, 0.1851, 0.2373][st.size], D = (L.big ? 13 : 8);
      if (!sheet) { for (const q of [-1, 1]) plain(ctx, L.cx + q * w * 0.16 - 4 + q * s * D, y + h * yt, 8, h * (yb - yt), '#94a3b8'); plain(ctx, x + w * 0.1, y + h * 0.84, w * 0.8, h * 0.14, '#d3a26a'); return; }
      // Both halves are drawn in thin strips that lie exactly on the pixels of the screen; otherwise their edges show.
      const r = ctx.getTransform().a || 1, strip = 2 / r, top = Math.round(y * r) / r, count = Math.floor((yb * h) / strip), low = count * strip, [sx, sy, sw, sh] = PIC[name];
      const bent = (k) => {
        for (let i = 0; i < count; i++) {
          const v = (i * strip) / h, e = D * k * Math.max(0, (yb - v) / (yb - yt)) ** 2, a = sy + v * sh, b = (strip / h) * sh;
          ctx.drawImage(sheet, sx, a, sw / 2, b, x - e, top + i * strip, w / 2, strip); ctx.drawImage(sheet, sx + sw / 2, a, sw / 2, b, x + w / 2 + e, top + i * strip, w / 2, strip);
        }
        ctx.drawImage(sheet, sx, sy + (low / h) * sh, sw, sh - (low / h) * sh, x, top + low, w, h - low);
      };
      if (ghost) { ctx.globalAlpha = 0.45; bent(-st.force / 5); ctx.globalAlpha = 1; bent(st.force / 5); } else bent(s);
      return;
    }
    const k = ghost ? st.force / 5 : s;
    if (st.thing === 'drum') {
      shadow(ctx, L.cx, w * 0.56);
      const cx = x + w / 2, cy = y + h * 0.2286, rx = w * 0.412, ry = h * 0.166, D = Math.min(ry * 0.62, L.big ? 20 : 11) * k;
      if (sheet) put(ctx, 'drum', x, y, w); else { plain(ctx, x + w * 0.06, cy, w * 0.88, h * 0.7, '#b3262e'); ctx.fillStyle = '#efe2c4'; ctx.beginPath(); ctx.ellipse(cx, cy, rx * 1.06, ry * 1.06, 0, 0, 7); ctx.fill(); }
      if (sheet && D) {                               // the skin bulges: its middle goes up and down, its edge stays
        const [sx, sy, sw, sh] = PIC.drum, step = L.big ? 2 : 1.5;
        for (let X = -rx; X < rx; X += step) {
          const q = 1 - (X / rx) ** 2; if (q <= 0) continue;
          const half = ry * Math.sqrt(q), m = D * q, X0 = cx + X, src = (v) => sy + ((v - y) / h) * sh, u = sx + ((X0 - x) / w) * sw, uw = (step / w) * sw;
          ctx.drawImage(sheet, u, src(cy - half), uw, (half / h) * sh, X0, cy - half, step + 0.6, half - m); ctx.drawImage(sheet, u, src(cy), uw, (half / h) * sh, X0, cy - m, step + 0.6, half + m);
        }
        const g = ctx.createRadialGradient(cx - rx * 0.25, cy - D - ry * 0.3, 0, cx, cy, rx); const l = Math.abs(D) / (L.big ? 40 : 22); g.addColorStop(0, D > 0 ? `rgba(255,255,255,${l})` : `rgba(90,60,20,${l * 0.8})`); g.addColorStop(1, 'rgba(90,60,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.fill();
      }
      const jump = (t < 0 ? 0 : ghost ? 0.7 : env(t)) * (st.force / 5) * (L.big ? 34 : 19) * SCALE.drum[st.size]; // grains of rice on the skin
      for (let i = 0; i < 18; i++) {
        const r = 0.82 * Math.sqrt((i + 0.5) / 18), a = i * 2.4, q = 1 - r * r, gx = cx + rx * r * Math.cos(a), gy = cy + ry * r * Math.sin(a) - D * q - jump * (0.35 + 0.65 * q) * Math.abs(Math.sin(Math.PI * waves() * Math.max(0, t) * (0.55 + 0.06 * (i % 5)) + (t > 0 ? i : 0) * 0.6)) * (t > 0 ? 1 : 0);
        ctx.save(); ctx.translate(gx, gy); ctx.rotate(i * 1.3 + (t > 0 ? jump * 0.02 * i : 0)); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.ellipse(0, 0, L.big ? 4 : 2.8, L.big ? 1.7 : 1.3, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      return;
    }
    shadow(ctx, x + w * 0.13, w * 0.12); shadow(ctx, x + w * 0.77, w * 0.12);
    const cx = x + w * 0.5, cy = y + h * 0.5153, rx = w * 0.198, ry = h * 0.246, D = (L.big ? 17 : 9) * k;
    if (sheet) put(ctx, 'gong', x, y, w); else { plain(ctx, x + w * 0.1, y + h * 0.1, w * 0.8, h * 0.04, '#6b3a22'); ctx.fillStyle = '#b07c2e'; ctx.beginPath(); ctx.ellipse(cx + D * 0.3, cy, rx, ry, 0, 0, 7); ctx.fill(); }
    if (sheet && D) {                                 // the face bulges to the front and back; seen from the side that is right and left
      const [sx, sy, sw, sh] = PIC.gong, step = L.big ? 2 : 1.5;
      for (let Y = -ry; Y < ry; Y += step) {
        const q = 1 - (Y / ry) ** 2; if (q <= 0) continue;
        const half = rx * Math.sqrt(q), m = Math.max(-half * 0.7, Math.min(half * 0.7, D * q)), Y0 = cy + Y, src = (v) => sx + ((v - x) / w) * sw, v = sy + ((Y0 - y) / h) * sh, vh = (step / h) * sh;
        ctx.drawImage(sheet, src(cx - half), v, (half / w) * sw, vh, cx - half, Y0, half + m, step + 0.6); ctx.drawImage(sheet, src(cx), v, (half / w) * sw, vh, cx + m, Y0, half - m, step + 0.6);
      }
    }
  }

  function drawDome(ctx) {
    const r = L.zone / 2, x0 = L.cx - r, x1 = L.cx + r, top = domeTop(), base = L.table + 4;
    const path = (i) => { ctx.beginPath(); ctx.moveTo(x0 + i, base); ctx.lineTo(x0 + i, top + r); ctx.arc(L.cx, top + r, r - i, Math.PI, 0); ctx.lineTo(x1 - i, base); };
    const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(0.08, 'rgba(255,255,255,0.12)'); g.addColorStop(0.5, 'rgba(255,255,255,0.02)'); g.addColorStop(0.92, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0.5)');
    path(0); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#4b7c99'; ctx.lineWidth = L.big ? 3 : 2; ctx.stroke(); path(L.big ? 5 : 3.5); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = L.big ? 2 : 1.3; ctx.stroke();
    ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = L.big ? 7 : 4; ctx.beginPath(); ctx.arc(L.cx, top + r, r * 0.86, Math.PI * 1.08, Math.PI * 1.27); ctx.stroke(); ctx.lineCap = 'butt';
    const k = L.big ? 9 : 6; ctx.fillStyle = '#bfdbe8'; ctx.strokeStyle = '#4b7c99'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(L.cx, top - k * 0.8, k, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.roundRect(x0 - 5, base - 2, L.zone + 10, L.big ? 9 : 7, 3); ctx.fill();
  }

  function write(ctx, text, x, y, px, { align = 'center', color = '#1f2937', bold = true, halo = 'rgba(232,240,245,0.94)' } = {}) {
    ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align;
    if (halo) { ctx.lineJoin = 'round'; ctx.lineWidth = 5; ctx.strokeStyle = halo; ctx.strokeText(text, x, y); }
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  }

  function drawScreen(ctx) {
    const { x, y, w, h } = L.screen, q = L.sq, mid = y + h / 2;
    ctx.fillStyle = '#1f2937'; ctx.beginPath(); ctx.roundRect(x - (L.big ? 30 : 19), y - (L.big ? 27 : 23), w + (L.big ? 40 : 26), h + (L.big ? 34 : 28), 10); ctx.fill();
    write(ctx, L.big ? T('Screen: how the air at the ear shakes, in 1/50 second', 'Layar: getaran udara di telinga selama 1/50 detik') : T('Air at the ear, 1/50 second', 'Udara di telinga, 1/50 detik'), x, y - (L.big ? 9 : 8), L.big ? 13.5 : 12, { align: 'left', color: '#f1f5f9', halo: null });
    ctx.fillStyle = '#0b2530'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(148,197,214,0.28)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i <= 2 * SQUARES; i++) { ctx.moveTo(x, y + i * q); ctx.lineTo(x + w, y + i * q); }
    const cols = Math.round(w / q); for (let i = 0; i <= cols; i++) { ctx.moveTo(x + (w * i) / cols, y); ctx.lineTo(x + (w * i) / cols, y + h); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(203,225,235,0.75)'; ctx.beginPath(); ctx.moveTo(x, mid); ctx.lineTo(x + w, mid); ctx.stroke();
    for (let i = 0; i <= SQUARES; i++) write(ctx, String(i), x - 6, mid - i * q + 4, L.big ? 11 : 10, { align: 'right', color: '#cbd5e1', halo: null, bold: false });
    const part = drawn(); if (!part) return;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y - 3, w, h + 6); ctx.clip();
    ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = L.big ? 3 : 2.4; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let i = 0; i <= 400 * part; i++) { const u = i / 400, f = u > held ? Math.exp(-(u - held) / 0.05) : 1; ctx.lineTo(x + w * u, mid - height() * q * f * Math.sin(2 * Math.PI * waves() * u)); }
    ctx.stroke(); ctx.restore();
    if (part < 1) { ctx.fillStyle = '#fde047'; const f = part > held ? Math.exp(-(part - held) / 0.05) : 1; ctx.beginPath(); ctx.arc(x + w * part, mid - height() * q * f * Math.sin(2 * Math.PI * waves() * part), 4.5, 0, 7); ctx.fill(); }
  }

  function draw() {
    const ctx = cv.ctx, W = cv.width;
    L = layout(W);
    const b = thingBox(); L.from = b.from;
    const wall = ctx.createLinearGradient(0, 0, 0, L.table); wall.addColorStop(0, '#dbe8ef'); wall.addColorStop(1, '#edf3f6');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, L.H);
    drawAir(ctx);
    const wood = ctx.createLinearGradient(0, L.table, 0, L.sceneH); wood.addColorStop(0, '#d9b486'); wood.addColorStop(1, '#b98a57'); ctx.fillStyle = wood; ctx.fillRect(0, L.table, W, L.sceneH - L.table); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, L.table, W, 1.5);
    ctx.fillStyle = '#cbd8df'; ctx.fillRect(0, L.sceneH, W, L.H - L.sceneH);
    drawThing(ctx, b);
    if (st.air !== 'open') drawDome(ctx);
    if (sheet) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, L.sceneH); ctx.clip(); put(ctx, 'head', L.hx, L.hy + (L.big ? 8 : 6), L.head); ctx.restore(); } else { ctx.fillStyle = '#c68a5e'; ctx.strokeStyle = '#334155'; ctx.beginPath(); ctx.ellipse(L.hx + L.head * 0.45, L.hy + L.head * 0.4, L.head * 0.3, L.head * 0.38, 0, 0, 7); ctx.fill(); ctx.stroke(); }
    const px = L.big ? 13 : 11.5;
    for (const [c, w] of [['#1f2937', 3.2], ['#ffffff', 1.4]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(L.ear.x, L.hy - (L.big ? 1 : -2)); ctx.lineTo(L.ear.x + L.head * 0.02, L.hy + (L.big ? 8 : 6) + L.head * 0.35); ctx.stroke(); } ctx.lineCap = 'butt';
    write(ctx, T('ear', 'telinga'), L.ear.x, L.hy - (L.big ? 6 : 2), px);
    write(ctx, T('air', 'udara'), (L.cx + L.zone / 2 + L.hx) / 2 + (L.big ? 6 : 8), L.big ? 26 : 20, px);
    if (st.air === 'empty') write(ctx, T('no air', 'tanpa udara'), L.cx, domeTop() + (L.big ? 34 : 26), L.big ? 13 : 11);
    drawScreen(ctx);
    Object.assign(tap.style, { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` });
  }

  // ---- Hitting, holding, pausing
  let audio = null, voice = null;
  function silence() { voice?.stop(); voice = null; if (audio?.state === 'suspended') audio.resume().catch(() => {}); }
  function strike() {
    silence();
    t = 0; held = Infinity; paused = false;
    if (still) t = 4 + 0.25 / waves();                // no motion: the whole picture at once
    if (st.sound && height() > 0) {
      try {
        audio ??= new (window.AudioContext || window.webkitAudioContext)();
        if (audio.state === 'suspended') audio.resume().catch(() => {});
        voice = play(audio, st.thing, st.size, height());
      } catch { voice = null; /* no sound on this device: the picture still works */ }
    }
    refresh();
  }
  const over = () => t - Math.min(held, THINGS[st.thing].fade * 5) > arrive() + 1.1;          // everything has come to rest
  const shaking = () => t >= 0 && (still ? held === Infinity : t < Math.min(held, THINGS[st.thing].fade * 4.5));
  function hold() { if (!shaking()) return; held = still ? t - 1 : t; /* without motion it is at rest at once */ const v = voice; voice = null; if (paused) { paused = false; audio?.resume().catch(() => {}); } v?.stop(); refresh(); }
  function pause() { paused = !paused; if (audio && voice) (paused ? audio.suspend() : audio.resume()).catch(() => {}); refresh(); }
  /** After a change of any setting the old sound and the old picture on the screen are gone, so that they cannot be mixed up. */
  function changed() { silence(); t = -1; held = Infinity; paused = false; refresh(); }

  const tap = document.createElement('button');       // the thing itself can be hit too
  tap.type = 'button'; tap.style.cssText = 'position:absolute;background:transparent;border:0;border-radius:12px;cursor:pointer;padding:0';
  tap.addEventListener('click', strike);
  picture.appendChild(tap);

  // ---- Under the picture
  const say = document.createElement('div'), note = document.createElement('div');
  say.setAttribute('aria-live', 'polite'); say.style.cssText = 'font-weight:600;min-height:2.9em';
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  note.textContent = T('The shaking is shown 50 times slower and much bigger than it really is. How the sound fades is not slowed down. In real air the push gets to the ear much faster. The dots stand for the air; real air has far more and far smaller particles. The screen shows only the main vibration of each thing. The sound is made by the computer and is never very loud. Before you use headphones, turn the volume of your device down.',
    'Getaran ditampilkan 50 kali lebih lambat dan jauh lebih besar daripada aslinya. Menghilangnya bunyi tidak diperlambat. Di udara yang sebenarnya, dorongannya sampai ke telinga jauh lebih cepat. Titik-titik mewakili udara; partikel udara yang sebenarnya jauh lebih banyak dan jauh lebih kecil. Layar hanya menunjukkan getaran utama setiap benda. Bunyinya dibuat oleh komputer dan tidak pernah sangat keras. Sebelum memakai headphone, kecilkan dulu volume perangkatmu.');
  const hitB = button({ label: '', primary: true, onClick: strike }).el, holdB = button({ label: { en: 'Hold it still', id: 'Pegang supaya diam' }, onClick: hold }).el;
  const pauseB = button({ label: '', onClick: pause }).el, againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => {
    Object.assign(st, START); thingS.value = st.thing; names(); sizeS.value = '0'; forceS.value = st.force; airS.value = st.air; soundT.value = true; changed();
  } }).el;
  for (const b of [hitB, holdB, pauseB, againB]) b.style.minHeight = '44px';
  below.append(row(hitB, holdB, pauseB, againB), say, note);

  function sentence() {
    const the = tr(kind().the);
    if (t < 0) return T(`Guess what you will hear. Then press “${tr(kind().act)}”.`, `Tebak dulu bunyi apa yang akan kamu dengar. Lalu tekan “${tr(kind().act)}”.`);
    if (paused) return T('Paused. Look closely at the dots.', 'Dijeda. Perhatikan titik-titiknya baik-baik.');
    if (held < Infinity) return T(`You are holding ${the}. What do you hear now?`, `Kamu memegang ${the}. Apa yang kamu dengar sekarang?`);
    if (!full()) return T(`Watch ${the}, the red dots and the screen.`, `Perhatikan ${the}, titik-titik merah, dan layarnya.`);
    if (!height()) return T(`Nothing arrives at the ear. Look at ${the} and at the dots.`, `Tidak ada yang sampai ke telinga. Perhatikan ${the} dan titik-titiknya.`);
    if (over()) return T(`The sound was ${loudWord(height())} and ${highWord(hz())}. It has died away, because ${the} has come to rest. The screen still shows how it began.`, `Bunyinya tadi ${loudWord(height())} dan ${highWord(hz())}. Sekarang bunyinya sudah hilang, karena ${the} sudah berhenti bergetar. Layar masih menunjukkan awal bunyinya.`);
    return T(`At the ear: the sound is ${loudWord(height())} and ${highWord(hz())}. How many waves are on the screen, and how many squares high are they?`, `Di telinga: bunyinya ${loudWord(height())} dan ${highWord(hz())}. Ada berapa gelombang di layar, dan berapa kotak tingginya?`);
  }
  let told = '';
  function tell() {
    const text = sentence(), key = [text, paused, shaking(), over(), full(), st.air, st.size, st.thing, st.force].join('|');
    if (key === told) return;
    told = key;
    if (say.textContent !== text) say.textContent = text;
    const act = tr(kind().act); hitB.textContent = act; tap.setAttribute('aria-label', act);
    holdB.disabled = !shaking(); pauseB.textContent = paused ? T('Go on', 'Lanjutkan') : T('Pause', 'Jeda'); pauseB.disabled = t < 0 || still || (over() && !paused);
    for (const b of [holdB, pauseB]) { b.style.opacity = b.disabled ? '0.45' : ''; b.style.cursor = b.disabled ? 'default' : ''; }
    const place = { open: '', dome: T(' under a glass dome with air', ' di bawah kubah kaca berisi udara'), empty: T(' under a glass dome without air', ' di bawah kubah kaca tanpa udara') }[st.air];
    const seen = full() ? T(` The screen shows ${height() ? `${num(waves())} waves, ${num(height())} ${height() === 1 ? 'square' : 'squares'} high` : 'a flat line'}.`, ` Layar menunjukkan ${height() ? `${num(waves())} gelombang setinggi ${num(height())} kotak` : 'garis datar'}.`) : '';
    cv.canvas.setAttribute('aria-label', `${tr(kind().name)}, ${tr(kind().sizes[st.size])}${place}${T(', dots for the air, and a child who listens.', ', titik-titik yang mewakili udara, dan seorang anak yang mendengarkan.')}${seen}`);
  }
  function refresh() { dirty = true; tell(); }

  // ---- Controls: how hard and how big are two separate things
  const thingS = select({ label: { en: 'What makes the sound?', id: 'Apa yang berbunyi?' }, key: 'thing', value: START.thing, options: Object.entries(KIND).map(([value, k]) => ({ value, label: k.name })), onChange: (v) => { st.thing = v; names(); changed(); } });
  const forceS = slider({ label: { en: 'How hard?', id: 'Seberapa kuat?' }, key: 'force', min: 1, max: 5, value: START.force, format: (v) => (v === 1 ? T('1 (gentle)', '1 (lemah)') : v === 5 ? T('5 (hard)', '5 (kuat)') : v), onInput: (v) => { st.force = v; changed(); } });
  const sizeS = select({ label: { en: 'How long or how big?', id: 'Seberapa panjang atau besar?' }, key: 'size', value: '0', options: KIND.string.sizes.map((label, i) => ({ value: String(i), label })), onChange: (v) => { st.size = Number(v); changed(); } });
  function names() { [...sizeS.el.querySelectorAll('option')].forEach((o, i) => { o.textContent = tr(kind().sizes[i]); }); }
  const airS = select({ label: { en: 'Around it', id: 'Di sekelilingnya' }, key: 'air', value: START.air, options: [
    { value: 'open', label: { en: 'the air of the room', id: 'udara di ruangan' } },
    { value: 'dome', label: { en: 'glass dome, air inside', id: 'kubah kaca berisi udara' } },
    { value: 'empty', label: { en: 'glass dome, air pumped out', id: 'kubah kaca, udaranya dipompa keluar' } },
  ], onChange: (v) => { st.air = v; changed(); } });
  const soundT = toggle({ label: { en: 'Play the sound', id: 'Nyalakan suara' }, key: 'sound', value: true, onChange: (v) => { st.sound = v; if (!v) silence(); } });
  ctrlPanel.append(thingS.el, forceS.el, sizeS.el, airS.el, soundT.el);

  // Rows saved with the older version of this lab have other columns: their words go into the new ones. Its steps were others, too.
  const KEPT = 'lab.sound-vibrations-lab.csv', before = storeGet(KEPT, null);
  if (Array.isArray(before?.rows) && before.rows.some((r) => r?.instrument)) storeSet(KEPT, { ...before, checks: [], rows: before.rows.map((r) => (r?.instrument ? { thing: r.instrument, sound: `${r.loudness}, ${r.pitch}` } : r)) });
  const lab = labPanel({
    title: { en: 'Lab: what changes the sound?', id: 'Lab: apa yang mengubah bunyi?' },
    filename: 'sound-vibrations-lab.csv',
    predict: { en: 'You pluck the same string first gently and then hard. What will change on the screen: the number of waves, their height, or both? What will you hear?', id: 'Kamu memetik senar yang sama, mula-mula lemah lalu kuat. Apa yang akan berubah di layar: jumlah gelombang, tingginya, atau keduanya? Apa yang akan kamu dengar?' },
    procedure: [
      { en: 'Press “Start again”. Set “How hard?” to 1. Pluck the string. Count the waves on the screen and the squares from the middle line up to the top of a wave. Record.', id: 'Tekan “Mulai lagi”. Atur “Seberapa kuat?” ke 1. Petik senar. Hitung gelombang di layar, dan hitung kotak dari garis tengah sampai puncak gelombang. Catat.' },
      { en: 'Change only “How hard?”: to 3, then to 5. Pluck and record each time.', id: 'Ubah hanya “Seberapa kuat?”: ke 3, lalu ke 5. Petik dan catat setiap kali.' },
      { en: 'Set “How hard?” back to 3. Change only the length: 48 cm, then 32 cm. Pluck and record each time.', id: 'Kembalikan “Seberapa kuat?” ke 3. Ubah hanya panjang senar: 48 cm, lalu 32 cm. Petik dan catat setiap kali.' },
      { en: 'Keep the short string. Choose “glass dome, air inside”, pluck and record. Then choose “glass dome, air pumped out”, pluck and record. Does the string still shake?', id: 'Tetap pakai senar pendek. Pilih “kubah kaca berisi udara”, petik dan catat. Lalu pilih “kubah kaca, udaranya dipompa keluar”, petik dan catat. Apakah senarnya masih bergetar?' },
    ],
    columns: [
      { key: 'thing', label: { en: 'Thing', id: 'Benda' } },
      { key: 'force', label: { en: 'Force', id: 'Kuat' } },
      { key: 'waves', label: { en: 'Waves', id: 'Gelombang' }, format: (v) => num(v) },
      { key: 'height', label: { en: 'Height', id: 'Tinggi' }, format: (v) => num(v) },
      { key: 'sound', label: { en: 'Sound', id: 'Bunyi' } },
    ],
    graph: false,
    sheetRows: 7,
    conclude: { en: 'Use numbers from your table: what is different on the screen when a sound is louder? What is different when it is higher? What does a sound need to reach your ear?', id: 'Pakai angka dari tabelmu: apa yang berbeda di layar kalau bunyinya lebih keras? Apa yang berbeda kalau bunyinya lebih tinggi? Apa yang diperlukan bunyi untuk sampai ke telingamu?' },
    source: () => {
      if (t < 0) throw new Error(T(`First press “${tr(kind().act)}”.`, `Tekan dulu “${tr(kind().act)}”.`));
      if (drawn() >= 1 && !full()) throw new Error(T('You stopped it too early. Try again and wait until the screen is full.', 'Kamu menghentikannya terlalu cepat. Coba lagi dan tunggu sampai layarnya penuh.'));
      if (!full()) throw new Error(T('Wait until the screen is full.', 'Tunggu sampai layarnya penuh.'));
      const h = height(), glass = { open: '', dome: T(', dome', ', kubah'), empty: T(', no air', ', tanpa udara') }[st.air];
      return { thing: tr(kind().rows[st.size]) + glass, force: st.force, waves: h ? waves() : 0, height: h, sound: h ? `${loudWord(h)}, ${highWord(hz())}` : T('none', 'tidak ada') };
    },
  });
  // On a phone the table is only 326 px wide: its cells may take two lines there, so that nothing has to be scrolled.
  const narrow = document.createElement('style');
  narrow.textContent = '.sv-lab .lab-table th,.sv-lab .lab-table td{white-space:normal;padding-left:8px;padding-right:8px;font-family:var(--font-sans)}@media (max-width:640px){.sv-lab .lab-table th,.sv-lab .lab-table td{white-space:normal;padding:4px;font-family:var(--font-sans);line-height:1.25}.sv-lab .lab-table td:nth-child(2),.sv-lab .lab-table td:nth-child(6){text-align:left}.sv-lab .lab-table-wrap{max-height:none}}';
  lab.el.classList.add('sv-lab'); lab.el.appendChild(narrow);
  ctrlPanel.appendChild(lab.el);

  // Where the panel stands below the picture (phone, tablet), the two controls of the lab move up to the buttons.
  const near = document.createElement('div');
  near.style.cssText = 'display:grid;gap:var(--space-3)';
  below.insertBefore(near, note);
  function arrange() {
    const beside = ctrlPanel.getBoundingClientRect().left > main.getBoundingClientRect().left + 50;
    if (beside === (forceS.el.parentElement === ctrlPanel)) return;
    if (beside) thingS.el.after(forceS.el, sizeS.el); else near.append(forceS.el, sizeS.el);
  }
  arrange();

  L = layout(picture.clientWidth || 600); L.from = thingBox().from;
  refresh();
  let size = 0;
  const animator = loop((dt) => {
    if (t >= 0 && !still && !paused && !over()) { t += dt; dirty = true; }
    if (cv.resizes !== size) { size = cv.resizes; dirty = true; arrange(); }
    if (dirty) { dirty = false; draw(); }
    tell();
  });
  animator.start();
  return () => { animator.stop(); silence(); if (audio) audio.close().catch(() => {}); cv.destroy(); };
}
