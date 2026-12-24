import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, toggle, select, slider, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { SIZE, METRES, PLACES, EIGHT, AROUND, WAYS, blocked, turn360, apart, bearing, paper, eighth, fewest, field } from './model.js';
import { FONT, EDGE, RING, CLEAR, spot, paperMap, drawCase, drawNeedle, drawRuler, drawMagnet, drawPin, drawAdi } from './draw.js';
// The village from above, rendered with Blender for this sim: 20.4 × 20.4 squares, north at the top.
import landPic from './land.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const LAND = 10.2; // squares from the middle of the land picture to its edge
const START = { from: 'home', to: 'mosque', turn: 0, adi: 0, tool: 'compass', magnet: false, through: false, steps: 1 };
const NORTH = 60; // where north lies in the picture while Adi has not turned
const HALF = SIZE / 2 + EDGE, CORNER = HALF - 0.5;
const STRIDE = 0.26; // s for one square
const BLUE = '#1d4ed8';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const walk = document.createElement('div'), book = document.createElement('div'), status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;padding:var(--space-2) var(--space-4) var(--space-3);font-size:var(--type-sm)';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'font-weight:600;min-height:3em';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  status.append(message, facts, note);
  main.append(canvasWrap, walk, book, status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = { ...START, pos: { ...PLACES[START.from] }, walked: 0, moves: [], trail: [], queue: [], step: null, say: '', hint: '' };
  const shown = { turn: START.turn, north: NORTH, needle: NORTH, speed: 0 };
  const magnet = { x: 0, y: 0, held: null }; // cm from the middle of the picture
  const read = { dir: '', angle: '', dist: '' }, right = { dir: null, angle: null, dist: null };
  let dirty = true, turning = null;

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? 1 / 1.18 : 1.36) });
  cv.canvas.setAttribute('role', 'img');
  let land = null;
  const img = new Image();
  img.onload = () => { land = img; dirty = true; };
  img.src = landPic; // until it is there, and if it fails, plain colours stand for the land

  const north = () => turn360(NORTH - state.adi);
  const target = () => PLACES[state.to];
  const here = () => Object.keys(PLACES).find((k) => PLACES[k].x === state.pos.x && PLACES[k].y === state.pos.y);
  const arrived = () => here() === state.to;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Sizes. The map always fits into the picture, whatever way it is turned.
  const unit = () => ((Math.min(cv.width, cv.height) / 2) * 0.985) / (HALF * Math.SQRT2);
  /** From cm on the map to a place in the picture. */
  function place(p, turned = shown.turn) {
    const a = (turned * Math.PI) / 180, u = unit(), c = Math.cos(a), s = Math.sin(a);
    return { x: cv.width / 2 + (p.x * c - p.y * s) * u, y: cv.height / 2 + (p.x * s + p.y * c) * u };
  }
  const walker = () => {
    if (!state.step) return state.pos;
    const { from, to, t } = state.step;
    return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
  };
  const magnetAt = () => ({ x: cv.width / 2 + magnet.x * unit(), y: cv.height / 2 + magnet.y * unit() });
  /** Field at the compass; `now` for what is drawn, else for where everything comes to rest. */
  function pull(now) {
    const n = now ? shown.north : north();
    if (!state.magnet) return { angle: turn360(n), strength: 1, off: 0, far: 0 };
    const c = place(spot(now ? walker() : state.pos), now ? shown.turn : state.turn), u = unit();
    const x = magnet.x - (c.x - cv.width / 2) / u, y = magnet.y - (c.y - cv.height / 2) / u, f = field(n, { x, y, angle: 90 });
    return { ...f, off: apart(f.angle, n), far: Math.hypot(x, y) };
  }
  /** Beside the compass, not on it, and inside the picture. */
  function setMagnet(x, y) {
    const u = unit(), W = cv.width / 2 / u - 1.1, H = cv.height / 2 / u - 0.5, c = place(spot(state.pos), state.turn);
    const cx = (c.x - cv.width / 2) / u, cy = (c.y - cv.height / 2) / u;
    const clear = (dx, dy) => Math.hypot(Math.max(0, Math.abs(dx) - 1), Math.max(0, Math.abs(dy) - 0.31)) > RING + 0.06; // the magnet is 2 cm long and 0.62 cm wide
    let mx = clamp(x, -W, W), my = clamp(y, -H, H);
    if (!clear(mx - cx, my - cy)) {
      const a = Math.hypot(mx - cx, my - cy) > 0.01 ? Math.atan2(my - cy, mx - cx) : 0;
      // the nearest free place on the ring round the compass that lies inside the picture
      for (let k = 0; k <= 36; k++) {
        const b = a + ((k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI) / 18;
        let far = RING + 0.3;
        while (!clear(Math.cos(b) * far, Math.sin(b) * far)) far += 0.03;
        const px = cx + Math.cos(b) * far, py = cy + Math.sin(b) * far;
        if (Math.abs(px) <= W && Math.abs(py) <= H) { mx = px; my = py; break; }
      }
    }
    magnet.x = mx; magnet.y = my;
    dirty = true;
  }

  // ---- The picture
  let sheet = null, sheetKey = '';
  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height, u = unit(), cx = W / 2, cy = H / 2, key = `${u} ${cv.canvas.width}`;
    if (key !== sheetKey) { sheetKey = key; sheet = paperMap(u, cv.canvas.width / W); }
    const rad = (d) => (d * Math.PI) / 180;
    ctx.fillStyle = '#6d8f3e'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rad(shown.north));
    if (land) ctx.drawImage(land, -LAND * u, -LAND * u, 2 * LAND * u, 2 * LAND * u); else plainLand(ctx, u);
    ctx.restore();
    // the names of what lies around, at the edge of the picture
    const size = W < 600 ? 12 : 14;
    const things = Object.values(PLACES).map((p) => ({ ...place(spot(p)), r: 0.42 * u }));
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) things.push({ ...place({ x: sx * CORNER, y: sy * CORNER }), r: Math.max(9, 0.27 * u) + 3 });
    if (state.tool === 'compass') things.push({ ...place(spot(walker())), r: RING * u + 4 });
    AROUND.forEach((o, i) => {
      const a = rad(shown.north + i * 90), s = Math.sin(a), c = -Math.cos(a), name = cap(tr(o.name));
      ctx.font = `700 ${size}px ${FONT}`;
      const w = ctx.measureText(name).width + 12, h = size + 8, d = Math.min(o.far * u, (W / 2 - w / 2 - 4) / Math.max(1e-6, Math.abs(s)), (H / 2 - h / 2 - 4) / Math.max(1e-6, Math.abs(c)));
      // a name moves along the edge of the picture until it covers no grip, no place and not the compass
      const at = (k) => [clamp(cx + s * d - c * k, w / 2 + 4, W - w / 2 - 4), clamp(cy + c * d + s * k, h / 2 + 4, H - h / 2 - 4)];
      const free = ([x, y]) => things.every((p) => Math.hypot(Math.max(0, Math.abs(x - p.x) - w / 2), Math.max(0, Math.abs(y - p.y) - h / 2)) > p.r);
      let [x, y] = at(0);
      for (let k = 0; k < Math.max(W, H) * 0.45; k += 3) { const p = [at(k), at(-k)].find(free); if (p) { [x, y] = p; break; } }
      o.box = [x, y, w, h, name];
    });
    // the map
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rad(shown.turn));
    ctx.globalAlpha = state.through ? 0.3 : 1;
    if (!state.through) { ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 0.35 * u; ctx.shadowOffsetY = 0.1 * u; }
    ctx.drawImage(sheet, -HALF * u, -HALF * u, 2 * HALF * u, 2 * HALF * u);
    ctx.shadowColor = 'transparent'; ctx.globalAlpha = 1;
    if (state.through) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.strokeRect(-HALF * u, -HALF * u, 2 * HALF * u, 2 * HALF * u); }
    if (state.trail.length > 1 || state.step) { // the way Adi has walked
      ctx.beginPath();
      [...state.trail, walker()].forEach((p, i) => { const q = spot(p); if (i) ctx.lineTo(q.x * u, q.y * u); else ctx.moveTo(q.x * u, q.y * u); });
      ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(4, 0.13 * u); ctx.stroke();
      ctx.setLineDash([0.18 * u, 0.12 * u]); ctx.strokeStyle = BLUE; ctx.lineWidth = Math.max(2.5, 0.08 * u); ctx.stroke(); ctx.setLineDash([]);
    }
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { // grips
      const r = Math.max(9, 0.27 * u);
      ctx.save(); ctx.translate(sx * CORNER * u, sy * CORNER * u); ctx.rotate(Math.atan2(sy, sx) + Math.PI / 2);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.strokeStyle = '#374151'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
      ctx.lineWidth = Math.max(1.4, 0.05 * u); ctx.beginPath(); ctx.arc(0, r * 0.75, r * 0.95, -Math.PI * 0.72, -Math.PI * 0.28); ctx.stroke();
      ctx.fillStyle = '#374151';
      for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * r * 0.63, r * 0.06); ctx.rotate(s * 0.75); ctx.beginPath(); ctx.moveTo(s * r * 0.3, 0); ctx.lineTo(-s * r * 0.12, -r * 0.27); ctx.lineTo(-s * r * 0.12, r * 0.27); ctx.fill(); ctx.restore(); }
      ctx.restore();
    }
    ctx.restore();
    for (const { box: [x, y, w, h, name] } of AROUND) {
      ctx.fillStyle = 'rgba(12,24,16,0.78)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 5); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = `700 ${size}px ${FONT}`; ctx.fillText(name, x, y + size * 0.36);
    }
    // what lies on the map
    const at = place(spot(walker())), to = place(spot(target())), way = !(arrived() && !state.step), angle = turn360((Math.atan2(to.x - at.x, at.y - to.y) * 180) / Math.PI);
    if (state.tool === 'ruler') drawRuler(ctx, at.x, at.y, u, way ? angle : turn360(shown.turn + 90), (x, y) => x > 9 && y > 9 && x < W - 9 && y < H - 9);
    if (state.tool === 'compass') drawCase(ctx, at.x, at.y, u, shown.turn);
    if (way) {
      const far = Math.hypot(to.x - at.x, to.y - at.y), on = (r) => [at.x + ((to.x - at.x) * r) / far, at.y + ((to.y - at.y) * r) / far];
      ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(at.x, at.y);
      if (state.tool === 'compass') { ctx.lineTo(...on(CLEAR * u)); if (far > 1.78 * u) { ctx.moveTo(...on(1.78 * u)); ctx.lineTo(to.x, to.y); } } // it leaves the letters and numbers free
      else ctx.lineTo(to.x, to.y);
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = Math.max(3.4, 0.1 * u); ctx.stroke();
      ctx.strokeStyle = BLUE; ctx.lineWidth = Math.max(1.8, 0.05 * u); ctx.stroke();
      if (state.tool === 'compass' && far > (RING + 0.5) * u) { // it goes from Adi to the pin
        ctx.save(); ctx.translate(at.x, at.y); ctx.rotate(rad(angle)); ctx.translate(0, -(RING + 0.16) * u); ctx.fillStyle = BLUE; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
        const k = Math.max(6, 0.17 * u); ctx.beginPath(); ctx.moveTo(0, -k * 0.9); ctx.lineTo(k * 0.8, k * 0.7); ctx.lineTo(-k * 0.8, k * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      }
    }
    if (state.tool === 'compass') drawNeedle(ctx, at.x, at.y, u, shown.needle);
    else if (state.tool === 'ruler') { ctx.fillStyle = BLUE; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(at.x, at.y, Math.max(5, 0.12 * u), 0, 7); ctx.fill(); ctx.stroke(); } // small, so that the 0 of the ruler can be seen
    else drawAdi(ctx, at.x, at.y, u, state.step ? Math.sin(Math.PI * state.step.t) : 0);
    if (way) drawPin(ctx, to.x, to.y, u, '#ef4444', '#7f1d1d');
    if (state.magnet) { const m = magnetAt(); drawMagnet(ctx, m.x, m.y, u); }
  }
  function plainLand(ctx, u) {
    ctx.fillStyle = '#3f6b2a'; ctx.fillRect(-LAND * u, -LAND * u, 6.6 * u, 2 * LAND * u);
    ctx.fillStyle = '#a7bf55'; ctx.fillRect(3.6 * u, -5.3 * u, 6.6 * u, 8 * u);
    ctx.fillStyle = '#8d7a55'; ctx.beginPath(); ctx.ellipse(-0.6 * u, -6.35 * u, 2.6 * u, 1.8 * u, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#2f8fb3'; ctx.fillRect(-LAND * u, 3 * u, 2 * LAND * u, LAND * u);
    ctx.fillStyle = '#d9c092'; ctx.fillRect(-LAND * u, 2.8 * u, 2 * LAND * u, 0.2 * u);
    ctx.strokeStyle = '#2f8fb3'; ctx.lineWidth = 0.4 * u; ctx.beginPath(); ctx.moveTo(0.5 * u, 3 * u); ctx.lineTo(0.5 * u, -4 * u); ctx.lineTo(5 * u, -LAND * u); ctx.stroke();
    ctx.strokeStyle = '#c9ab7c'; ctx.lineWidth = 0.18 * u; ctx.beginPath(); ctx.moveTo(-LAND * u, -0.5 * u); ctx.lineTo(LAND * u, -0.5 * u); ctx.stroke();
    ctx.fillStyle = '#b4472a'; for (const p of Object.values(PLACES)) { const q = spot(p); ctx.fillRect((q.x - 0.25) * u, (q.y - 0.2) * u, 0.5 * u, 0.4 * u); }
  }

  // ---- Walking
  function go(way) {
    state.hint = '';
    if (!state.step && !state.queue.length) { state.moves.push({ from: { ...state.pos }, walked: state.walked, trail: state.trail.length }); state.say = ''; }
    for (let i = 0; i < state.steps; i++) state.queue.push(way);
    if (still) while (state.queue.length || state.step) advance(1);
    forget(true);
    dirty = true;
  }
  function advance(dt) {
    if (state.step) {
      state.step.t += dt / STRIDE;
      dirty = true;
      if (state.step.t < 1) return;
      state.pos = { ...state.step.to }; state.step = null; state.walked++; state.trail.push({ ...state.pos });
      if (state.magnet) setMagnet(magnet.x, magnet.y);
      if (arrived()) {
        state.queue = [];
        const best = fewest(PLACES[state.from], target()), n = state.walked;
        state.say = `${T(`Adi is ${tr(target().at)}. He walked ${n} ${n === 1 ? 'square' : 'squares'}, that is ${num(n * METRES)} m.`, `Adi sudah ${tr(target().at)}. Ia berjalan ${n} petak, yaitu ${num(n * METRES)} m.`)} ${n <= best ? T('There is no shorter way on foot.', 'Tidak ada jalan kaki yang lebih pendek.') : T('There is a shorter way. Can you find it?', 'Ada jalan yang lebih pendek. Bisakah kamu menemukannya?')}`;
      }
      forget(true);
      if (!state.queue.length) return;
    }
    if (!state.queue.length) return;
    const [dx, dy] = WAYS[state.queue.shift()], to = { x: state.pos.x + dx, y: state.pos.y + dy }, wall = blocked(to.x, to.y);
    if (wall) {
      state.queue = [];
      if (state.moves.at(-1)?.walked === state.walked) state.moves.pop(); // not one square was walked
      state.say = { edge: T('Adi cannot go on. That is the edge of the map.', 'Adi tidak bisa maju lagi. Itu tepi peta.'), sea: T('Adi cannot go on. That is the sea.', 'Adi tidak bisa maju lagi. Itu laut.'), river: T('Adi cannot cross the river here. Look for the bridge.', 'Adi tidak bisa menyeberangi sungai di sini. Cari jembatannya.') }[wall];
      tell(); dirty = true;
      return;
    }
    if (!state.trail.length) state.trail.push({ ...state.pos });
    state.step = { from: { ...state.pos }, to, t: 0 };
    dirty = true;
  }
  function stand(at, from = state.from) { // Adi stands at the start of a new way
    Object.assign(state, { from, pos: { x: at.x, y: at.y }, walked: 0, moves: [], trail: [], queue: [], step: null, say: '', hint: '' });
    if (state.magnet) setMagnet(magnet.x, magnet.y);
    forget(true);
    dirty = true;
  }
  function undo() {
    if (state.step || state.queue.length) return;
    const last = state.moves.pop();
    if (!last) { state.say = T('There is no step to take back.', 'Tidak ada langkah yang bisa dibatalkan.'); tell(); return; }
    state.pos = { ...last.from }; state.walked = last.walked; state.trail.length = last.trail; state.say = '';
    if (state.magnet) setMagnet(magnet.x, magnet.y);
    forget(true);
    dirty = true;
  }
  function setFrom(key) {
    if (key === state.to) { state.to = toS.value = state.from; }
    fromS.value = key;
    stand(PLACES[key], key);
  }
  function setTo(key) {
    const at = here();
    if (key === at) { const other = state.to !== key ? state.to : Object.keys(PLACES).find((k) => k !== key); state.to = toS.value = key; fromS.value = other; stand(PLACES[other], other); return; }
    state.to = toS.value = key;
    if (at) { fromS.value = at; stand(PLACES[at], at); } else { state.say = state.hint = ''; forget(true); dirty = true; }
  }

  // ---- The boxes for the readings
  book.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px var(--space-2);padding:var(--space-2) var(--space-3) 0;justify-items:center;text-align:center;border-top:1px solid var(--color-border)';
  const heading = document.createElement('div');
  heading.style.cssText = 'grid-column:1/-1;font-size:var(--type-sm);font-weight:600';
  book.append(heading);
  const cells = {};
  function cell(key, title, input, u) {
    const box = document.createElement('label'), name = document.createElement('span'), line = document.createElement('span'), mark = document.createElement('span');
    box.style.cssText = 'display:grid;justify-items:center;gap:2px;font-size:var(--type-sm);min-width:0;max-width:100%';
    name.textContent = title;
    line.style.cssText = 'display:flex;align-items:center;gap:5px;max-width:100%';
    input.className = 'btn';
    input.style.cssText = `font:600 var(--type-md)/1.3 var(--font-sans);text-align:center;padding:4px;height:40px;cursor:text;max-width:100%;${key === 'dir' ? 'width:100%;cursor:pointer' : 'width:4em'}`;
    line.append(input);
    if (u) { const s = document.createElement('span'); s.textContent = u; line.append(s); }
    mark.style.cssText = 'font-size:var(--type-xs);font-weight:600;min-height:1.4em';
    box.append(name, line, mark);
    book.append(box);
    cells[key] = { input, mark };
  }
  const dirField = document.createElement('select');
  dirField.add(new Option('?', ''));
  EIGHT.forEach((o, i) => dirField.add(new Option('', String(i))));
  /** The list shows the letters of the ring too; the closed box has room for the name only. */
  const nameDirs = () => { for (const o of dirField.options) if (o.value) o.text = o.selected ? tr(EIGHT[o.value].name) : `${tr(EIGHT[o.value].name)} (${tr(EIGHT[o.value].short)})`; };
  dirField.addEventListener('change', () => { read.dir = dirField.value; judge('dir'); });
  const numberField = (key) => {
    const f = document.createElement('input');
    f.type = 'text'; f.inputMode = 'decimal'; f.autocomplete = 'off'; f.placeholder = '?'; f.maxLength = 6;
    f.addEventListener('change', () => { read[key] = f.value.trim(); judge(key); });
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter') f.blur(); });
    return f;
  };
  cell('dir', T('Direction', 'Arah'), dirField, '');
  cell('angle', T('Angle', 'Sudut'), numberField('angle'), '°');
  cell('dist', T('Distance', 'Jarak'), numberField('dist'), 'm');

  const truth = () => { const b = bearing(state.pos, target()); return { angle: b, dir: eighth(b), dist: paper(state.pos, target()) * METRES }; };
  /** "640", "640.5", "640,5" and, for the metres, "1.200". */
  const asNumber = (s, key) => (key === 'dist' && /^\d[.,]\d{3}$/.test(s) ? Number(s.replace(/[.,]/, '')) : /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(',', '.')) : NaN);
  /** Compares what the student read with the map, and names the usual mistakes. */
  function judge(key) {
    const s = read[key], o = truth();
    right[key] = null;
    let hint = '';
    if (s !== '') {
      const v = key === 'dir' ? Number(s) : asNumber(s, key), look = state.turn; // `look`: read from the top of the picture, not from north
      const onDial = state.tool === 'compass' ? T('Look where the blue line crosses the ring of the compass.', 'Lihat di mana garis biru melewati cincin kompas.')
        : T('First choose Compass under On the map. Then look where the blue line crosses its ring.', 'Pilih dulu Kompas pada Di atas peta. Lalu lihat di mana garis biru melewati cincinnya.');
      if (Number.isNaN(v)) hint = T('Write only a number, for example 45.', 'Tulis angkanya saja, misalnya 45.');
      else if (key === 'dir') {
        right.dir = v === o.dir;
        hint = v === (o.dir + 4) % 8 ? T(`That is the way back, from ${tr(target().the)} to Adi. Begin at Adi.`, `Itu arah baliknya, dari ${tr(target().the)} ke Adi. Mulailah dari Adi.`)
          : look && v === eighth(o.angle + look) ? T('That would be right if north were at the top of the picture. Look for the N on the compass.', 'Itu benar kalau utara ada di bagian atas gambar. Cari huruf U pada kompas.')
            : `${onDial} ${T('Which letters are nearest?', 'Huruf mana yang paling dekat?')}`;
      } else if (key === 'angle') {
        const near = (a) => Math.abs(apart(v, a)) <= 5.5;
        right.angle = v <= 360 && near(o.angle);
        hint = v > 360 ? T('A full turn is 360°. The angle cannot be larger.', 'Satu putaran penuh adalah 360°. Sudutnya tidak bisa lebih besar.')
          : near(-o.angle) ? T('You have gone round the wrong way. Begin at N (0°) and go clockwise, as the hands of a clock move.', 'Putaranmu terbalik. Mulailah dari U (0°) dan ikuti arah putaran jarum jam.')
            : near(o.angle + 180) ? T(`That is the way back, from ${tr(target().the)} to Adi. Read the ring on the side of the red pin.`, `Itu arah baliknya, dari ${tr(target().the)} ke Adi. Baca cincin di sisi jarum pentul merah.`)
              : look && near(o.angle + look) ? T('That is the angle from the top of the picture. Read the numbers on the ring of the compass.', 'Itu sudut dari bagian atas gambar. Baca angka pada cincin kompas.')
                : `${onDial} ${T('Read the number there. One small mark is 5°.', 'Baca angkanya di situ. Satu garis kecil berarti 5°.')}`;
      } else {
        right.dist = Math.abs(v - o.dist) <= 20.5;
        hint = Math.abs(v - o.dist / METRES) <= 0.25 ? T('Those are the centimetres on the map. 1 cm on the map is 100 m in the village.', 'Itu sentimeter pada peta. 1 cm pada peta berarti 100 m di desa.')
          : Math.abs(v - o.dist / 10) <= 2 ? T('Those are the millimetres on the map. 1 cm on the map is 100 m in the village.', 'Itu milimeter pada peta. 1 cm pada peta berarti 100 m di desa.')
            : T('Lay the ruler on the map. How many centimetres is it from the middle of Adi’s square to the red pin? 1 cm is 100 m, and 1 mm is 10 m.', 'Letakkan penggaris di atas peta. Berapa sentimeter dari tengah petak Adi ke jarum pentul merah? 1 cm berarti 100 m, dan 1 mm berarti 10 m.');
      }
      if (right[key]) hint = '';
    }
    state.hint = hint;
    if (hint) state.say = '';
    nameDirs();
    tell();
  }
  /** Empties the boxes: all of them, or only the two that are read from the ring. */
  function forget(all) {
    for (const k of all ? ['dir', 'angle', 'dist'] : ['dir', 'angle']) { read[k] = ''; right[k] = null; cells[k].input.value = ''; }
    nameDirs();
    const off = arrived() || Boolean(state.step);
    for (const k of ['dir', 'angle', 'dist']) { cells[k].input.disabled = off; cells[k].input.style.opacity = off ? 0.5 : 1; }
    state.hint = '';
    tell();
  }

  // ---- What the page says
  /** What the red end of the needle points to in the land. */
  function pointsTo() {
    const i = eighth(pull(false).angle - north());
    return i % 2 ? [tr(AROUND[(i - 1) / 2].name), tr(AROUND[((i + 1) / 2) % 4].name)].join(' / ') : tr(AROUND[i / 2].name);
  }
  let told = '';
  function tell() {
    const fits = turn360(state.turn) === north(), f = pull(false), at = here(), off = Math.round(Math.abs(f.off));
    let text = state.hint || state.say;
    if (!text) text = fits ? T('The map fits the land. Its north arrow points to the real north.', 'Peta sudah cocok dengan keadaan sebenarnya. Panah utaranya menunjuk ke utara yang sebenarnya.') : T('Drag a corner of the map to turn it. Tap a place on the map to choose where Adi wants to go.', 'Seret salah satu sudut peta untuk memutarnya. Ketuk suatu tempat pada peta untuk menjadikannya tujuan Adi.');
    const parts = [`<span>${at ? T(`Adi is ${tr(PLACES[at].at)}`, `Adi ada ${tr(PLACES[at].at)}`) : T('Adi is on his way', 'Adi sedang di jalan')}</span>`, `<span>${T('Walked', 'Sudah berjalan')}: <b>${num(state.walked * METRES)} m</b></span>`, `<span>${T('Map fits the land', 'Peta cocok dengan keadaan sebenarnya')}: <b>${fits ? T('yes', 'ya') : T('no', 'belum')}</b></span>`];
    if (state.magnet && state.tool === 'compass') parts.push(`<span>${T('Magnet', 'Magnet')}: <b>${num(f.far, 1)} cm</b> ${T('from the compass', 'dari kompas')}</span>`, `<span>${T('Needle off by', 'Jarum menyimpang')}: <b>${off}°</b></span>`);
    const small = T('You see an invented village from above. The top of the picture is the side that Adi looks at. The map, the compass and the other things are drawn far too large, so that you can compare the map with the land. Really the map is as small as a hand. So the hill lies in the same direction from every place on it.', 'Kamu melihat sebuah desa rekaan dari atas. Bagian atas gambar adalah arah pandang Adi. Peta, kompas, dan benda lainnya digambar jauh lebih besar dari sebenarnya, supaya peta bisa dibandingkan dengan desanya. Sebenarnya peta itu sekecil telapak tangan. Jadi, dari setiap tempat di atas peta, bukit ada di arah yang sama.');
    const all = JSON.stringify([text, parts, right, read, state.to, state.tool, state.turn, state.adi]);
    if (all === told) return;
    told = all;
    if (message.textContent !== text) message.textContent = text;
    facts.innerHTML = parts.join('');
    note.textContent = small;
    heading.textContent = arrived() ? T('Choose a new place to go to.', 'Pilih tempat tujuan yang baru.') : T(`From Adi to ${tr(target().the)}, on the map:`, `Dari Adi ke ${tr(target().the)}, pada peta:`);
    const o = truth();
    for (const k of ['dir', 'angle', 'dist']) {
      const { mark, input } = cells[k], ok = right[k];
      mark.textContent = ok === null ? '' : ok ? `✓ ${T('right', 'benar')}${k === 'angle' ? `: ${Math.round(o.angle)}°` : ''}` : `✗ ${T('look again', 'lihat lagi')}`;
      mark.style.color = `color-mix(in srgb, var(${ok ? '--color-ok' : '--color-danger'}) 65%, var(--color-fg))`;
      input.setAttribute('aria-invalid', String(ok === false));
    }
    const tool = { compass: T(`On the map lies a compass. Its red needle points to: ${pointsTo()}.`, `Di atas peta ada kompas. Jarum merahnya menunjuk ke: ${pointsTo()}.`), ruler: T('On the map lies a ruler from Adi to the red pin.', 'Di atas peta ada penggaris dari Adi ke jarum pentul merah.'), none: '' }[state.tool];
    cv.canvas.setAttribute('aria-label', T(`A village from above with a hill, rice fields, the sea and a forest around it. On it lies a map of the village, turned by ${state.turn}°. ${fits ? 'The map fits the land.' : 'The map does not fit the land.'} ${tool}${state.magnet ? ' A magnet lies beside it.' : ''}`,
      `Sebuah desa dari atas, dikelilingi bukit, sawah, laut, dan hutan. Di atasnya ada peta desa itu, diputar ${state.turn}°. ${fits ? 'Peta cocok dengan keadaan sebenarnya.' : 'Peta belum cocok dengan keadaan sebenarnya.'} ${tool}${state.magnet ? ' Di sampingnya ada magnet.' : ''}`));
  }

  // ---- Touching the picture
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const u = unit(), near = (p, r) => Math.hypot(p.x - x, p.y - y) < r;
      if (state.magnet) { const m = magnetAt(); if (Math.abs(m.x - x) < Math.max(26, 1.1 * u) && Math.abs(m.y - y) < Math.max(20, 0.45 * u)) return 'magnet'; }
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) if (near(place({ x: sx * CORNER, y: sy * CORNER }), Math.max(22, 0.55 * u))) return 'turn';
      for (const [k, p] of Object.entries(PLACES)) if (k !== state.to && k !== here() && near(place(spot(p)), Math.max(20, 0.55 * u))) return `to ${k}`;
      return null;
    },
    onStart(id, x, y) {
      if (id === 'magnet') magnet.held = { x: magnet.x - (x - cv.width / 2) / unit(), y: magnet.y - (y - cv.height / 2) / unit() };
      else if (id === 'turn') turning = { at: Math.atan2(y - cv.height / 2, x - cv.width / 2), turn: state.turn };
      else setTo(id.slice(3));
    },
    onDrag(id, x, y) {
      if (id === 'magnet') { setMagnet(magnet.held.x + (x - cv.width / 2) / unit(), magnet.held.y + (y - cv.height / 2) / unit()); state.say = state.hint = ''; tell(); }
      if (id !== 'turn') return;
      const by = ((Math.atan2(y - cv.height / 2, x - cv.width / 2) - turning.at) * 180) / Math.PI, next = turn360(Math.round((turning.turn + by) / 5) * 5);
      if (next !== state.turn) { turnS.value = next; setTurn(next); }
    },
    onEnd() { turning = null; magnet.held = null; },
    handles: () => (state.magnet ? [{ id: 'magnet', ...magnetAt(), label: T('Magnet. Move it with the arrow keys', 'Magnet. Geser dengan tombol panah') }] : []),
    cursor: 'default',
    hoverCursor: 'grab',
    keyStep: 8,
  });

  // ---- Controls
  function setTurn(v) { state.turn = turn360(v); state.say = ''; if (state.magnet) setMagnet(magnet.x, magnet.y); forget(false); dirty = true; }
  function setTool(v) { state.tool = v; dirty = true; tell(); }
  function setMagnetOn(on) {
    state.magnet = on;
    if (on && state.tool !== 'compass') { state.tool = 'compass'; toolS.value = 'compass'; } // without a compass there is nothing to see
    if (on) { const c = place(spot(state.pos), state.turn), a = ((north() + 90) * Math.PI) / 180, u = unit(), cx = (c.x - cv.width / 2) / u, cy = (c.y - cv.height / 2) / u, s = Math.hypot(cx + Math.sin(a), cy - Math.cos(a)) < Math.hypot(cx, cy) ? 1 : -1; setMagnet(cx + s * Math.sin(a) * 3.4, cy - s * Math.cos(a) * 3.4); }
    state.say = state.hint = '';
    dirty = true; tell();
  }
  const degrees = (v) => `${v}°`;
  const turnS = slider({ label: { en: 'Turn the map', id: 'Putar peta' }, key: 'turn', min: 0, max: 355, step: 5, value: 0, format: degrees, onInput: setTurn });
  const adiS = slider({ label: { en: 'Turn Adi', id: 'Putar Adi' }, key: 'adi', min: 0, max: 345, step: 15, value: 0, format: degrees, onInput: (v) => { state.adi = v; state.say = ''; tell(); dirty = true; } });
  const places = Object.entries(PLACES).map(([value, p]) => ({ value, label: p.name }));
  const fromS = select({ label: { en: 'From', id: 'Dari' }, key: 'from', value: START.from, options: places, onChange: setFrom });
  const toS = select({ label: { en: 'To', id: 'Ke' }, key: 'to', value: START.to, options: places, onChange: (v) => setTo(v) });
  const pair = document.createElement('div');
  pair.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-3)';
  pair.append(fromS.el, toS.el);
  const toolS = select({
    label: { en: 'On the map', id: 'Di atas peta' }, key: 'tool', value: START.tool,
    options: [{ value: 'compass', label: { en: 'Compass', id: 'Kompas' } }, { value: 'ruler', label: { en: 'Ruler', id: 'Penggaris' } }, { value: 'none', label: { en: 'Only Adi', id: 'Hanya Adi' } }], onChange: setTool,
  });
  const magnetT = toggle({ label: { en: 'Magnet beside the compass', id: 'Magnet di samping kompas' }, key: 'magnet', onChange: setMagnetOn });
  const landT = toggle({ label: { en: 'Look through the map', id: 'Buat peta tembus pandang' }, key: 'land', onChange: (v) => { state.through = v; dirty = true; } });
  const stepsS = slider({ label: { en: 'Squares per press', id: 'Petak sekali tekan' }, key: 'steps', min: 1, max: 5, step: 1, value: 1, onInput: (v) => { state.steps = v; } });
  const tall = (b) => { b.el.style.minHeight = '44px'; return b; };
  const undoB = tall(button({ label: { en: 'Undo', id: 'Batalkan' }, onClick: undo }));
  const backB = tall(button({ label: { en: 'Back to the start', id: 'Kembali ke awal' }, onClick: () => stand(PLACES[state.from]) }));
  const again = tall(button({
    label: { en: 'Start again', id: 'Mulai lagi' }, primary: true,
    onClick: () => {
      Object.assign(state, START);
      turnS.value = START.turn; adiS.value = START.adi; fromS.value = START.from; toS.value = START.to; toolS.value = START.tool; stepsS.value = START.steps; magnetT.value = landT.value = false;
      stand(PLACES[START.from], START.from);
    },
  }));
  ctrlPanel.append(row(again), turnS.el, adiS.el, pair, toolS.el, magnetT.el, landT.el, stepsS.el, row(undoB, backB));

  walk.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--space-1) var(--space-2);padding:var(--space-2) var(--space-2)';
  const walkName = document.createElement('span');
  walkName.textContent = T('Adi walks:', 'Adi berjalan ke:');
  walkName.style.cssText = 'font-size:var(--type-sm);font-weight:600';
  const pad = document.createElement('div');
  pad.style.cssText = 'display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--space-2);flex:1 1 300px;max-width:420px';
  for (const [i, k] of ['N', 'E', 'S', 'W'].entries()) { const b = tall(button({ label: cap(tr(EIGHT[i * 2].name)), onClick: () => go(k) })); b.el.style.padding = '6px 4px'; b.el.style.justifyContent = 'center'; pad.append(b.el); }
  walk.append(walkName, pad);

  const lab = labPanel({
    title: { en: 'Lab: turn the map', id: 'Lab: memutar peta' },
    filename: 'compass-map-data.csv',
    sheetRows: 5,
    graph: false,
    predict: {
      en: 'Adi turns his map, with the compass on it, a quarter turn. The land stays where it is. What will the needle point to then? And will the direction from home to the mosque on the map get another name?',
      id: 'Adi memutar petanya seperempat putaran, dengan kompas di atasnya. Desanya tetap di tempatnya. Jarum kompas akan menunjuk ke mana? Lalu, apakah arah dari rumah ke masjid pada peta akan berganti nama?',
    },
    procedure: [
      { en: 'Press Start again. Adi is at home and the red pin is at the mosque.', id: 'Tekan Mulai lagi. Adi ada di rumah dan jarum pentul merah ada di masjid.' },
      { en: 'Under On the map, choose Ruler. Read the centimetres and millimetres from Adi to the red pin. 1 cm is 100 m, and 1 mm is 10 m. Write the distance in its box.', id: 'Pada Di atas peta, pilih Penggaris. Baca berapa sentimeter dan milimeter dari Adi ke jarum pentul merah. 1 cm berarti 100 m, dan 1 mm berarti 10 m. Tulis jaraknya di dalam kotak.' },
      { en: 'Choose Compass. See where the blue line crosses the ring. Fill in the direction and the angle. Record.', id: 'Pilih Kompas. Lihat di mana garis biru melewati cincin kompas. Isi arah dan sudutnya. Catat.' },
      { en: 'Turn the map to 90°. Look at the needle. Read direction and angle again and record. Do the same with the map at 180° and at 270°.', id: 'Putar peta ke 90°. Perhatikan jarumnya. Baca lagi arah dan sudutnya, lalu catat. Lakukan juga dengan peta pada 180° dan 270°.' },
      { en: 'Now leave the map as it is. Choose From: School and To: Lighthouse. Measure the distance, the direction and the angle, and record.', id: 'Sekarang biarkan petanya. Pilih Dari: Sekolah dan Ke: Mercusuar. Ukur jarak, arah, dan sudutnya, lalu catat.' },
    ],
    columns: [
      { key: 'turned', label: { en: 'Map', id: 'Peta' }, format: degrees },
      { key: 'needle', label: { en: 'Needle', id: 'Jarum' } },
      { key: 'direction', label: { en: 'Direction', id: 'Arah' } },
      { key: 'metres', label: { en: 'Metres', id: 'Meter' }, format: (v) => num(v) },
      { key: 'way', label: { en: 'From – to', id: 'Dari – ke' } },
    ],
    conclude: {
      en: 'What changed when you turned the map, and what stayed the same? Name the rows that show it. How do you turn centimetres on the map into metres in the village?',
      id: 'Apa yang berubah ketika peta diputar, dan apa yang tetap sama? Sebutkan baris yang menunjukkannya. Bagaimana kamu mengubah sentimeter pada peta menjadi meter di desa?',
    },
    source: () => {
      if (state.step || state.queue.length) throw new Error(T('Wait until Adi stands still.', 'Tunggu sampai Adi berhenti.'));
      if (arrived()) throw new Error(T('Adi is there already. Choose another place.', 'Adi sudah sampai. Pilih tempat lain.'));
      if (state.tool !== 'compass') throw new Error(T('Put the compass on the map first.', 'Letakkan dulu kompas di atas peta.'));
      if (read.dir === '') throw new Error(T('First choose the direction in the box.', 'Pilih dulu arahnya di dalam kotak.'));
      if (right.dir === false) throw new Error(T('Look at the direction again.', 'Lihat lagi arahnya.'));
      if (right.angle === false) throw new Error(T('Look at the angle again.', 'Lihat lagi sudutnya.'));
      if (right.dist === false) throw new Error(T('Measure the distance again.', 'Ukur lagi jaraknya.'));
      const at = here();
      return {
        turned: state.turn, needle: pointsTo(), way: `${at ? tr(PLACES[at].name) : 'Adi'} – ${tr(target().name)}`,
        direction: `${tr(EIGHT[Number(read.dir)].short)}${read.angle === '' ? '' : ` ${num(asNumber(read.angle))}°`}`,
        metres: read.dist === '' ? null : asNumber(read.dist, 'dist'),
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  function settle(dt) {
    const glide = still ? 1 : 1 - Math.exp(-dt * 13);
    let drift = 0; // the case drags the needle along a little while it turns
    for (const [k, goal] of [['turn', state.turn], ['north', north()]]) {
      const by = apart(goal, shown[k]);
      if (!by) continue;
      const step = Math.abs(by) < 0.15 ? by : by * glide;
      shown[k] = Math.abs(by) < 0.15 ? goal : turn360(shown[k] + step);
      if (k === 'turn') drift = step * 0.12;
      dirty = true;
    }
    const f = pull(true);
    if (still) { if (shown.needle !== f.angle) { shown.needle = f.angle; dirty = true; } return; }
    shown.needle = turn360(shown.needle + drift);
    let left = apart(shown.needle, f.angle);
    if (Math.abs(left) < 0.05 && Math.abs(shown.speed) < 0.5) { if (left) { shown.needle = f.angle; shown.speed = 0; dirty = true; } return; }
    const k = 60 * Math.min(4, Math.max(0.3, f.strength)), n = 6, h = dt / n; // swings and comes to rest, as in a case filled with oil
    for (let i = 0; i < n; i++) {
      left = apart(shown.needle, f.angle);
      shown.speed += (-k * ((Math.sin((left * Math.PI) / 180) * 180) / Math.PI + (Math.abs(left) > 179 ? 1 : 0)) - 6.5 * shown.speed) * h;
      shown.needle = turn360(shown.needle + shown.speed * h);
    }
    dirty = true;
  }
  let seen = -1;
  const animator = loop((dt) => {
    if (cv.resizes !== seen) { seen = cv.resizes; dirty = true; if (state.magnet) setMagnet(magnet.x, magnet.y); }
    advance(dt);
    settle(dt);
    if (!dirty || cv.width < 20) return;
    dirty = false;
    draw();
  });
  forget(true);
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
