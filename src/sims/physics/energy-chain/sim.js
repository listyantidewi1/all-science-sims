import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { PARTS, MOST, isSource, fits, places, complete, placeFor, run } from './model.js';
import partsUrl from './parts.webp'; // rendered with Blender for this sim

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#1f2937';

// Forms of energy: the short word on an arrow, the long one in a sentence, the word for what comes out at the end.
const FORM = {
  light: { color: '#facc15', dark: '#854d0e', short: { en: 'light', id: 'cahaya' }, long: { en: 'light', id: 'cahaya' } },
  electric: { color: '#3b82f6', dark: '#1d4ed8', short: { en: 'electric', id: 'listrik' }, long: { en: 'electric energy', id: 'energi listrik' } },
  water: { color: '#22b8a6', dark: '#0f5f56', short: { en: 'motion', id: 'gerak' }, long: { en: 'moving water', id: 'air yang mengalir deras' } },
  turning: { color: '#22b8a6', dark: '#0f5f56', short: { en: 'motion', id: 'gerak' }, long: { en: 'a turning wheel', id: 'roda yang berputar' } },
  food: { color: '#a3683a', dark: '#6b3f1d', short: { en: 'food', id: 'makanan' }, long: { en: 'energy stored in food', id: 'energi yang tersimpan dalam makanan' } },
  hot: { color: '#dc2626', dark: '#991b1b', short: { en: 'hot water', id: 'air panas' }, long: { en: 'hot water', id: 'air panas' } },
  sound: { color: '#a855f7', dark: '#6b21a8', short: { en: 'sound', id: 'bunyi' }, long: { en: 'sound', id: 'bunyi' } },
};
const HEAT = '#f97316', HEAT_DARK = '#9a3412';

// cell = place in parts.webp; foot = lower edge of the thing, as a share of its square; `says` = what happens in it
const PICS = {
  battery: { cell: 0, foot: 0.972, name: { en: 'battery', id: 'baterai' }, says: { en: 'Energy is stored in the battery. It comes out as electric energy.', id: 'Energi tersimpan di dalam baterai dan keluar sebagai energi listrik.' } },
  banana: { cell: 1, foot: 0.98, many: true, name: { en: 'bananas', id: 'pisang' }, says: { en: 'Energy is stored in food such as bananas.', id: 'Energi tersimpan dalam makanan seperti pisang.' } },
  lake: { cell: 2, foot: 0.925, name: { en: 'high lake', id: 'waduk' }, says: { en: 'The lake is high up. Its water rushes down through the pipe.', id: 'Waduk ini terletak di tempat tinggi. Airnya mengalir deras turun lewat pipa.' } },
  turbine: { cell: 3, foot: 0.948, name: { en: 'turbine', id: 'turbin' }, says: { en: 'Water rushes in and pushes the blades. The wheel turns.', id: 'Air mengalir deras dan mendorong bilah-bilah turbin. Rodanya berputar.' } },
  generator: { cell: 4, foot: 0.948, name: { en: 'generator', id: 'generator' }, says: { en: 'A magnet turns between coils of copper wire. Motion becomes electric energy.', id: 'Magnet berputar di antara kumparan kawat tembaga. Energi gerak menjadi energi listrik.' } },
  panel: { cell: 5, foot: 0.972, name: { en: 'solar panel', id: 'panel surya' }, says: { en: 'Light falls on the panel. A part of it becomes electric energy.', id: 'Cahaya jatuh pada panel. Sebagian menjadi energi listrik.' } },
  plant: { cell: 6, foot: 0.985, name: { en: 'rice plant', id: 'tanaman padi' }, says: { en: 'The leaves catch light. The plant stores a part of its energy in the rice grains.', id: 'Daun menangkap cahaya. Tanaman menyimpan sebagian energinya di dalam bulir padi.' } },
  bulb: { cell: 7, foot: 0.976, name: { en: 'old bulb', id: 'lampu pijar' }, says: { en: 'Electric energy makes a thin wire in the glass so hot that it glows.', id: 'Energi listrik membuat kawat tipis di dalam kaca sangat panas sampai berpijar.' } },
  led: { cell: 8, foot: 0.976, name: { en: 'LED lamp', id: 'lampu LED' }, says: { en: 'Tiny parts inside the lamp turn electric energy into light.', id: 'Komponen kecil di dalam lampu mengubah energi listrik menjadi cahaya.' } },
  kettle: { cell: 9, foot: 0.985, name: { en: 'kettle', id: 'teko listrik' }, says: { en: 'Electric energy heats the water in the kettle.', id: 'Energi listrik memanaskan air di dalam teko.' } },
  radio: { cell: 10, foot: 0.957, name: { en: 'radio', id: 'radio' }, says: { en: 'Electric energy makes the loudspeaker shake. We hear sound.', id: 'Energi listrik membuat pengeras suara bergetar. Kita mendengar bunyi.' } },
  child: { cell: 11, foot: 0.963, name: { en: 'child on a bike', id: 'anak bersepeda' }, says: { en: 'The child uses energy from food to turn the wheels.', id: 'Anak itu memakai energi dari makanan untuk memutar roda.' } },
  sun: { foot: 1, name: { en: 'Sun', id: 'Matahari' }, says: { en: 'The Sun sends out light.', id: 'Matahari memancarkan cahaya.' } },
};
const CELL = 300, ROTOR = { turbine: { cell: 15, half: 0.3455 }, generator: { cell: 16, half: 0.2364 } }, AXLE_Y = 0.4818;
const SHELF = ['kettle', 'sun', 'generator', 'led', 'banana', 'turbine', 'radio', 'plant', 'battery', 'child', 'bulb', 'panel', 'lake']; // mixed on purpose
const START = ['battery', 'bulb'];
const GOALS = { torch: START, kettle: ['kettle'], radio: ['radio'], plant: ['child'], bike: ['child', 'led'], own: [] };

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const nameOf = (id) => tr(PICS[id].name);
const The = (id) => T(id === 'child' ? 'The child on the bike' : `The ${nameOf(id)}`, id === 'sun' ? 'Matahari' : cap(nameOf(id)));
const the = (id) => (getLocale() === 'id' ? nameOf(id) : The(id)[0].toLowerCase() + The(id).slice(1));
const gives = (id) => T(`${The(id)} ${PICS[id].many ? 'give' : 'gives'} ${FORM[PARTS[id].gives].long.en}.`, `${The(id)} memberi ${FORM[PARTS[id].gives].long.id}.`);
const needs = (id) => T(`${The(id)} needs ${FORM[PARTS[id].takes].long.en}.`, `${The(id)} memerlukan ${FORM[PARTS[id].takes].long.id}.`);

export function mount(rootEl) {
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div');
  picture.style.position = 'relative';
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  let chain = [...START], sent = 100, chosen = -1, hint = null, dirty = true;
  let phase = 'ready', time = 0, paused = false;      // ready → running → done
  let flow = null;                                    // the units on their way, see plan()
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let sheet = null;
  const img = new Image();
  img.onload = () => { sheet = img; dirty = true; thumbs(); };
  img.src = partsUrl; // until it is there, and if it fails, plain shapes with their names are drawn

  // ---- Where everything is
  function layout(W, shown = places(chain), end = shown.length > 0 && shown.at(-1) !== '?') {
    const m = shown.length, cells = [];
    const g = m <= 3 ? 104 : m === 4 ? 82 : m === 5 ? 66 : 56, out = end ? g + 92 : 0;
    const s = Math.min(164, (W - 30 - out - (m - 1) * g) / m);
    if (W >= 600 && s >= 60) {
      const base = 318 - (164 - s) * 0.3, x0 = (W - m * s - (m - 1) * g - out) / 2;
      for (let i = 0; i < m; i++) cells.push({ x: x0 + s / 2 + i * (s + g), base, row: 0 });
      const at = (i) => ({ x0: cells[i].x + s / 2 + 3, x1: cells[i].x + s / 2 + g - 5, y0: base - s * 0.44, y1: base - s * 0.44 });
      return { W, H: 366, m, s, g, narrow: false, cells, rows: [{ top: 0, base }], outX: x0 + m * s + (m - 1) * g + g, outBase: base, pitch: 9, arrow: at };
    }
    // a phone, or a long chain on a tablet: three in a row, the second row runs back
    return snake(W, m, end);
  }
  function snake(W, m, end) {
    const cells = [], big = W >= 600, p = W / 3, s = Math.min(big ? 84 : 76, p - 44), rows = Math.ceil((m + (end ? 1 : 0)) / 3) || 1, RH = rows === 1 ? 344 : big ? 182 : 172, foot = RH - 26; // one row is as high as two, so that the page does not jump
    const place = (i) => { const r = Math.floor(i / 3), c = i % 3; return { x: p * ((r % 2 ? 2 - c : c) + 0.5), base: r * RH + foot, row: r }; };
    for (let i = 0; i < m; i++) cells.push(place(i));
    const o = place(m), pitch = 7.2;
    const at = (i) => {
      const a = cells[i], b = i + 1 < m ? cells[i + 1] : o;
      if (a.row !== b.row) return { x0: a.x, x1: b.x, y0: a.base + 24, y1: b.base - s - 4, down: true, side: a.x > W / 2 ? -1 : 1 };
      const d = Math.sign(b.x - a.x), y = a.base - s * 0.42;
      return { x0: a.x + d * (s / 2 + 2), x1: b.x - d * (s / 2 + 4), y0: y, y1: y, left: d < 0 };
    };
    return { W, H: rows * RH + 2, m, s, g: p - s, narrow: true, cells, rows: Array.from({ length: rows }, (_, r) => ({ top: r * RH, base: r * RH + foot })), outX: o.x - 4.5 * pitch, outBase: o.base, pitch, arrow: at };
  }
  const cv = createCanvas(picture, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  let view = layout(600), seen = -1;
  function resize() {                                 // on a phone a chain of six needs a third row
    const H = layout(picture.clientWidth || 600).H;
    picture.style.height = `${H}px`;                  // createCanvas follows the size of its parent
    const phone = picture.clientWidth < 600;          // room for the longest texts, so that the buttons do not jump
    say.style.minHeight = phone ? '4.4em' : '2.9em'; words.style.minHeight = phone ? '3.1em' : '';
  }

  // ---- The run: 100 dots, each a hundredth of what was sent. At every part a dot goes on, or turns into heat, or splits.
  const RELEASE = 2.6, LEG = 1.0, INSIDE = 0.35, RISE = 1.5;
  const order = Array.from({ length: 100 }, (_, j) => (j * 37) % 100);      // dot j leaves as number order[j]
  function plan() {
    const nodes = run(chain, sent);
    // what is left after each part, in dots; whole units as on the screen, but never nothing when a little is left
    const left = nodes.map((n) => (n.units || n.exact) / sent * 100);
    const have = (j, k) => Math.min(1, Math.max(0, left[k] - j));
    flow = { nodes, have, end: RELEASE + (nodes.length - 1) * (LEG + INSIDE) + Math.max(RISE, LEG) + 0.1 };
  }
  const start = (j) => (order[j] / 100) * RELEASE;
  const leaves = (j, k) => start(j) + k * (LEG + INSIDE);                   // when dot j leaves part k
  /** How much has left part k so far, as a share of all that will leave it. */
  function gone(k, late = 0) {
    let all = 0, now = 0;
    for (let j = 0; j < 100; j++) { const a = flow.have(j, k); if (!a) break; all += a; if (time >= leaves(j, k) + late) now += a; }
    return all ? now / all : 0;
  }
  const last = () => flow.nodes.length - 1;
  /** Whole units of heat that have left part k so far. */
  function heatOf(k) {
    let all = 0, now = 0;
    for (let j = 0; j < 100; j++) { const h = flow.have(j, k - 1) - flow.have(j, k); if (h > 0) { all += h; if (time >= leaves(j, k)) now += h; } }
    return all ? Math.round(flow.nodes[k].spread * (now / all)) : 0;
  }
  function tally() {                                  // whole units that add up to what was sent
    if (phase === 'ready') return null;
    const n = flow.nodes, useful = Math.round(n.at(-1).units * gone(last(), LEG));
    let spread = 0;
    for (let k = 1; k < n.length; k++) spread += heatOf(k);
    if (phase === 'running' && !n.at(-1).units) spread = Math.min(spread, sent - 1); // less than one unit goes to the end: until it is there, one unit is on the way
    return { useful, spread, way: phase === 'done' ? 0 : Math.max(0, sent - useful - spread) };
  }
  /** 0..1: how busy part k is just now. */
  function busy(k) {
    if (phase !== 'running') return 0;
    const from = k ? leaves(0, k) - INSIDE : 0, to = RELEASE + k * (LEG + INSIDE);
    return Math.max(0, Math.min(1, (time - from) / 0.3, (to - time) / 0.4));
  }

  function send() {
    if (!complete(chain)) { hint = whatIsMissing(); refresh(); return; }
    plan(); chosen = -1; hint = null; paused = false;
    phase = still ? 'done' : 'running'; time = still ? flow.end : 0;
    refresh();
  }
  function stop() { phase = 'ready'; flow = null; time = 0; paused = false; }

  // ---- Building
  function whatIsMissing() {
    const shown = places(chain), i = shown.indexOf('?');
    if (!chain.length) return T('The chain is empty. Tap a part.', 'Rantainya masih kosong. Ketuk sebuah bagian.');
    const a = shown[i - 1], b = shown[i + 1];
    if (!a) return `${needs(b)} ${T('What can give it that? Tap a part.', 'Apa yang bisa memberikannya? Ketuk sebuah bagian.')}`;
    if (b) return `${gives(a)} ${needs(b)} ${T('What belongs between them?', 'Apa yang cocok di antara keduanya?')}`;
    return `${gives(a)} ${T('Which part can use that?', 'Bagian mana yang bisa memakainya?')}`;
  }
  function changed(text = null) {
    stop(); hint = text; chosen = -1; resize();
    const goal = GOALS[goalS.value];                  // the menu says what works at the end; when that changes, it is an own chain
    if (goal && !goal.every((id) => chain.includes(id)) && chain.length) goalS.value = 'own';
    refresh();
  }
  function tapPart(id) {
    if (chosen >= 0) {                                // swap
      const i = chosen, a = chain[i - 1], b = chain[i + 1], old = chain[i];
      const wasLinked = { a: i > 0 && fits(a, old), b: b && fits(old, b) };
      if (id === old) { chosen = -1; hint = null; refresh(); return; }
      if (i > 0 && isSource(id)) return refuse(T(`${The(id)} can only be the start of a chain.`, `${The(id)} hanya bisa menjadi awal rantai.`));
      if (wasLinked.a && !fits(a, id)) return refuse(`${gives(a)} ${needs(id)}`);
      if (wasLinked.b && !fits(id, b)) return refuse(`${gives(id)} ${needs(b)}`);
      chain[i] = id;
      return changed(`${tr(PICS[id].says)}${rest()}`);
    }
    const i = placeFor(chain, id);
    if (i < 0) return refuse(whyNot(id));
    const next = [...chain.slice(0, i), id, ...chain.slice(i)];
    if (places(next).length > MOST) return refuse(T('There is no room for more parts. Tap a part in the picture to take it out.', 'Tidak ada tempat lagi. Ketuk sebuah bagian di gambar untuk mengeluarkannya.'));
    chain = next;
    changed(`${tr(PICS[id].says)}${rest()}`);
  }
  const rest = () => (complete(chain) ? T(' The chain is complete.', ' Rantainya sudah lengkap.') : ` ${whatIsMissing()}`);
  function whyNot(id) {
    const shown = places(chain), at = shown.indexOf('?'), a = at < 0 ? chain.at(-1) : shown[at - 1], b = at < 0 ? null : shown[at + 1];
    const swap = chain.length > 1 && !isSource(id) && fits(chain.at(-2), id) ? T(` To swap: first tap ${the(chain.at(-1))} in the picture, then ${the(id)}.`, ` Untuk menukar: ketuk dulu ${the(chain.at(-1))} di gambar, lalu ${the(id)}.`) : '';
    if (isSource(id)) return chain.some(isSource) ? T(`${The(id)} can only be the start of a chain. This chain already starts with ${the(chain[0])}. To swap, first tap ${the(chain[0])} in the picture.`, `${The(id)} hanya bisa menjadi awal rantai. Rantai ini sudah dimulai dengan ${the(chain[0])}. Untuk menukar, ketuk dulu ${the(chain[0])} di gambar.`) : `${gives(id)} ${needs(b)}`;
    if (!a) return `${needs(b)} ${gives(id)}`;
    return `${needs(id)} ${gives(a)}${b ? ` ${needs(b)}` : ''}${swap}`;
  }
  let shakeAt = -9, clock = 0;
  function refuse(text) { hint = T(`That does not fit. ${text}`, `Itu tidak cocok. ${text}`); shakeAt = clock; refresh(); }
  function choose(i) {
    chosen = chosen === i ? -1 : i;
    hint = chosen < 0 ? null : T(`You chose ${the(chain[i])}. Tap a part below to swap it, or press “Take out”.`, `Kamu memilih ${the(chain[i])}. Ketuk bagian lain di bawah untuk menukarnya, atau tekan “Keluarkan”.`);
    if (phase !== 'running') refresh(); else tell();
  }
  function takeOut() {
    if (chosen < 0) return;
    const id = chain[chosen]; chain.splice(chosen, 1);
    changed(T(`${The(id)} ${PICS[id].many ? 'are' : 'is'} back on the shelf. `, `${The(id)} kembali ke rak. `) + (complete(chain) ? '' : whatIsMissing()));
    sendB.focus({ preventScroll: true });
  }

  // ---- The picture
  const cell = (ctx, i, x, y, w) => ctx.drawImage(sheet, (i % 6) * CELL, Math.floor(i / 6) * CELL, CELL, CELL, x, y, w, w);
  /** One part in a square of side s; (x, base) is the middle of its foot. `on` 0..1 = at work, `power` = brightness, `t` = seconds. */
  function drawPart(ctx, id, x, base, s, on = 0, power = 0, t = 0) {
    const p = PICS[id], left = x - s / 2, top = base - p.foot * s;
    if (id === 'sun') {
      const cy = base - s * 0.52, r = s * 0.3, halo = ctx.createRadialGradient(x, cy, r * 0.8, x, cy, s * 0.52);
      halo.addColorStop(0, 'rgba(255,214,90,0.95)'); halo.addColorStop(0.35, 'rgba(255,205,80,0.45)'); halo.addColorStop(1, 'rgba(255,205,80,0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, cy, s * 0.52, 0, 7); ctx.fill();
      const ball = ctx.createRadialGradient(x, cy, 0, x, cy, r); ball.addColorStop(0, '#fffdf0'); ball.addColorStop(0.6, '#ffeb8a'); ball.addColorStop(0.9, '#ffc637'); ball.addColorStop(1, '#f79d16');
      ctx.fillStyle = ball; ctx.beginPath(); ctx.arc(x, cy, r, 0, 7); ctx.fill();
      return;
    }
    const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); shade.addColorStop(0, 'rgba(40,28,10,0.45)'); shade.addColorStop(1, 'rgba(40,28,10,0)');
    ctx.save(); ctx.translate(x, base); ctx.scale(s * 0.44, s * 0.05); ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill(); ctx.restore();
    const lampY = top + s * (id === 'led' ? 0.33 : 0.36);
    if (on && FORM[PARTS[id].gives] === FORM.light && power) glow(ctx, x, lampY, s * (0.75 + power), 0.75 * on * power);
    if (!sheet) {                                     // plain shapes with a name
      ctx.fillStyle = FORM[PARTS[id].gives].color; ctx.beginPath(); ctx.roundRect(left + s * 0.15, top + s * 0.2, s * 0.7, s * 0.76, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (id === 'child') {
      const f = s / 1.56, wy = top + (1.5 - 0.264) * f, turn = on ? t * 6 : 0.3;
      ctx.strokeStyle = 'rgba(70,74,82,0.8)'; ctx.lineWidth = Math.max(0.6, s * 0.005);
      for (const wx of [-0.46, 0.47]) for (let i = 0; i < 9; i++) { const a = turn + (i * Math.PI) / 9, c = Math.cos(a) * 0.205 * f, n = Math.sin(a) * 0.205 * f, X = left + (wx + 0.775) * f; ctx.beginPath(); ctx.moveTo(X - c, wy - n); ctx.lineTo(X + c, wy + n); ctx.stroke(); }
      cell(ctx, 11 + (on ? Math.floor(t * 7) % 4 : 0), left, top, s);
    } else {
      cell(ctx, p.cell, left, top, s);
      const w = ROTOR[id];
      if (w) { ctx.save(); ctx.translate(x, top + AXLE_Y * s); ctx.rotate(on ? -t * 7 : id === 'generator' ? -0.5 : 0); cell(ctx, w.cell, -w.half * s, -w.half * s, 2 * w.half * s); ctx.restore(); }
    }
    if (!on) return;
    if (id === 'bulb' && power) { glow(ctx, x, lampY, s * 0.2, on, '255,190,90'); ctx.strokeStyle = `rgba(255,236,170,${on})`; ctx.lineWidth = Math.max(1.5, s * 0.02); ctx.beginPath(); ctx.moveTo(x - s * 0.1, lampY + 1); ctx.quadraticCurveTo(x, lampY - s * 0.05, x + s * 0.1, lampY + 1); ctx.stroke(); }
    if (id === 'led' && power) { ctx.save(); ctx.globalAlpha = 0.85 * on * Math.min(1, power + 0.2); const g = ctx.createRadialGradient(x, lampY, 0, x, lampY, s * 0.27); g.addColorStop(0, '#ffffff'); g.addColorStop(0.75, 'rgba(255,253,225,0.95)'); g.addColorStop(1, 'rgba(255,250,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, lampY, s * 0.27, 0, 7); ctx.fill(); ctx.restore(); }
    if (id === 'kettle') for (let i = 0; i < 6; i++) { const u = (t * 0.6 + i / 6) % 1, sx = x + s * (0.36 + 0.05 * Math.sin(i * 2 + t * 2)) + u * s * 0.06, sy = top + s * 0.3 - u * s * 0.42, r = s * (0.035 + 0.08 * u), g = ctx.createRadialGradient(sx, sy, 0, sx, sy, r); g.addColorStop(0, `rgba(255,255,255,${0.8 * on * (1 - u)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill(); }
    if (id === 'radio') { ctx.lineWidth = Math.max(1.5, s * 0.014); for (let i = 0; i < 3; i++) { const u = (t * 1.3 + i / 3) % 1; ctx.strokeStyle = `rgba(126,34,206,${0.7 * on * (1 - u)})`; ctx.beginPath(); ctx.arc(x - s * 0.17, top + s * 0.67, s * (0.18 + 0.24 * u), 0, 7); ctx.stroke(); } }
  }
  function glow(ctx, x, y, r, a, rgb = '255,232,130') {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${Math.min(1, a)})`); g.addColorStop(0.45, `rgba(${rgb},${Math.min(1, a) * 0.5})`); g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  function write(ctx, text, x, y, px, { bold = true, color = INK, align = 'center', halo = true } = {}) {
    ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align;
    if (halo) { ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(238,244,247,0.92)'; ctx.strokeText(text, x, y); }
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  }
  const less = () => T('less than 1', 'kurang dari 1');
  /** What stays behind when less than one of n units goes on. */
  const nearly = (n) => (n > 1 ? T(`more than ${num(n - 1)}`, `lebih dari ${num(n - 1)}`) : less());
  /** Number of units that have passed, as text. */
  const count = (n, share) => (share >= 0.999 && !n.units && n.exact ? (view.narrow ? '< 1' : less()) : num(Math.round(n.units * share)));

  /** The badge with the heat of part k: where it stands (its lower left text point) and the box it covers. */
  function badge(k) {
    const { cells, narrow, s, W } = view, c = cells[k], down = view.arrow(k - 1).down, side = c.x > W / 2 ? -1 : 1;
    return { x: down ? c.x + side * 34 : c.x, y: c.base - s * (narrow ? 1.02 : 0.96) - (narrow ? 2 : 12), size: narrow ? 11 : 13.5, align: down ? (side > 0 ? 'left' : 'right') : 'center' };
  }
  // Where the heat dots end up: scattered in the air, not on each other, not behind a badge or on an arrow, so that they can be counted.
  let places100 = [], placedFor = '';
  function airPlaces(ctx) {
    const key = `${view.W}|${chain.join()}|${sent}`;
    if (key === placedFor) return;
    placedFor = key; places100 = [];
    const { cells, narrow, s, g, W } = view, r = narrow ? 3 : 3.8, taken = [], blocks = [];
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let k = 1; k < cells.length; k++) {
      const b = badge(k), w = 5 + (ctx.font = `700 ${b.size}px ${FONT}`, ctx.measureText(`> ${num(sent)} ${T('heat', 'panas')}`).width) + 5, l = b.align === 'left' ? b.x : b.align === 'right' ? b.x - w : b.x - w / 2;
      blocks.push([l, b.y - b.size - 4, l + w, b.y + 4]);
      const a = view.arrow(k - 1);
      if (a.down) blocks.push([a.x0 - 11, a.y0 - 8, a.x0 + 11, a.y1 + 2], a.side > 0 ? [a.x0, a.y0 - 8, a.x0 + 70, a.y0 + 32] : [a.x0 - 70, a.y0 - 8, a.x0, a.y0 + 32]);
    }
    for (let k = 1; k < cells.length; k++) {
      const c = cells[k], row = view.rows[c.row], mine = [], down = view.arrow(k - 1).down;
      for (let j = 0; j < 100; j++) if (flow.have(j, k - 1) - flow.have(j, k) > 0.001) mine.push(j);
      const half = Math.min((s + g) * (narrow ? 0.45 : 0.56) * (down ? 2 : 1 + 0.5 * Math.max(0, mine.length - 50) / 50), 190), lo = Math.max(r + 3, c.x - half), hi = Math.min(W - r - 3, c.x + half), top = row.top + (narrow ? 8 : 12), bottom = c.base - s * (narrow ? 1 : 0.98) - (narrow ? 6 : 14);
      const at = {};
      for (const j of mine) {
        let best = null, far = -1;
        for (let n = 0; n < 60; n++) {
          const x = lo + rnd() * (hi - lo), y = top + rnd() * (bottom - top);
          if (blocks.some(([x0, y0, x1, y1]) => x > x0 - r - 1 && x < x1 + r + 1 && y > y0 - r - 1 && y < y1 + r + 1)) continue;
          const d = taken.reduce((m, q) => Math.min(m, (q.x - x) ** 2 + (q.y - y) ** 2), 1e9);
          if (d > far) { far = d; best = { x, y }; }
        }
        best ??= { x: c.x, y: top }; taken.push(best); at[j] = best;
      }
      places100[k] = at;
    }
  }
  const outPlace = (n) => ({ x: view.outX + (n % 10) * view.pitch + view.pitch / 2, y: view.outBase - view.pitch / 2 - 1 - Math.floor(n / 10) * view.pitch });
  const ease = (u) => 1 - (1 - u) ** 2;

  function draw() {
    const ctx = cv.ctx, shown = places(chain);
    view = layout(cv.width, shown);
    const { W, H, s, m, cells, narrow } = view, idx = [], end = shown.length && shown.at(-1) !== '?';
    { let k = -1; shown.forEach((id) => { idx.push(id === '?' ? -1 : ++k); }); }
    const wall = ctx.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, '#c6d8e4'); wall.addColorStop(1, '#e6edf0');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
    const now = tally();
    if (now?.spread) { ctx.fillStyle = `rgba(249,140,60,${0.2 * (now.spread / sent)})`; ctx.fillRect(0, 0, W, H); }
    const px = W < 600 ? 11 : 13;
    for (const r of view.rows) {                      // the shelf
      const y = r.base, wood = ctx.createLinearGradient(0, y - 3, 0, y + 9); wood.addColorStop(0, '#dcb888'); wood.addColorStop(0.35, '#c79a63'); wood.addColorStop(1, '#94683a');
      ctx.fillStyle = 'rgba(30,30,30,0.12)'; ctx.fillRect(0, y + 8, W, 4); ctx.fillStyle = wood; ctx.fillRect(0, y - 3, W, 11);
    }
    // the parts
    shown.forEach((id, i) => {
      const c = cells[i], k = idx[i];
      if (id === '?') {
        ctx.setLineDash([6, 5]); ctx.lineWidth = 2; ctx.strokeStyle = '#475569'; ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.roundRect(c.x - s * 0.4, c.base - s * 0.86, s * 0.8, s * 0.82, 10); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
        write(ctx, '?', c.x, c.base - s * 0.45 + s * 0.13, Math.round(s * 0.4), { color: '#475569', halo: false });
        return;
      }
      if (k === chosen) { ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(c.x - s * 0.54, c.base - s * 1.04, s * 1.08, s * 1.06, 10); ctx.fill(); ctx.stroke(); }
      const on = flow ? busy(k) : 0, n = flow?.nodes[k], u = n ? n.units || n.exact : 0;
      const shake = clock - shakeAt < 0.4 && k === chain.length - 1 && !still ? Math.sin((clock - shakeAt) * 40) * 4 : 0;
      drawPart(ctx, id, c.x + shake, c.base, s, on, u ? Math.min(1, Math.max(0.12, 0.25 + 0.27 * Math.log10(u))) : 0, time);
      write(ctx, nameOf(id), c.x, c.base + (narrow ? 21 : 26), px, { halo: false });
    });
    // the arrows with the form of energy
    const mark = [];
    for (let i = 0; i < (end ? m : m - 1); i++) {
      const id = shown[i], a = view.arrow(i), k = idx[i], next = shown[i + 1];
      if (id === '?' || next === '?') { const y = a.y0; ctx.fillStyle = '#64748b'; for (const q of [0.3, 0.5, 0.7]) { ctx.beginPath(); ctx.arc(a.x0 + (a.x1 - a.x0) * q, y + (a.y1 - y) * q, 2.5, 0, 7); ctx.fill(); } continue; }
      const f = FORM[PARTS[id].gives]; tip(ctx, a, f.color, f.dark);
      const n = flow?.nodes[k], g = n ? gone(k) : 0, value = n && g > 0 ? count(n, g) : '';
      const word = tr(f.short);
      if (a.down) { mark.push([value, a.x0 + a.side * 12, a.y0 + 13, narrow ? 13 : 15, f.dark, a.side > 0 ? 'left' : 'right'], [word, a.x0 + a.side * 12, a.y0 + 27, 11, f.dark, a.side > 0 ? 'left' : 'right']); }
      else { const x = (a.x0 + a.x1) / 2 - (a.left ? -2 : 2), long = value.length > 6; mark.push([value, x, a.y0 - 9, long ? 11 : narrow ? 13 : 16, f.dark, 'center'], [word, x, a.y0 + (narrow ? 17 : 21), narrow ? 10.5 : 12.5, f.dark, 'center']); }
    }
    if (end) {                                        // what comes out at the end stands on the shelf
      const f = FORM[PARTS[shown.at(-1)].gives]; write(ctx, tr(f.short), view.outX + 5 * view.pitch, view.outBase + (narrow ? 21 : 26), px, { color: INK, halo: false });
    }
    if (flow) dots(ctx, end);
    if (flow) for (let k = 1; k < flow.nodes.length; k++) { // heat that has left each part
      const h = heatOf(k), n = flow.nodes[k]; if (!h) continue;
      const b = badge(k);
      pill(ctx, `${!n.units && h >= n.into ? (n.into > 1 ? `> ${num(n.into - 1)}` : '< 1') : num(h)} ${T('heat', 'panas')}`, b.x, b.y, b.size, b.align);
    }
    for (const [text, x, y, size, color, align] of mark) if (text) write(ctx, text, x, y, size, { color, align });
    if (!narrow) write(ctx, T('air', 'udara'), 12, 20, 12, { bold: false, align: 'left', color: '#475569', halo: false });
    stations(shown, idx);
  }
  function tip(ctx, a, color, dark) {
    const d = Math.atan2(a.y1 - a.y0, a.x1 - a.x0);
    ctx.lineCap = 'round';
    for (const [w, c] of [[7, dark], [5, color]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a.x0 + 3 * Math.cos(d), a.y0 + 3 * Math.sin(d)); ctx.lineTo(a.x1 - 8 * Math.cos(d), a.y1 - 8 * Math.sin(d)); ctx.stroke(); }
    ctx.save(); ctx.translate(a.x1, a.y1); ctx.rotate(d); ctx.fillStyle = color; ctx.strokeStyle = dark; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-11, -8); ctx.lineTo(-11, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function pill(ctx, text, x, y, size, align) {
    ctx.font = `700 ${size}px ${FONT}`; const w = ctx.measureText(text).width + 10, l = Math.min(view.W - w - 2, Math.max(2, align === 'left' ? x : align === 'right' ? x - w : x - w / 2));
    ctx.fillStyle = 'rgba(255,247,237,0.94)'; ctx.strokeStyle = HEAT_DARK; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(l, y - size - 4, w, size + 8, 6); ctx.fill(); ctx.stroke();
    write(ctx, text, l + 5, y, size, { color: HEAT_DARK, align: 'left', halo: false });
  }
  function dots(ctx, end) {
    airPlaces(ctx);
    const { nodes, have } = flow, n = nodes.length, R = view.narrow ? 3 : 3.8, heat = [], good = [];
    let slot = 0;
    for (let j = 0; j < 100; j++) {
      for (let k = 0; k < n; k++) {
        const a = have(j, k), out = leaves(j, k);
        if (k > 0) {
          const h = have(j, k - 1) - a;
          if (h > 0.001 && time > out) {
            const u = ease(Math.min(1, (time - out) / RISE)), to = places100[k][j], c = view.cells[k], x0 = c.x, y0 = c.base - view.s * 0.6;
            heat.push([x0 + (to.x - x0) * u, y0 + (to.y - y0) * u, R * Math.sqrt(h)]);
          }
        }
        if (a <= 0.0001) break;
        if (time <= out) break;
        const u = (time - out) / LEG, isLast = k === n - 1;
        if (isLast) {
          const to = outPlace(slot++), ar = view.arrow(k), q = Math.min(1, u);
          const p = q < 0.6 ? { x: ar.x0 + (ar.x1 - ar.x0) * (q / 0.6), y: ar.y0 + (ar.y1 - ar.y0) * (q / 0.6) } : { x: ar.x1 + (to.x - ar.x1) * ((q - 0.6) / 0.4), y: ar.y1 + (to.y - ar.y1) * ((q - 0.6) / 0.4) };
          if (end) good.push([p.x, p.y, Math.max(1.4, R * Math.sqrt(a)), k]);
        } else if (u < 1) {
          const ar = view.arrow(k), wob = Math.sin(j * 2.4) * 5, dx = ar.x1 - ar.x0, dy = ar.y1 - ar.y0, L = Math.hypot(dx, dy) || 1;
          good.push([ar.x0 + dx * u - (dy / L) * wob, ar.y0 + dy * u + (dx / L) * wob, Math.max(1.4, R * Math.sqrt(a)), k]);
        }
      }
    }
    const circles = (list, fill, line) => { ctx.fillStyle = fill; ctx.strokeStyle = line; ctx.lineWidth = 0.8; for (const [x, y, r] of list) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); } };
    circles(heat, HEAT, 'rgba(124,45,18,0.7)');
    for (let k = 0; k < n; k++) { const f = FORM[PARTS[nodes[k].id].gives]; circles(good.filter((g) => g[3] === k), f.color, f.dark); }
  }

  // ---- A button over every part of the chain: tap, click or keyboard
  const layer = document.createElement('div');
  picture.appendChild(layer);
  function stations(shown, idx) {
    const key = `${chain.join()}|${view.W}|${chosen}|${phase}`;
    if (key === seen) return;
    seen = key;
    while (layer.children.length < chain.length) {
      const b = document.createElement('button'), i = layer.children.length;
      b.type = 'button'; b.style.cssText = 'position:absolute;background:transparent;border:0;border-radius:10px;cursor:pointer;padding:0';
      b.addEventListener('click', () => choose(i));
      layer.appendChild(b);
    }
    while (layer.children.length > chain.length) layer.lastChild.remove();
    shown.forEach((id, i) => {
      if (id === '?') return;
      const b = layer.children[idx[i]], c = view.cells[i], n = phase === 'done' ? flow.nodes[idx[i]] : null;
      Object.assign(b.style, { left: `${c.x - view.s * 0.54}px`, top: `${c.base - view.s * 1.04}px`, width: `${view.s * 1.08}px`, height: `${view.s * 1.04 + 26}px` });
      b.setAttribute('aria-pressed', String(idx[i] === chosen));
      b.setAttribute('aria-label', `${nameOf(id)}, ${T(`part ${idx[i] + 1} of ${chain.length}`, `bagian ${idx[i] + 1} dari ${chain.length}`)}. ${n && idx[i] ? T(`${num(n.into)} in, ${n.units ? num(n.units) : less()} on, ${n.units ? num(n.spread) : nearly(n.into)} spread as heat. `, `masuk ${num(n.into)}, terus ${n.units ? num(n.units) : less()}, menyebar jadi panas ${n.units ? num(n.spread) : nearly(n.into)}. `) : ''}${T('Press to choose', 'Tekan untuk memilih')}`);
    });
  }

  // ---- What stands under the picture
  const bar = document.createElement('div'), say = document.createElement('div'), shelf = document.createElement('div'), note = document.createElement('div');
  say.setAttribute('aria-live', 'polite'); say.style.cssText = 'font-weight:600;min-height:2.9em';
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  const NOTE = T('One unit is a small portion of energy. One dot is a hundredth of what you sent, and a smaller dot is less. The numbers are typical, rounded values. The things are models and not drawn to the same scale.',
    'Satu satuan adalah satu porsi kecil energi. Satu titik adalah seperseratus dari yang kamu kirim, dan titik yang lebih kecil berarti lebih sedikit. Angka-angkanya nilai umum yang dibulatkan. Benda-bendanya hanya model dan tidak digambar dengan skala yang sama.');
  const BOUNCE = T(' Light that bounces off a leaf or a panel is counted as heat too, because it ends as heat.', ' Cahaya yang dipantulkan daun atau panel juga dihitung sebagai panas, karena akhirnya menjadi panas.');
  bar.style.cssText = 'display:grid;gap:6px;font-size:var(--type-sm);font-variant-numeric:tabular-nums';
  bar.innerHTML = `<div style="display:flex;height:14px;border-radius:7px;overflow:hidden;background:var(--color-surface-2);border:1px solid var(--color-border)">${'<span></span>'.repeat(3)}</div><div style="display:flex;flex-wrap:wrap;gap:2px 18px"></div>`;
  const [strip, words] = bar.children;

  const sendB = button({ label: '', primary: true, onClick: send }).el;
  const pauseB = button({ label: '', onClick: () => { paused = !paused; refresh(); } }).el;
  const outB = button({ label: { en: 'Take out', id: 'Keluarkan' }, onClick: takeOut }).el;
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { chain = [...START]; sent = 100; goalS.value = 'torch'; sentS.value = '100'; changed(); } }).el;
  for (const b of [sendB, pauseB, outB, againB]) b.style.minHeight = '44px';
  const buttons = row(sendB, pauseB, outB, againB);

  const shelfName = document.createElement('div');
  shelfName.textContent = T('Parts: tap one to put it in the chain', 'Bagian: ketuk untuk memasangnya ke rantai');
  shelfName.style.cssText = 'font-weight:600;font-size:var(--type-sm)';
  shelf.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px';
  shelf.setAttribute('role', 'group'); shelf.setAttribute('aria-label', shelfName.textContent);
  const pics = SHELF.map((id) => {
    const b = document.createElement('button'), c = document.createElement('canvas');
    b.type = 'button'; b.className = 'btn'; c.width = c.height = 112; c.style.cssText = 'width:56px;height:56px;display:block;margin:0 auto;background:none'; c.setAttribute('aria-hidden', 'true');
    b.style.cssText = 'display:grid;gap:2px;justify-items:center;align-content:start;padding:4px 2px 6px;font-size:12px;line-height:1.2;font-weight:600;white-space:normal;text-align:center';
    const s = document.createElement('span'); s.textContent = nameOf(id); b.append(c, s);
    b.addEventListener('click', () => tapPart(id));
    shelf.appendChild(b);
    return [id, c];
  });
  function thumbs() { for (const [id, c] of pics) { const ctx = c.getContext('2d'); ctx.clearRect(0, 0, 112, 112); drawPart(ctx, id, 56, 109, 106); } }
  thumbs();
  below.append(bar, say, buttons, shelfName, shelf, note);

  function sentence() {
    if (hint) return hint;
    if (phase === 'running') return paused ? T('Paused.', 'Dijeda.') : T('Follow the dots.', 'Ikuti titik-titiknya.');
    if (phase === 'done') return T('No more energy comes in, so everything has stopped. Where are all the units now?', 'Tidak ada lagi energi yang masuk, jadi semuanya berhenti. Di mana semua satuan itu sekarang?');
    if (!complete(chain)) return whatIsMissing();
    return T(`Guess first: how many of the ${num(sent)} units will reach the end of the chain? Then send them.`, `Tebak dulu: berapa dari ${num(sent)} satuan yang akan sampai di ujung rantai? Lalu kirimkan.`);
  }
  let told = '';
  function tell() {
    const now = tally(), f = FORM[PARTS[chain.at(-1)]?.gives] ?? null, ready = complete(chain);
    const tiny = phase === 'done' && !flow.nodes.at(-1).units;
    const parts = now ? [[f.color, tiny ? 0.3 : (now.useful / sent) * 100, cap(tr(f.short)), tiny ? less() : num(now.useful)], ['#94a3b8', (now.way / sent) * 100, T('On the way', 'Di jalan'), num(now.way)], [HEAT, (now.spread / sent) * 100, T('Spread out as heat', 'Menyebar jadi panas'), tiny ? nearly(sent) : num(now.spread)]] : [];
    const text = sentence(), key = JSON.stringify([parts, text, phase, paused, chosen, ready, sent]);
    if (key === told) return;
    told = key;
    [...strip.children].forEach((e, i) => { e.style.cssText = parts[i] ? `background:${parts[i][0]};width:${parts[i][1]}%` : 'width:0'; });
    words.innerHTML = [`<span>${T('Sent', 'Dikirim')}: <b>${now ? num(sent) : 0}</b></span>`, ...parts.map(([c, , w, v]) => `<span style="white-space:nowrap"><i style="display:inline-block;width:10px;height:10px;border-radius:5px;background:${c};border:1px solid rgba(0,0,0,.4);margin-right:5px"></i>${w}: <b>${v}</b></span>`)].join('');
    if (say.textContent !== text) say.textContent = text;
    note.textContent = NOTE + (phase === 'done' && chain.some((id) => id === 'plant' || id === 'panel') ? BOUNCE : '');
    sendB.textContent = T(`Send ${num(sent)} units`, `Kirim ${num(sent)} satuan`);
    pauseB.textContent = paused ? T('Go on', 'Lanjutkan') : T('Pause', 'Jeda'); pauseB.disabled = phase !== 'running';
    outB.disabled = chosen < 0;
    for (const b of [pauseB, outB]) { b.style.opacity = b.disabled ? '0.45' : ''; b.style.cursor = b.disabled ? 'default' : ''; }
    const list = places(chain).map((id) => (id === '?' ? T('a missing part', 'bagian yang belum ada') : nameOf(id))).join(' → ');
    const result = phase === 'done' ? T(` Of ${num(sent)} units, ${tiny ? less() : num(now.useful)} came out as ${tr(f.short)} and ${tiny ? nearly(sent) : num(now.spread)} spread out as heat.`, ` Dari ${num(sent)} satuan, ${tiny ? less() : num(now.useful)} keluar sebagai ${tr(f.short)} dan ${tiny ? nearly(sent) : num(now.spread)} menyebar jadi panas.`) : '';
    cv.canvas.setAttribute('aria-label', `${T('An energy chain on a shelf', 'Rantai energi di atas rak')}: ${list}.${result}`);
  }
  function refresh() { dirty = true; tell(); }

  // ---- Controls
  const goalS = select({
    label: { en: 'What should work?', id: 'Apa yang harus bekerja?' }, key: 'device', value: 'torch',
    options: [
      { value: 'torch', label: { en: 'Torch: battery and old bulb', id: 'Senter: baterai dan lampu pijar' } },
      { value: 'kettle', label: { en: 'Kettle', id: 'Teko listrik' } },
      { value: 'radio', label: { en: 'Radio', id: 'Radio' } },
      { value: 'plant', label: { en: 'Child on a bike', id: 'Anak bersepeda' } },
      { value: 'bike', label: { en: 'Lamp on a bike', id: 'Lampu sepeda' } },
      { value: 'own', label: { en: 'My own chain', id: 'Rantaiku sendiri' } },
    ],
    onChange: (v) => { chain = [...GOALS[v]]; changed(); },
  });
  const sentS = select({
    label: { en: 'Energy sent', id: 'Energi yang dikirim' }, key: 'energy', value: '100',
    options: [100, 1000, 10000].map((n) => ({ value: String(n), label: { en: `${num(n)} units`, id: `${num(n)} satuan` } })),
    onChange: (v) => { sent = Number(v); changed(); },
  });
  ctrlPanel.append(goalS.el, sentS.el);
  registerParam('chain', {
    get: () => chain.join('.'), initial: START.join('.'),
    set: (v) => { const ids = String(v).split('.').filter((id) => PARTS[id] && id).slice(0, MOST); if (places(ids).length <= MOST && ids.every((id, i) => !i || !isSource(id))) { chain = ids; changed(); } },
  });

  const lab = labPanel({
    title: { en: 'Lab: where does the energy go?', id: 'Lab: ke mana perginya energi?' },
    filename: 'energy-chain.csv',
    predict: { en: '100 units of energy leave the battery and go into the old bulb. How many units will come out as light? What will happen to the others?', id: '100 satuan energi keluar dari baterai dan masuk ke lampu pijar. Berapa satuan yang akan keluar sebagai cahaya? Apa yang terjadi dengan yang lain?' },
    procedure: [
      { en: 'Press “Start again”. The chain is a battery and an old bulb. Press “Send 100 units” and wait until nothing is on the way. Record.', id: 'Tekan “Mulai lagi”. Rantainya terdiri dari baterai dan lampu pijar. Tekan “Kirim 100 satuan” dan tunggu sampai tidak ada lagi yang di jalan. Catat.' },
      { en: 'Change only the lamp: tap the old bulb in the picture, then tap the LED lamp on the shelf. Send 100 units and record.', id: 'Ganti lampunya saja: ketuk lampu pijar di gambar, lalu ketuk lampu LED di rak. Kirim 100 satuan dan catat.' },
      { en: 'Choose “Kettle” under “What should work?”. Build a chain that starts with the high lake. Send 100 units and record.', id: 'Pilih “Teko listrik” di “Apa yang harus bekerja?”. Susun rantai yang dimulai dari waduk. Kirim 100 satuan dan catat.' },
      { en: 'Keep this chain and change only “Energy sent” to 1,000 units. Send and record.', id: 'Biarkan rantai ini dan ubah hanya “Energi yang dikirim” menjadi 1.000 satuan. Kirim dan catat.' },
      { en: 'In every row, add “Useful” and “Spread”. Compare your sum with “Sent”.', id: 'Di setiap baris, jumlahkan “Berguna” dan “Menyebar”. Bandingkan hasilnya dengan “Dikirim”.' },
    ],
    columns: [
      { key: 'chain', label: { en: 'Chain', id: 'Rantai' } },
      { key: 'sent', label: { en: 'Sent', id: 'Dikirim' }, format: (v) => num(v) },
      { key: 'useful', label: { en: 'Useful', id: 'Berguna' }, format: (v) => (typeof v === 'number' ? num(v) : v) },
      { key: 'spread', label: { en: 'Spread', id: 'Menyebar' }, format: (v) => (typeof v === 'number' ? num(v) : v) },
    ],
    graph: false,
    sheetRows: 6,
    conclude: { en: 'Is energy used up in a chain? Write what you think now, with the numbers of at least two rows. (Useful = the energy we wanted, such as light from a lamp. Spread = the units that went somewhere else.)', id: 'Apakah energi habis di dalam rantai? Tulis pendapatmu sekarang, dengan angka dari paling sedikit dua baris. (Berguna = energi yang kita inginkan, misalnya cahaya dari lampu. Menyebar = satuan yang pergi ke tempat lain.)' },
    source: () => {
      if (phase === 'running') throw new Error(T('Some units are still on the way. Wait a moment.', 'Masih ada satuan di jalan. Tunggu sebentar.'));
      if (phase !== 'done') throw new Error(T('First send the energy through the chain.', 'Kirim dulu energi lewat rantai.'));
      const n = flow.nodes, a = nameOf(n[0].id), b = nameOf(n.at(-1).id), some = n.at(-1).units > 0;
      return { chain: n.length === 2 ? `${a} → ${b}` : `${a} … ${b} (${n.length} ${T('parts', 'bagian')})`, sent, useful: some ? n.at(-1).units : less(), spread: some ? n.reduce((x, y) => x + y.spread, 0) : nearly(sent) };
    },
  });
  // On a phone the table is only 326 px wide: its cells may take two or three lines there, so that nothing has to be scrolled.
  const slim = document.createElement('style');
  slim.textContent = '.ec-chain .lab-table th,.ec-chain .lab-table td{white-space:normal;padding-left:8px;padding-right:8px;font-family:var(--font-sans)}@media (max-width:640px){.ec-chain .lab-table th,.ec-chain .lab-table td{white-space:normal;padding:4px;font-family:var(--font-sans);line-height:1.25}.ec-chain .lab-table-wrap{max-height:none}}.ec-chain .lab-table td:nth-child(2){text-align:left}';
  lab.el.classList.add('ec-chain'); lab.el.appendChild(slim);
  ctrlPanel.appendChild(lab.el);

  // Where the panel stands below the picture (phone, tablet), its two menus move up, under the shelf with the parts.
  const near = document.createElement('div');
  near.style.cssText = 'display:grid;gap:var(--space-3)';
  below.insertBefore(near, note);
  function arrange() {
    const beside = ctrlPanel.getBoundingClientRect().left > main.getBoundingClientRect().left + 50;
    if (beside === (goalS.el.parentElement === ctrlPanel)) return;
    if (beside) ctrlPanel.prepend(goalS.el, sentS.el); else near.append(goalS.el, sentS.el);
  }
  arrange(); resize(); refresh();
  let size = 0;
  const animator = loop((dt) => {
    clock += dt;
    if (phase === 'running' && !paused) { time += dt; dirty = true; if (time >= flow.end) { time = flow.end; phase = 'done'; } tell(); }
    if (clock - shakeAt < 0.5) dirty = true;
    if (cv.resizes !== size) { size = cv.resizes; dirty = true; arrange(); resize(); }
    if (dirty) { dirty = false; draw(); }
  });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
