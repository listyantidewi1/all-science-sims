import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

// The two pictures (all lamps off, all lamps on) show the same board with eight lamps. Measures in units of the board:
// P from lamp to lamp, CAP of wood beyond the outer lamps, RIM of empty picture, heights from TOP to BOTTOM.
const P = 3.4, CAP = 0.7, RIM = 0.2, TOP = 4.3, BOTTOM = -5.9, WIDE = 8 * P + 2 * (CAP + RIM);
const BULB = 2.54, PLATE = -4.49, SHELF = -0.72; // heights: middle of the glass, middle of the plate for 0 or 1, lower edge of a lamp without its switch

// Numbers per second. A lamp that would flash 3 times a second or more is drawn half bright: fast flashing can harm.
const RATE = { slow: 2, normal: 3, fast: 20 };
const HOP = 0.45; // seconds in which the "+1" moves on to the next lamp

const bit = (v, i) => Math.floor(v / 2 ** i) % 2; // v may be larger than the 31 bits of `>>`

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), below = document.createElement('div');
  canvasWrap.style.position = 'relative';
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  main.append(canvasWrap, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  // move: a "+1" on its way from lamp to lamp { from: the number before, at: the lamp it goes to, t: 0 … 1 }
  const state = { n: 8, value: 0, task: 'free', speed: 'normal', playing: false, wait: 0, move: null, goal: 0, last: -1, seen: new Set([0]), hex: false, pics: null };
  const level = new Array(32).fill(0); // how bright each lamp is drawn
  const max = () => 2 ** state.n - 1;
  const shown = (i) => (state.move ? (i < state.move.at ? 0 : bit(state.move.from, i)) : bit(state.value, i));
  const tooFast = (i) => state.playing && !state.move && state.speed === 'fast' && RATE.fast / 2 ** (i + 1) >= 3;
  let gone = false, dirty = true, G = null, drawnFor = -1;

  const cv = createCanvas(canvasWrap, { aspect: (w) => w / plan(w).h });
  cv.canvas.setAttribute('role', 'img');
  Promise.all([new URL('./off.webp', import.meta.url).href, new URL('./on.webp', import.meta.url).href].map(picture))
    .then((pics) => { if (!gone) { state.pics = [...pics, softSides(pics[1]), leftEnd(pics[0])]; dirty = true; } }, () => { /* the plain drawing stays */ });

  // ---- Where everything is: up to 8 lamps on one board, more as rows of lamps
  function plan(w) {
    const n = state.n, phone = w < 560, label = phone ? 16 : 20;
    const u = Math.min((w - 8) / (Math.max(5.5, Math.min(n, 8)) * P + 2 * (CAP + RIM)), 30); // few lamps on a phone may be larger
    if (n <= 8) {
      const dot = Math.min(7.5, (P * u * 0.84) / 8), lane = phone ? 24 : 30, dots = 10 + 2 ** Math.ceil((n - 1) / 2) * dot, top = dots + label + lane;
      const x0 = (w - n * P * u) / 2;
      return { w, u, dot, dots, label, top, board: true, h: Math.round(top + (TOP - BOTTOM) * u + 8), lane: dots + label + lane / 2,
        cells: Array.from({ length: n }, (_, i) => ({ x: x0 + (n - 1 - i) * P * u, y: 4, w: P * u, h: top + (TOP - BOTTOM) * u })) };
    }
    const cols = n === 32 && phone ? 4 : 8, rows = n / cols, cw = (w - 8) / cols, v = n === 32 ? (phone ? 10.5 : u * 0.6) : u * 0.92;
    const ch = label + 6 + (TOP - SHELF) * v + label + 10;
    return { w, u: v, label, board: false, h: Math.round(rows * ch + 12),
      cells: Array.from({ length: n }, (_, i) => { const k = n - 1 - i; return { x: 4 + (k % cols) * cw, y: 6 + Math.floor(k / cols) * ch, w: cw, h: ch }; }) };
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    G = plan(W);
    const wall = ctx.createLinearGradient(0, 0, 0, H);
    wall.addColorStop(0, '#111a33');
    wall.addColorStop(1, '#1b2747');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (G.board) drawBoard(ctx, W, H); else drawRows(ctx);
  }

  const yOf = (z) => G.top + (TOP - z) * G.u;
  function drawBoard(ctx, W, H) {
    const { u, cells } = G, n = cells.length, x0 = cells[n - 1].x, x1 = cells[0].x + cells[0].w;
    const foot = yOf(-5.46);
    ctx.fillStyle = '#2b2233'; // the table
    ctx.fillRect(0, foot - 0.5 * u, W, H);
    const shade = ctx.createLinearGradient(0, foot, 0, foot + 0.6 * u);
    shade.addColorStop(0, 'rgba(0,0,0,0.55)');
    shade.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shade;
    ctx.fillRect(x0 - CAP * u, foot - 2, x1 - x0 + 2 * CAP * u, 0.6 * u + 2);
    if (state.pics) { // the ends of the board
      const [off] = state.pics, s = off.width / WIDE, c = CAP + RIM;
      ctx.drawImage(off, off.width - c * s, 0, c * s, off.height, Math.round(x1) - 0.5, G.top, c * u + 0.5, (TOP - BOTTOM) * u);
    } else plank(ctx, x0 - CAP * u, yOf(0.41), x1 - x0 + 2 * CAP * u, foot - yOf(0.41));
    cells.forEach((c, i) => {
      const x = c.x + c.w / 2;
      drawDots(ctx, i, x);
      word(ctx, num(2 ** i, 0), x, G.dots + G.label / 2 + 1, G.label - 3, level[i] > 0.4 ? '#fde047' : '#cbd5e1', 700);
      if (state.pics) column(ctx, i, Math.round(c.x), Math.round(c.x + c.w), G.top, TOP, BOTTOM);
      else plainColumn(ctx, i, x);
      if (!tooFast(i)) word(ctx, String(shown(i)), x, yOf(PLATE) + 0.5, Math.max(12, 1.25 * u), '#1f2937', 800);
    });
    if (state.pics) {
      const end = state.pics[3], s = state.pics[0].width / WIDE;
      ctx.drawImage(end, Math.round(x0) - (CAP + RIM) * u, G.top, (end.width / s) * u, (TOP - BOTTOM) * u);
    }
    cells.forEach((c, i) => glow(ctx, i, c.x + c.w / 2, yOf(BULB)));
    if (state.move) { // the "+1" on its way
      const { at, t } = state.move, step = P * u, k = t * t * (3 - 2 * t), x = cells[0].x + step / 2 - (at - 1 + k) * step, r = G.label * 0.62;
      const y = G.lane - Math.sin(Math.PI * t) * 3;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      word(ctx, '+1', x, y + 0.5, r * 1.15, '#04121f', 800);
    }
  }

  function drawRows(ctx) {
    const { u, cells, label } = G;
    cells.forEach((c, i) => {
      const x = c.x + c.w / 2, top = c.y + label + 6;
      word(ctx, num(2 ** i, 0), x, c.y + label / 2 + 2, label - 4, level[i] > 0.4 ? '#fde047' : '#cbd5e1', 700, c.w - 7);
      if (state.pics) column(ctx, i, Math.round(x - (P * u) / 2), Math.round(x + (P * u) / 2), top, TOP, SHELF);
      else plainLamp(ctx, i, x, (z) => top + (TOP - z) * u);
      if (!tooFast(i)) word(ctx, String(shown(i)), x, top + (TOP - SHELF) * u + label / 2 + 1, label - 1, level[i] > 0.4 ? '#fde047' : '#e2e8f0', 800);
    });
    cells.forEach((c, i) => glow(ctx, i, c.x + c.w / 2, c.y + label + 6 + (TOP - BULB) * u));
  }

  /** As many dots as the lamp is worth, all of one size: 1, 2, 2 × 2, 2 × 4, 4 × 4 … 8 × 16. */
  function drawDots(ctx, i, x) {
    const cols = 2 ** Math.floor(i / 2), rows = 2 ** Math.ceil(i / 2), d = G.dot, a = level[i];
    ctx.fillStyle = `rgb(${Math.round(84 + 169 * a)},${Math.round(98 + 126 * a)},${Math.round(130 - 59 * a)})`;
    ctx.beginPath();
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const px = x + (c - (cols - 1) / 2) * d, py = G.dots - (r + 0.5) * d;
      ctx.moveTo(px + d * 0.37, py);
      ctx.arc(px, py, d * 0.37, 0, Math.PI * 2);
    }
    ctx.fill();
  }
  /** One lamp cut out of the two pictures, from height z1 down to z0. */
  function column(ctx, i, x0, x1, y, z1, z0) {
    const [off, on, soft] = state.pics, s = off.width / WIDE, sx = (RIM + CAP + (7 - (i % 8)) * P) * s, a = level[i], wood = 0.5;
    const cut = (img, alpha, high, low) => {
      if (alpha <= 0) return;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, sx, (TOP - high) * s, P * s, (high - low) * s, x0, y + (z1 - high) * G.u, x1 - x0, (high - low) * G.u);
      ctx.globalAlpha = 1;
    };
    if (a < 1) cut(off, 1, z1, wood);
    cut(on, a, z1, wood);
    cut(off, 1, wood, z0);
    cut(soft, a, wood, z0);
  }
  function glow(ctx, i, x, y) {
    if (level[i] <= 0) return;
    const r = 3.4 * G.u, g = ctx.createRadialGradient(x, y, G.u * 0.6, x, y, r);
    g.addColorStop(0, `rgba(255,196,70,${0.34 * level[i]})`);
    g.addColorStop(0.45, `rgba(255,170,40,${0.13 * level[i]})`);
    g.addColorStop(1, 'rgba(255,150,20,0)');
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
  }
  // Without the pictures
  function plank(ctx, x, y, w, h) { ctx.fillStyle = '#a9713f'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 4); ctx.fill(); }
  function plainLamp(ctx, i, x, at) {
    const u = G.u, on = level[i] > 0.4;
    ctx.fillStyle = '#d4a84b';
    ctx.fillRect(x - 0.8 * u, at(1.3), 1.6 * u, 1.3 * u);
    ctx.fillStyle = on ? '#ffd75e' : '#475569';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(x, at(BULB), 1.36 * u, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  function plainColumn(ctx, i, x) {
    const u = G.u, on = level[i] > 0.4;
    plainLamp(ctx, i, x, yOf);
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(x - u, yOf(-0.8), 2 * u, 2.6 * u);
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath(); ctx.roundRect(x - 0.25 * u, yOf(on ? -0.9 : -2.1), 0.5 * u, 1.2 * u, 0.2 * u); ctx.fill();
    ctx.fillStyle = '#f1ead8';
    ctx.fillRect(x - 0.95 * u, yOf(PLATE + 0.72), 1.9 * u, 1.45 * u);
  }
  function word(ctx, text, x, y, size, color, weight, room = Infinity) {
    ctx.font = `${weight} ${size}px system-ui, sans-serif`;
    const w = ctx.measureText(text).width;
    if (w > room) ctx.font = `${weight} ${Math.max(10, (size * room) / w)}px system-ui, sans-serif`;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  // ---- Every lamp is a button that lies on the picture: finger, mouse and keyboard work alike, and a finger can scroll
  const pads = document.createElement('div');
  pads.style.cssText = 'position:absolute;inset:0;pointer-events:none';
  pads.setAttribute('role', 'group');
  pads.setAttribute('aria-label', T('Switches of the lamps', 'Sakelar lampu'));
  canvasWrap.appendChild(pads);
  let lamps = [];
  function makePads() {
    pads.textContent = '';
    lamps = Array.from({ length: state.n }, (_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.style.cssText = 'position:absolute;margin:0;padding:0;border:0;border-radius:8px;background:none;cursor:pointer;pointer-events:auto;outline-offset:-3px;touch-action:manipulation';
      b.addEventListener('click', () => flip(i));
      return b;
    });
    pads.append(...lamps.slice().reverse()); // Tab goes from left to right, as we read
    placePads();
  }
  function placePads() {
    const g = plan(cv.width);
    g.cells.forEach((c, i) => Object.assign(lamps[i].style, { left: `${c.x}px`, top: `${c.y}px`, width: `${c.w}px`, height: `${c.h}px` }));
  }

  // ---- What the page says
  const big = document.createElement('div'), answer = document.createElement('div'), sum = document.createElement('div'), code = document.createElement('div'), hexa = document.createElement('div'), count = document.createElement('div');
  big.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:2px var(--space-4);min-height:64px;font-variant-numeric:tabular-nums';
  answer.style.cssText = 'font-size:2.2rem;font-weight:800;line-height:1.1;min-width:2ch';
  const words = document.createElement('div');
  words.style.cssText = 'display:grid;gap:2px;flex:1 1 200px;min-width:0';
  sum.style.cssText = 'font-size:var(--type-base);font-weight:600';
  words.append(sum, code, hexa, count);
  big.append(answer, words);
  const message = document.createElement('p');
  message.setAttribute('role', 'status');
  message.style.cssText = 'margin:0;min-height:3em;line-height:1.5';
  const say = (text) => { if (message.textContent !== text) message.textContent = text; };

  const onLamps = (v) => { const list = []; for (let i = state.n - 1; i >= 0; i--) if (bit(v, i)) list.push(num(2 ** i, 0)); return list; };
  const digits = (v) => { const s = v.toString(2).padStart(state.n, '0'); return state.n < 8 ? s : s.replace(/\B(?=(\d{4})+$)/g, '\u2009'); };
  const sumOf = (v) => { const l = onLamps(v); return !l.length ? T('no lamp is on', 'tidak ada lampu yang menyala') : l.length === 1 ? T('one lamp is on', 'satu lampu menyala') : l.length > 12 ? T(`the sum of ${l.length} lamps`, `jumlah dari ${l.length} lampu`) : `= ${l.join(' + ')}`; };
  const equation = (v) => { const l = onLamps(v); return l.length > 1 && l.length <= 12 ? `${l.join(' + ')} = ${num(v, 0)}` : num(v, 0); };
  const set = (el, text) => { if (el.textContent !== text) el.textContent = text; };

  function tell() {
    const m = state.move, v = m ? null : state.value, hide = state.task !== 'free';
    set(answer, hide ? '?' : m ? '…' : num(v, 0));
    set(sum, hide ? (state.task === 'make' ? T(`Make the number ${num(state.goal, 0)}.`, `Buatlah bilangan ${num(state.goal, 0)}.`) : T('Which number do the lamps show?', 'Bilangan berapa yang ditunjukkan lampu?')) : m ? `${num(m.from, 0)} + 1` : sumOf(v));
    const now = lamps.reduce((s, _, i) => s + shown(i) * 2 ** i, 0);
    set(code, `${T('With 0 and 1', 'Dengan 0 dan 1')}: ${digits(now)}`);
    hexa.style.display = state.hex ? '' : 'none';
    if (state.hex) set(hexa, `${T('Hexadecimal', 'Heksadesimal')}: ${now.toString(16).toUpperCase().padStart(Math.ceil(state.n / 4), '0')} ${T('(one sign for 4 lamps: 0 to 9, then A = 10, B = 11 … F = 15)', '(satu tanda untuk 4 lampu: 0 sampai 9, lalu A = 10, B = 11 … F = 15)')}`);
    count.style.display = hide ? 'none' : '';
    set(count, `${T('Different numbers so far', 'Bilangan berbeda sejauh ini')}: ${num(state.seen.size, 0)}`);
    set(countB.el, state.playing ? T('❚❚ Pause', '❚❚ Jeda') : T('▶ Count', '▶ Hitung'));
    lamps.forEach((b, i) => {
      const on = !!shown(i);
      if (b.getAttribute('aria-pressed') !== String(on) || !b.hasAttribute('aria-label')) {
        b.setAttribute('aria-pressed', String(on));
        b.setAttribute('aria-label', `${T('Lamp', 'Lampu')} ${num(2 ** i, 0)}: ${on ? T('on', 'menyala') : T('off', 'mati')}`);
      }
      b.style.cursor = state.task === 'read' ? 'default' : 'pointer';
    });
    if (state.playing || m) return; // a screen reader hears where it stopped, not every step on the way
    const list = onLamps(v), text = T(
      `A board with ${state.n} ${state.n === 1 ? 'lamp' : 'lamps'} and switches. Above each lamp stands what it is worth: ${num(1, 0)} on the right, then always twice as much. Lamps that are on: ${list.join(', ') || 'none'}.`,
      `Papan dengan ${state.n} lampu dan sakelar. Di atas setiap lampu tertulis nilainya: ${num(1, 0)} di paling kanan, lalu selalu dua kali lipatnya. Lampu yang menyala: ${list.join(', ') || 'tidak ada'}.`);
    if (cv.canvas.getAttribute('aria-label') !== text) cv.canvas.setAttribute('aria-label', text);
  }

  // ---- What can happen
  function settle() { // finish a "+1" that is on its way
    if (!state.move) return;
    const { from } = state.move;
    state.move = null;
    put((from + 1) % 2 ** state.n);
  }
  function stop() { state.playing = false; state.wait = 0; settle(); }
  function put(v) {
    state.value = v;
    if (state.task === 'free') state.seen.add(v);
    if (animator.reduceMotion) level.forEach((_, i) => { level[i] = i < state.n ? shown(i) : 0; });
    dirty = true;
  }
  function flip(i) {
    if (state.task === 'read') { say(`${T('In this puzzle the lamps stay as they are.', 'Dalam teka-teki ini lampunya tetap.')} ${hint()}`); return; }
    const was = shown(i); // the lamp as it is seen, also while the "+1" is on its way
    stop();
    if (shown(i) === was) put(state.value + (was ? -1 : 1) * 2 ** i);
    say(state.task === 'free' ? idle() : hint());
    if (state.task === 'free') typed.value = '';
  }
  const idle = () => T('Lamp on = 1, lamp off = 0. Tap a lamp to switch it, or press + 1.', 'Lampu menyala = 1, lampu mati = 0. Ketuk lampu untuk mengubahnya, atau tekan + 1.');
  const hint = () => (state.task === 'make'
    ? T('Switch lamps on and off, then press Check. Tip: start with the largest lamp that fits.', 'Nyalakan dan matikan lampu, lalu tekan Periksa. Tips: mulai dari lampu terbesar yang masih muat.')
    : T('Add the numbers above the lamps that are on.', 'Jumlahkan bilangan di atas lampu yang menyala.'));
  /** What "+1" does: from the right, every lamp that is on goes off, until one is found that is off. */
  function story(from) {
    let k = 0;
    while (k < state.n && bit(from, k)) k++;
    if (k === state.n) return T('The +1 finds no lamp that is off, and there is no further lamp on the left. All lamps go off: the board starts again at 0.', 'Bilangan 1 tidak menemukan lampu yang mati, dan di kiri tidak ada lampu lagi. Semua lampu mati: papan mulai lagi dari 0.');
    if (!k) return T('Lamp 1 was off. It goes on, and that is all.', 'Lampu 1 tadi mati. Sekarang menyala, dan selesai.');
    const off = Array.from({ length: k }, (_, i) => num(2 ** i, 0)), to = num(2 ** k, 0);
    const list = (and) => (k === 1 ? off[0] : `${off.slice(0, -1).join(', ')}${and}${off[k - 1]}`);
    return T(`${k === 1 ? 'Lamp' : 'Lamps'} ${list(' and ')} ${k === 1 ? 'was on and goes' : 'were on and go'} off. The 1 is carried to the left, and lamp ${to} goes on.`,
      `Lampu ${list(k === 2 ? ' dan ' : ', dan ')} tadi menyala dan sekarang mati. Bilangan 1 disimpan ke kiri, lalu lampu ${to} menyala.`);
  }
  function plusOne() {
    settle();
    const from = state.value, steps = !state.playing || state.speed === 'slow';
    if (steps) say(story(from));
    if (steps && state.n <= 8 && !animator.reduceMotion) { state.move = { from, at: 0, t: 0 }; dirty = true; } else put((from + 1) % 2 ** state.n);
  }
  function arrived() { // the "+1" has reached a lamp
    const m = state.move;
    if (m.at < state.n && bit(m.from, m.at)) { m.at++; m.t = 0; dirty = true; } else settle();
  }
  function setN(n) {
    stop();
    state.value %= 2 ** n; // lamps are taken away on the left; the others stay as they are
    state.n = n;
    state.seen = new Set([state.value]);
    for (let i = n; i < 32; i++) level[i] = 0;
    makePads();
    cv.canvas.style.height = `${plan(cv.width).h}px`; // the picture measures itself again when its box changes
    if (state.task === 'free') say(idle()); else puzzle();
    dirty = true;
  }
  /** A new number to make or to read: not the last one, and from three lamps on not one with a single lamp. */
  function puzzle() {
    stop();
    let v;
    do v = Math.floor(Math.random() * 2 ** state.n); while (v === state.last || (state.n > 2 && onLamps(v).length < 2));
    state.last = state.goal = v;
    put(state.task === 'read' ? v : v ? 0 : max()); // with one or two lamps the number can be 0: then there is something to switch off
    guess.value = '';
    say(hint());
  }
  function check() {
    if (state.task === 'make') {
      const v = state.value, d = Math.abs(v - state.goal);
      say(!d ? T(`Right: ${equation(v)}.`, `Benar: ${equation(v)}.`)
        : T(`Your lamps show ${num(v, 0)}. That is ${num(d, 0)} too ${v < state.goal ? 'few' : 'many'}.`, `Lampumu menunjukkan ${num(v, 0)}. ${v < state.goal ? 'Kurang' : 'Kelebihan'} ${num(d, 0)}.`));
      return;
    }
    const v = whole(guess.value);
    say(v === null ? T('Type a whole number first.', 'Ketik dulu sebuah bilangan bulat.')
      : v === state.value ? T(`Right: ${equation(v)}.`, `Benar: ${equation(v)}.`)
        : T(`${num(v, 0)} is too ${v < state.value ? 'small' : 'large'}. ${hint()}`, `${num(v, 0)} terlalu ${v < state.value ? 'kecil' : 'besar'}. ${hint()}`));
  }
  const whole = (s) => { const t = s.trim(); return /^\d{1,10}$/.test(t) ? Number(t) : null; };

  // ---- Controls
  const tall = (b) => { b.el.style.minHeight = '46px'; return b; };
  const field = (name) => {
    const f = document.createElement('input');
    f.type = 'text';
    f.inputMode = 'numeric';
    f.autocomplete = 'off';
    f.maxLength = 10;
    f.setAttribute('aria-label', name);
    f.style.cssText = 'width:8.5em;min-height:44px;padding:8px 12px;border-radius:8px;border:1px solid var(--color-border);background:var(--color-surface-2);color:var(--color-fg);font:inherit';
    return f;
  };
  const allOff = tall(button({ label: { en: 'All off', id: 'Matikan semua' }, onClick: () => { stop(); put(0); say(state.task === 'free' ? idle() : hint()); typed.value = ''; } }));
  const allOn = tall(button({ label: { en: 'All on', id: 'Nyalakan semua' }, onClick: () => { stop(); put(max()); say(idle()); typed.value = ''; } }));
  const plusB = tall(button({ label: '+ 1', onClick: () => { state.playing = false; typed.value = ''; plusOne(); } }));
  const countB = tall(button({ label: { en: '▶ Count', id: '▶ Hitung' }, primary: true, onClick: () => {
    if (state.playing) { stop(); return; }
    typed.value = '';
    settle();
    state.playing = true;
    state.wait = 0;
    say(fastNote());
    plusOne();
  } }));
  const fastNote = () => (state.speed === 'fast' && state.n > 1 ? T('Lamps 1 and 2 now change too quickly to follow, so they are drawn half bright.', 'Lampu 1 dan 2 sekarang berganti terlalu cepat untuk diikuti, jadi digambar setengah terang.') : idle());
  const checkB = tall(button({ label: { en: 'Check', id: 'Periksa' }, primary: true, onClick: check }));
  const nextB = tall(button({ label: { en: 'Another number', id: 'Bilangan lain' }, onClick: puzzle }));
  const guess = field(T('Your answer', 'Jawabanmu'));
  guess.placeholder = T('Your answer', 'Jawabanmu');
  guess.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });

  const buttons = row(allOff, allOn, plusB, countB, guess, checkB, nextB);
  function showButtons() {
    const uses = { free: [allOff, allOn, plusB, countB], make: [allOff, checkB, nextB], read: [guess, checkB, nextB] }[state.task].map((b) => b.el ?? b);
    for (const b of buttons.children) b.style.display = uses.includes(b) ? '' : 'none';
    typeBox.style.display = state.task === 'free' ? '' : 'none';
    speedS.el.style.display = state.task === 'free' ? '' : 'none';
  }

  const lampsS = select({ label: { en: 'How many lamps', id: 'Banyak lampu' }, key: 'bit-width', value: '8',
    options: [1, 2, 3, 4, 5, 6, 7, 8, 16, 32].map((n) => ({ value: String(n), label: { en: `${n} ${n === 1 ? 'lamp' : 'lamps'}`, id: `${n} lampu` } })),
    onChange: (v) => setN(Number(v)) });
  const taskS = select({ label: { en: 'What to do', id: 'Kegiatan' }, key: 'task', value: 'free',
    options: [{ value: 'free', label: { en: 'Try freely', id: 'Coba bebas' } }, { value: 'make', label: { en: 'Puzzle: make a number', id: 'Teka-teki: buat bilangan' } }, { value: 'read', label: { en: 'Puzzle: read the lamps', id: 'Teka-teki: baca lampu' } }],
    onChange: (v) => {
      stop();
      state.task = v;
      showButtons();
      if (v !== 'free') { puzzle(); return; }
      state.seen = new Set([state.value]); // the numbers of the puzzles do not count
      say(idle());
      dirty = true;
    } });
  const choices = document.createElement('div');
  choices.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:var(--space-2) var(--space-4);align-items:end';
  choices.append(lampsS.el, taskS.el);
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
  note.textContent = T(
    'The dots show what a lamp is worth. A number written only with 0 and 1 is called a binary number. The board is a model: a computer has billions of tiny electric switches, without lamps.',
    'Titik-titik menunjukkan nilai lampu. Bilangan yang ditulis hanya dengan 0 dan 1 disebut bilangan biner. Papan ini sebuah model: di dalam komputer ada miliaran sakelar listrik yang sangat kecil, tanpa lampu.');
  below.append(big, buttons, message, choices, note);

  const speedS = select({ label: { en: 'Speed of counting', id: 'Kecepatan menghitung' }, key: 'speed', value: 'normal',
    options: [{ value: 'slow', label: { en: 'slow, step by step', id: 'lambat, langkah demi langkah' } }, { value: 'normal', label: { en: '3 numbers a second', id: '3 bilangan per detik' } }, { value: 'fast', label: { en: 'fast', id: 'cepat' } }],
    onChange: (v) => { settle(); state.speed = v; state.wait = 0; if (state.playing) say(fastNote()); dirty = true; } });
  const typed = field(T('Show this number', 'Tunjukkan bilangan ini')), typeBox = document.createElement('div'), typeName = document.createElement('label');
  typed.id = 'binary-number-typed';
  typeName.htmlFor = typed.id;
  typeName.textContent = T('Show this number', 'Tunjukkan bilangan ini');
  typeBox.className = 'ctrl';
  typed.style.gridColumn = '1 / -1';
  typeBox.append(typeName, document.createElement('span'), typed);
  typed.addEventListener('input', () => {
    stop();
    if (!typed.value.trim()) { say(idle()); return; }
    const v = whole(typed.value);
    if (v === null) say(T('Use a whole number, from 0 up.', 'Pakai bilangan bulat, mulai dari 0.'));
    else if (v > max()) say(T(`${num(v, 0)} needs more lamps.`, `${num(v, 0)} memerlukan lebih banyak lampu.`));
    else { put(v); say(idle()); }
  });
  const hexS = toggle({ label: { en: 'Also show hexadecimal (from grade 7)', id: 'Tampilkan juga heksadesimal (mulai kelas 7)' }, key: 'hex', onChange: (on) => { state.hex = on; dirty = true; } });
  ctrlPanel.append(speedS.el, typeBox, hexS.el);

  const lab = labPanel({
    title: { en: 'Lab: how many numbers can the lamps show?', id: 'Lab: lampu dan banyaknya bilangan' },
    filename: 'binary-numbers-data.csv',
    predict: {
      en: 'You have a board with 3 lamps and get one more lamp. Can you then show one more number, two more, or a lot more? Give your reason.',
      id: 'Papanmu punya 3 lampu, lalu ditambah satu lampu. Apakah kamu dapat menunjukkan satu bilangan lagi, dua lagi, atau jauh lebih banyak? Tulis alasanmu.',
    },
    procedure: [
      { en: 'Choose “Try freely” and 1 lamp. Press All off.', id: 'Pilih “Coba bebas” dan 1 lampu. Tekan Matikan semua.' },
      { en: 'Press Count and wait until all lamps are on. Record: the lamps, the largest number, and how many different numbers you saw. 0 is a number too.', id: 'Tekan Hitung dan tunggu sampai semua lampu menyala. Catat banyak lampu, bilangan terbesar, dan banyaknya bilangan berbeda. 0 juga bilangan.' },
      { en: 'Do the same with 2, 3, 4 and 5 lamps. Press All off before each count.', id: 'Lakukan hal yang sama dengan 2, 3, 4, dan 5 lampu. Tekan Matikan semua sebelum menghitung.' },
      { en: 'What do you expect for 8 lamps? Write it down, then test it with the speed “fast”.', id: 'Apa dugaanmu untuk 8 lampu? Tulislah, lalu ujilah dengan kecepatan “cepat”.' },
    ],
    columns: [
      { key: 'lamps', label: { en: 'Lamps', id: 'Lampu' } },
      { key: 'largest', label: { en: 'Largest', id: 'Terbesar' } },
      { key: 'many', label: { en: 'How many', id: 'Banyaknya' } },
    ],
    graph: { x: 'lamps', y: 'many' },
    sheetRows: 6,
    conclude: {
      en: 'What happens to “How many” when you add one lamp? Why is the largest number not the same as how many numbers there are?',
      id: 'Apa yang terjadi pada “Banyaknya” setiap kali lampu ditambah satu? Mengapa “Terbesar” tidak sama dengan “Banyaknya”?',
    },
    source: () => {
      if (state.task !== 'free') throw new Error(T('Choose “Try freely” first', 'Pilih “Coba bebas” dulu'));
      if (state.n > 8) throw new Error(T('Choose 8 lamps or fewer', 'Pilih paling banyak 8 lampu'));
      if (state.playing || state.move) throw new Error(T('Wait until it stops', 'Tunggu sampai berhenti'));
      if (state.seen.size < 2 ** state.n) throw new Error(T('Press All off, then Count to the end', 'Tekan Matikan semua, lalu Hitung sampai akhir'));
      return { lamps: state.n, largest: Math.max(...state.seen), many: state.seen.size };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Time
  const animator = loop((dt) => {
    if (state.move) {
      state.move.t += dt / HOP;
      dirty = true;
      if (state.move.t >= 1) arrived();
    } else if (state.playing) {
      if (state.value === max()) { state.playing = false; dirty = true; say(T('All lamps are on, so the counting stops here.', 'Semua lampu menyala, jadi hitungan berhenti di sini.')); } else {
        state.wait += dt * RATE[state.speed];
        while (state.wait >= 1 && state.playing && !state.move && state.value < max()) { state.wait -= 1; plusOne(); }
      }
      dirty = true;
    }
    for (let i = 0; i < state.n; i++) {
      const goal = tooFast(i) ? 0.5 : shown(i);
      if (level[i] === goal) continue;
      const d = animator.reduceMotion ? 1 : dt / 0.09;
      level[i] = goal > level[i] ? Math.min(goal, level[i] + d) : Math.max(goal, level[i] - d);
      dirty = true;
    }
    if (cv.resizes !== drawnFor) { drawnFor = cv.resizes; placePads(); dirty = true; }
    if (!dirty) return;
    dirty = false;
    draw();
    tell();
  });
  showButtons();
  makePads();
  say(idle());
  tell();
  animator.start();
  return () => { gone = true; animator.stop(); cv.destroy(); };
}

/** The picture with the lamps on, fading out at both sides of every lamp: the wood is a little brighter there. */
function softSides(img) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), s = img.width / WIDE;
  c.width = img.width;
  c.height = img.height;
  x.drawImage(img, 0, 0);
  x.globalCompositeOperation = 'destination-in';
  const g = x.createLinearGradient(0, 0, c.width, 0), at = (u) => u / WIDE;
  for (let k = 0; k < 8; k++) for (const [u, a] of [[0, 0], [0.65, 1], [P - 0.65, 1], [P, 0]]) g.addColorStop(at(RIM + CAP + k * P + u), `rgba(0,0,0,${a})`);
  x.fillStyle = g;
  x.fillRect(0, 0, c.width, c.height);
  return c;
}

/** The left end of the board. It fades out over the bare wood before the first switch: the grain of a shorter board has no seam. */
function leftEnd(img) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), s = img.width / WIDE, bare = 0.6, whole = (CAP + RIM) * s;
  c.width = Math.round(whole + bare * s);
  c.height = img.height;
  const wood = (TOP - 0.5) * s; // nothing of the lamp above it
  x.beginPath();
  x.rect(0, wood, c.width, c.height);
  x.clip();
  x.drawImage(img, 0, 0);
  x.globalCompositeOperation = 'destination-in';
  const g = x.createLinearGradient(whole, 0, c.width, 0);
  g.addColorStop(0, '#000');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, c.width, c.height);
  return c;
}

function picture(url) {
  return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
}
