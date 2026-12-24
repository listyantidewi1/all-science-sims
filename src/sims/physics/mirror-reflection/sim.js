import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, select, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, tr } from '../../../i18n/index.js';
import { WORLD, WALL, EYES, MIRROR, TARGET, PUZZLES, RAD, look, ends, follow } from './optics.js';
import { ROOM } from './room.js';
// Rendered with Blender for this sim. The room pictures are ray-traced: the mirror in them is a real mirror for the program.
import tablePic from './table.webp';
import torchPic from './torch.webp';
import mirrorPic from './mirror.webp';
import duckPic from './duck.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const NB = '\u00a0';
const ASPECT = 1.45;
const MODES = [
  { id: 'angle', name: { en: 'Angles', id: 'Sudut' } },
  { id: 'image', name: { en: 'Image', id: 'Bayangan' } },
  { id: 'sides', name: { en: 'Left and right', id: 'Kiri dan kanan' } },
  { id: 'game', name: { en: 'Game', id: 'Permainan' } },
];
// Angle task: the light meets the mirror here (cm); the torch and the card move on circles round this point.
const HERE = { w: 78, x: 39, y: 6.4 }, PAPER = 21, TORCH_R = 21.6, CARD_R = 25;
const POSES = [
  { value: 'window', label: { en: 'raises the hand on the window side', id: 'mengangkat tangan di sisi jendela' },
    ask: { en: 'Which hand goes up in the mirror: the one on the window side or the one on the plant side?', id: 'Tangan mana yang naik di cermin: yang di sisi jendela atau yang di sisi tanaman?' },
    say: { en: 'In the mirror, too, the hand on the window side is up. It has the same red glove. The sides are not swapped.', id: 'Di cermin, tangan di sisi jendela juga yang terangkat. Sarung tangannya sama-sama merah. Sisinya tidak tertukar.' } },
  { value: 'plant', label: { en: 'raises the hand on the plant side', id: 'mengangkat tangan di sisi tanaman' },
    ask: { en: 'Now the hand with the blue glove is up. On which side will you see it in the mirror?', id: 'Sekarang tangan bersarung biru yang terangkat. Di sisi mana kamu akan melihatnya di cermin?' },
    say: { en: 'The blue glove is on the plant side, in the room and in the mirror.', id: 'Sarung tangan biru ada di sisi tanaman, di ruangan maupun di cermin.' } },
  { value: 'point', label: { en: 'points to the mirror', id: 'menunjuk ke cermin' },
    ask: { en: 'The robot points at the mirror with both hands. Its body hides one of them. Where will the hands in the mirror point?', id: 'Robot menunjuk ke cermin dengan kedua tangannya. Yang satu tertutup badannya. Ke mana tangan di cermin akan menunjuk?' },
    say: { en: 'The hands in the mirror point out of the mirror, into the room. This direction is turned round: the mirror swaps front and back.', id: 'Tangan di cermin menunjuk keluar dari cermin, ke dalam ruangan. Arah inilah yang terbalik: cermin menukar depan dan belakang.' } },
  { value: 'card', label: { en: 'holds up a card with the word ROBOT', id: 'mengangkat kartu bertulisan ROBOT' },
    ask: { en: 'The word ROBOT is on the side that faces the mirror. What will the word look like in the mirror?', id: 'Tulisan ROBOT ada di sisi kartu yang menghadap cermin. Seperti apa tulisan itu di cermin?' },
    say: { en: 'The word is in mirror writing. To show it to the mirror, the robot had to turn the card round. This turn changed its left and right side, not the mirror.', id: 'Tulisannya tampak terbalik. Supaya tulisan menghadap cermin, robot harus memutar kartunya. Putaran itulah yang menukar sisi kiri dan kanannya, bukan cermin.' } },
  { value: 'sheet', label: { en: 'holds up a clear sheet with the word ROBOT', id: 'mengangkat lembaran bening bertulisan ROBOT' },
    ask: { en: 'You can read the word through the clear sheet. Nothing was turned round. What will it look like in the mirror?', id: 'Kamu dapat membaca tulisan pada lembaran bening itu. Tidak ada yang diputar. Seperti apa tulisan itu di cermin?' },
    say: { en: 'You can read it in the mirror as well. Each letter is seen right across from its place. The mirror does not swap left and right.', id: 'Tulisan di cermin juga dapat dibaca. Setiap huruf tampak tepat di seberang tempatnya. Cermin tidak menukar kiri dan kanan.' } },
];
const BOOKS = ['#a63a32', '#2f6690', '#d9a441', '#4a7c59', '#7b4b94', '#c8643c', '#38598b'];

const CSS = `
.mr__tabs{display:flex;flex-wrap:wrap;gap:6px;padding:var(--space-3) var(--space-4)}.mr__tabs .btn{flex:1 1 42%;min-height:44px;text-align:center;justify-content:center}.mr--wide .mr__tabs .btn{flex-basis:0}
.mr .btn[aria-pressed=true]{outline:2px solid currentColor;outline-offset:-2px;font-weight:700}
.mr__under{display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4) 0}.mr--wide .mr__two{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4);align-items:end}
.mr__two{display:grid;gap:var(--space-3)}.mr__row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.mr__row .btn{min-height:44px;min-width:44px;padding-inline:11px}
.mr__text{padding:var(--space-3) var(--space-4) var(--space-3);display:grid;gap:4px;font-size:var(--type-sm)}.mr__text p{margin:0}.mr__note{color:var(--color-muted);font-size:var(--type-xs)}
.mr__row .toggle{min-height:44px;margin-left:4px}
.mr [hidden]{display:none!important}
@media (max-width:640px){.mr-lab .lab-table th,.mr-lab .lab-table td{white-space:normal;padding:4px 5px;font-family:var(--font-sans);line-height:1.25}.mr-lab .lab-table-wrap{max-height:none}}`;

export function mount(rootEl) {
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const main = make('div', 'mr'), style = make('style', '', CSS), tabs = make('div', 'mr__tabs'), stage = make('div'), under = make('div', 'mr__under'), words = make('div', 'mr__text');
  const message = make('p'), note = make('p', 'mr__note');
  message.setAttribute('aria-live', 'polite');
  words.append(message, note);
  main.append(style, tabs, stage, under, words);
  rootEl.appendChild(main);
  const ctrlPanel = make('div', 'sim-controls');
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(stage, { aspect: () => ASPECT });
  const { ctx } = cv;
  cv.canvas.setAttribute('role', 'img');
  const copy = (i) => JSON.parse(JSON.stringify(PUZZLES[i]));
  const state = { mode: 'angle', torch: 30, card: 60, light: false, distance: 20, flag: 5, rays: false, image: false, pose: 'window', cloth: true, arrows: false, n: 0, games: PUZZLES.map((_, i) => copy(i)), chosen: 0, angles: false, solved: PUZZLES.map(() => false) };
  let dirty = true, seen = -1, gone = false;

  // ---- Pictures
  const pics = {};
  const load = (name, src) => { if (pics[name] !== undefined || !src) return; pics[name] = null; const i = new Image(); i.onload = () => { if (!gone) { pics[name] = i; dirty = true; } }; i.src = src; };
  load('table', tablePic); load('torch', torchPic); load('mirror', mirrorPic); load('duck', duckPic);

  // ---- Drawing helpers: k = pixels in one centimetre
  let k = 1;
  const line = (pts, color, width, dash = []) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x * k, p.y * k) : ctx.moveTo(p.x * k, p.y * k))); ctx.stroke(); ctx.setLineDash([]); };
  const letters = (cm, weight = 600) => { ctx.font = `${weight} ${Math.max(10.5, Math.min(17, cm * k)).toFixed(1)}px ${FONT}`; };
  function say(text, x, y, { align = 'center', color = '#fff', back = 'rgba(16,22,34,.82)', cm = 1.6, taken = null } = {}) { // text on a small plate, in cm; stays inside the picture
    letters(cm);
    const w = ctx.measureText(text).width + 10, h = parseFloat(ctx.font.match(/([\d.]+)px/)[1]) + 7;
    let px = x * k - (align === 'left' ? 0 : align === 'right' ? w : w / 2), py = y * k - h / 2;
    px = Math.max(3, Math.min(cv.width - w - 3, px)); py = Math.max(3, Math.min(cv.height - h - 3, py));
    if (taken) { if (taken.some((t) => px < t.x + t.w + 3 && t.x < px + w + 3 && py < t.y + t.h + 3 && t.y < py + h + 3)) return false; taken.push({ x: px, y: py, w, h }); }
    ctx.fillStyle = back; ctx.beginPath(); ctx.roundRect(px, py, w, h, 4); ctx.fill();
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, px + w / 2, py + h / 2 + 0.5);
    return true;
  }
  function table() {
    ctx.fillStyle = '#7d5638'; ctx.fillRect(0, 0, cv.width, cv.height);
    if (pics.table) { const r = pics.table.width / pics.table.height, w = Math.max(cv.width, cv.height * r); ctx.drawImage(pics.table, 0, 0, w, w / r); }
  }
  const dim = (a) => { ctx.fillStyle = `rgba(8,12,28,${a})`; ctx.fillRect(0, 0, cv.width, cv.height); };
  /** A picture seen from above, put at (x, y) and turned; `frame` = left, top, width, height in cm round that point. */
  function put(name, x, y, turn, frame, plain, { sx = 1, sy = 1, alpha = 1, shadow = 0.7 } = {}) {
    ctx.save(); ctx.translate(x * k, y * k); ctx.rotate(turn * RAD); ctx.scale(sx, sy); ctx.globalAlpha = alpha;
    if (shadow) { ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 1.2 * k; const dpr = window.devicePixelRatio || 1; ctx.shadowOffsetX = shadow * k * dpr * 0.6; ctx.shadowOffsetY = shadow * k * dpr; }
    if (pics[name]) ctx.drawImage(pics[name], frame[0] * k, frame[1] * k, frame[2] * k, frame[3] * k); else plain();
    ctx.restore();
  }
  const rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x * k, y * k, w * k, h * k); };
  // `a` = the direction in which the shiny side looks
  const mirror = (x, y, a, long = MIRROR) => put('mirror', x, y, a - 90, [-13, -3.2, 26, 4.4], () => { rect(-12.5, -2.9, 25, 2.6, '#b98452'); rect(-12, -0.4, 24, 0.4, '#e8f4f6'); }, { sx: long / MIRROR });
  const torch = (x, y, a) => put('torch', x, y, a, [-16, -3.5, 17, 7], () => { rect(-15, -1.5, 11, 3, '#444b57'); rect(-4, -2.5, 4, 5, '#1c1f25'); });
  function beam(pts, spot) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round';
    for (const [w, a] of [[2.6, 0.09], [1.5, 0.18], [0.8, 0.4], [0.4, 0.95]]) line(pts, `rgba(255,226,140,${a})`, Math.max(1.2, w * k));
    for (const p of pts.slice(1, -1)) glow(p.x, p.y, 3.4, 0.7);
    if (spot) glow(spot.x, spot.y, 5, 0.95);
    ctx.restore();
  }
  function glow(x, y, r, a) {
    const g = ctx.createRadialGradient(x * k, y * k, 0, x * k, y * k, r * k);
    g.addColorStop(0, `rgba(255,240,190,${a})`); g.addColorStop(0.3, `rgba(255,214,120,${a * 0.45})`); g.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = g; ctx.fillRect((x - r) * k, (y - r) * k, 2 * r * k, 2 * r * k);
  }
  function arrow(p, q, color, width) {
    const a = Math.atan2(q.y - p.y, q.x - p.x), s = width * 2.6;
    for (const [c, w] of [['rgba(255,255,255,.9)', 3], [color, 0]]) {
      ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = width + w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x - Math.cos(a) * s, q.y - Math.sin(a) * s); ctx.stroke();
      ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x - Math.cos(a - 0.45) * s * 1.5, q.y - Math.sin(a - 0.45) * s * 1.5); ctx.lineTo(q.x - Math.cos(a + 0.45) * s * 1.5, q.y - Math.sin(a + 0.45) * s * 1.5); ctx.closePath(); ctx.fill(); if (w) ctx.stroke();
    }
    ctx.lineCap = 'butt';
  }

  // ---- 1. Angles
  const at = (r, deg, side) => ({ x: HERE.x + side * r * Math.sin(deg * RAD), y: HERE.y + r * Math.cos(deg * RAD) }); // side −1 = torch, +1 = card
  const lit = () => state.light && state.card === state.torch;
  function drawAngle() {
    table();
    // the paper with the half circle
    const X = HERE.x * k, Y = HERE.y * k, R = PAPER * k;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = k; ctx.shadowOffsetY = 0.3 * k; ctx.fillStyle = '#f7f5ee'; ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.restore();
    dim(0.42);
    ctx.strokeStyle = '#10151f'; ctx.fillStyle = '#10151f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    letters(1.75, 700);
    const wide = k * 17.2 * 10 * RAD > 21;
    for (let d = 0; d <= 90; d += k > 7 ? 1 : 5) {
      for (const side of d ? [-1, 1] : [1]) {
        const long = d % 10 === 0 ? 2.1 : d % 5 === 0 ? 1.4 : 0.7, p = at(PAPER, d, side), q = at(PAPER - long, d, side);
        ctx.lineWidth = d % 10 === 0 ? 1.5 : 1; ctx.beginPath(); ctx.moveTo(p.x * k, p.y * k); ctx.lineTo(q.x * k, q.y * k); ctx.stroke();
      }
    }
    const numbers = () => { // written after the beam: the number that has to be read must not lie under the light
      ctx.fillStyle = '#10151f'; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; letters(1.75, 700);
      for (let d = 0; d < 90; d += wide ? 10 : 20) for (const side of d ? [-1, 1] : [1]) {
        const n = at(PAPER - 3.6, d, side);
        if (state.light && Math.abs(d - state.torch) <= 5) ctx.strokeText(String(d), n.x * k, n.y * k);
        ctx.fillText(String(d), n.x * k, n.y * k);
      }
    };
    line([{ x: HERE.x, y: HERE.y + PAPER + 0.4 }, { x: HERE.x, y: HERE.y + 37 }], '#fff', 1.8, [7, 5]);
    line([{ x: HERE.x, y: HERE.y }, { x: HERE.x, y: HERE.y + PAPER - 4.6 }], '#10151f', 1.6, [7, 5]);
    mirror(HERE.x, HERE.y, 90);
    const s = at(TORCH_R, state.torch, -1), c = at(CARD_R, state.card, 1);
    torch(s.x, s.y, -90 + state.torch);
    // the card on its foot, with a line to the scale
    const paint = (bright) => {
      ctx.save(); ctx.translate(c.x * k, c.y * k); ctx.rotate(-state.card * RAD);
      rect(-0.9, 0, 1.8, 2.6, '#6d4a2f'); ctx.fillStyle = bright ? '#fff6cf' : '#dfe6ee'; ctx.strokeStyle = '#10151f'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(-1.9 * k, -0.5 * k, 3.8 * k, 1.3 * k, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d02c2c'; ctx.beginPath(); ctx.moveTo(0, -3.6 * k); ctx.lineTo(-0.8 * k, -0.9 * k); ctx.lineTo(0.8 * k, -0.9 * k); ctx.closePath(); ctx.fill();
      ctx.restore();
    };
    paint(lit());
    if (state.light) {
      const out = at(lit() ? CARD_R - 0.6 : 70, state.torch, 1);
      beam([at(TORCH_R, state.torch, -1), { x: HERE.x, y: HERE.y }, out], lit() ? out : null);
      ctx.lineWidth = 3;
      for (const [side, col] of [[-1, '#0b72d9'], [1, '#c2410c']]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(X, Y, (side < 0 ? 9 : 8) * k, Math.PI / 2, Math.PI / 2 - side * state.torch * RAD, side > 0); ctx.stroke(); }
    }
    numbers();
    say(T('normal', 'garis normal'), HERE.x + 1, HERE.y + 36, { align: 'left' });
    say(T('mirror', 'cermin'), HERE.x + 14, HERE.y - 2.6, { align: 'left' });
  }

  // ---- 2. Image
  const DUCK_Y = 23, duckX = () => WALL.x - state.distance, duckFrame = [-7.2, -4.5, 11, 9]; // the red point on the head of the duck is the place that counts
  const eyeColor = { A: '#ffd34d', B: '#7fe0ff' };
  function drawImage() {
    table(); dim(0.22);
    // ruler: 0 at the mirror
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = k * 0.6; ctx.shadowOffsetY = 0.3 * k; rect(3, 60.4, 94, 5.6, '#f3d98b'); ctx.restore();
    ctx.strokeStyle = ctx.fillStyle = '#2a2110'; letters(2.3, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let d = -45; d <= 45; d += k > 5 ? 1 : 5) {
      ctx.lineWidth = d % 10 === 0 ? 1.6 : 1; ctx.beginPath(); ctx.moveTo((50 + d) * k, 60.4 * k); ctx.lineTo((50 + d) * k, (60.4 + (d % 10 === 0 ? 1.9 : d % 5 === 0 ? 1.4 : 0.8)) * k); ctx.stroke();
      if (d % 10 === 0) ctx.fillText(String(Math.abs(d)), (50 + d) * k, 64.1 * k);
    }
    ctx.textAlign = 'left'; ctx.fillText('cm', 50 * k + ctx.measureText('0').width * 0.8, 64.1 * k);
    const thing = { x: duckX(), y: DUCK_Y }, flag = WALL.x + state.flag;
    line([{ x: WALL.x, y: 53 }, { x: WALL.x, y: 60.4 }], 'rgba(255,255,255,.75)', 1.2, [3, 4]);
    line([thing, { x: thing.x, y: 60.4 }], 'rgba(255,255,255,.55)', 1.2, [3, 4]);
    line([{ x: flag, y: DUCK_Y }, { x: flag, y: 60.4 }], 'rgba(255,255,255,.55)', 1.2, [3, 4]);
    const plain = () => { ctx.fillStyle = '#f6c924'; ctx.beginPath(); ctx.ellipse(-2 * k, 0, 4.6 * k, 3 * k, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#e8751a'; ctx.fillRect(1.4 * k, -0.9 * k, 2 * k, 1.8 * k); };
    if (state.image) put('duck', 2 * WALL.x - thing.x, DUCK_Y, 0, duckFrame, plain, { sx: -1, alpha: 0.72, shadow: 0 });
    if (state.rays) for (const eye of EYES) {
      const r = look(thing, eye), c = eyeColor[eye.id];
      line([r.hit, r.image], c, 2, [6, 5]);
      line([thing, r.hit, eye], 'rgba(20,16,6,.55)', 4.6); line([thing, r.hit, eye], c, 2.6);
      for (const [p, q] of [[thing, r.hit], [r.hit, eye]]) {
        const a = Math.atan2(q.y - p.y, q.x - p.x), m = { x: (p.x * 0.45 + q.x * 0.55) * k, y: (p.y * 0.45 + q.y * 0.55) * k }, s = Math.max(6, 1.3 * k);
        ctx.fillStyle = c; ctx.strokeStyle = 'rgba(20,16,6,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(m.x + Math.cos(a) * s, m.y + Math.sin(a) * s); ctx.lineTo(m.x + Math.cos(a + 2.5) * s, m.y + Math.sin(a + 2.5) * s); ctx.lineTo(m.x + Math.cos(a - 2.5) * s, m.y + Math.sin(a - 2.5) * s); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
    mirror(WALL.x, (WALL.y0 + WALL.y1) / 2, 180, WALL.y1 - WALL.y0);
    put('duck', thing.x, DUCK_Y, 0, duckFrame, plain);
    ctx.fillStyle = '#d81e1e'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(thing.x * k, DUCK_Y * k, Math.max(3.2, 0.55 * k), 0, 7); ctx.fill(); ctx.stroke();
    // the flag
    line([{ x: flag, y: DUCK_Y }, { x: flag, y: DUCK_Y - 11 }], '#20262f', Math.max(2, 0.4 * k)); ctx.fillStyle = '#1f9d55'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(flag * k, (DUCK_Y - 11) * k); ctx.lineTo((flag + 6.5) * k, (DUCK_Y - 8.7) * k); ctx.lineTo(flag * k, (DUCK_Y - 6.4) * k); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1f9d55'; ctx.beginPath(); ctx.arc(flag * k, DUCK_Y * k, Math.max(3.2, 0.55 * k), 0, 7); ctx.fill(); ctx.stroke();
    // the two children, as eyes that look at the mirror
    for (const eye of EYES) {
      const { hit } = look(thing, eye), a = Math.atan2(hit.y - eye.y, hit.x - eye.x), R = Math.max(9, 2.3 * k);
      ctx.save(); ctx.translate(eye.x * k, eye.y * k); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1b2430'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6b4423'; ctx.beginPath(); ctx.arc(Math.cos(a) * R * 0.45, Math.sin(a) * R * 0.45, R * 0.52, 0, 7); ctx.fill(); ctx.fillStyle = '#0c0c0e'; ctx.beginPath(); ctx.arc(Math.cos(a) * R * 0.55, Math.sin(a) * R * 0.55, R * 0.27, 0, 7); ctx.fill(); ctx.restore();
      say(eye.id, eye.x - 5.2, eye.y, { color: eyeColor[eye.id], cm: 2 });
    }
    say(T('in front', 'di depan'), 3, 4, { align: 'left', cm: 2 }); say(T('mirror', 'cermin'), WALL.x, 8.3, { cm: 2 }); say(T('behind the mirror', 'di belakang cermin'), 97, 4, { align: 'right', cm: 2 });
  }

  // ---- 3. Left and right: ray-traced pictures of a room
  const sheet = document.createElement('canvas'), sx = sheet.getContext('2d');
  const inRoom = (p) => ({ x: p[0] * cv.width, y: p[1] * cv.height });
  function drawSides() {
    const W = cv.width, H = cv.height, pic = pics[`room-${state.pose}`], mask = pics[`mask-${state.pose}`];
    for (const p of [state.pose]) { load(`room-${p}`, ROOM.pictures[p]); load(`mask-${p}`, ROOM.masks[p]); }
    if (!pic || (state.cloth && !mask)) {
      ctx.fillStyle = '#d9ded6'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#39424e'; letters(3); ctx.textAlign = 'center'; ctx.fillText(T('The picture is on its way', 'Gambar sedang dimuat'), W / 2, H / 2);
      return;
    }
    ctx.drawImage(pic, 0, 0, W, H);
    if (state.cloth) { // a cloth over the glass, but behind the robot
      sheet.width = cv.canvas.width; sheet.height = cv.canvas.height;
      const q = ROOM.mirror.map(([x, y]) => [x * sheet.width, y * sheet.height]);
      const g = sx.createLinearGradient(q[0][0], 0, q[1][0], 0);
      for (let i = 0; i <= 40; i++) g.addColorStop(i / 40, ['#6f86a8', '#8299ba', '#5d7497', '#7b92b4'][(i * 7) % 4]);
      sx.fillStyle = g; sx.beginPath(); q.forEach(([x, y], i) => (i ? sx.lineTo(x, y) : sx.moveTo(x, y))); sx.closePath(); sx.fill();
      sx.globalCompositeOperation = 'destination-in'; sx.drawImage(mask, 0, 0, sheet.width, sheet.height); sx.globalCompositeOperation = 'source-over';
      ctx.drawImage(sheet, 0, 0, W, H);
      const m = ROOM.mirror.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]);
      letters(3.4, 700); ctx.font = ctx.font.replace(/[\d.]+px/, `${Math.max(22, W * 0.06)}px`); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', (m[0] + 0.1) * W, m[1] * H);
    }
    if (state.arrows) {
      const wide = Math.max(3, W * 0.008);
      for (const [name, col] of [['side', '#d62828'], ['up', '#1f9d55'], ['front', '#1769d1']]) {
        const [a, b, c, d] = ROOM.arrows[name].map(inRoom);
        arrow(a, b, col, wide); if (!state.cloth) arrow(c, d, col, wide);
      }
    }
    k = W / 100;
    const win = inRoom(ROOM.window), plant = inRoom(ROOM.plant);
    say(T('window side', 'sisi jendela'), win.x / k, win.y / k, { cm: 2.2 }); say(T('plant side', 'sisi tanaman'), plant.x / k, plant.y / k, { cm: 2.2 });
  }

  // ---- 4. Game
  const game = () => state.games[state.n];
  function books({ x, y, w, h }, seed) { // a row of books that stand on the table, seen from above
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = k; ctx.shadowOffsetY = 0.5 * k; rect(x, y, w, h, '#3a2a20'); ctx.restore();
    for (let i = 0, at_ = y; at_ < y + h - 0.2; i++) {
      const thick = Math.min(y + h - at_, [2.6, 3.4, 2.1, 4, 2.9][(i * 3 + seed) % 5]), inset = [0, 0.7, 0.3, 0, 1][(i * 2 + seed) % 5];
      rect(x + inset, at_, w - inset, thick - 0.12, BOOKS[(i * 3 + seed) % BOOKS.length]); rect(x + inset + 0.7, at_ + 0.35, w - inset - 0.7, thick - 0.85, '#efe6cf');
      ctx.strokeStyle = 'rgba(120,100,70,.5)'; ctx.lineWidth = 0.6; for (let j = 1; j < 4; j++) { const yy = at_ + 0.35 + ((thick - 0.85) * j) / 4; ctx.beginPath(); ctx.moveTo((x + inset + 0.7) * k, yy * k); ctx.lineTo((x + w) * k, yy * k); ctx.stroke(); }
      at_ += thick;
    }
  }
  const knob = (m) => { const [a, b] = ends(m), u = { x: (b.x - a.x) / MIRROR, y: (b.y - a.y) / MIRROR }; return { x: b.x + u.x * 2.4 - Math.cos(m.a * RAD) * 1.2, y: b.y + u.y * 2.4 - Math.sin(m.a * RAD) * 1.2 }; };
  const middle = (m) => ({ x: m.x - Math.cos(m.a * RAD) * 1.6, y: m.y - Math.sin(m.a * RAD) * 1.6 });
  function drawGame() {
    const g = game(), way = follow(g);
    table();
    g.books.forEach((b, i) => books(b, i * 2 + state.n));
    const { x, y } = g.target;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = k; ctx.shadowOffsetY = 0.4 * k; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x * k, y * k, TARGET * k, 0, 7); ctx.fill(); ctx.restore();
    [[1, '#d62828'], [0.72, '#fff'], [0.44, '#d62828']].forEach(([r, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x * k, y * k, TARGET * r * k, 0, 7); ctx.fill(); });
    g.mirrors.forEach((m) => mirror(m.x, m.y, m.a));
    torch(g.torch.x, g.torch.y, g.torch.a);
    dim(0.36);
    beam(way.points, way.hit ? way.points.at(-1) : null);
    g.mirrors.forEach((m, i) => {
      const c = middle(m), e = knob(m), on = i === state.chosen, R = Math.max(9, 1.9 * k);
      ctx.lineWidth = on ? 3 : 2; ctx.strokeStyle = on ? '#ffd34d' : '#e8edf4'; ctx.fillStyle = '#16202e'; ctx.beginPath(); ctx.arc(c.x * k, c.y * k, R, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; letters(2.2, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), c.x * k, c.y * k + 0.5);
      ctx.fillStyle = 'rgba(22,32,46,.75)'; ctx.beginPath(); ctx.arc(e.x * k, e.y * k, R * 0.85, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = ctx.fillStyle = '#fff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(e.x * k, e.y * k, R * 0.42, -0.4, 4.4); ctx.stroke(); // a turning arrow
      const h = { x: e.x * k + Math.cos(-0.4) * R * 0.42, y: e.y * k + Math.sin(-0.4) * R * 0.42 }, z = R * 0.3; ctx.beginPath(); ctx.moveTo(h.x - z * 0.5, h.y - z * 1.1); ctx.lineTo(h.x + z, h.y + z * 0.1); ctx.lineTo(h.x - z * 0.9, h.y + z * 0.5); ctx.closePath(); ctx.fill();
    });
    // the plates with the angles look for a free place, so that they never lie on each other or on a knob
    const taken = g.mirrors.flatMap((m) => [middle(m), knob(m)]).map((q) => { const R = Math.max(9, 1.9 * k); return { x: q.x * k - R, y: q.y * k - R, w: 2 * R, h: 2 * R }; });
    // the beam as a row of small places, so that a plate does not cover the light when there is room beside it
    const lit = way.points.slice(1).flatMap((q, i) => { const o = way.points[i], n = Math.max(1, Math.ceil(Math.hypot(q.x - o.x, q.y - o.y))); return Array.from({ length: n + 1 }, (_, t) => ({ x: (o.x + ((q.x - o.x) * t) / n) * k - 2, y: (o.y + ((q.y - o.y) * t) / n) * k - 2, w: 4, h: 4 })); });
    if (state.angles) for (const [i, b] of way.bounces.entries()) {
      if (way.bounces.slice(0, i).some((c) => Math.hypot(c.x - b.x, c.y - b.y) < 0.5)) continue; // the same way back
      const long = 15, tip = { x: b.x + b.normal.x * long, y: b.y + b.normal.y * long };
      line([b, tip], '#fff', 1.8, [6, 5]);
      const a = Math.atan2(b.normal.y, b.normal.x);
      for (const [v, col, r] of [[b.from, '#6db6ff', 7], [b.out, '#ff9f6b', 6]]) { const c = Math.atan2(v.y, v.x); let d = c - a; d = Math.atan2(Math.sin(d), Math.cos(d)); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(b.x * k, b.y * k, r * k, a, a + d, d < 0); ctx.stroke(); }
      const text = `${Math.round(b.angle)}° | ${Math.round(b.angle)}°`;
      const places = [[18, 0], [22, 0], [14, 9], [14, -9], [18, 6], [18, -6], [22, 11], [22, -11], [12, 13], [12, -13], [18, 15], [18, -15], [26, 0], [27, 10], [27, -10]];
      const put = (busy) => places.some(([far, aside]) => {
        const full = [...taken, ...busy];
        if (!say(text, b.x + b.normal.x * far - b.normal.y * aside, b.y + b.normal.y * far + b.normal.x * aside, { cm: 2, taken: full })) return false;
        taken.push(full.at(-1)); return true;
      });
      put(lit) || put([]);
    }
    return way;
  }

  // ---- Words
  const joined = (s) => s.replace(/(\d) (cm|m)\b/g, `$1${NB}$2`);
  const set = (el, s) => { const v = joined(s); if (el.textContent !== v) el.textContent = v; };
  function tell(way) {
    const { mode } = state;
    let m = '', n = '', aria = '';
    if (mode === 'angle') {
      m = !state.light ? T('The torch is off. Put the card where you think the light will go. Then switch on the torch.', 'Senter masih mati. Letakkan kartu di tempat yang menurutmu akan dilalui cahaya. Lalu nyalakan senter.')
        : lit() ? T(`The light falls on the card. The torch stands at ${state.torch}°, the card at ${state.card}°.`, `Cahaya jatuh pada kartu. Senter berada di ${state.torch}°, kartu di ${state.card}°.`)
          : T('The light goes past the card. Move the card until the light falls on it.', 'Cahaya tidak mengenai kartu. Geser kartu sampai cahaya jatuh padanya.');
      n = T('You look at the table from above. Angles are counted from the normal, the dashed line at right angles to the mirror. The torch has a cap with a narrow slit, so only a thin beam comes out.', 'Kamu melihat meja dari atas. Sudut dihitung dari garis normal, yaitu garis putus-putus yang tegak lurus pada cermin. Senter ditutup dengan tutup bercelah sempit, jadi hanya berkas cahaya tipis yang keluar.');
      aria = T(`A table from above. A mirror at the top, a half circle with degrees under it. The torch stands on the left at ${state.torch} degrees from the normal, the card on the right at ${state.card} degrees. ${m}`, `Meja dilihat dari atas. Cermin di bagian atas, di bawahnya setengah lingkaran dengan skala derajat. Senter di kiri pada ${state.torch} derajat dari garis normal, kartu di kanan pada ${state.card} derajat. ${m}`);
    } else if (mode === 'image') {
      const fits = state.flag === state.distance;
      m = !state.rays ? T('Two children, A and B, see the duck in the mirror. Where does it seem to be? Put the flag there. Then switch on the light rays.', 'Dua anak, A dan B, melihat bebek di cermin. Di mana bebek itu tampak berada? Letakkan bendera di sana. Lalu tampilkan sinar cahaya.')
        : fits ? T(`The flag stands where the dashed lines meet, ${state.flag} cm behind the mirror. Both children see the duck there.`, `Bendera berada di titik temu garis putus-putus, ${state.flag} cm di belakang cermin. Kedua anak melihat bebek di sana.`)
          : T('The light bounces off the mirror into the eyes. The dashed lines show where it seems to come from. Move the flag to the place where they meet.', 'Cahaya memantul pada cermin lalu masuk ke mata. Garis putus-putus menunjukkan dari mana cahaya itu seolah-olah datang. Geser bendera ke titik temunya.');
      if (state.image) m += ` ${T('The duck looks at the mirror. Its image looks back at the duck.', 'Bebek melihat ke cermin. Bayangannya melihat balik ke bebek.')}`;
      n = T('Seen from above. Distances are measured from the mirror to the red point on the duck and to the green point under the flag. No light comes from behind the mirror; it only seems so.', 'Dilihat dari atas. Jarak diukur dari cermin ke titik merah pada bebek dan ke titik hijau pada bendera. Sebenarnya tidak ada cahaya dari belakang cermin; hanya tampaknya begitu.');
      aria = T(`A table from above with a mirror in the middle. The duck stands ${state.distance} cm in front of the mirror, the flag ${state.flag} cm behind it. ${m}`, `Meja dilihat dari atas dengan cermin di tengah. Bebek berada ${state.distance} cm di depan cermin, bendera ${state.flag} cm di belakangnya. ${m}`);
    } else if (mode === 'sides') {
      const p = POSES.find((q) => q.value === state.pose);
      m = tr(state.cloth ? p.ask : p.say);
      if (state.arrows) m += state.cloth ? ` ${T('The arrows show three directions: red to the window, green up, blue to the mirror.', 'Panah menunjukkan tiga arah: merah ke jendela, hijau ke atas, biru ke cermin.')}` : ` ${T('Compare the arrows. Red and green point the same way in the mirror. Blue points the other way.', 'Bandingkan panahnya. Di cermin, merah dan hijau menunjuk ke arah yang sama. Biru menunjuk ke arah sebaliknya.')}`;
      n = T('You stand behind the robot and look into the same mirror.', 'Kamu berdiri di belakang robot dan melihat ke cermin yang sama.');
      aria = T(`A room with a window on the left and a plant on the right. A toy robot stands in front of a large mirror and ${p.label.en}. ${state.cloth ? 'A cloth covers the mirror. ' : ''}${m}`, `Ruangan dengan jendela di kiri dan tanaman di kanan. Robot mainan berdiri di depan cermin besar dan ${p.label.id}. ${state.cloth ? 'Cermin ditutup kain. ' : ''}${m}`);
    } else {
      const b = way.bounces.length;
      m = way.hit ? T(`The light reaches the target after ${b} ${b === 1 ? 'bounce' : 'bounces'}.`, `Cahaya mencapai sasaran setelah ${b} pantulan.`)
        : way.end === 'back' ? T(`The light falls on the wooden back of mirror ${way.which + 1}. Turn its shiny side to the light.`, `Cahaya jatuh pada punggung kayu cermin ${way.which + 1}. Hadapkan sisi mengilapnya ke cahaya.`)
          : way.end === 'torch' ? T('The light comes straight back to the torch.', 'Cahaya kembali lurus ke senter.')
          : way.end === 'books' ? T('The books stop the light.', 'Cahaya tertahan buku.') : T('The light misses the target.', 'Cahaya tidak mengenai sasaran.');
      if (!way.hit) m += ` ${T('Drag a mirror by its number. Turn it by its ring or with the slider.', 'Geser cermin pada nomornya. Putar dengan cincinnya atau dengan penggeser.')}`;
      n = state.solved.some(Boolean) ? `${T('Solved', 'Sudah selesai')}: ${T(state.solved.filter(Boolean).length > 1 ? 'puzzles' : 'puzzle', 'teka-teki')} ${state.solved.map((s, i) => (s ? i + 1 : 0)).filter(Boolean).join(', ')}.` : T('The torch cannot be moved.', 'Senter tidak dapat digeser.');
      aria = T(`Puzzle ${state.n + 1}: a torch, a target and ${game().mirrors.length} ${game().mirrors.length === 1 ? 'mirror' : 'mirrors'} on a table, seen from above. ${m}`, `Teka-teki ${state.n + 1}: senter, sasaran, dan ${game().mirrors.length} cermin di atas meja, dilihat dari atas. ${m}`);
    }
    set(message, m); set(note, n);
    if (cv.canvas.getAttribute('aria-label') !== aria) cv.canvas.setAttribute('aria-label', aria);
  }

  // ---- Moving things in the picture
  const degree = (v) => ((Math.round(v) % 360) + 360) % 360;
  const step = (v, by, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v / by) * by));
  let grab = { x: 0, y: 0 };
  const drag = dragHandle(cv.canvas, {
    cursor: 'default', hoverCursor: 'grab', keyStep: 3,
    hitTest(px, py) {
      const p = { x: px / k, y: py / k }, near = (q, r) => Math.hypot(q.x - p.x, q.y - p.y) * k < Math.max(14, r * k);
      if (state.mode === 'angle') return near(at(CARD_R, state.card, 1), 3) ? 'card' : near(at(TORCH_R + 3, state.torch, -1), 3.4) || near(at(TORCH_R + 10, state.torch, -1), 3.4) ? 'torch' : null;
      if (state.mode === 'image') return near({ x: WALL.x + state.flag, y: DUCK_Y }, 2.5) || near({ x: WALL.x + state.flag + 2, y: DUCK_Y - 8.7 }, 3) ? 'flag' : near({ x: duckX() - 1.5, y: DUCK_Y }, 4.5) ? 'duck' : null;
      if (state.mode === 'game') for (let i = game().mirrors.length - 1; i >= 0; i--) { const m = game().mirrors[i]; if (near(knob(m), 2)) return `r${i}`; if (near(middle(m), 2.4)) return `m${i}`; }
      return null;
    },
    onStart(id, px, py) { if (id[0] === 'm') { const m = game().mirrors[id[1]]; grab = { x: m.x - px / k, y: m.y - py / k }; } if (state.mode === 'game') choose(Number(id[1])); },
    onDrag(id, px, py) {
      const p = { x: px / k, y: py / k };
      if (id === 'torch' || id === 'card') { const a = step(Math.atan2((id === 'card' ? 1 : -1) * (p.x - HERE.x), Math.max(0.01, p.y - HERE.y)) / RAD, 5, id === 'card' ? 0 : 10, 80); (id === 'card' ? cardS : torchS).apply(a); } else if (id === 'duck') duckS.apply(WALL.x - p.x);
      else if (id === 'flag') flagS.apply(p.x - WALL.x);
      else {
        const m = game().mirrors[id[1]];
        if (id[0] === 'm') { m.x = Math.max(4, Math.min(WORLD.w - 4, p.x + grab.x)); m.y = Math.max(4, Math.min(WORLD.h - 4, p.y + grab.y)); } else { m.a = degree(Math.atan2(p.y - m.y, p.x - m.x) / RAD - 90 - Math.atan(1.2 / (MIRROR / 2 + 2.4)) / RAD); // the ring stands a little behind the glass
         turnS.value = m.a; }
      }
      dirty = true;
    },
    handles: () => (state.mode === 'game' ? game().mirrors.flatMap((m, i) => [
      { id: `m${i}`, x: middle(m).x * k, y: middle(m).y * k, label: T(`Mirror ${i + 1}: move with the arrow keys`, `Cermin ${i + 1}: geser dengan tombol panah`) },
      { id: `r${i}`, x: knob(m).x * k, y: knob(m).y * k, label: T(`Mirror ${i + 1}: turn with the arrow keys`, `Cermin ${i + 1}: putar dengan tombol panah`) },
    ]) : []),
  });

  // ---- Controls. What changes the picture stands directly under it.
  const cm = (v) => `${v}${NB}cm`, deg = (v) => `${v}°`, change = (name) => (v) => { state[name] = v; dirty = true; };
  const two = (...kids) => { const d = make('div', 'mr__two'); d.append(...kids); return d; }, line_ = (...kids) => { const d = make('div', 'mr__row'); d.append(...kids); return d; };
  const torchS = slider({ label: { en: 'Angle of the torch', id: 'Sudut senter' }, key: 'torch', min: 10, max: 80, step: 5, value: 30, format: deg, onInput: change('torch') });
  const cardS = slider({ label: { en: 'Angle of the card', id: 'Sudut kartu' }, key: 'card', min: 0, max: 80, step: 5, value: 60, format: deg, onInput: change('card') });
  const lightB = button({ label: { en: 'Switch on the torch', id: 'Nyalakan senter' }, primary: true, onClick: () => { state.light = !state.light; dirty = true; } });
  const duckS = slider({ label: { en: 'Duck to the mirror', id: 'Bebek ke cermin' }, key: 'distance', min: 8, max: 40, step: 1, value: 20, format: cm, onInput: change('distance') });
  const flagS = slider({ label: { en: 'Mirror to the flag', id: 'Cermin ke bendera' }, key: 'flag', min: 0, max: 45, step: 1, value: 5, format: cm, onInput: change('flag') });
  const raysB = button({ label: { en: 'Show the light rays', id: 'Tampilkan sinar cahaya' }, primary: true, onClick: () => { state.rays = !state.rays; dirty = true; } });
  const poseS = select({ label: { en: 'The robot …', id: 'Robot …' }, key: 'pose', options: POSES, value: 'window', onChange: (v) => { state.pose = v; state.cloth = true; dirty = true; } });
  const clothB = button({ label: { en: 'Take the cloth away', id: 'Buka kainnya' }, primary: true, onClick: () => { state.cloth = !state.cloth; dirty = true; } });
  const puzzleB = PUZZLES.map((_, i) => button({ label: { en: `Puzzle ${i + 1}`, id: `Teka-teki ${i + 1}` }, onClick: () => openPuzzle(i) }));
  const mirrorB = [0, 1, 2].map((i) => button({ label: { en: `Mirror ${i + 1}`, id: `Cermin ${i + 1}` }, onClick: () => choose(i) }));
  const turnS = slider({ label: { en: 'Turn mirror 1', id: 'Putar cermin 1' }, key: 'turn', min: 0, max: 359, step: 1, value: 180, format: deg, onInput: (v) => { game().mirrors[state.chosen].a = v; dirty = true; } });
  const again = button({ label: { en: 'Set up this puzzle again', id: 'Susun ulang teka-teki ini' }, onClick: () => { state.games[state.n] = copy(state.n); choose(0); } });
  const mirrorRow = line_(...mirrorB.map((b) => b.el));
  const parts = {
    angle: [two(torchS.el, cardS.el), line_(lightB.el)],
    image: [two(duckS.el, flagS.el), line_(raysB.el)],
    sides: [poseS.el, line_(clothB.el)],
    game: [line_(...puzzleB.map((b) => b.el)), mirrorRow, turnS.el, line_(again.el)],
  };
  for (const list of Object.values(parts)) under.append(...list);
  const imageT = toggle({ label: { en: 'Show the image of the duck', id: 'Tampilkan bayangan bebek' }, key: 'image', onChange: change('image') });
  const arrowT = toggle({ label: { en: 'Arrows for three directions', id: 'Panah untuk tiga arah' }, key: 'arrows', onChange: change('arrows') });
  const angleT = toggle({ label: { en: 'Normals and angles', id: 'Garis normal dan sudut' }, key: 'angles', onChange: change('angles') });
  const tabB = MODES.map((m) => { const b = button({ label: m.name, onClick: () => open(m.id) }); tabs.appendChild(b.el); return b; });
  tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', T('Choose a task', 'Pilih kegiatan'));

  function choose(i) {
    state.chosen = Math.min(i, game().mirrors.length - 1);
    const label = T(`Turn mirror ${state.chosen + 1}`, `Putar cermin ${state.chosen + 1}`);
    turnS.el.querySelector('label').textContent = label; turnS.el.querySelector('input').setAttribute('aria-label', label);
    turnS.value = game().mirrors[state.chosen].a;
    dirty = true;
  }
  function openPuzzle(i) { state.n = i; choose(0); }
  function open(mode) { state.mode = mode; dirty = true; }
  const reset = button({ label: { en: 'Start again', id: 'Mulai dari awal' }, onClick: () => {
    Object.assign(state, { light: false, rays: false, image: false, cloth: true, arrows: false, angles: false, pose: 'window', games: PUZZLES.map((_, i) => copy(i)), solved: PUZZLES.map(() => false) });
    torchS.apply(30); cardS.apply(60); duckS.apply(20); flagS.apply(5); poseS.value = 'window'; imageT.value = arrowT.value = angleT.value = false;
    openPuzzle(0); open('angle');
  } });
  reset.el.style.minHeight = '44px';
  raysB.el.parentNode.append(imageT.el); clothB.el.parentNode.append(arrowT.el); again.el.parentNode.append(angleT.el);
  ctrlPanel.append(row(reset));
  const link = (key, get, to, initial) => registerParam(key, { get, set: to, initial });
  const yes = (v) => v === true || ['1', 'true', 'on', 'yes'].includes(String(v));
  link('mode', () => state.mode, (v) => { if (MODES.some((m) => m.id === v)) open(v); }, 'angle');
  link('light', () => (state.light ? 1 : 0), (v) => { state.light = yes(v); dirty = true; }, 0);
  link('rays', () => (state.rays ? 1 : 0), (v) => { state.rays = yes(v); dirty = true; }, 0);
  link('cloth', () => (state.cloth ? 1 : 0), (v) => { state.cloth = yes(v); dirty = true; }, 1);
  link('puzzle', () => state.n + 1, (v) => { if (PUZZLES[v - 1]) openPuzzle(v - 1); }, 1);

  function show() { // which controls belong to the open task, and what is pressed
    for (const [m, list] of Object.entries(parts)) for (const el of list) el.hidden = m !== state.mode;
    tabB.forEach((b, i) => b.el.setAttribute('aria-pressed', MODES[i].id === state.mode));
    puzzleB.forEach((b, i) => b.el.setAttribute('aria-pressed', i === state.n));
    if (game().mirrors.length < 2) mirrorRow.hidden = true;
    mirrorB.forEach((b, i) => { b.el.hidden = i >= game().mirrors.length; b.el.setAttribute('aria-pressed', i === state.chosen); });
    lightB.label = state.light ? { en: 'Switch off the torch', id: 'Matikan senter' } : { en: 'Switch on the torch', id: 'Nyalakan senter' };
    raysB.label = state.rays ? { en: 'Hide the light rays', id: 'Sembunyikan sinar cahaya' } : { en: 'Show the light rays', id: 'Tampilkan sinar cahaya' };
    clothB.label = state.cloth ? { en: 'Take the cloth away', id: 'Buka kainnya' } : { en: 'Cover the mirror', id: 'Tutup cermin' };
    main.classList.toggle('mr--wide', stage.clientWidth > 560);
  }

  const lab = labPanel({
    title: { en: 'Lab: two rules of the mirror', id: 'Lab: dua aturan cermin' },
    filename: 'mirror-reflection-data.csv',
    sheetRows: 9,
    predict: {
      en: 'The torch stands at 30°. At which angle will the light leave the mirror? A duck stands 20 cm in front of the mirror. How far behind the mirror will its image seem to be? Write down two numbers and your reasons.',
      id: 'Senter berada di 30°. Pada sudut berapa cahaya akan meninggalkan cermin? Seekor bebek mainan berada 20 cm di depan cermin. Berapa jauh di belakang cermin bayangannya akan tampak? Tulis dua angka dan alasanmu.',
    },
    procedure: [
      { en: 'Open “Angles”. Set the torch to 20° and switch it on.', id: 'Buka “Sudut”. Atur senter ke 20° dan nyalakan.' },
      { en: 'Move the card until the light falls on it. Press Record. Do the same for 30°, 45°, 60° and 75°.', id: 'Geser kartu sampai cahaya jatuh padanya. Tekan Catat. Lakukan juga untuk 30°, 45°, 60°, dan 75°.' },
      { en: 'Open “Image”. Put the duck 10 cm from the mirror and show the light rays.', id: 'Buka “Bayangan”. Letakkan bebek 10 cm dari cermin dan tampilkan sinar cahaya.' },
      { en: 'Move the flag to the place where the dashed lines meet. Press Record. Do the same for 15, 25 and 40 cm.', id: 'Geser bendera ke titik temu garis putus-putus. Tekan Catat. Lakukan juga untuk 15, 25, dan 40 cm.' },
      { en: 'Compare the columns in pairs: in and out, front and behind.', id: 'Bandingkan kolomnya berpasangan: datang dan pantul, depan dan belakang.' },
    ],
    columns: [
      { key: 'inc', label: { en: 'In (°)', id: 'Datang (°)' }, format: (v) => Math.round(v) },
      { key: 'ref', label: { en: 'Out (°)', id: 'Pantul (°)' }, format: (v) => Math.round(v) },
      { key: 'front', label: { en: 'Front (cm)', id: 'Depan (cm)' } },
      { key: 'behind', label: { en: 'Behind (cm)', id: 'Belakang (cm)' } },
    ],
    graph: false, // the columns are compared in pairs; the empty worksheet then fits on one page
    conclude: {
      en: 'What is the rule for the two angles? What is the rule for the two distances? Use your rows as proof. How far is the duck from its own image when it stands 40 cm in front of the mirror?',
      id: 'Apa aturan untuk kedua sudut itu? Apa aturan untuk kedua jarak itu? Pakai baris tabelmu sebagai bukti. Berapa jarak bebek ke bayangannya sendiri jika bebek berada 40 cm di depan cermin?',
    },
    source: () => {
      if (state.mode === 'angle') {
        if (!state.light) throw new Error(T('Switch on the torch first.', 'Nyalakan senter dulu.'));
        if (!lit()) throw new Error(T('Move the card into the light first.', 'Geser kartu ke dalam cahaya dulu.'));
        return { inc: state.torch, ref: state.card };
      }
      if (state.mode === 'image') {
        if (!state.rays) throw new Error(T('Show the light rays first.', 'Tampilkan sinar cahaya dulu.'));
        if (state.flag !== state.distance) throw new Error(T('Put the flag where the dashed lines meet.', 'Letakkan bendera di titik temu garis.'));
        return { front: state.distance, behind: state.flag };
      }
      throw new Error(T('Measure in “Angles” or “Image”.', 'Ukur di “Sudut” atau “Bayangan”.'));
    },
  });
  lab.el.classList.add('mr-lab');
  ctrlPanel.appendChild(lab.el);

  const animator = loop(() => {
    if (cv.resizes !== seen) { seen = cv.resizes; dirty = true; }
    if (!dirty) return;
    dirty = false;
    k = cv.width / (state.mode === 'angle' ? HERE.w : WORLD.w);
    ctx.clearRect(0, 0, cv.width, cv.height);
    let way = null;
    if (state.mode === 'angle') drawAngle(); else if (state.mode === 'image') drawImage(); else if (state.mode === 'sides') drawSides(); else way = drawGame();
    if (way?.hit) state.solved[state.n] = true;
    show(); tell(way);
  });
  choose(0);
  animator.start();
  return () => { gone = true; animator.stop(); drag.destroy(); cv.destroy(); };
}
