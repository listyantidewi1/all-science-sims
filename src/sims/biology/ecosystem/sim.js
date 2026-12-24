import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { num, tr, getLocale } from '../../../i18n/index.js';
import { W, H, END, RULES, BUSHES, BUSH, meadow } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const NBSP = '\u00a0', COLOR = { r: '#f3d9ae', f: '#fb923c' };
const FILES = {
  lush: new URL('./lush.webp', import.meta.url).href,
  bare: new URL('./bare.webp', import.meta.url).href,
  life: new URL('./life.webp', import.meta.url).href,
};
// Where each picture lies in life.webp (x, y, w, h) and how many centimetres one of its pixels shows; all animals have one scale.
const LIFE = { sit: [0, 0, 170, 128, 0.2157], hop: [174, 0, 200, 113, 0.2379], foxA: [378, 0, 300, 160, 0.3488], foxB: [682, 0, 300, 154, 0.3488], bushA: [0, 164, 330, 194], bushB: [334, 164, 330, 198] };
const MEAL = 5; // the slider counts in fifths of a step, so that links made with older versions keep their value
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const steps = (v) => `${num(v, v % 1 ? 1 : 0)}${NBSP}${T(v === 1 ? 'step' : 'steps', 'langkah')}`;
const many = (n, one, more, id) => `${num(n)}${NBSP}${T(n === 1 ? one : more, id)}`;

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), says = document.createElement('p');
  says.setAttribute('aria-live', 'polite');
  says.style.cssText = 'margin:0;padding:var(--space-3) var(--space-4);font-size:var(--type-sm);line-height:1.5;min-height:4.6em';
  main.append(canvasWrap, says);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? w / (w * 0.56 + 186) : w / (w * 0.41 + 200)) });
  cv.canvas.setAttribute('role', 'img');

  const rules = { ...RULES };
  const state = { seed: 1, speed: 2, playing: false, part: 1, graph: true, mark: null, changedAt: null, before: null };
  let world = meadow(rules, state.seed), dirty = true, still = 0, clock = 0;
  const over = () => world.step >= END;

  // ---- pictures ------------------------------------------------------------------------------------------------------
  const pics = {}, cache = new Map();
  let field = null; // the grass as it is now, drawn once per step
  for (const [name, src] of Object.entries(FILES)) {
    const img = new Image();
    img.onload = () => { pics[name] = img; cache.clear(); field = null; dirty = true; };
    img.src = src;
  }
  /** A picture from the sheet at the size of the screen, looking to the left or to the right. */
  function sprite(name, width, right) {
    const [x, y, w, h] = LIFE[name], dpr = window.devicePixelRatio || 1, W_ = Math.max(1, Math.round(width * dpr)), id = `${name} ${W_} ${right}`;
    if (!cache.has(id)) {
      const c = document.createElement('canvas');
      c.width = W_; c.height = Math.max(1, Math.round((W_ * h) / w));
      const g = c.getContext('2d');
      g.imageSmoothingQuality = 'high';
      if (right) { g.translate(c.width, 0); g.scale(-1, 1); }
      g.drawImage(pics.life, x, y, w, h, 0, 0, c.width, c.height);
      cache.set(id, c);
    }
    return cache.get(id);
  }

  // ---- layout ----------------------------------------------------------------------------------------------------------
  let g = {};
  function layout() {
    const w = cv.width, wide = w >= 600, fh = Math.round(w * (wide ? 0.41 : 0.56));
    const left = wide ? 142 : 88, right = w - (wide ? 18 : 12), top = fh + (wide ? 34 : 30), bottom = cv.height - (wide ? 30 : 28), gap = 10, ph = (bottom - top - gap) / 2;
    g = {
      wide, fh, cw: w / W, ch: fh / H, cm: wide ? w * 0.00076 : 0.40,
      left, right, bottom,
      panels: [{ key: 'r', y: top, h: ph, base: 200, name: T('Rabbits', 'Kelinci'), pic: 'sit' }, { key: 'f', y: top + ph + gap, h: ph, base: 40, name: T('Foxes', 'Rubah'), pic: 'foxA' }],
    };
  }
  const xOf = (step) => g.left + (step / END) * (g.right - g.left);
  const topOf = (p) => { const most = Math.max(...world.history[p.key], ...(state.before?.[p.key] ?? [0])); let t = p.base; while (t < most) t += p.base / 2; return t; };
  const marked = () => (state.mark == null ? world.step : Math.min(state.mark, world.step));

  // ---- drawing ----------------------------------------------------------------------------------------------------------
  function drawField(ctx) {
    const w = cv.width, h = g.fh, dpr = window.devicePixelRatio || 1, tag = `${w} ${h} ${world.step}`;
    if (!field || field.tag !== tag || field.world !== world) {
      const make = (a, b) => { const c = document.createElement('canvas'); c.width = a; c.height = b; return c; };
      const sheet = field?.sheet ?? make(1, 1), mask = field?.mask ?? make(W, H), m = mask.getContext('2d'), px = m.createImageData(W, H), s = sheet.getContext('2d');
      for (let i = 0; i < W * H; i++) px.data[i * 4 + 3] = Math.round(255 * (1 - world.grass[i]) ** 0.8);
      m.putImageData(px, 0, 0);
      const pw = Math.round(w * dpr), phh = Math.round(h * dpr);
      if (sheet.width !== pw || sheet.height !== phh) { sheet.width = pw; sheet.height = phh; }
      s.globalCompositeOperation = 'source-over'; s.clearRect(0, 0, pw, phh); s.imageSmoothingEnabled = true; s.imageSmoothingQuality = 'medium';
      s.drawImage(mask, 0, 0, pw, phh);
      s.globalCompositeOperation = 'source-in';
      if (pics.bare) s.drawImage(pics.bare, 0, 0, pw, phh); else { s.fillStyle = '#b8a468'; s.fillRect(0, 0, pw, phh); }
      field = { tag, world, sheet, mask };
    }
    if (pics.lush) ctx.drawImage(pics.lush, 0, 0, w, h); else { ctx.fillStyle = '#4d8b31'; ctx.fillRect(0, 0, w, h); }
    ctx.drawImage(field.sheet, 0, 0, w, h);
  }
  function shadow(ctx, x, y, w) { ctx.fillStyle = 'rgba(8,20,4,0.30)'; ctx.beginPath(); ctx.ellipse(x + w * 0.04, y - w * 0.02, w * 0.46, w * 0.12, 0, 0, 7); ctx.fill(); }
  function animalPicture(ctx, name, x, y, right, alpha = 1) { // x, y: the place on the ground
    const [, , w, h, cm] = LIFE[name], width = w * cm * g.cm;
    if (alpha < 1) ctx.globalAlpha = alpha;
    if (pics.life) {
      const c = sprite(name, width, right), dpr = window.devicePixelRatio || 1;
      ctx.drawImage(c, x - c.width / dpr / 2, y - c.height / dpr, c.width / dpr, c.height / dpr);
    } else { // plain shapes until the picture is there
      const hh = (width * h) / w, d = right ? 1 : -1, fox = name.startsWith('fox');
      ctx.fillStyle = fox ? '#c2611f' : '#7d6749';
      ctx.beginPath(); ctx.ellipse(x, y - hh * 0.42, width * 0.36, hh * (fox ? 0.2 : 0.34), 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(x + d * width * 0.36, y - hh * 0.66, hh * 0.19, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + d * width * 0.30, y - hh * 0.72); ctx.lineTo(x + d * width * 0.33, y - hh); ctx.lineTo(x + d * width * 0.40, y - hh * 0.75); ctx.fill();
      if (fox) { ctx.beginPath(); ctx.ellipse(x - d * width * 0.40, y - hh * 0.45, width * 0.13, hh * 0.09, 0, 0, 7); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }
  function drawLife(ctx) {
    const u = state.part, list = [], slow = state.speed <= 4;
    const add = (a, fox, going) => {
      const k = fox ? u : slow ? clamp(u / 0.6, 0, 1) : u, e = fox ? k : k * k * (3 - 2 * k);
      const cx = a.fromX + (a.x - a.fromX) * e, cy = a.fromY + (a.y - a.fromY) * e, moves = k < 1 && (a.x !== a.fromX || a.y !== a.fromY);
      const hop = !fox && moves ? Math.sin(Math.PI * k) * g.cm * 11 : 0;
      list.push({ y: (cy + 0.75 + a.dy * 0.5) * g.ch, x: clamp((cx + 0.5 + a.dx * 0.7) * g.cw, g.cm * (fox ? 52 : 18), cv.width - g.cm * (fox ? 52 : 18)), fox, hop, name: fox ? (moves && Math.floor(clock * 6 + a.dx * 9) % 2 ? 'foxB' : 'foxA') : moves ? 'hop' : 'sit', right: !a.left, alpha: going ? clamp(1.6 - 1.6 * u, 0, 1) : 1 });
    };
    for (const r of world.rabbits) add(r, false);
    for (const f of world.foxes) add(f, true);
    if (u < 1) for (const a of world.gone) add(a.who, a.fox, true);
    BUSHES.forEach(([x, y, s], i) => list.push({ bush: i % 2 ? 'bushB' : 'bushA', x: x * g.cw, y: (y + BUSH.ry * s * 0.62) * g.ch, s }));
    list.sort((a, b) => a.y - b.y);
    for (const a of list) {
      if (a.bush) {
        const w = BUSH.rx * 2.05 * a.s * g.cw, base = a.y + BUSH.ry * a.s * 0.42 * g.ch;
        if (pics.life) { const c = sprite(a.bush, w, false), dpr = window.devicePixelRatio || 1; ctx.drawImage(c, a.x - w / 2, base - c.height / dpr, w, c.height / dpr); } else { ctx.fillStyle = '#23531f'; ctx.beginPath(); ctx.ellipse(a.x, base - w * 0.3, w / 2, w * 0.3, 0, 0, 7); ctx.fill(); }
        continue;
      }
      if (a.alpha === 1) shadow(ctx, a.x, a.y, g.cm * (a.fox ? 62 : 38));
      animalPicture(ctx, a.name, a.x, Math.max(a.y - a.hop, g.cm * (a.fox ? 56 : 30)), a.right, a.alpha);
    }
  }

  function text(ctx, s, x, y, size, color = '#cbd5e1', align = 'left', weight = 500) {
    ctx.font = `${weight} ${size}px Inter, system-ui, sans-serif`; ctx.textAlign = align; ctx.fillStyle = color; ctx.fillText(s, x, y); ctx.textAlign = 'left';
  }
  function drawGraph(ctx) {
    const small = g.wide ? 12 : 10.5, now = marked(), xm = xOf(now), end = g.panels[1].y + g.panels[1].h;
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, g.fh, cv.width, cv.height - g.fh);
    for (const p of g.panels) {
      const max = topOf(p), y = (v) => p.y + p.h - (v / max) * p.h;
      ctx.fillStyle = 'rgba(148,163,184,0.10)'; ctx.fillRect(g.left, p.y, g.right - g.left, p.h);
      ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 1; ctx.beginPath();
      for (const v of [0, max / 2, max]) { ctx.moveTo(g.left, y(v)); ctx.lineTo(g.right, y(v)); text(ctx, num(v), g.left - 6, y(v) + small * (v ? v === max ? 0.75 : 0.36 : 0), small, '#94a3b8', 'right'); }
      ctx.stroke();
      // the animal, its name and its number now
      const [, , sw, sh, scm] = LIFE[p.pic], pw = g.wide ? (p.key === 'r' ? 46 : 84) : (p.key === 'r' ? 30 : 48), ph = (pw * sh) / sw, mid = g.wide ? 54 : 30;
      if (pics.life) { const c = sprite(p.pic, pw, true); ctx.drawImage(c, mid - pw / 2, p.y + p.h * 0.60 - ph, pw, ph); } else { const k = g.cm; g.cm = pw / (sw * scm); animalPicture(ctx, p.pic, mid, p.y + p.h * 0.60, true); g.cm = k; }
      text(ctx, p.name, mid, p.y + p.h - 5, g.wide ? 13 : 11, COLOR[p.key], 'center', 700);
      if (!state.graph) continue;
      const curve = (a, color, width, dash = []) => { ctx.beginPath(); a.forEach((v, i) => (i ? ctx.lineTo(xOf(i), y(v)) : ctx.moveTo(xOf(i), y(v)))); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]); };
      if (state.before) curve(state.before[p.key], 'rgba(203,213,225,0.38)', 1.2);
      curve(world.history[p.key], COLOR[p.key], 2.2);
      ctx.fillStyle = COLOR[p.key]; ctx.beginPath(); ctx.arc(xm, y(world.history[p.key][now]), 4, 0, 7); ctx.fill();
    }
    for (let s = 0; s <= END; s += g.wide ? 100 : 200) text(ctx, num(s), xOf(s), end + small + 5, small, '#94a3b8', s === END ? 'right' : 'center');
    text(ctx, T('step', 'langkah'), xOf(g.wide ? 50 : 100), end + small + 5, small, '#94a3b8', 'center');
    const title = g.fh + (g.wide ? 22 : 19), size = g.wide ? 13 : 11;
    if (!state.graph) { text(ctx, T('The graph is hidden. What do you expect it to look like?', 'Grafik disembunyikan. Menurutmu, seperti apa bentuknya?'), g.wide ? g.left : 10, title, size, '#f8fafc', 'left', 600); return; }
    ctx.strokeStyle = 'rgba(248,250,252,0.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xm, g.panels[0].y); ctx.lineTo(xm, end); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(xm, grip(), g.wide ? 8 : 7, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.arc(xm, grip(), g.wide ? 4 : 3.5, 0, 7); ctx.fill();
    text(ctx, `${T('Step', 'Langkah')} ${num(now)}: ${many(world.history.r[now], 'rabbit', 'rabbits', 'kelinci')}, ${many(world.history.f[now], 'fox', 'foxes', 'rubah')}`, g.wide ? g.left : 10, title, size, '#f8fafc', 'left', 700);
    if (state.before) text(ctx, g.wide ? T('pale line: the run before', 'garis pucat: percobaan sebelumnya') : T('pale: the run before', 'pucat: percobaan lalu'), g.right, title, small, '#94a3b8', 'right');
  }
  const grip = () => g.panels[0].y + g.panels[0].h + 5;

  function draw() {
    const ctx = cv.ctx;
    layout();
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cv.width, g.fh); ctx.clip();
    drawField(ctx); drawLife(ctx);
    ctx.restore();
    drawGraph(ctx);
    const line = (color, s, x, y, bold) => { ctx.fillStyle = color; ctx.font = `${bold ? 'bold ' : ''}14px system-ui, sans-serif`; ctx.fillText(s, x, y); };
    const c = world.count, a = world.average();
    // On a phone every part has its own line, so that growing numbers never add a line and move the buttons.
    const yFox = g.wide ? 60 : 100, white = '#e2e8f0';
    cv.readout(0, 0, cv.width, 130);
    line(white, `${T('Step', 'Langkah')} ${num(world.step)} ${T('of', 'dari')} ${num(END)}`, 4, 20, true);
    line('#86efac', `${T('Grass:', 'Rumput:')} ${num(Math.round(world.green() * 100))}${NBSP}%${g.wide ? T(' of full', ' dari penuh') : ''}`, 60, 20);
    line(COLOR.r, `${T('Rabbits:', 'Kelinci:')} ${num(world.rabbits.length)}, ${T('average', 'rata-rata')} ${num(a.r, 1)}`, 4, 40, true);
    const lives = `${num(c.bornR)} ${T('born', 'lahir')}, ${num(c.eaten)} ${T('eaten', 'dimakan')}`, hungry = `${num(c.starvedR)} ${T('starved', 'mati lapar')}`;
    if (g.wide) line(white, `${lives}, ${hungry}`, 60, 40);
    else { line(white, lives, 4, 60); line(white, hungry, 4, 80); }
    line(COLOR.f, `${T('Foxes:', 'Rubah:')} ${num(world.foxes.length)}, ${T('average', 'rata-rata')} ${num(a.f, 1)}`, 4, yFox, true);
    line(white, `${num(c.bornF)} ${T('born', 'lahir')}, ${num(c.starvedF)} ${T('starved', 'mati lapar')}`, 60, g.wide ? 60 : 120);
    cv.readout(0, 0, 0, 0);
  }

  // ---- words --------------------------------------------------------------------------------------------------------------
  function sentence() {
    const h = world.history, none = (key) => h[key].indexOf(0), lastR = none('r'), lastF = none('f');
    const list = [];
    if (state.changedAt >= END) list.push(T('You have set a new rule. Press Start again to try it.', 'Kamu sudah mengatur aturan baru. Tekan Mulai lagi untuk mencobanya.'));
    else if (state.changedAt != null) list.push(T(`You changed a rule at step ${num(state.changedAt)}. For a fair comparison press Start again.`, `Kamu mengubah aturan pada langkah ${num(state.changedAt)}. Agar perbandingannya adil, tekan Mulai lagi.`));
    if (lastR === 0) list.push(T('There are no rabbits in this meadow.', 'Tidak ada kelinci di padang ini.'));
    else if (lastR > 0) list.push(T(`The last rabbit died at step ${num(lastR)}.`, `Kelinci terakhir mati pada langkah ${num(lastR)}.`));
    if (lastF === 0) list.push(T('There are no foxes in this meadow.', 'Tidak ada rubah di padang ini.'));
    else if (lastF > 0) list.push(T(`The last fox died at step ${num(lastF)}. No animals come in from outside.`, `Rubah terakhir mati pada langkah ${num(lastF)}. Tidak ada hewan yang datang dari luar.`));
    if (over() && state.changedAt !== END) list.push(state.graph
      ? T('The run is over. Drag the line in the graph to read any step, or press Start again.', 'Percobaan selesai. Geser garis di grafik untuk membaca setiap langkah, atau tekan Mulai lagi.')
      : T('The run is over. Show the graph, or press Start again.', 'Percobaan selesai. Tampilkan grafik, atau tekan Mulai lagi.'));
    if (!list.length || (list.length === 1 && !over() && state.changedAt == null)) list.push(T('In each step every animal can move one square, and it uses up energy. Rabbits get energy from grass, foxes from rabbits. An animal without energy dies; one with plenty of energy has young.', 'Di setiap langkah, setiap hewan bisa bergerak satu petak dan memakai energi. Kelinci mendapat energi dari rumput, rubah dari kelinci. Hewan yang energinya habis mati; hewan yang energinya banyak beranak.'));
    return list.join(' ');
  }
  function describe() {
    cv.canvas.setAttribute('aria-label', T(
      `A meadow with bushes, seen from above at an angle, and a graph of the numbers of animals. Step ${num(world.step)}: ${many(world.rabbits.length, 'rabbit', 'rabbits', '')} and ${many(world.foxes.length, 'fox', 'foxes', '')}. ${num(Math.round(world.green() * 100))} % of the grass has grown.`,
      `Padang rumput dengan semak, dilihat miring dari atas, dan grafik jumlah hewan. Langkah ${num(world.step)}: ${num(world.rabbits.length)} kelinci dan ${num(world.foxes.length)} rubah. ${num(Math.round(world.green() * 100))} % rumput sudah tumbuh.`));
  }
  let said = '';
  function tell() {
    const s = sentence();
    if (s !== said) { said = s; says.textContent = s; }
    play.el.textContent = over() ? T('Run is over', 'Selesai') : state.playing ? T('Pause', 'Jeda') : T('Play', 'Jalankan');
    play.el.disabled = over(); one.el.disabled = over();
    dirty = true;
  }

  // ---- running --------------------------------------------------------------------------------------------------------------
  function restart({ keep = true } = {}) {
    if (keep && world.step >= 50) state.before = { r: world.history.r, f: world.history.f };
    world = meadow(rules, state.seed);
    state.part = 1; state.mark = null; state.changedAt = null;
    describe(); tell();
  }
  function next() {
    world.next();
    if (!world.rabbits.length && !world.foxes.length) while (!over()) world.next(); // nothing can happen any more except growing grass
    if (over()) { state.playing = false; state.part = 1; }
  }
  const rule = (name, start) => (v) => {
    if (rules[name] === v) return;
    rules[name] = v;
    if (start || !world.step) restart(); // the number at the start: a new run
    else if (state.changedAt == null) state.changedAt = world.step;
    tell();
  };

  // ---- controls --------------------------------------------------------------------------------------------------------------
  const play = button({ label: { en: 'Play', id: 'Jalankan' }, primary: true, onClick: () => { if (over()) return; state.playing = !state.playing; tell(); } });
  const one = button({ label: { en: 'One step', id: 'Satu langkah' }, onClick: () => { if (over()) return; state.playing = false; state.part = animator.reduceMotion ? 1 : 0; next(); describe(); tell(); } });
  const again = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { restart(); state.playing = !animator.reduceMotion; tell(); } });
  const other = button({ label: { en: 'New meadow', id: 'Padang lain' }, onClick: () => { state.seed = (state.seed % 99) + 1; restart(); state.playing = !animator.reduceMotion; tell(); } });
  for (const b of [play, one, again, other]) Object.assign(b.el.style, { flex: '1 1 0', justifyContent: 'center' });
  registerParam('meadow', { get: () => state.seed, set: (v) => { const n = Math.round(Number(v)); if (n >= 1 && n <= 99) { state.seed = n; restart({ keep: false }); } }, initial: 1 });

  const per = (v) => `${num(v * 100, (v * 1000) % 10 ? 1 : 0)}${NBSP}% ${T('per step', 'per langkah')}`;
  const sliders = {
    grass: slider({ key: 'grass-regrowth', label: { en: 'Eaten grass grows back', id: 'Rumput tumbuh lagi' }, min: 0, max: 0.2, step: 0.005, value: RULES.grass, format: per, onInput: rule('grass') }),
    foxes: slider({ key: 'foxes-start', label: { en: 'Foxes at the start', id: 'Rubah pada awal' }, min: 0, max: 40, step: 1, value: RULES.foxes, onInput: rule('foxes', true) }),
    meal: slider({ key: 'fox-energy-rabbit', label: { en: 'One rabbit feeds a fox for', id: 'Satu kelinci cukup untuk rubah' }, min: 5, max: 60, step: 5, value: RULES.meal * MEAL, format: (v) => steps(v / MEAL), onInput: (v) => ruleMeal(v / MEAL) }),
    rabbits: slider({ key: 'rabbits-start', label: { en: 'Rabbits at the start', id: 'Kelinci pada awal' }, min: 0, max: 150, step: 5, value: RULES.rabbits, onInput: rule('rabbits', true) }),
    rabbitYoung: slider({ key: 'rabbit-reproduce-e', label: { en: 'Rabbit: energy to have young', id: 'Kelinci: energi untuk beranak' }, min: 5, max: 20, step: 0.5, value: RULES.rabbitYoung, format: steps, onInput: rule('rabbitYoung') }),
    foxYoung: slider({ key: 'fox-reproduce-e', label: { en: 'Fox: energy to have young', id: 'Rubah: energi untuk beranak' }, min: 15, max: 60, step: 0.5, value: RULES.foxYoung, format: steps, onInput: rule('foxYoung') }),
  };
  function ruleMeal(v) { rule('meal')(v); }
  const speed = slider({ key: 'speed', label: { en: 'Speed', id: 'Kecepatan' }, min: 1, max: 8, step: 1, value: state.speed, format: (v) => `${num(v * 6)} ${T('steps per second', 'langkah per detik')}`, onInput: (v) => { state.speed = v; } });
  const graph = toggle({ key: 'show-graph', label: { en: 'Show the graph', id: 'Tampilkan grafik' }, value: true, onChange: (v) => { state.graph = v; tell(); } });
  const usual = button({ label: { en: 'Standard rules', id: 'Aturan standar' }, onClick: () => {
    for (const [k, s] of Object.entries(sliders)) { s.value = k === 'meal' ? RULES.meal * MEAL : RULES[k]; }
    Object.assign(rules, RULES); state.seed = 1; restart(); state.before = null; state.playing = false; tell();
  } });
  const more = document.createElement('details'), head = document.createElement('summary');
  head.textContent = T('More rules', 'Aturan lain'); head.style.cssText = 'cursor:pointer;padding:6px 0;font-size:var(--type-sm)';
  more.append(head, sliders.rabbits.el, sliders.rabbitYoung.el, sliders.foxYoung.el, graph.el);
  for (const e of [sliders.rabbits.el, sliders.rabbitYoung.el, sliders.foxYoung.el, graph.el]) e.style.marginTop = 'var(--space-3)';
  const note = document.createElement('p');
  note.style.cssText = 'margin:0;font-size:var(--type-xs);color:var(--color-muted);line-height:1.5';
  note.textContent = T('This is a model with invented numbers. A step is not a day. The animals are drawn too large, and the two graphs have different scales. Foxes cannot get into the bushes. In nature foxes eat many other things too, and numbers of animals go up and down less regularly.',
    'Ini model dengan angka rekaan. Satu langkah bukan satu hari. Hewannya digambar terlalu besar, dan skala kedua grafik berbeda. Rubah tidak bisa masuk ke semak. Di alam, rubah juga memakan banyak hal lain, dan jumlah hewan naik turun dengan kurang teratur.');
  const first = row(play, one), second = row(again, other);
  ctrlPanel.append(first, second, sliders.grass.el, sliders.foxes.el, sliders.meal.el, speed.el, row(usual), more, note);

  const drag = dragHandle(cv.canvas, {
    cursor: 'default', hoverCursor: 'ew-resize', sideways: true, keyStep: 1,
    hitTest: (x, y) => (state.graph && x > g.left - 14 && x < g.right + 14 && y > g.panels[0].y - 6 && y < g.panels[1].y + g.panels[1].h + 6 ? 'line' : null),
    onStart: (id, x) => read(x),
    onDrag: (id, x) => read(x),
    handles: () => (state.graph ? [{ id: 'line', x: xOf(marked()), y: grip(), label: T('Line for reading the graph', 'Garis untuk membaca grafik') }] : []),
  });
  function read(x) {
    const s = clamp(Math.round(((x - g.left) / (g.right - g.left)) * END), 0, END);
    state.mark = s >= world.step ? null : s; // at the newest step it follows the run again
    dirty = true;
  }

  const lab = labPanel({
    title: { en: 'Lab: more grass, more rabbits?', id: 'Lab: lebih banyak rumput, lebih banyak kelinci?' },
    filename: 'ecosystem-lab.csv',
    predict: {
      en: 'The grass grows back twice as fast: 8 % instead of 4 % in each step. What happens to the average number of rabbits in a meadow without foxes? And in a meadow with foxes? Say why.',
      id: 'Rumput tumbuh lagi dua kali lebih cepat: 8 %, bukan 4 %, di setiap langkah. Apa yang terjadi pada rata-rata jumlah kelinci di padang tanpa rubah? Bagaimana di padang yang ada rubahnya? Jelaskan alasanmu.',
    },
    procedure: [
      { en: 'Press Standard rules. Set the foxes at the start to 0 and the grass to 4 %. Press Start again, wait until the run is over, and record.', id: 'Tekan Aturan standar. Atur rubah pada awal menjadi 0 dan rumput menjadi 4 %. Tekan Mulai lagi, tunggu sampai selesai, lalu catat.' },
      { en: 'Set the grass to 8 %. Press Start again and record at the end.', id: 'Atur rumput menjadi 8 %. Tekan Mulai lagi dan catat pada akhirnya.' },
      { en: 'Set the foxes at the start to 6. Do the runs with 4 % and with 8 % again.', id: 'Atur rubah pada awal menjadi 6. Ulangi percobaan dengan 4 % dan dengan 8 %.' },
    ],
    columns: [
      { key: 'grass', label: { en: 'Grass', id: 'Rumput' }, format: (v) => `${num(v * 100, (v * 1000) % 10 ? 1 : 0)} %` },
      { key: 'start', label: { en: 'Foxes at the start', id: 'Rubah pada awal' } },
      { key: 'meanR', label: { en: 'Rabbits, average', id: 'Rata-rata kelinci' }, format: (v) => v.toFixed(1) },
      { key: 'meanF', label: { en: 'Foxes, average', id: 'Rata-rata rubah' }, format: (v) => v.toFixed(1) },
    ],
    graph: false,
    sheetRows: 5,
    conclude: {
      en: 'Who gains when the grass grows back twice as fast? Compare the meadow without foxes and the meadow with foxes. Use your numbers.',
      id: 'Siapa yang diuntungkan ketika rumput tumbuh dua kali lebih cepat? Bandingkan padang tanpa rubah dan padang dengan rubah. Gunakan angka-angkamu.',
    },
    source: () => {
      if (!over()) throw new Error(T('Wait until the run is over (step 600), then record.', 'Tunggu sampai percobaan selesai (langkah 600), lalu catat.'));
      if (state.changedAt != null) throw new Error(T('The rules were changed after this run had started. Press Start again.', 'Aturannya diubah setelah percobaan ini dimulai. Tekan Mulai lagi.'));
      const a = world.average();
      return { grass: rules.grass, start: rules.foxes, meanR: a.r, meanF: a.f };
    },
  });
  const narrow = document.createElement('style'); // the whole table is in sight on a phone
  narrow.textContent = '.eco-lab .lab-table th,.eco-lab .lab-table td{white-space:normal;font-family:var(--font-sans)}.eco-lab .lab-table-wrap{max-height:none}@media (max-width:640px){.eco-lab .lab-table th,.eco-lab .lab-table td{padding:5px 4px;line-height:1.25}}';
  lab.el.classList.add('eco-lab');
  lab.el.appendChild(narrow);
  ctrlPanel.appendChild(lab.el);

  // On a phone the sliders must be close to the picture, so the sentence and two of the buttons come after them.
  let under = false;
  function arrange() {
    const stacked = ctrlPanel.offsetTop > main.offsetTop + 40;
    if (stacked === under) return;
    under = stacked;
    if (under) {
      first.replaceChildren(play.el, again.el); second.replaceChildren(one.el, other.el);
      sliders.meal.el.after(says, second); says.style.padding = '0';
    } else {
      first.replaceChildren(play.el, one.el); second.replaceChildren(again.el, other.el);
      first.after(second); main.append(says); says.style.padding = 'var(--space-3) var(--space-4)';
    }
  }

  let size = -1;
  const animator = loop((dt) => {
    if (state.playing || state.part < 1) {
      const wasOver = over();
      clock += dt;
      state.part += dt * (state.playing ? state.speed * 6 : 3);
      if (state.playing) while (state.part >= 1 && !over()) { state.part -= 1; next(); }
      else state.part = Math.min(1, state.part);
      if (over() && !wasOver) { state.part = 1; describe(); }
      tell();
      still += dt;
      if (still > 4) { still = 0; describe(); }
    }
    if (dirty || size !== cv.resizes) { if (size !== cv.resizes) arrange(); size = cv.resizes; dirty = false; draw(); }
  });
  state.playing = !animator.reduceMotion;
  describe(); tell(); draw();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
