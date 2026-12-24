import { slider, toggle, select, button, row } from '../../../lib/controls.js';
import { createCanvas, loop } from '../../../lib/canvas.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { num, getLocale } from '../../../i18n/index.js';
import { ABC, mod, shift, count, top, USUAL, TEXTS } from './cipher.js';
import ringUrl from './ring.webp';
import discUrl from './disc.webp';
import knobUrl from './knob.webp';
import deskUrl from './desk.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const STEP = (2 * Math.PI) / 26, SANS = 'Inter, system-ui, sans-serif', MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
// One colour for each alphabet, everywhere: brass = the message, dark wood = the secret text.
const BRASS = { back: '#e3bd66', ink: '#2c1a05' }, WOOD = { back: '#4c2611', ink: '#ffe9c4' };
const INK = '#3a2512', SOFT = '#75593b', PAPER = '#f7f0df';
const LANG = { en: { en: 'English', id: 'bahasa Inggris' }, id: { en: 'Indonesian', id: 'bahasa Indonesia' } };
const HELLO = { en: 'HELLO WORLD', id: 'HALO DUNIA' };
const isLetter = (c) => ABC.includes(c);

export function mount(rootEl) {
  const main = document.createElement('div'), stage = document.createElement('div'), ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  const status = document.createElement('div'), says = document.createElement('p'), more = document.createElement('p');
  status.style.cssText = 'padding:var(--space-3) var(--space-4);min-height:4.6em';
  says.style.cssText = 'margin:0;font-weight:600;font-size:var(--type-sm);line-height:1.5';
  more.style.cssText = 'margin:2px 0 0;color:var(--color-muted);font-size:var(--type-xs);line-height:1.45';
  says.setAttribute('role', 'status');
  status.append(says, more);
  main.append(stage, status);
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 600 ? 0.7 : 1.85) }), { canvas, ctx } = cv;
  canvas.setAttribute('role', 'img');
  const anim = loop(frame);

  const state = { mode: 'write', message: HELLO[getLocale() === 'id' ? 'id' : 'en'], unlock: false, key: 3, text: `${getLocale() === 'id' ? 'id' : 'en'}1`, tool: 'none', sel: 0, pick: 0 };
  let turn = 3, held = false, dirty = true, resizes = -1, hits = [], view = null, ownKey = 3, refused = false;
  const pics = {};
  for (const [name, url] of Object.entries({ ring: ringUrl, disc: discUrl, knob: knobUrl, desk: deskUrl })) {
    const im = new Image();
    im.onload = () => { pics[name] = im; dirty = true; };
    im.src = url;
  }

  // ---- What the wheel says
  const cracking = () => state.mode === 'crack';
  const reading = () => cracking() || state.unlock;                       // from the secret letter to the letter of the message
  const input = () => (cracking() ? TEXTS[state.text].secret : state.message.toUpperCase());
  const output = () => shift(input(), reading() ? -state.key : state.key);
  const plain = () => (reading() ? output() : input());
  const secret = () => (reading() ? input() : output());
  const place = () => (reading() ? mod(state.pick - state.key) : state.pick); // where the chosen pair lies on the brass ring

  function pickAt(i) { state.sel = i; const c = input()[i]; if (c && isLetter(c)) state.pick = ABC.indexOf(c); }
  function pickFirst() { state.sel = [...input()].findIndex(isLetter); if (state.sel >= 0) pickAt(state.sel); }
  function pickNext() {
    const t = input();
    for (let n = 1; n <= t.length; n++) { const i = (Math.max(state.sel, -1) + n + t.length) % t.length; if (isLetter(t[i])) { pickAt(i); break; } }
    say();
  }
  function pickLetter(i) { // a letter on the wheel; it may not be in the message
    state.pick = i;
    state.sel = input().indexOf(ABC[i]);
    say();
  }
  function setKey(k) { state.key = k; keyS.value = k; say(); }

  function say() {
    if (refused) { refused = false; lab.el.dispatchEvent(new CustomEvent('lab:said', { bubbles: true, detail: '' })); } // the hint beside the Record button is old now
    const k = state.key, from = ABC[state.pick], to = ABC[mod(state.pick + (reading() ? -k : k))];
    if (cracking()) {
      const t = TEXTS[state.text], c = count(t.secret), n = c.reduce((a, b) => a + b);
      if (state.tool === 'bars') says.textContent = T(`The letter ${ABC[top(c)]} is the most frequent one here: ${c[top(c)]} of ${n} letters. Which letter could it stand for?`, `Huruf ${ABC[top(c)]} paling sering muncul di sini: ${c[top(c)]} dari ${n} huruf. Huruf apa yang mungkin diwakilinya?`);
      else if (state.tool === 'list') says.textContent = T('Each line is the start of the text, read with another key. Tap a line to use its key.', 'Tiap baris adalah awal teks, dibaca dengan kunci lain. Ketuk satu baris untuk memakai kuncinya.');
      else says.textContent = T('Dark lines: secret text. Light lines: read with this key. Turn until you can read them.', 'Baris gelap: teks rahasia. Baris terang: dibaca dengan kunci ini. Putar sampai terbaca.');
      more.textContent = T(`The text is in ${LANG[t.lang].en} and has ${n} letters.`, `Teks ini dalam ${LANG[t.lang].id} dan terdiri atas ${n} huruf.`);
    } else {
      const step = mod(k), wraps = reading() ? state.pick - step < 0 : state.pick + step > 25;
      if (![...input()].some(isLetter)) says.textContent = T('Type a message with letters.', 'Ketik pesan yang berisi huruf.');
      else if (!step) says.textContent = k ? T('Key 26 is one full turn. Every letter stays the same.', 'Kunci 26 adalah satu putaran penuh. Semua huruf tetap sama.') : T('Key 0: nothing is moved. Every letter stays the same.', 'Kunci 0: tidak ada yang digeser. Semua huruf tetap sama.');
      else {
        const way = Array.from({ length: step }, (_, i) => ABC[mod(state.pick + (reading() ? -1 : 1) * (i + 1))]), list = step <= 5 ? `: ${way.join(', ')}` : '';
        says.textContent = `${from} → ${to}. ` + (reading()
          ? T(`Count ${step} ${step === 1 ? 'letter' : 'letters'} back${list}.`, `Hitung ${step} huruf mundur${list}.`) + (wraps ? T(' Before A comes Z.', ' Sebelum A adalah Z.') : '')
          : T(`Count ${step} ${step === 1 ? 'letter' : 'letters'} on${list}.`, `Hitung ${step} huruf maju${list}.`) + (wraps ? T(' After Z comes A again.', ' Setelah Z kembali ke A.') : ''));
      }
      more.textContent = state.unlock ? T('Do you have a secret text from a friend? Type it into the box now.', 'Kamu punya teks rahasia dari teman? Ketik di kotak sekarang.')
        : T('Tap any letter. Spaces, numbers and signs stay as they are.', 'Ketuk huruf mana saja. Spasi, angka, dan tanda baca tetap.');
    }
    canvas.setAttribute('aria-label', T('Cipher wheel. ', 'Roda sandi. ') + T(`Key ${k}: the A on the ring lies on the ${ABC[mod(k)]} on the disc. `, `Kunci ${k}: A di cincin bertemu ${ABC[mod(k)]} di piringan. `)
      + (reading() ? T(`Secret text: ${secret()} Read with this key: ${plain()}`, `Teks rahasia: ${secret()} Dibaca dengan kunci ini: ${plain()}`) : T(`Message: ${plain()} Secret text: ${secret()}`, `Pesan: ${plain()} Teks rahasia: ${secret()}`)));
    dirty = true;
  }

  // ---- Drawing
  function frame(dt) {
    if (cv.resizes !== resizes) { resizes = cv.resizes; dirty = true; }
    if (!held && turn !== state.key) {
      const d = state.key - turn;
      turn = anim.reduceMotion || Math.abs(d) < 0.02 ? state.key : turn + d * Math.min(1, dt * 11);
      dirty = true;
    }
    if (dirty) { dirty = false; draw(); }
  }

  /** Where a text is cut into lines: between words, or inside a very long word. */
  function wrap(text, cols) {
    const rows = []; let start = 0;
    while (start < text.length) {
      let end = Math.min(text.length, start + cols);
      if (end < text.length && text[end] !== ' ') { const gap = text.lastIndexOf(' ', end); if (gap > start) end = gap; }
      rows.push([start, end]); start = end; while (text[start] === ' ') start++;
    }
    return rows;
  }
  function layout() {
    const w = cv.width, h = cv.height, narrow = w < 600, list = cracking() && state.tool === 'list', bars = cracking() && state.tool === 'bars';
    if (narrow) {
      if (list) return { narrow, wheel: null, paper: { x: 6, y: 6, w: w - 12, h: h - 12 } };
      const tool = !cracking() ? 78 : bars ? 172 : 0, text = cracking() ? 170 : Math.max(130, 52 + 36 * wrap(input(), Math.floor((w - 30) / 13)).length), ph = tool + text;
      // With the bar chart there is not enough room for the whole wheel: its lower part lies under the paper.
      const R = bars ? w / 2 - 12 : Math.min(w / 2 - 10, (h - ph - 24) / 2);
      return { narrow, wheel: { x: w / 2, y: bars ? R + 10 : (h - ph - 6) / 2, R, under: bars }, paper: { x: 6, y: h - ph - 6, w: w - 12, h: ph }, tool };
    }
    const R = Math.min(h / 2 - 14, w * (w < 760 ? 0.21 : 0.245)), x = 18 + R, px = x + R + 18, paper = { x: px, y: 14, w: w - px - 14, h: h - 28 };
    return { narrow, wheel: { x, y: h / 2, R }, paper, tool: !cracking() ? 96 : bars ? Math.min(210, paper.h * 0.46) : 0 };
  }

  function draw() {
    const w = cv.width, h = cv.height;
    view = layout(); hits = [];
    ctx.clearRect(0, 0, w, h);
    if (pics.desk) { const s = Math.max(w, h); ctx.drawImage(pics.desk, 0, 0, s, s); } else { ctx.fillStyle = '#4a3020'; ctx.fillRect(0, 0, w, h); }
    if (view.wheel) wheel(view.wheel);
    paper(view.paper);
  }
  const box = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const word = (text, x, y, font, fill, align = 'left') => { ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y); };

  function wheel({ x, y, R, under }) {
    const u = R / 10, py = (under ? -2.9 : 2.9) * u;
    ctx.save();
    ctx.translate(x, y);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 1.5 * u; ctx.shadowOffsetX = ctx.shadowOffsetY = 0.5 * u * (window.devicePixelRatio || 1); disc(0, 0, 9.9 * u, '#b98a35'); ctx.restore();
    if (pics.ring) ctx.drawImage(pics.ring, -10.05 * u, -10.05 * u, 20.1 * u, 20.1 * u); else plainDisc(9.95 * u, 7.45 * u, 9.62 * u, '#c99a42', '#7a5514', 0);
    // Letters cut into the brass: the light comes from the upper left, so the lower right edge shines.
    for (let i = 0; i < 26; i++) letter(ABC[i], i * STEP, 8.55 * u, 1.38 * u, BRASS.ink, 'rgba(255,244,205,.75)', 0.045 * u);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 0.9 * u; ctx.shadowOffsetX = ctx.shadowOffsetY = 0.32 * u * (window.devicePixelRatio || 1); disc(0, 0, 7.1 * u, '#2a1408'); ctx.restore();
    const a = -turn * STEP;
    ctx.save(); ctx.rotate(a);
    if (pics.disc) ctx.drawImage(pics.disc, -7.25 * u, -7.25 * u, 14.5 * u, 14.5 * u); else plainDisc(7.2 * u, 4.95 * u, 6.92 * u, WOOD.back, '#b8893a', 0);
    ctx.restore();
    for (let i = 0; i < 26; i++) letter(ABC[i], i * STEP + a, 5.97 * u, 1.05 * u, WOOD.ink, 'rgba(0,0,0,.6)', 0.05 * u);
    const shine = ctx.createLinearGradient(-6 * u, -6 * u, 5 * u, 5 * u); // light that does not turn with the wood
    shine.addColorStop(0, 'rgba(255,236,205,.20)'); shine.addColorStop(0.45, 'rgba(255,236,205,.03)'); shine.addColorStop(1, 'rgba(0,0,0,.18)');
    disc(0, 0, 7.15 * u, shine);
    pair(u, a);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 0.6 * u; ctx.shadowOffsetX = ctx.shadowOffsetY = 0.2 * u * (window.devicePixelRatio || 1); disc(0, 0, 1.15 * u, '#c99a42'); ctx.restore();
    if (pics.knob) ctx.drawImage(pics.knob, -1.25 * u, -1.25 * u, 2.5 * u, 2.5 * u);
    const size = Math.max(12, 1.05 * u), label = `${T('key', 'kunci')} ${state.key}`;
    ctx.font = `700 ${size}px ${SANS}`;
    const pw = ctx.measureText(label).width + size;
    box(-pw / 2, py - size * 0.8, pw, size * 1.6, size * 0.35, PAPER);
    word(label, 0, py + 0.5, `700 ${size}px ${SANS}`, INK, 'center');
    ctx.restore();
  }
  function disc(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill(); }
  function plainDisc(r, r0, r1, fill, line) { // until the pictures are there, or if they do not come
    disc(0, 0, r, fill); ctx.strokeStyle = line; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i = 0; i < 26; i++) { const b = (i + 0.5) * STEP; ctx.moveTo(Math.sin(b) * r0, -Math.cos(b) * r0); ctx.lineTo(Math.sin(b) * r1, -Math.cos(b) * r1); }
    ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r0, 0, 7); ctx.stroke();
  }
  function letter(c, angle, r, size, fill, edge, off) {
    ctx.save(); ctx.rotate(angle); ctx.translate(0, -r);
    const s = Math.sin(-angle), k = Math.cos(-angle), dx = off * (k - s), dy = off * (s + k);
    ctx.font = `700 ${size}px ${SANS}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = edge; ctx.fillText(c, dx, dy + size * 0.05);
    ctx.fillStyle = fill; ctx.fillText(c, 0, size * 0.05);
    ctx.restore();
  }
  /** The chosen pair: a frame round both letters and an arrow in the direction of reading. */
  function pair(u, a) {
    if (state.pick == null) return;
    const angle = reading() ? state.pick * STEP + a : state.pick * STEP;
    ctx.save(); ctx.rotate(angle);
    const h = STEP / 2 - 0.01, r0 = 4.95 * u, r1 = 9.65 * u, up = -Math.PI / 2;
    ctx.beginPath(); ctx.arc(0, 0, r1, up - h, up + h); ctx.arc(0, 0, r0, up + h, up - h, true); ctx.closePath();
    ctx.strokeStyle = 'rgba(30,10,0,.55)'; ctx.lineWidth = 0.42 * u; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.24 * u; ctx.stroke();
    const s = 0.46 * u, d = reading() ? -1 : 1, m = -7.28 * u;
    ctx.beginPath(); ctx.moveTo(-s, m - s * 0.75 * d); ctx.lineTo(s, m - s * 0.75 * d); ctx.lineTo(0, m + s * 0.95 * d); ctx.closePath();
    ctx.fillStyle = '#e2401b'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.14 * u; ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function paper(p) {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 12; ctx.shadowOffsetX = ctx.shadowOffsetY = 4; box(p.x, p.y, p.w, p.h, 3, PAPER); ctx.restore();
    const pad = view.narrow ? 9 : 14, x = p.x + pad, w = p.w - 2 * pad, y = p.y + pad, h = p.h - 2 * pad;
    if (cracking() && state.tool === 'list') return list(x, y, w, h);
    const tool = view.tool;
    lines(x, y, w, h - (tool ? tool + 12 : 0));
    if (tool && cracking()) bars(x, y + h - tool, w, tool);
    else if (tool) strip(x, y + h - tool, w, tool);
  }

  function legend(x, y, parts, w) {
    const size = 12;
    for (const [style, text] of parts) { box(x, y - 6, 12, 12, 2, style.back); word(text, x + 17, y + 0.5, `600 ${size}px ${SANS}`, INK); x += 17 + ctx.measureText(text).width + 14; }
  }
  /** Message and secret text, letter under letter. */
  function lines(x, y, w, h) {
    const first = input(), second = output(), tiles = !cracking(), A = reading() ? WOOD : BRASS, B = reading() ? BRASS : WOOD;
    const msg = T('message', 'pesan'), sec = T('secret text', 'teks rahasia');
    legend(x, y + 7, reading() ? [[WOOD, sec], [BRASS, cracking() ? T(`read with key ${state.key}`, `dibaca dengan kunci ${state.key}`) : msg]] : [[BRASS, msg], [WOOD, sec]], w);
    y += 22; h -= 22;
    let cw = tiles ? 34 : 13, rows, th, rh;
    for (; cw > 6.3; cw -= 0.1) { rows = wrap(first, Math.floor((tiles ? w : w - 4) / cw)); th = tiles ? cw * 1.12 : cw * 1.85; rh = tiles ? th * 2 + 2 + cw * 0.34 : th * 2 + 6; if (rows.length * rh - (tiles ? cw * 0.34 : 6) <= h) break; }
    const font = tiles ? `700 ${Math.max(cw * 0.72, Math.min(10, cw * 0.8))}px ${SANS}` : `600 ${cw * 1.6}px ${MONO}`;
    rows.forEach(([a, b], r) => {
      const ty = y + r * rh;
      if (!tiles) { box(x, ty, (b - a) * cw + 4, th, 2, A.back); box(x, ty + th, (b - a) * cw + 4, th, 2, B.back); }
      for (let i = a; i < b; i++) {
        const cx = x + (i - a + 0.5) * cw + (tiles ? 0 : 2), on = i === state.sel && isLetter(first[i]);
        if (tiles && first[i] !== ' ') { box(cx - cw / 2 + 1, ty, cw - 2, th, 3, A.back); box(cx - cw / 2 + 1, ty + th + 2, cw - 2, th, 3, B.back); }
        if (on) { ctx.strokeStyle = '#e2401b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(cx - cw / 2, ty - 1, cw, th * 2 + (tiles ? 4 : 2), 3); ctx.stroke(); }
        word(first[i], cx, ty + th / 2 + 1, font, A.ink, 'center'); word(second[i], cx, ty + th * 1.5 + (tiles ? 3 : 1), font, B.ink, 'center');
      }
      hits.push({ x, y: ty, w: (b - a) * cw, h: th * 2 + 4, act: (px) => { const i = a + Math.min(b - a - 1, Math.floor((px - x) / cw)); if (isLetter(first[i])) { pickAt(i); say(); } } });
    });
  }

  /** The alphabet in a row, with a small jump for every letter that is counted; from Z it goes on at A. */
  function strip(x, y, w, h) {
    const cw = w / 26, mid = y + h - 13, n = mod(state.key) || (state.key ? 26 : 0), d = reading() ? -1 : 1, from = state.pick, to = mod(from + d * n);
    word(reading() ? T(`Count back from ${ABC[from]}`, `Hitung mundur dari ${ABC[from]}`) : T(`Count on from ${ABC[from]}`, `Hitung maju dari ${ABC[from]}`), x, y + 8, `600 12px ${SANS}`, INK);
    const at = (i) => x + (i + 0.5) * cw, size = Math.min(14, cw * 0.95);
    for (let i = 0; i < 26; i++) {
      const s = i === from ? (reading() ? WOOD : BRASS) : i === to && n ? (reading() ? BRASS : WOOD) : null;
      if (s) box(at(i) - cw / 2, mid - 10, cw, 20, 3, s.back);
      word(ABC[i], at(i), mid + 0.5, `${s ? 700 : 500} ${size}px ${SANS}`, s ? s.ink : INK, 'center');
      hits.push({ x: at(i) - cw / 2, y: mid - 14, w: cw, h: 28, act: () => pickLetter(i) });
    }
    ctx.strokeStyle = '#e2401b'; ctx.lineWidth = 1.6;
    for (let j = 1; j <= n; j++) {
      const a = mod(from + d * (j - 1)), b = mod(from + d * j), over = Math.abs(a - b) > 1;
      ctx.beginPath();
      if (!over) { ctx.moveTo(at(a), mid - 13); ctx.quadraticCurveTo((at(a) + at(b)) / 2, mid - 24, at(b), mid - 13); }
      else { // out at one end, in again at the other
        const out = d > 0 ? x + w + 3 : x - 3, inn = d > 0 ? x - 3 : x + w + 3;
        ctx.moveTo(at(a), mid - 13); ctx.quadraticCurveTo(at(a) + d * cw * 0.3, mid - 19, out, mid - 19);
        ctx.moveTo(inn, mid - 19); ctx.quadraticCurveTo(at(b) - d * cw * 0.3, mid - 19, at(b), mid - 13);
      }
      ctx.stroke();
      if (j < 10 || j === n || (j % 2 === n % 2 && n - j > 1) || cw > 17) word(String(j), at(b), mid - 31, `600 ${Math.min(11, cw * 0.86)}px ${SANS}`, j === n ? '#b02c0c' : SOFT, 'center');
    }
    if (n) { ctx.fillStyle = '#e2401b'; ctx.beginPath(); ctx.moveTo(at(to) - 4, mid - 16); ctx.lineTo(at(to) + 4, mid - 16); ctx.lineTo(at(to), mid - 10); ctx.fill(); }
  }

  /** Usual share of each letter (up) and the share in the secret text (down). Turning the wheel moves the lower bars. */
  function bars(x, y, w, h) {
    const t = TEXTS[state.text], c = count(t.secret), n = c.reduce((a, b) => a + b), share = c.map((v) => (100 * v) / n), usual = USUAL[t.lang];
    const cw = w / 26, lh = 13, cap = 16, hb = (h - 2 * cap - 2 * lh - 2) / 2, max = Math.max(20, ...share, ...usual), topS = top(c), topU = top(usual);
    legend(x, y + 6, [[BRASS, T(`usual in ${LANG[t.lang].en}`, `biasanya dalam ${LANG[t.lang].id}`)]], w);
    legend(x, y + h - 6, [[WOOD, T('in this secret text', 'di teks rahasia ini')]], w);
    const y0 = y + cap + hb, y1 = y0 + 2 * lh + 2;
    ctx.strokeStyle = 'rgba(90,60,30,.28)'; ctx.lineWidth = 1;
    for (const p of [10, 20]) { const d = (p / max) * hb; ctx.beginPath(); ctx.moveTo(x, y0 - d); ctx.lineTo(x + w, y0 - d); ctx.moveTo(x, y1 + d); ctx.lineTo(x + w, y1 + d); ctx.stroke(); }
    const p = place();
    ctx.fillStyle = 'rgba(226,64,27,.14)'; ctx.fillRect(x + p * cw, y + cap, cw, h - 2 * cap);
    for (let i = 0; i < 26; i++) {
      const s = mod(i + Math.round(state.key)), cx = x + (i + 0.5) * cw;
      ctx.fillStyle = i === topU ? '#a86a08' : '#dcb256'; ctx.fillRect(cx - cw * 0.38, y0 - (usual[i] / max) * hb, cw * 0.76, (usual[i] / max) * hb);
      ctx.fillStyle = s === topS ? '#3d1b08' : '#a47d5e'; ctx.fillRect(cx - cw * 0.38, y1, cw * 0.76, (share[s] / max) * hb);
      word(ABC[i], cx, y0 + lh / 2 + 1, `700 ${Math.min(12, cw * 0.86)}px ${SANS}`, '#8a5606', 'center');
      word(ABC[s], cx, y0 + lh * 1.5 + 1, `700 ${Math.min(12, cw * 0.86)}px ${SANS}`, '#3d1b08', 'center');
      hits.push({ x: cx - cw / 2, y: y + cap, w: cw, h: h - 2 * cap, act: () => pickLetter(s) });
    }
    const tall = (10 / max) * hb;
    if (tall >= 13) word('10 %', x + w, y0 - tall - 6, `600 10px ${SANS}`, SOFT, 'right');
    word('20 %', x + w, y0 - 2 * tall - 6, `600 10px ${SANS}`, SOFT, 'right');
  }

  /** The start of the text, read with every key that changes something. */
  function list(x, y, w, h) {
    word(T('The start of the text, read with each key', 'Awal teks, dibaca dengan tiap kunci'), x, y + 7, `600 12px ${SANS}`, INK);
    const rh = (h - 18) / 25, size = Math.min(14, rh * 0.86), text = input();
    ctx.font = `600 ${size}px ${MONO}`;
    const cols = Math.floor((w - size * 2.6) / ctx.measureText('A').width);
    for (let k = 1; k <= 25; k++) {
      const ty = y + 18 + (k - 1) * rh, on = k === mod(state.key), part = shift(text.slice(0, cols), -k);
      if (on) box(x - 4, ty, w + 8, rh, 2, BRASS.back);
      word(String(k), x + size * 1.5, ty + rh / 2 + 0.5, `700 ${size}px ${SANS}`, on ? BRASS.ink : SOFT, 'right');
      word(text.length > cols ? `${part.slice(0, -1)}…` : part, x + size * 2.4, ty + rh / 2 + 0.5, `600 ${size}px ${MONO}`, INK);
      hits.push({ x: x - 4, y: ty, w: w + 8, h: rh, act: () => setKey(k) });
    }
  }

  // ---- Turning the wooden disc
  let grab = null, moved = false;
  const onPaper = (x, y) => { const p = view.paper; return x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h; };
  const angleAt = (x, y) => Math.atan2(x - view.wheel.x, view.wheel.y - y);
  const drag = dragHandle(canvas, {
    hitTest: (x, y) => { const c = view?.wheel; if (!c || onPaper(x, y)) return null; const r = Math.hypot(x - c.x, y - c.y) / (c.R / 10); return r < 7.2 ? 'disc' : null; },
    onStart: (_, x, y) => { grab = angleAt(x, y); turn = state.key; held = true; moved = false; },
    onDrag: (_, x, y) => {
      let d = angleAt(x, y) - grab; d = Math.atan2(Math.sin(d), Math.cos(d)); // the short way round
      if (Math.abs(d) > 0.03) moved = true;
      grab += d; turn -= d / STEP;
      if (turn > 26.5) turn -= 26; else if (turn < -0.5) turn += 26;
      const k = Math.min(26, Math.max(0, Math.round(turn)));
      if (k !== state.key) setKey(k);
      dirty = true;
    },
    onEnd: () => { held = false; dirty = true; },
    handles: () => (view?.wheel ? [{ id: 'disc', x: view.wheel.x, y: view.wheel.y - view.wheel.R * 0.595, label: T(`Wooden disc, key ${state.key}. Arrow keys left and right turn it.`, `Piringan kayu, kunci ${state.key}. Tombol panah kiri dan kanan memutarnya.`) }] : []),
    keyStep: 30,
  });
  const click = (e) => {
    if (moved) { moved = false; return; }
    if (dirty) { dirty = false; draw(); } // the places of the letters belong to the picture that is shown now
    const { x, y } = cv.at(e), hit = hits.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    if (hit) { hit.act(x); return; }
    const c = view.wheel; if (!c || onPaper(x, y)) return;
    const r = Math.hypot(x - c.x, y - c.y) / (c.R / 10), i = mod(Math.round(angleAt(x, y) / STEP));
    if (r > 7.2 && r < 10) pickLetter(reading() ? mod(i + state.key) : i);
    else if (r > 4.9 && r <= 7.2) pickLetter(reading() ? mod(i + state.key) : i);
  };
  canvas.addEventListener('click', click);

  // ---- Controls. The key comes last in a shared link, because a new text starts at key 0.
  const modeS = select({
    label: { en: 'What do you want to do?', id: 'Apa yang ingin kamu lakukan?' }, key: 'mode', value: 'write',
    options: [{ value: 'write', label: { en: 'Write a secret message', id: 'Menulis pesan rahasia' } }, { value: 'crack', label: { en: 'Crack a secret text', id: 'Memecahkan teks rahasia' } }],
    onChange: (v) => { if (v === state.mode) return; state.mode = v; if (v === 'crack') ownKey = state.key; show(); pickFirst(); setKey(v === 'crack' ? 0 : ownKey); } // the own message keeps its key,
  });
  const own = getLocale() === 'id' ? ['id', 'en'] : ['en', 'id'];
  const textS = select({
    label: { en: 'Text', id: 'Teks' }, key: 'text', value: state.text,
    options: own.flatMap((l) => [1, 2, 3, 4, 5].map((n) => ({ value: l + n, label: l === 'en' ? { en: `English ${n}`, id: `Inggris ${n}` } : { en: `Indonesian ${n}`, id: `Indonesia ${n}` } }))),
    onChange: (v) => { if (v === state.text) return; state.text = v; pickFirst(); setKey(0); },
  });
  const toolS = select({
    label: { en: 'Tool', id: 'Alat bantu' }, key: 'tool', value: 'none',
    options: [{ value: 'none', label: { en: 'Only the wheel', id: 'Roda saja' } }, { value: 'bars', label: { en: 'Bar chart', id: 'Diagram batang' } }, { value: 'list', label: { en: 'List', id: 'Daftar' } }],
    onChange: (v) => { state.tool = v; say(); },
  });
  const field = document.createElement('div'), name = document.createElement('label'), box1 = document.createElement('input');
  field.className = 'ctrl';
  box1.type = 'text'; box1.id = 'caesar-message'; box1.maxLength = 60; box1.spellcheck = false; box1.autocomplete = 'off'; box1.value = state.message;
  box1.setAttribute('autocapitalize', 'characters');
  box1.style.cssText = 'grid-column:1/-1;width:100%;min-width:0;box-sizing:border-box;font:600 16px var(--font-mono);letter-spacing:1px;text-transform:uppercase;padding:9px 11px;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface-2);color:var(--color-fg)';
  name.htmlFor = box1.id;
  field.append(name, document.createElement('span'), box1);
  box1.addEventListener('input', () => { state.message = box1.value; pickFirst(); say(); });
  const unlockT = toggle({
    label: { en: 'Unlock (count back)', id: 'Buka kunci (hitung mundur)' }, key: 'unlock', value: false,
    // The secret text becomes the new input, so the same key brings the message back.
    onChange: (v) => { if (v === state.unlock) return; const next = output(); state.unlock = v; state.message = next; box1.value = next; const s = state.sel; show(); if (s >= 0) pickAt(s); else pickFirst(); say(); },
  });
  const nextB = button({ label: { en: 'Next letter', id: 'Huruf berikutnya' }, onClick: pickNext });
  const againB = button({
    label: { en: 'Start again', id: 'Mulai lagi' },
    onClick: () => { state.unlock = false; unlockT.value = false; state.message = HELLO[own[0]]; box1.value = state.message; show(); pickFirst(); setKey(3); },
  });
  const buttons = row(nextB, againB);
  const keyS = slider({ label: { en: 'Key (how far to shift)', id: 'Kunci (jauhnya geseran)' }, key: 'shift', min: 0, max: 26, step: 1, value: state.key, onInput: (v) => { state.key = v; say(); } });
  const put = keyS.apply; // links from the older version could hold a shift to the left: −3 is the same as 23
  keyS.apply = (v) => put(Number(v) < 0 ? mod(Number(v)) : v);
  function show() {
    const crack = cracking();
    for (const el of [textS.el, toolS.el]) el.style.display = crack ? '' : 'none';
    for (const el of [field, unlockT.el, buttons]) el.style.display = crack ? 'none' : '';
    name.textContent = state.unlock ? T('Secret text', 'Teks rahasia') : T('Your message', 'Pesanmu');
  }
  ctrlPanel.append(keyS.el, field, unlockT.el, buttons, textS.el, toolS.el, modeS.el);

  const lab = labPanel({
    title: { en: 'How can a spy find the key?', id: 'Bagaimana mata-mata bisa menemukan kuncinya?' },
    filename: 'caesar-cipher-data.csv',
    graph: false,
    sheetRows: 5,
    columns: [
      { key: 'text', label: { en: 'Text', id: 'Teks' }, format: (v) => (TEXTS[v] ? `${TEXTS[v].lang === 'en' ? T('English', 'Inggris') : T('Indonesian', 'Indonesia')} ${v.slice(2)}` : v) },
      { key: 'top', label: { en: 'Top', id: 'Sering' } },
      { key: 'means', label: { en: 'Means', id: 'Arti' } },
      { key: 'shift', label: { en: 'Key', id: 'Kunci' } },
    ],
    predict: {
      en: 'A spy finds your secret text, but does not know the key. How many keys must the spy try at most? Is there a way with fewer tries? Write down your ideas.',
      id: 'Seorang mata-mata menemukan teks rahasiamu, tetapi tidak tahu kuncinya. Paling banyak berapa kunci yang harus ia coba? Adakah cara dengan lebih sedikit percobaan? Tulis gagasanmu.',
    },
    procedure: [
      { en: 'Choose “Crack a secret text” and English 1. Turn the wheel until you can read the light lines. Record.', id: 'Pilih “Memecahkan teks rahasia” dan Indonesia 1. Putar rodanya sampai kamu bisa membaca baris terang. Catat.' },
      { en: 'Do the same with English 2 and 3. “Top” is the most frequent letter of the secret text, “Means” is the letter it stands for. What do you notice?', id: 'Lakukan juga dengan Indonesia 2 dan 3. “Sering” adalah huruf yang paling sering muncul di teks rahasia, “Arti” adalah huruf aslinya. Apa yang kamu temukan?' },
      { en: 'Choose English 4 and the tool “Bar chart”. Work out the key before you turn the wheel. Set it, check, and record.', id: 'Pilih Indonesia 4 dan alat bantu “Diagram batang”. Tentukan kuncinya sebelum kamu memutar roda. Atur, periksa, lalu catat.' },
      { en: 'Try the same way on the short text English 5. If it fails, find the key in another way. Record.', id: 'Coba cara yang sama pada teks pendek Indonesia 5. Kalau gagal, cari kuncinya dengan cara lain. Catat.' },
    ],
    conclude: {
      en: 'How can one letter give the key away? When does this go wrong? Use the rows of your table.',
      id: 'Bagaimana satu huruf bisa membocorkan kuncinya? Kapan cara ini gagal? Gunakan baris-baris di tabelmu.',
    },
    source: () => { // the refusals are short: on a phone two lines of about 21 letters stand beside Record
      refused = true;
      if (!cracking()) throw new Error(T('First choose “Crack a secret text”.', 'Pilih “Memecahkan teks rahasia” dulu.'));
      const t = TEXTS[state.text];
      if (mod(state.key) !== t.key) throw new Error(T('Not readable yet. Try another key.', 'Belum terbaca. Coba kunci lain.'));
      refused = false;
      const i = top(count(t.secret));
      return { text: state.text, top: ABC[i], means: ABC[mod(i - t.key)], shift: t.key };
    },
  });
  ctrlPanel.appendChild(lab.el);

  show();
  pickFirst();
  say();
  anim.start();
  return () => { anim.stop(); drag.destroy(); canvas.removeEventListener('click', click); cv.destroy(); };
}
