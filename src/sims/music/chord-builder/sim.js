import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, select, toggle } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { getLocale, num } from '../../../i18n/index.js';
import { COUNT, KINDS, bothNames, chordOf, gaps, hz, isBlack, nameOf, solfa } from './harmony.js';
import { ring } from './sound.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const MOST = 5;               // keys that can be down at the same time
const WINDOW = 0.05;          // seconds of sound in the wave picture
const LONG = 2.6, SHORT = 0.7; // seconds: all together; one note in "one by one"
const COLOURS = ['#1d4ed8', '#b45309', '#15803d', '#7e22ce', '#be123c'];
const KIND_NAMES = {
  major: ['major', 'mayor'], minor: ['minor', 'minor'], dim: ['diminished', 'diminished'], aug: ['augmented', 'augmented'],
  7: ['dominant 7', 'dominan 7'], maj7: ['major 7', 'mayor 7'], m7: ['minor 7', 'minor 7'], m7b5: ['half-diminished 7', 'half-diminished 7'], dim7: ['diminished 7', 'diminished 7'],
  add9: ['add9', 'add9'], sus4: ['sus4', 'sus4'], sus2: ['sus2', 'sus2'], 6: ['6', '6'],
};
const kindName = (k) => (KIND_NAMES[k] ? T(...KIND_NAMES[k]) : '–');
const list = (words) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')}${T(' and ', ' dan ')}${words.at(-1)}`);

// ---- The rendered piano (renders/chord-builder/piano.py): seen from 35° above, without perspective, in centimetres
const WIDE = 30, LOW = -2.4, HIGH = 11.5, KEY = 2.35, EDGE = 0.9, SIN = Math.sin(35 * Math.PI / 180), COS = Math.cos(35 * Math.PI / 180);
const PIANO = WIDE / (HIGH - LOW);
const WHITE = [0, 2, 4, 5, 7, 9, 11], SHIFT = { 1: 1 * KEY - 0.17, 3: 2 * KEY + 0.17, 6: 4 * KEY - 0.25, 8: 5 * KEY, 10: 6 * KEY + 0.25 };
/** Where a key lies: x of its middle, left and right edge in cm; `back` is the middle of the part between the black keys. */
const PLACES = Array.from({ length: COUNT }, (_, n) => {
  const octave = Math.floor(n / 12) * 7 * KEY + EDGE;
  if (isBlack(n)) { const x = octave + SHIFT[n % 12]; return { n, black: true, x, l: x - 0.56, r: x + 0.56, back: x }; }
  const l = octave + WHITE.indexOf(n % 12) * KEY;
  return { n, black: false, x: l + KEY / 2, l, r: l + KEY };
});
for (const p of PLACES) {
  if (p.black) continue;
  const before = PLACES[p.n - 1], after = PLACES[p.n + 1];
  p.cutL = before?.black ? before.x + 0.6 : p.l; p.cutR = after?.black ? after.x - 0.6 : p.r; p.back = (p.cutL + p.cutR) / 2;
}
const whiteAt = (n) => PLACES.filter((p) => !p.black).findIndex((p) => p.n === n);

const PICTURES = {};
for (const [name, src] of Object.entries({ up: new URL('./up.webp', import.meta.url).href, even: new URL('./even.webp', import.meta.url).href, odd: new URL('./odd.webp', import.meta.url).href, black: new URL('./black.webp', import.meta.url).href })) {
  PICTURES[name] = { src, img: null };
}

export function mount(rootEl) {
  const main = document.createElement('div'), ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);
  const stage = document.createElement('div');
  stage.style.position = 'relative';
  main.append(stage);
  const waves = (w) => (w < 600 ? 150 : 176);
  const cv = createCanvas(stage, { aspect: (w) => w / (w / PIANO + waves(w)) });
  cv.canvas.setAttribute('role', 'img');
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)');

  let keys = [];               // the keys that are down, from low to high
  let show = 'letters', steps = false, sound = true;
  let ringing = null;          // { from, t: seconds since the press, notes: [{ n, at, end }], end, voice, series }
  let audio = null, dead = false, seen = '', dirty = true;

  for (const p of Object.values(PICTURES)) {
    if (p.img) continue;
    const img = new Image();
    img.onload = () => { p.img = img; if (!dead) dirty = true; };
    img.src = p.src;
  }

  // ---- Names
  const chord = () => chordOf(keys);
  const word = (name) => (show === 'solfa' ? solfa(name, getLocale()) : name);
  const names = (c = chord()) => keys.map((n) => nameOf(n, c));
  const title = (c) => `${c.rootName} ${kindName(c.kind)}`;

  // ---- Sound: only after a press
  function silence() { ringing?.voice?.stop(); ringing = null; dirty = true; }
  function play(notes, series = false) {
    silence();
    if (!notes.length) return;
    let voice = null;
    if (sound) {
      try {
        audio ??= new (window.AudioContext || window.webkitAudioContext)();
        if (audio.state !== 'running') audio.resume().catch(() => {});
        voice = ring(audio, notes.map((v) => ({ ...v, hz: hz(v.n) })));
      } catch { voice = null; /* no sound on this device: the waves still work */ }
    }
    ringing = { from: performance.now(), t: 0, notes, end: Math.max(...notes.map((v) => v.end)), voice, series };
    dirty = true;
  }
  const together = () => play(keys.map((n) => ({ n, at: 0, end: LONG })));
  function oneByOne() {
    if (ringing?.series) { silence(); return; }
    const start = keys.length * SHORT;
    play([...keys.map((n, i) => ({ n, at: i * SHORT, end: (i + 1) * SHORT })), ...keys.map((n) => ({ n, at: start, end: start + LONG }))], true);
  }

  // ---- Keys
  let refused = '';
  function press(n) {
    refused = '';
    if (keys.includes(n)) { keys = keys.filter((k) => k !== n); silence(); } else if (keys.length >= MOST) {
      refused = T(`You can press ${MOST} keys at most. Press one of them again to let it go.`, `Paling banyak ${MOST} tuts sekaligus. Tekan lagi salah satunya untuk melepasnya.`);
    } else { keys = [...keys, n].sort((a, b) => a - b); play([{ n, at: 0, end: LONG * 0.7 }]); }
    dirty = true;
  }
  function move(by) { refused = ''; keys = keys.map((n) => n + by); together(); }
  function clear() { refused = ''; keys = []; silence(); }

  // Real buttons lie on the keys, so that finger, mouse, keyboard and screen reader all use the same way.
  const board = document.createElement('div');
  board.setAttribute('role', 'group');
  board.setAttribute('aria-label', T('Piano keys. Arrow keys go from key to key, the space bar presses.', 'Tuts piano. Tombol panah berpindah dari tuts ke tuts, spasi menekan.'));
  board.style.cssText = 'position:absolute;left:0;top:0;width:100%';
  const buttons = PLACES.map((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'handle-a11y__btn';
    b.style.cssText = `position:absolute;margin:0;padding:0;border:0;background:none;transform:none;border-radius:4px;cursor:pointer;pointer-events:auto;touch-action:manipulation;z-index:${p.black ? 2 : 1}`;
    const [sharp, flat] = bothNames(p.n);
    const plain = p.black ? `${sharp} / ${flat}, ${T('black key', 'tuts hitam')}` : `${sharp}, ${T('white key', 'tuts putih')}`;
    b.setAttribute('aria-label', `${plain}${p.n >= 12 ? `, ${T('higher', 'lebih tinggi')}` : ''}`);
    b.tabIndex = p.n ? -1 : 0;
    b.addEventListener('click', () => { focusOn(p.n, false); press(p.n); });
    b.addEventListener('keydown', (e) => {
      const to = { ArrowRight: p.n + 1, ArrowLeft: p.n - 1, ArrowUp: p.n + 1, ArrowDown: p.n - 1, Home: 0, End: COUNT - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      if (to >= 0 && to < COUNT) focusOn(to, true);
    });
    board.append(b);
    return b;
  });
  function focusOn(n, go) { buttons.forEach((b, i) => { b.tabIndex = i === n ? 0 : -1; }); if (go) buttons[n].focus(); }
  stage.append(board);

  // ---- The picture
  let k = 1, high = 0; // pixels per cm, height of the piano
  const X = (x) => x * k, Y = (y, z) => (HIGH - (y * SIN + z * COS)) * k;
  const DIP = 2.6 * Math.PI / 180;
  /** Height above the resting keys, at a place y on a key that is down. */
  const sunk = (y) => -(22 - y) * Math.sin(DIP);
  function layBoard() {
    k = cv.width / WIDE; high = cv.width / PIANO;
    board.style.height = `${high}px`;
    PLACES.forEach((p, n) => {
      const wide = p.black ? Math.max(20, 1.3 * k) : KEY * k, top = Y(15.1, p.black ? 1.2 : 0), low = p.black ? Y(5.1, 0) : Y(0, -2.3);
      Object.assign(buttons[n].style, { left: `${X(p.x) - wide / 2}px`, top: `${top}px`, width: `${wide}px`, height: `${low - top}px` });
    });
  }
  function face(ctx, p, down) { // outline of the top of a key
    const z = (y) => (down ? sunk(y) : 0), at = (x, y, up = 0) => ctx.lineTo(X(x), Y(y, z(y) + up));
    ctx.beginPath();
    if (p.black) { ctx.lineTo(X(p.l), Y(5.2, 0)); ctx.lineTo(X(p.r), Y(5.2, 0)); at(p.r - 0.1, 15.3, 1.2); at(p.l + 0.1, 15.3, 1.2); } else {
      at(p.l + 0.03, 0); at(p.r - 0.03, 0); at(p.r - 0.03, 5.05); at(p.cutR, 5.05); at(p.cutR, 15.1); at(p.cutL, 15.1); at(p.cutL, 5.05); at(p.l + 0.03, 5.05);
    }
    ctx.closePath();
  }
  function drawPiano(ctx, W) {
    const { up, even, odd, black } = PICTURES;
    if (up.img && even.img && odd.img && black.img) {
      ctx.drawImage(up.img, 0, 0, W, high);
      const piece = (img, x0, x1, y1) => { const f = img.width / WIDE, top = Y(16.5, 1.2) / high; ctx.drawImage(img, x0 * f, top * img.height, (x1 - x0) * f, (y1 / high - top) * img.height, X(x0), top * high, X(x1 - x0), y1 - top * high); };
      for (const n of keys) if (!isBlack(n)) { const p = PLACES[n]; piece((whiteAt(n) % 2 ? odd : even).img, p.l, p.r, high); }
      for (const n of keys) if (isBlack(n)) { const p = PLACES[n]; piece(black.img, p.l - 0.05, p.r + 0.05, Y(5.2, 0)); }
      return;
    }
    // until the pictures are there, or if they never come: a plain drawing
    ctx.fillStyle = '#4a2c1a'; ctx.fillRect(0, 0, W, high);
    for (const dark of [false, true]) for (const p of PLACES) if (p.black === dark) {
      const down = keys.includes(p.n);
      face(ctx, p, down); ctx.fillStyle = dark ? (down ? '#3f3f46' : '#18181b') : down ? '#d6d3cb' : '#f7f5ef'; ctx.fill();
      if (!dark) { ctx.lineWidth = 1; ctx.strokeStyle = '#57534e'; ctx.stroke(); ctx.fillStyle = '#c9c5bb'; ctx.fillRect(X(p.l + 0.03), Y(0, down ? sunk(0) : 0), X(KEY - 0.06), Y(0, -2) - Y(0, 0)); }
    }
  }
  const loud = () => { // which notes sound now
    const now = new Set();
    if (ringing) for (const v of ringing.notes) if (ringing.t >= v.at && ringing.t < v.end) now.add(v.n);
    return now;
  };
  function drawKeys(ctx, now, c) {
    const small = cv.width < 600, size = small ? 12 : 17;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const dark of [false, true]) for (const p of PLACES) {
      if (p.black !== dark) continue;
      const i = keys.indexOf(p.n), down = i >= 0;
      if (down && now.has(p.n)) { // it sounds
        ctx.save(); face(ctx, p, true); ctx.fillStyle = COLOURS[i]; ctx.globalAlpha = dark ? 0.42 : 0.22; ctx.fill(); ctx.restore();
      }
      const y = dark ? Y(6.9, 1.2 + (down ? sunk(6.9) : 0)) : Y(small ? 2.0 : 1.7, down ? sunk(1.7) : 0), name = show === 'none' ? (down ? String(i + 1) : '') : word(nameOf(p.n, down ? c : null)); // without names: the number of its wave
      if (down) {
        ctx.font = `700 ${name.length > 2 && small ? 11 : size}px system-ui, sans-serif`;
        const r = small ? 12 : 19, w = Math.max(r * 2, ctx.measureText(name).width + 8);
        ctx.beginPath(); ctx.roundRect(X(p.x) - w / 2, y - r, w, r * 2, r); ctx.fillStyle = COLOURS[i]; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.fillText(name, X(p.x), y + 1);
      } else if (!dark && name) { ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.fillStyle = '#334155'; ctx.fillText(name, X(p.x), y + 1); }
    }
  }
  function drawSteps(ctx) { // one hop for every semitone, and how many there are
    const small = cv.width < 600, y = Y(14.3, 0), tall = small ? 11 : 22;
    for (let i = 1; i < keys.length; i++) {
      const colour = i % 2 ? '#fde047' : '#fdba74', from = keys[i - 1], to = keys[i];
      for (const [width, style] of [[small ? 4.5 : 7, 'rgba(20,10,4,.8)'], [small ? 2 : 3, colour]]) {
        ctx.beginPath();
        for (let n = from; n < to; n++) { const a = X(PLACES[n].back), b = X(PLACES[n + 1].back); ctx.moveTo(a, y); ctx.quadraticCurveTo((a + b) / 2, y - tall * 2, b, y); }
        ctx.lineWidth = width; ctx.strokeStyle = style; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
      }
      const x = (X(PLACES[from].back) + X(PLACES[to].back)) / 2, text = String(to - from);
      ctx.font = `800 ${small ? 15 : 22}px system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.lineWidth = small ? 4 : 6; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(20,10,4,.85)'; ctx.strokeText(text, x, y - tall - 4); ctx.fillStyle = colour; ctx.fillText(text, x, y - tall - 4);
    }
  }
  function drawWaves(ctx, W, H, now, c) {
    const small = W < 600, top = high, left = small ? 92 : 124, right = W - 12, base = H - 20, wide = right - left;
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, top, W, H - top);
    ctx.textBaseline = 'middle';
    if (!keys.length) {
      ctx.fillStyle = '#334155'; ctx.font = `${small ? 13 : 16}px system-ui, sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(T('Here you will see the sound waves of your notes.', 'Di sini akan tampak gelombang bunyi nadamu.'), W / 2, (top + H) / 2);
      return;
    }
    const lanes = keys.length + (keys.length > 1 ? 1 : 0), tall = Math.min(small ? 36 : 44, (base - top - 6) / lanes), first = top + 4 + (base - top - 6 - tall * lanes) / 2;
    const slow = ringing && !still?.matches ? ringing.t / 250 : 0; // while it sounds the waves run by, 250 times slower than in the air
    const wave = (notes, y, height) => {
      ctx.beginPath();
      for (let x = 0; x <= wide; x += 0.5) {
        const t = (x / wide) * WINDOW + slow;
        let v = 0; for (const n of notes) v += Math.sin(2 * Math.PI * hz(n) * t);
        ctx.lineTo(left + x, y - (v / notes.length) * height);
      }
      ctx.stroke();
    };
    const labels = names(c);
    ctx.lineJoin = 'round';
    keys.forEach((n, i) => {
      const y = first + tall * (i + 0.5), on = now.has(n);
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
      ctx.globalAlpha = on || !ringing ? 1 : 0.35; ctx.strokeStyle = COLOURS[i]; ctx.lineWidth = on ? 2.6 : 1.3; wave([n], y, tall * 0.4); ctx.globalAlpha = 1;
      ctx.textAlign = 'left'; ctx.fillStyle = COLOURS[i]; ctx.font = `700 ${small ? 12 : 15}px system-ui, sans-serif`;
      ctx.fillText(show === 'none' ? `${i + 1}.` : word(labels[i]), 8, y);
      ctx.fillStyle = '#0f172a'; ctx.font = `${small ? 11 : 14}px system-ui, sans-serif`; ctx.textAlign = 'right'; ctx.fillText(`${num(hz(n), 1)} Hz`, left - 8, y);
    });
    if (keys.length > 1) {
      const y = first + tall * (keys.length + 0.5), all = keys.every((n) => now.has(n));
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, y - tall / 2, W, tall);
      ctx.globalAlpha = all || !ringing ? 1 : 0.35; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = all ? 2.8 : 1.6; wave(keys, y, tall * 0.46); ctx.globalAlpha = 1;
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = `700 ${small ? 12 : 15}px system-ui, sans-serif`; ctx.fillText(T('together', 'gabungan'), 8, y);
    }
    // how long the piece of sound is
    const y = H - 9;
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.moveTo(left, y - 4); ctx.lineTo(left, y + 4); ctx.moveTo(right, y - 4); ctx.lineTo(right, y + 4); ctx.stroke();
    const text = `${num(WINDOW, 2)} ${T('second', 'detik')}`; ctx.font = `${small ? 11 : 13}px system-ui, sans-serif`; ctx.textAlign = 'center';
    const w = ctx.measureText(text).width + 12; ctx.fillStyle = '#f8fafc'; ctx.fillRect(left + wide / 2 - w / 2, y - 8, w, 16); ctx.fillStyle = '#334155'; ctx.fillText(text, left + wide / 2, y);
  }
  function draw() {
    if (cv.resizes !== draw.size) { draw.size = cv.resizes; layBoard(); }
    const { ctx, width: W, height: H } = cv, now = loud(), c = chord();
    ctx.save(); ctx.clearRect(0, 0, W, H);
    drawPiano(ctx, W); drawKeys(ctx, now, c); if (steps) drawSteps(ctx); drawWaves(ctx, W, H, now, c);
    ctx.restore();
  }

  // ---- Texts under the picture
  const text = document.createElement('div'), heading = document.createElement('p'), more = document.createElement('p'), note = document.createElement('p');
  heading.style.cssText = 'margin:0;font-size:1.35rem;font-weight:700;line-height:1.3'; more.style.cssText = 'margin:0;min-height:1.5em'; note.style.cssText = 'margin:0;font-size:.85rem;color:var(--color-text-muted, inherit);opacity:.85';
  text.style.cssText = 'display:grid;gap:6px'; text.setAttribute('aria-live', 'polite'); text.append(heading, more);
  note.textContent = T(
    'One step is the way from a key to the very next key, white or black. Musicians call it a semitone. A black key has two names, for example C♯ and D♭. You see the one that fits the chord. The waves are drawn as plain tones and run by in slow motion; the wave of all notes together is drawn smaller so that it fits. A real piano adds higher tones to each note.',
    'Satu langkah adalah jarak dari satu tuts ke tuts tepat di sebelahnya, putih atau hitam. Pemusik menyebutnya semiton atau setengah nada. Tuts hitam mempunyai dua nama, misalnya C♯ dan D♭. Yang tampak adalah nama yang cocok dengan akordnya. Gelombang digambar sebagai nada murni dan bergerak sangat diperlambat; gelombang gabungannya digambar lebih kecil supaya muat. Piano sungguhan menambahkan nada-nada yang lebih tinggi pada setiap nada.');
  function say() {
    const c = chord(), all = names(c), g = gaps(keys);
    if (!keys.length) { heading.textContent = T('Press some keys', 'Tekan beberapa tuts'); more.textContent = T('Press a key again to let it go.', 'Tekan sebuah tuts sekali lagi untuk melepasnya.'); } else {
      heading.textContent = c ? title(c) : keys.length === 1 && isBlack(keys[0]) ? bothNames(keys[0]).map(word).join(T(' or ', ' atau ')) : all.map(word).join(' – ');
      const say2 = [];
      if (c) {
        say2.push(`${all.map(word).join(' – ')}.`);
        const sign = c.rootName + KINDS[c.kind].sign;
        if (c.turned) say2.push(T(`The note ${word(c.rootName)} gives the chord its name, but the lowest note is ${word(all[0])}.`, `Nada ${word(c.rootName)} memberi nama pada akord ini, tetapi nada terendahnya ${word(all[0])}.`));
        else say2.push(T(`In song books: ${sign}.`, `Di buku lagu: ${sign}.`));
      } else if (keys.length < 3) say2.push(T('A chord needs at least three notes.', 'Akord perlu sedikitnya tiga nada.'));
      else say2.push(new Set(keys.map((n) => n % 12)).size < 3 ? T('Some of these notes have the same name. A chord needs three different ones.', 'Beberapa nada ini bernama sama. Akord perlu tiga nada yang berbeda.') : T('These notes have no common chord name.', 'Gabungan nada ini tidak punya nama akord yang umum.'));
      if (steps && g.length) say2.push(T(`Steps: ${g.join(' + ')}.`, `Langkah: ${g.join(' + ')}.`));
      more.textContent = say2.join(' ');
    }
    if (refused) more.textContent = refused;
    cv.canvas.setAttribute('aria-label', keys.length
      ? T(`Piano with these keys down: ${list(all)}${c ? `, ${title(c)}` : ''}. Below it the sound wave of each note${keys.length > 1 ? ' and of all notes together' : ''}.`, `Piano dengan tuts yang ditekan: ${list(all)}${c ? `, ${title(c)}` : ''}. Di bawahnya gelombang bunyi setiap nada${keys.length > 1 ? ' dan gabungannya' : ''}.`)
      : T('Piano with twenty keys. No key is down.', 'Piano dengan dua puluh tuts. Tidak ada tuts yang ditekan.'));
  }

  // ---- Controls
  const playB = button({ label: { en: '▶ All together', id: '▶ Bersama' }, primary: true, onClick: () => together() });
  const seriesB = button({ label: { en: 'One by one', id: 'Satu per satu' }, onClick: oneByOne });
  const clearB = button({ label: { en: 'Clear the keys', id: 'Lepas semua tuts' }, onClick: clear });
  const leftB = button({ label: { en: '◂ 1 step left', id: '◂ 1 langkah ke kiri' }, onClick: () => move(-1) });
  const rightB = button({ label: { en: '1 step right ▸', id: '1 langkah ke kanan ▸' }, onClick: () => move(1) });
  for (const b of [playB, seriesB, clearB, leftB, rightB]) b.el.style.minHeight = '44px';
  const moveLabel = document.createElement('p');
  moveLabel.textContent = T('Move all pressed keys', 'Geser semua tuts yang ditekan'); moveLabel.style.cssText = 'margin:0;font-size:.9rem;color:var(--color-text-muted, inherit)';
  const stepsT = toggle({ label: { en: 'Show the steps between the keys', id: 'Tampilkan langkah di antara tuts' }, key: 'steps', value: false, onChange: (v) => { steps = v; dirty = true; } });
  const soundT = toggle({ label: { en: 'Sound on', id: 'Bunyi menyala' }, key: 'sound', value: true, onChange: (v) => { sound = v; if (!v) silence(); dirty = true; } });
  const namesS = select({ label: { en: 'Names on the keys', id: 'Nama pada tuts' }, key: 'names', value: 'letters', options: [
    { value: 'letters', label: 'C D E' }, { value: 'solfa', label: { en: 'do re mi (do = C)', id: 'do re mi (do = C)' } }, { value: 'none', label: { en: 'no names', id: 'tanpa nama' } },
  ], onChange: (v) => { show = v; dirty = true; } });
  registerParam('keys', { get: () => keys.join('-'), initial: '', set: (v) => { silence(); keys = [...new Set(String(v).split(/[-,]/).filter(Boolean).map(Number))].filter((n) => Number.isInteger(n) && n >= 0 && n < COUNT).slice(0, MOST).sort((a, b) => a - b); dirty = true; } });
  const playR = row(playB, seriesB, clearB), moveR = row(leftB, rightB);

  const lab = labPanel({
    title: { en: 'Lab: major or minor?', id: 'Lab: mayor atau minor?' },
    filename: 'chord-builder-lab.csv',
    sheetRows: 7,
    graph: false,
    predict: {
      en: 'C, E and G are white keys, and each time one white key lies between them. Together they make a major chord. Now you move your hand one white key to the right: D, F and A. Is that a major chord too? Write what you think and why.',
      id: 'C, E, dan G adalah tuts putih yang masing-masing berselang satu tuts putih. Bersama-sama ketiganya membentuk akord mayor. Sekarang tanganmu bergeser satu tuts putih ke kanan: D, F, dan A. Apakah itu juga akord mayor? Tulis pendapatmu dan alasannya.',
    },
    procedure: [
      { en: 'Clear the keys. Press C, E and G, and play them all together. Count the steps from the 1st to the 2nd key and from the 2nd to the 3rd. Black keys count too.', id: 'Lepas semua tuts. Tekan C, E, dan G, lalu bunyikan bersama. Hitung langkah dari tuts ke-1 ke tuts ke-2, lalu dari tuts ke-2 ke tuts ke-3. Tuts hitam ikut dihitung.' },
      { en: 'Tick “Show the steps between the keys” and check your counting. Press Record. In the table, 1→2 means: from the 1st to the 2nd key.', id: 'Centang “Tampilkan langkah di antara tuts” dan periksa hitunganmu. Tekan Catat. Di tabel, 1→2 berarti: dari tuts ke-1 ke tuts ke-2.' },
      { en: 'Do the same with D‑F‑A, E‑G‑B, F‑A‑C, G‑B‑D and A‑C‑E. The first letter is always the lowest key. Listen to each chord.', id: 'Lakukan hal yang sama dengan D‑F‑A, E‑G‑B, F‑A‑C, G‑B‑D, dan A‑C‑E. Huruf pertama selalu tuts terendah. Dengarkan setiap akord.' },
      { en: 'Compare the rows. Write down your rule for major and for minor.', id: 'Bandingkan baris-barisnya. Tulis aturanmu untuk mayor dan untuk minor.' },
      { en: 'Test your rule: change one key of D‑F‑A so that the chord becomes major. Record it.', id: 'Uji aturanmu: ubah satu tuts dari D‑F‑A supaya akordnya menjadi mayor. Catat.' },
    ],
    columns: [
      { key: 'notes', label: { en: 'Keys', id: 'Tuts' } },
      { key: 'low', label: '1→2' },
      { key: 'high', label: '2→3' },
      { key: 'kind', label: { en: 'Chord', id: 'Akord' }, format: (v) => ({ dim: 'dim', aug: 'aug' }[v] ?? kindName(v)) },
    ],
    conclude: {
      en: 'When is a chord of three notes major, and when is it minor? Use the steps in your table. D‑F‑A looks just like C‑E‑G on the white keys. Why is it another kind of chord?',
      id: 'Kapan akord tiga nada disebut mayor, dan kapan minor? Pakai langkah di tabelmu. Di tuts putih, D‑F‑A tampak persis seperti C‑E‑G. Mengapa jenis akordnya berbeda?',
    },
    source: () => {
      if (keys.length !== 3) throw new Error(keys.length < 3 ? T('Press three keys first.', 'Tekan tiga tuts dulu.') : T('This table is for three keys. Let one go.', 'Tabel ini untuk tiga tuts. Lepaskan satu.'));
      const c = chord(), [low, high_] = gaps(keys);
      if (c?.turned) throw new Error(T(`For this table, let ${c.rootName} be the lowest key.`, `Untuk tabel ini, jadikan ${c.rootName} tuts terendah.`));
      if (c && low + high_ > 12) throw new Error(T('Press the three keys closer together.', 'Tekan tiga tuts yang lebih berdekatan.'));
      return { notes: names(c).join('-'), low, high: high_, kind: c?.kind ?? 'none' };
    },
  });

  main.append(text, note);
  ctrlPanel.append(playR, moveLabel, moveR, stepsT.el, soundT.el, namesS.el, lab.el);
  /** In one column (phone, tablet) everything that changes the picture stands right under it, the note at the end. */
  let stacked = null;
  function arrange() {
    const one = window.innerWidth < 1024 || document.body.classList.contains('is-embed');
    if (one === stacked) return;
    stacked = one;
    text.style.padding = one ? '0' : 'var(--space-3) var(--space-4) 0'; note.style.padding = one ? '0' : 'var(--space-2) var(--space-4) var(--space-3)';
    if (one) { ctrlPanel.prepend(text, playR); namesS.el.after(note); } else { main.append(text, note); ctrlPanel.prepend(playR); }
  }
  arrange();

  // ---- Every frame
  const animator = loop(() => {
    if (ringing) {
      ringing.t = (performance.now() - ringing.from) / 1000;
      if (ringing.t >= ringing.end) ringing = null;
      dirty = true;
    }
    if (cv.resizes !== draw.size) { arrange(); dirty = true; }
    if (!dirty) return;
    dirty = false;
    draw();
    const state = JSON.stringify([keys, show, steps, sound, refused, Boolean(ringing?.series)]);
    if (state === seen) return;
    seen = state;
    say();
    keys.length ? buttons.forEach((b, n) => b.setAttribute('aria-pressed', String(keys.includes(n)))) : buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    playB.el.disabled = clearB.el.disabled = !keys.length; seriesB.el.disabled = keys.length < 2;
    leftB.el.disabled = !keys.length || keys[0] === 0; rightB.el.disabled = !keys.length || keys.at(-1) === COUNT - 1;
    seriesB.label = ringing?.series ? { en: '■ Stop', id: '■ Berhenti' } : { en: 'One by one', id: 'Satu per satu' };
  });
  animator.start();
  return () => { dead = true; silence(); animator.stop(); audio?.close().catch(() => {}); cv.destroy(); };
}
