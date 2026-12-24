import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, select, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { drawProtractor, EDGE, onProtractor } from './protractor.js';

/**
 * A sheet of paper with an angle, a triangle or two crossing lines, and a school protractor to measure with.
 * All places on the paper are in units of R, the radius of the protractor, from the middle of the sheet, y upwards.
 * Directions are in degrees, counter-clockwise from the right.
 */
const T = (en, id) => (getLocale() === 'id' ? id : en);
const RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const full = (d) => ((d % 360) + 360) % 360;
const apart = (a, b) => Math.abs(full(a - b + 180) - 180);
const between = (a, b) => a + Math.random() * (b - a);
const handy = () => (Math.random() < 0.5 ? between(0.5, 0.65) : between(0.88, 0.96)); // the end of an arm not under the numbers
const TOLERANCE = 2; // degrees: nobody reads a protractor better than this
const url = (name) => ({ desk: new URL('./pictures/desk.webp', import.meta.url), upright: new URL('./pictures/upright.webp', import.meta.url), eraser: new URL('./pictures/eraser.webp', import.meta.url) }[name].href);

const KINDS = {
  obtuse: { name: { en: 'Obtuse', id: 'Tumpul' }, rule: { en: 'larger than 90° and smaller than 180°', id: 'lebih dari 90° dan kurang dari 180°' } },
  acute: { name: { en: 'Acute', id: 'Lancip' }, rule: { en: 'smaller than 90°', id: 'kurang dari 90°' } },
  reflex: { name: { en: 'Reflex', id: 'Refleks' }, rule: { en: 'larger than 180° and smaller than 360°', id: 'lebih dari 180° dan kurang dari 360°' } },
  right: { name: { en: 'Right', id: 'Siku-siku' }, rule: { en: 'exactly 90°, a quarter turn', id: 'tepat 90°, seperempat putaran' } },
  straight: { name: { en: 'Straight', id: 'Lurus' }, rule: { en: 'exactly 180°, half a turn', id: 'tepat 180°, setengah putaran' } },
};
const kindOf = (d) => (d < 90 ? 'acute' : d === 90 ? 'right' : d < 180 ? 'obtuse' : d === 180 ? 'straight' : 'reflex');
const kindName = (k) => T(`${k === 'acute' || k === 'obtuse' ? 'an' : 'a'} ${KINDS[k].name.en.toLowerCase()} angle`, `sudut ${KINDS[k].name.id.toLowerCase()}`);
const START = [{ x: -0.92, y: -0.47 }, { x: 0.9, y: -0.63 }, { x: 0.22, y: 0.89 }]; // the first triangle: 55, 61 and 64 degrees
const COLORS = { one: ['#d9600a'], tri: ['#1766c2', '#d9600a', '#7a3cc0'], cross: ['#0c7f74', '#0c7f74', '#0c7f74', '#0c7f74'] };

/** Whole degrees that still add up to 180. */
function wholeDegrees(angles) {
  const list = angles.map(Math.floor), rest = 180 - list.reduce((s, v) => s + v, 0);
  angles.map((a, i) => [a - list[i], i]).sort((a, b) => b[0] - a[0]).slice(0, rest).forEach(([, i]) => { list[i]++; });
  return list;
}

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:6px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm);line-height:1.45';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'font-weight:600;min-height:4.35em;max-width:62em';
  status.append(facts, message);
  main.append(canvasWrap, status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? w / (w + 52) : 1 / 0.6) });
  cv.canvas.setAttribute('role', 'img');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    mode: 'one', degrees: false, lens: false,
    one: { from: 14, size: 56, long: [0.88, 0.65] },
    tri: START.map((p) => ({ ...p })),
    cross: { t1: 12, t2: 78 },
    pro: { x: 0, y: 0, turn: 0 }, glide: null,
    target: 0, other: false, laid: -1, // the angle that is measured; which of its arms the button takes next; for which angle the button laid the protractor
    read: {}, said: '', // what the student has measured, and the answer to the last try
    torn: 0, tearing: false, away: true,
  };
  let place = null, dirty = true, seenResizes = -1, bag = [];
  const img = {};
  for (const name of ['desk', 'upright', 'eraser']) { const i = new Image(); i.onload = () => { img[name] = i; dirty = true; }; i.src = url(name); }

  // ---- Places
  function layout() {
    const W = cv.width, H = cv.height, phone = W < 600;
    const paper = phone ? { x: 8, y: 8, w: W - 16, h: H - 60 } : { x: W * 0.028, y: H * 0.035, w: W * 0.775, h: H * 0.93 };
    const R = phone ? W * 0.43 : Math.min(H * 0.385, paper.w * 0.3);
    place = { W, H, phone, paper, R, cx: paper.x + paper.w / 2, cy: paper.y + paper.h / 2, u: (paper.w / 2 - 14) / R, v: (paper.h / 2 - 14) / R };
    return place;
  }
  const px = (x) => place.cx + x * place.R;
  const py = (y) => place.cy - y * place.R;
  const back = (x, y) => ({ x: (x - place.cx) / place.R, y: (place.cy - y) / place.R });
  const way = (d) => ({ x: Math.cos(d * RAD), y: Math.sin(d * RAD) });
  const towards = (a, b) => full(Math.atan2(b.y - a.y, b.x - a.x) / RAD);
  /** How far one can go from the middle of the sheet in this direction before the edge comes. */
  const reach = (d) => { const v = way(d); return Math.min(place.u / Math.max(1e-6, Math.abs(v.x)), place.v / Math.max(1e-6, Math.abs(v.y))); };
  /** Where the protractor lies before it is used: beside the drawing, not on what has to be read. */
  function rest() {
    if (place.phone) return { x: state.mode === 'tri' ? -0.04 : 0.06, y: 0.155 - (place.H - place.cy) / place.R, turn: 3 };
    return state.mode === 'tri' ? { x: 1.36, y: 0.2, turn: 270 } : { x: 0.83, y: -1.12, turn: 4 };
  }
  function putAway() { Object.assign(state.pro, rest()); state.away = true; }

  /** The marked angles of the drawing: where, from which direction, how large, and in whole degrees. */
  function marks() {
    if (state.mode === 'one') return [{ name: '', x: 0, y: 0, from: state.one.from, size: state.one.size, whole: state.one.size }];
    if (state.mode === 'cross') {
      const { t1 } = state.cross, a = crossing();
      return [[t1, a], [t1 + a, 180 - a], [t1 + 180, a], [t1 + 180 + a, 180 - a]].map(([from, size], i) => ({ name: 'abcd'[i], x: 0, y: 0, from: full(from), size, whole: size }));
    }
    const P = state.tri, list = P.map((p, i) => {
      const a = towards(p, P[(i + 1) % 3]), b = towards(p, P[(i + 2) % 3]), d = full(b - a);
      return { name: 'ABC'[i], x: p.x, y: p.y, from: d > 180 ? b : a, size: d > 180 ? 360 - d : d };
    });
    wholeDegrees(list.map((m) => m.size)).forEach((v, i) => { list[i].whole = v; });
    return list;
  }
  const crossing = () => full(state.cross.t2 - state.cross.t1) % 180;
  /** The part of the turn that a half circle can cover. */
  const small = (m) => (m.size > 180 ? { ...m, from: full(m.from + m.size), size: 360 - m.size } : m);

  /** Does the protractor lie as it should? off, centre (turn it), away (round side on the wrong side) or ready. */
  function lying(list = marks()) {
    const p = state.pro, m = small(list[state.target]);
    if (Math.hypot(p.x - m.x, p.y - m.y) > 0.045) return { how: 'off', m };
    const arms = [m.from, full(m.from + m.size)];
    for (const [i, arm] of arms.entries()) for (const zero of [0, 180]) {
      if (apart(p.turn + zero, arm) > 1.6) continue;
      const rel = full(arms[1 - i] - p.turn + 3);
      return { how: rel <= 186 ? 'ready' : 'away', m, crossing: arms[1 - i] };
    }
    return { how: 'centre', m };
  }

  // ---- What the student does
  function clean() { state.read = {}; state.said = ''; state.target = 0; state.other = false; state.laid = -1; state.torn = 0; state.tearing = false; field.value = ''; }
  /** The student changed the drawing: what was measured before no longer counts. */
  function forget() { state.read = {}; field.value = ''; }
  function setMode(mode) {
    state.mode = mode;
    clean();
    state.glide = null;
    if (place) putAway();
    arrange();
    changed();
  }
  function lay() {
    const list = marks(), now = lying(list);
    if (state.mode === 'one') { if (now.how === 'ready') state.other = !state.other; } else {
      state.target = coming(list, now);
      state.other = state.target % 2 === 1; // by turns, so that both rows of numbers are needed
    }
    state.laid = state.target;
    const m = small(list[state.target]);
    const goal = { x: m.x, y: m.y, turn: full(state.other ? m.from + m.size + 180 : m.from) };
    state.said = '';
    state.away = false;
    state.tearing = false; // the protractor needs the whole triangle
    if (reduced) state.torn = 0;
    field.value = '';
    if (reduced) Object.assign(state.pro, goal); else state.glide = { from: { ...state.pro }, goal, t: 0, turn: full(goal.turn - state.pro.turn + 180) - 180 };
    changed();
  }
  /** The angle for the button. */
  const coming = (list, now) => (now.how === 'ready' && (state.mode !== 'cross' || state.laid === state.target || list[state.target].name in state.read) ? next(list) : state.target);
  /** The angle that comes next: the first one that is not measured yet. */
  function next(list) { for (let i = 1; i <= list.length; i++) { const j = (state.target + i) % list.length; if (!(list[j].name in state.read)) return j; } return (state.target + 1) % list.length; }

  function newDrawing() {
    clean();
    if (state.mode === 'one') {
      if (!bag.length) bag = ['acute', 'obtuse', 'reflex', 'right', 'obtuse', 'acute', 'straight', 'reflex'].sort(() => Math.random() - 0.5);
      const range = { acute: [18, 84], obtuse: [97, 170], reflex: [195, 340], right: [90, 90], straight: [180, 180] }[bag.pop()];
      state.one = { from: Math.floor(Math.random() * 360), size: Math.round(between(...range)), long: [handy(), handy()] };
    } else if (state.mode === 'cross') {
      state.cross.t1 = Math.floor(Math.random() * 180);
      state.cross.t2 = full(state.cross.t1 + Math.round(Math.random() < 0.5 ? between(28, 82) : between(98, 152)));
    } else {
      const u = Math.min(1.15, place.u - 0.05), v = place.v - 0.08, r = rest();
      let good = false;
      for (let i = 0; i < 4000 && !good; i++) {
        state.tri = [0, 1, 2].map(() => ({ x: between(-u, u), y: between(-v, v) }));
        const P = state.tri, sides = [0, 1, 2].map((j) => Math.hypot(P[j].x - P[(j + 1) % 3].x, P[j].y - P[(j + 1) % 3].y));
        good = Math.min(...marks().map((m) => m.size)) > 24 && Math.min(...sides) > 0.95 && (!place.phone || P.every((p) => Math.hypot(p.x - r.x, p.y - r.y) > 1.15)); // no corner under the protractor
      }
      if (!good) state.tri = START.map((p) => ({ ...p }));
    }
    state.glide = null;
    putAway();
    changed();
  }

  function check() {
    state.tearing = false;
    if (reduced) state.torn = 0;
    const text = field.value.trim().replace(',', '.'), v = Number(text), list = marks(), m = list[state.target], now = lying(list);
    if (!text || !Number.isFinite(v) || v < 0 || v > 360) { state.said = T('First type your reading, a number from 0 to 360.', 'Ketik dulu hasil bacaanmu, bilangan dari 0 sampai 360.'); changed(); return; }
    if (Math.abs(v - m.size) <= TOLERANCE) {
      state.read[m.name] = v;
      const done = list.every((q) => q.name in state.read);
      if (state.mode === 'one') state.said = T(`Yes, ${num(v)}° fits. What do we call an angle of this size?`, `Ya, ${num(v)}° cocok. Disebut apa sudut sebesar ini?`);
      else if (state.mode === 'tri') state.said = done ? T(`Yes, ${m.name} is ${num(v)}°. All three angles are on the paper now. You can record them in the lab.`, `Ya, ${m.name} besarnya ${num(v)}°. Ketiga sudut sekarang tertulis di kertas. Kamu bisa mencatatnya di lab.`)
        : T(`Yes, ${m.name} is ${num(v)}°. Now the next angle.`, `Ya, ${m.name} besarnya ${num(v)}°. Sekarang sudut berikutnya.`);
      else state.said = Object.keys(state.read).length === 1 ? T(`Yes, ${m.name} is ${num(v)}°. Can you say how large the other three are, before you measure them?`, `Ya, ${m.name} besarnya ${num(v)}°. Bisakah kamu menebak besar ketiga sudut lainnya sebelum mengukurnya?`)
        : T(`Yes, ${m.name} is ${num(v)}°.`, `Ya, ${m.name} besarnya ${num(v)}°.`);
      if (state.mode === 'cross' && !done) { state.target = next(list); field.value = ''; } // so that it also works for a student who lays the protractor by hand
    } else if (m.size > 180 && Math.abs(v - (360 - m.size)) <= TOLERANCE) {
      state.said = T('That is the small angle. The marked one goes the long way round. Together they make a full turn.', 'Itu sudut yang kecil. Sudut yang ditandai ada di sisi lainnya, putarannya lebih jauh. Kedua sudut itu bersama-sama menjadi satu putaran penuh.');
    } else if (now.how === 'ready' && Math.abs(v - (180 - small(m).size)) <= TOLERANCE) {
      state.said = T('You read the other row of numbers. Look at the arm on the zero line: which row has its 0 there? Follow that row.', 'Kamu membaca baris angka yang lain. Lihat lengan pada garis nol: baris mana yang angka 0-nya ada di situ? Ikuti baris itu.');
    } else if (now.how !== 'ready') state.said = `${T('Not yet.', 'Belum tepat.')} ${guide(now, m)}`;
    else state.said = T('Not yet. Find the last ten before the arm, then count the small marks: each one is 1°.', 'Belum tepat. Cari puluhan terakhir sebelum lengan itu, lalu hitung garis kecilnya: satu garis kecil adalah 1°.');
    changed();
  }

  function name(kind) {
    const { size } = state.one, right = kindOf(size);
    if (kind === right) state.said = T(`Yes: ${kindName(kind)}. It is ${KINDS[kind].rule.en}.`, `Ya: ${kindName(kind)}. Besarnya ${KINDS[kind].rule.id}.`);
    else if ((kind === 'right' && Math.abs(size - 90) <= 3) || (kind === 'straight' && Math.abs(size - 180) <= 3)) state.said = T(`Very close, but not exactly: ${kindName(kind)} is ${KINDS[kind].rule.en}. Measure once more.`, `Hampir, tetapi tidak persis: ${kindName(kind)} besarnya ${KINDS[kind].rule.id}. Ukur sekali lagi.`);
    else state.said = T(`Not this one: ${kindName(kind)} is ${KINDS[kind].rule.en}. How large is yours?`, `Bukan yang ini: ${kindName(kind)} besarnya ${KINDS[kind].rule.id}. Berapa besar sudutmu?`);
    changed();
  }

  // ---- Texts under the picture
  function guide(now, m) {
    const at = m.name ? T(`corner ${m.name}`, `titik ${m.name}`) : T('the corner of the angle', 'titik sudutnya'), spot = state.mode === 'cross' ? T('the point where the lines cross', 'titik potong kedua garis') : at;
    if (now.how === 'off') return T(`Lay the middle mark of the protractor on ${spot}.`, `Letakkan tanda tengah busur derajat di ${spot}.`);
    if (now.how === 'centre') return T('The middle mark is right. Now turn the protractor until its zero line lies on an arm of the angle.', 'Tanda tengahnya sudah tepat. Sekarang putar busur derajat sampai garis nolnya berimpit dengan satu lengan sudut.');
    if (now.how === 'away') return T('The zero line is right, but the round side points away from the angle. Turn the protractor half round.', 'Garis nolnya sudah tepat, tetapi sisi bundarnya menjauhi sudut. Putar busur derajat setengah putaran.');
    const of = m.name ? T(` for ${m.name}`, ` untuk ${m.name}`) : '';
    return m.size > 180
      ? T('The marked angle is larger than the protractor. But you can read the small angle beside it. A full turn is 360°.', 'Sudut yang ditandai lebih besar daripada busur derajat. Tetapi kamu bisa membaca sudut kecil di sebelahnya. Satu putaran penuh adalah 360°.')
      : T(`Begin at the 0 that lies on the arm. Follow this row of numbers to the other arm. What do you read${of}?`, `Mulai dari angka 0 yang terletak pada lengan. Ikuti baris angka itu sampai lengan yang lain. Berapa yang kamu baca${of}?`);
  }
  function story() {
    if (state.tearing) return T('The three corners lie side by side now, point to point. What do their outer edges make together? How many degrees is that?', 'Ketiga sudut sekarang berjajar, ujungnya bertemu di satu titik. Kedua tepi luarnya membentuk apa? Berapa derajat itu?');
    if (state.said) return state.said;
    const list = marks(), m = list[state.target];
    if (state.degrees) {
      if (state.mode === 'one') {
        const short = (rule) => rule.replace(/^.*, /, ''); // 90° is "a quarter turn", not "exactly 90°"
        return T(`${m.whole}° is ${short(KINDS[kindOf(m.whole)].rule.en)}: ${kindName(kindOf(m.whole))}. Drag the end of an arm to turn it or to make it longer.`, `${m.whole}° itu ${short(KINDS[kindOf(m.whole)].rule.id)}: ${kindName(kindOf(m.whole))}. Geser ujung lengan untuk memutarnya atau memanjangkannya.`);
      }
      return state.mode === 'tri' ? T('Drag the corners of the triangle. Watch all three numbers.', 'Geser titik sudut segitiga. Amati ketiga angkanya.') : T('Drag the end of a line to turn it. Watch all four numbers.', 'Geser ujung garis untuk memutarnya. Amati keempat angkanya.');
    }
    if (state.glide) return message.textContent;
    return guide(lying(list), m);
  }
  const shownValue = (m) => (state.degrees ? m.whole : m.name in state.read ? state.read[m.name] : null);
  function changed() {
    dirty = true;
    if (!place) return;
    const list = marks(), text = story();
    if (message.textContent !== text) message.textContent = text;
    const line = list.map((m) => { const v = shownValue(m); return [m.name || T('Marked angle', 'Sudut yang ditandai'), v === null ? '?' : `${num(v)}°`]; });
    facts.replaceChildren(...line.map(([a, b]) => { const s = document.createElement('span'), q = document.createElement('strong'); q.textContent = b; s.append(`${a}: `, q); return s; }));
    const now = lying(list);
    layB.label = state.mode === 'one'
      ? (now.how === 'ready' && !state.glide ? { en: 'Protractor on the other arm', id: 'Busur ke lengan lain' } : { en: 'Protractor on the angle', id: 'Busur ke sudutnya' })
      : { en: `Protractor on ${list[coming(list, now)].name}`, id: `Busur ke ${list[coming(list, now)].name}` };
    tearB.label = state.tearing ? { en: 'Put the corners back', id: 'Kembalikan sudutnya' } : { en: 'Tear off the corners', id: 'Sobek sudut-sudutnya' };
    fieldName.textContent = list[state.target].name ? T(`Your reading of ${list[state.target].name}`, `Hasil bacaanmu untuk ${list[state.target].name}`) : T('Your reading', 'Hasil bacaanmu');
    const what = { one: T('A sheet of paper with one marked angle', 'Selembar kertas dengan satu sudut yang ditandai'), tri: T('A sheet of paper with a triangle A, B, C', 'Selembar kertas dengan segitiga A, B, C'), cross: T('A sheet of paper with two crossing lines and the angles a, b, c, d', 'Selembar kertas dengan dua garis berpotongan dan sudut a, b, c, d') }[state.mode];
    const label = `${what}. ${line.map((l) => l.join(': ')).join(', ')}. ${T('A protractor lies on the paper.', 'Di atas kertas ada busur derajat.')} ${text}`;
    if (!drag?.isDragging() && cv.canvas.getAttribute('aria-label') !== label) cv.canvas.setAttribute('aria-label', label);
  }

  // ---- Drawing
  function write(ctx, text, x, y, size, color, halo = 'rgba(255,255,255,0.95)') {
    ctx.font = `700 ${size}px system-ui, -apple-system, Roboto, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;
    ctx.strokeStyle = halo;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  }
  function pencil(ctx, x0, y0, x1, y1, wide = 2.4) {
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(38,42,50,0.92)';
    ctx.lineWidth = wide;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }
  function shade(ctx, x, y, r, m, color, strong) {
    // A right angle gets its square, but not before the student knows that it is one.
    const square = m.size === 90 && shownValue(m) === 90, a = way(m.from), b = way(m.from + 90), q = r * 0.8;
    const edge = () => { if (square) { ctx.lineTo(x + a.x * q, y - a.y * q); ctx.lineTo(x + (a.x + b.x) * q, y - (a.y + b.y) * q); ctx.lineTo(x + b.x * q, y - b.y * q); } else ctx.arc(x, y, r, -m.from * RAD, -(m.from + m.size) * RAD, true); };
    ctx.beginPath();
    ctx.moveTo(x, y);
    edge();
    ctx.closePath();
    ctx.globalAlpha = strong ? 0.34 : 0.16;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = strong ? 1 : 0.7;
    ctx.beginPath();
    edge();
    ctx.lineWidth = strong ? 3 : 2;
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  const shadeRadius = (m) => (state.mode === 'tri' ? 0.24 : 0.2) + (m.size < 30 ? 0.12 : 0);

  function desk(ctx) {
    const { W, H, paper, phone } = place;
    if (img.desk) { const s = Math.max(W / img.desk.width, H / img.desk.height); ctx.drawImage(img.desk, 0, 0, img.desk.width * s, img.desk.height * s); } else { ctx.fillStyle = '#b07f55'; ctx.fillRect(0, 0, W, H); }
    ctx.save();
    ctx.shadowColor = 'rgba(40,22,8,0.45)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#fbfaf5';
    ctx.fillRect(paper.x, paper.y, paper.w, paper.h);
    ctx.restore();
    const g = ctx.createLinearGradient(paper.x, paper.y, paper.x + paper.w, paper.y + paper.h);
    g.addColorStop(0, '#fffefb');
    g.addColorStop(1, '#f1efe7');
    ctx.fillStyle = g;
    ctx.fillRect(paper.x, paper.y, paper.w, paper.h);
    const lay = (i, x, y, w) => { if (i) ctx.drawImage(i, x, y, w, (w * i.height) / i.width); };
    if (!phone && state.mode !== 'tri') { // elsewhere this is the place where the protractor rests
      const x = paper.x + paper.w, free = W - x, h = H * 0.6;
      if (img.upright) lay(img.upright, x + free / 2 - (h * img.upright.width) / img.upright.height / 2, H * 0.385, (h * img.upright.width) / img.upright.height);
      if (!state.lens) lay(img.eraser, x + free * 0.14, H * 0.1, free * 0.78);
    }
  }

  function drawing(ctx, list, ghost) {
    const { R } = place, now = lying(list), wide = Math.max(1.8, 0.0105 * R);
    ctx.globalAlpha = 1 - 0.72 * ghost;
    list.forEach((m, i) => shade(ctx, px(m.x), py(m.y), shadeRadius(m) * R, m, COLORS[state.mode][i], i === state.target || state.mode === 'tri'));
    ctx.globalAlpha = 1 - 0.72 * ghost;
    if (state.mode === 'one') {
      for (const d of ends()) pencil(ctx, px(0), py(0), px(d.x), py(d.y), wide);
    } else if (state.mode === 'tri') state.tri.forEach((p, i) => { const q = state.tri[(i + 1) % 3]; pencil(ctx, px(p.x), py(p.y), px(q.x), py(q.y), wide); });
    else for (const e of ends()) pencil(ctx, px(-e.x), py(-e.y), px(e.x), py(e.y), wide);
    // an arm that ends before the numbers is made longer with a thin line, as one does with a ruler
    if (now.how === 'ready' && !state.glide && !ghost) {
      const m = now.m, v = way(now.crossing), long = armLength(now.crossing);
      if (long < 1.02) {
        ctx.save();
        ctx.setLineDash([9, 4]);
        ctx.lineWidth = Math.max(1.7, 0.009 * R);
        ctx.strokeStyle = 'rgba(38,42,50,0.95)';
        ctx.beginPath();
        ctx.moveTo(px(m.x + v.x * long), py(m.y + v.y * long));
        ctx.lineTo(px(m.x + v.x * 1.03), py(m.y + v.y * 1.03));
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }
  /** Ends of the arms or lines that can be dragged. */
  function ends() {
    if (state.mode === 'one') return [state.one.from, state.one.from + state.one.size].map((d, i) => { const l = Math.min(state.one.long[i], reach(d)), v = way(d); return { id: `arm${i}`, x: v.x * l, y: v.y * l, d: full(d), l }; });
    if (state.mode === 'cross') return [state.cross.t1, state.cross.t2].map((d, i) => { const l = Math.min(1.12, reach(d)), v = way(d); return { id: `line${i}`, x: v.x * l, y: v.y * l, d: full(d), l }; });
    return state.tri.map((p, i) => ({ id: `corner${i}`, x: p.x, y: p.y }));
  }
  function armLength(d) {
    if (state.mode === 'tri') { const p = state.tri[state.target], q = state.tri.find((o) => o !== p && apart(towards(p, o), d) < 0.5); return q ? Math.hypot(q.x - p.x, q.y - p.y) : 9; }
    if (state.mode === 'cross') return Math.min(1.12, reach(d));
    return ends().find((e) => apart(e.d, d) < 0.5)?.l ?? 9;
  }

  function labels(ctx, list) {
    const { R, phone } = place, size = phone ? 15 : 18;
    const inside = (m) => { const v = way(m.from + m.size / 2), r = m.size < 30 ? 0.52 : 0.36; return { x: px(m.x + v.x * r), y: py(m.y + v.y * r) }; };
    // In a narrow triangle two sizes would cover each other: there they stand outside, beside the letter.
    const crowded = (m) => list.some((o) => o !== m && shownValue(o) !== null && Math.abs(inside(o).x - inside(m).x) < 2.7 * size && Math.abs(inside(o).y - inside(m).y) < 1.25 * size);
    list.forEach((m, i) => {
      const color = COLORS[state.mode][i], v = shownValue(m), mid = way(m.from + m.size / 2), text = v === null ? '' : `${num(v)}°`;
      if (state.mode === 'tri') {
        const out = text && crowded(m), half = out ? 1.75 * size : 11, x = px(m.x - mid.x * 0.16) - (out ? mid.x * (half - 9) : 0), y = py(m.y - mid.y * (out ? 0.21 : 0.16));
        write(ctx, out ? `${m.name} = ${text}` : m.name, clamp(x, place.paper.x + half, place.paper.x + place.paper.w - half), clamp(y, place.paper.y + 11, place.paper.y + place.paper.h - 11), size + (out ? 0 : 1), color);
        if (text && !out) { const at = inside(m); write(ctx, text, at.x, at.y, size, color); }
      } else if (state.mode === 'cross') {
        const r = Math.max(Math.min(0.46, 0.33 + (m.size < 45 ? 0.1 : 0)), (3.2 * size) / R); // far enough apart on a small sheet too
        write(ctx, text ? `${m.name} = ${text}` : m.name, px(mid.x * r), py(mid.y * r), size, i === state.target ? '#085c54' : '#35736d');
      } else if (text) { const r = m.size < 40 ? 0.5 : 0.33; write(ctx, text, px(mid.x * r), py(mid.y * r), size + 1, color); }
    });
  }

  const knob = () => { const { pro } = state, v = way(pro.turn + 90); return { x: pro.x + v.x * 1.085, y: pro.y + v.y * 1.085 }; };
  function grips(ctx) {
    const r = place.phone ? 8 : 9;
    if (!state.torn) for (const e of ends()) {
      ctx.beginPath();
      const from = Math.hypot(e.x - state.pro.x, e.y - state.pro.y);
      if (from > 0.6 && from < 1.05 && onProtractor(px(e.x), py(e.y), px(state.pro.x), py(state.pro.y), place.R, state.pro.turn)) { // no ring on top of the numbers
        ctx.arc(px(e.x), py(e.y), 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#1f7a4d';
        ctx.fill();
        continue;
      }
      ctx.arc(px(e.x), py(e.y), state.mode === 'tri' ? r + 1 : r, 0, Math.PI * 2);
      if (state.mode !== 'tri') { ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill(); }
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#1f7a4d';
      ctx.stroke();
    }
    // the turning grip of the protractor: a bent arrow
    const k = knob(), x = px(k.x), y = py(k.y), q = r * 0.62;
    ctx.beginPath();
    ctx.arc(x, y, r + 3, 0, Math.PI * 2);
    ctx.fillStyle = '#1f7a4d';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, q, -0.1, Math.PI * 1.45);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); // the head of the arrow at the end of the arc
    const end = Math.PI * 1.45, ex = x + Math.cos(end) * q, ey = y + Math.sin(end) * q;
    ctx.moveTo(ex + 5.4, ey - 0.6);
    ctx.lineTo(ex - 0.6, ey - 4);
    ctx.lineTo(ex, ey + 3.6);
    ctx.fill();
  }

  /** A free place on the paper for the torn corners: as far as possible from the triangle they come from. */
  function freePlace() {
    const P = state.tri, wide = Math.max(0, place.u - 0.46);
    const far = (q) => { // distance to the triangle, 0 inside
      let least = 9, sides = 0;
      P.forEach((a, i) => { const b = P[(i + 1) % 3], dx = b.x - a.x, dy = b.y - a.y, t = clamp(((q.x - a.x) * dx + (q.y - a.y) * dy) / (dx * dx + dy * dy), 0, 1); least = Math.min(least, Math.hypot(q.x - a.x - t * dx, q.y - a.y - t * dy)); sides += Math.sign(dx * (q.y - a.y) - dy * (q.x - a.x)); });
      return Math.abs(sides) === 3 ? 0 : least;
    };
    let best = null;
    for (const y of [-place.v + 0.12, place.v - 0.46]) for (const x of [0, -wide / 2, wide / 2, -wide, wide]) { const d = Math.min(0.5, far({ x, y: y + 0.18 })); if (!best || d > best.d + 0.02) best = { x, y, d }; }
    return best;
  }
  /** The three corners of the triangle, torn off and laid point to point. */
  function pieces(ctx, list, t) {
    const { R } = place, s = t * t * (3 - 2 * t), r = 0.4 * R, joint = freePlace();
    if (t > 0.6) {
      ctx.globalAlpha = (t - 0.6) / 0.4;
      pencil(ctx, px(Math.max(-place.u, joint.x - 0.62)), py(joint.y), px(Math.min(place.u, joint.x + 0.62)), py(joint.y), 2.2);
      ctx.globalAlpha = 1;
    }
    let at = 0;
    const order = [...list].map((m, i) => ({ m, i }));
    for (const { m, i } of order) {
      const turn = full(at - m.from + 180) - 180, x = px(m.x + (joint.x - m.x) * s), y = py(m.y + (joint.y - m.y) * s), from = m.from + turn * s;
      ctx.save();
      ctx.shadowColor = 'rgba(40,28,14,0.4)';
      ctx.shadowBlur = 7;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 3;
      ctx.beginPath();
      ctx.moveTo(x, y);
      const n = Math.max(4, Math.round(m.size / 5));
      for (let j = 0; j <= n; j++) { const d = (from + (m.size * j) / n) * RAD, q = r * (1 + (j % n ? 0.05 * Math.sin(j * 2.3 + i * 2) : 0)); ctx.lineTo(x + Math.cos(d) * q, y - Math.sin(d) * q); }
      ctx.closePath();
      ctx.fillStyle = '#fffdf6';
      ctx.fill();
      ctx.restore();
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = COLORS.tri[i];
      ctx.fill();
      ctx.globalAlpha = 1;
      const e0 = way(from), e1 = way(from + m.size);
      pencil(ctx, x, y, x + e0.x * r, y - e0.y * r, 2);
      pencil(ctx, x, y, x + e1.x * r, y - e1.y * r, 2);
      const mid = way(from + m.size / 2), f = m.size < 25 ? 1.2 : 0.66;
      write(ctx, m.name, x + mid.x * r * f, y - mid.y * r * f, place.phone ? 14 : 17, COLORS.tri[i]);
      at += m.size;
    }
  }

  function glass(ctx, list) {
    const { W, paper, phone, R } = place, now = lying(list), zoom = phone ? 1.8 : 2;
    const v = now.how === 'ready' ? way(now.crossing) : null, at = v ? { x: now.m.x + v.x * 0.85, y: now.m.y + v.y * 0.85 } : { x: state.pro.x, y: state.pro.y };
    const fx = px(at.x), fy = py(at.y), r = phone ? 54 : Math.min(74, (W - paper.x - paper.w) / 2 - 5);
    let x = paper.x + paper.w + (W - paper.x - paper.w) / 2, y = r + 18;
    if (phone) [x, y] = [[r + 12, r + 12], [W - r - 12, r + 12], [r + 12, paper.y + paper.h - r - 6], [W - r - 12, paper.y + paper.h - r - 6]].sort((a, b) => Math.hypot(b[0] - fx, b[1] - fy) - Math.hypot(a[0] - fx, a[1] - fy))[0];
    ctx.beginPath();
    ctx.arc(fx, fy, r / zoom, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(31,122,77,0.9)';
    ctx.stroke();
    ctx.save();
    ctx.shadowColor = 'rgba(20,12,4,0.5)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#fbfaf5';
    ctx.beginPath();
    ctx.arc(x, y, r + 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(zoom, zoom);
    ctx.translate(-fx, -fy);
    ctx.fillStyle = '#fbfaf5';
    ctx.fillRect(fx - r, fy - r, 2 * r, 2 * r);
    drawing(ctx, list, 0);
    drawProtractor(ctx, px(state.pro.x), py(state.pro.y), R, state.pro.turn, (nx, ny, size) => Math.hypot(nx - fx, ny - fy) + size * 0.55 < r / zoom);
    ctx.restore();
    const rim = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    rim.addColorStop(0, '#e9edf0');
    rim.addColorStop(0.5, '#7b858d');
    rim.addColorStop(1, '#3c454c');
    ctx.lineWidth = 6;
    ctx.strokeStyle = rim;
    ctx.beginPath();
    ctx.arc(x, y, r + 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.arc(x, y, r - 7, Math.PI * 1.08, Math.PI * 1.42);
    ctx.stroke();
  }

  function draw() {
    const { ctx } = cv, list = marks();
    desk(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.rect(place.paper.x, place.paper.y, place.paper.w, place.paper.h);
    ctx.clip();
    drawing(ctx, list, state.torn);
    ctx.restore();
    if (state.torn) { pieces(ctx, list, state.torn); return; }
    drawProtractor(ctx, px(state.pro.x), py(state.pro.y), place.R, state.pro.turn, (nx, ny, size) => nx > size * 1.1 && nx < place.W - size * 1.1 && ny > size * 0.7 && ny < place.H - size * 0.7);
    labels(ctx, list);
    grips(ctx);
    if (state.lens) glass(ctx, list);
  }

  // ---- Dragging
  let byHand = false, hold = null;
  const markPointer = () => { byHand = true; };
  cv.canvas.addEventListener('pointerdown', markPointer, true);
  const near = (p, x, y, r) => Math.hypot(px(p.x) - x, py(p.y) - y) <= r;
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (!place || state.torn) return null;
      if (near(knob(), x, y, 18)) return 'knob';
      const e = ends().filter((q) => near(q, x, y, 17)).sort((a, b) => Math.hypot(px(a.x) - x, py(a.y) - y) - Math.hypot(px(b.x) - x, py(b.y) - y))[0];
      if (e) return e.id;
      return onProtractor(x, y, px(state.pro.x), py(state.pro.y), place.R, state.pro.turn) ? 'pro' : null;
    },
    onStart(id, x, y) {
      state.glide = null;
      if (id === 'pro' || id === 'knob') state.away = false;
      const p = back(x, y), e = ends().find((q) => q.id === id);
      hold = { dx: state.pro.x - p.x, dy: state.pro.y - p.y, d: e?.d, l: e?.l, x: e?.x, y: e?.y, hand: byHand };
      byHand = false;
    },
    onDrag(id, x, y) {
      const p = back(x, y), exact = hold.hand ? 1 : 0; // snapping is for a hand; the arrow keys go step by step
      if (id === 'pro') {
        let q = { x: clamp(p.x + hold.dx, -place.u, place.u), y: clamp(p.y + hold.dy, Math.min(-place.v - 0.05, rest().y), place.v) };
        const spots = state.mode === 'tri' ? state.tri : [{ x: 0, y: 0 }], i = spots.findIndex((s) => Math.hypot(s.x - q.x, s.y - q.y) < (exact ? 11 : 2.2) / place.R);
        if (i >= 0) { q = { x: spots[i].x, y: spots[i].y }; if (state.mode === 'tri' && state.target !== i) { state.target = i; field.value = ''; } }
        Object.assign(state.pro, q);
      } else if (id === 'knob') {
        let turn = towards(state.pro, p) - 90;
        const m = marks().filter((q) => Math.hypot(q.x - state.pro.x, q.y - state.pro.y) < 0.05), arms = m.flatMap((q) => [q.from, q.from + q.size]).flatMap((d) => [d, d + 180]);
        const arm = arms.find((d) => apart(d, turn) < (exact ? 3 : 0.6));
        turn = arm ?? (exact ? turn : Math.round(turn));
        state.pro.turn = full(turn);
      } else if (id.startsWith('corner')) {
        const i = Number(id[6]), old = state.tri[i];
        state.tri[i] = { x: clamp(p.x, -place.u, place.u), y: clamp(p.y, -place.v, place.v) };
        const P = state.tri;
        if (P.some((a, j) => Math.hypot(a.x - P[(j + 1) % 3].x, a.y - P[(j + 1) % 3].y) < 0.4) || Math.min(...marks().map((m) => m.size)) < 3) state.tri[i] = old;
        else { forget(); if (Math.hypot(state.pro.x - old.x, state.pro.y - old.y) < 1e-6) Object.assign(state.pro, { x: state.tri[i].x, y: state.tri[i].y }); }
      } else {
        let d = towards({ x: 0, y: 0 }, p);
        const l = Math.hypot(p.x, p.y), off = full(d - hold.d + 180) - 180, side = Math.abs(l * Math.sin(off * RAD));
        const turning = side >= 0.7 * Math.abs(l - hold.l);
        if (!hold.hand) d = turning ? hold.d + Math.sign(off) * Math.max(1, Math.round((Math.hypot(p.x - hold.x, p.y - hold.y) * place.R) / 3)) : hold.d; // one press of an arrow key: one degree, or only longer or shorter
        else if (Math.abs(off) < 5 && Math.abs(l - hold.l) > 1.4 * side) d = hold.d; // pulled along the arm: only longer or shorter
        d = Math.round(d);
        const i = Number(id.at(-1));
        if (id.startsWith('arm')) {
          const { one } = state, other = i ? one.from : one.from + one.size;
          const long = !hold.hand && turning ? one.long[i] : clamp(l, 0.3, Math.min(1.6, reach(d)));
          if (Math.abs(long - one.long[i]) > 0.01) forget(); // also with another length only: whether the angle has changed is for the student to measure
          one.long[i] = long;
          let size = full(i ? d - other : other - d);
          if (Math.abs(size - 90) <= exact && hold.hand) size = 90;
          if (Math.abs(size - 180) <= exact && hold.hand) size = 180;
          if (size < 2 || size > 358) size = one.size > 180 ? 358 : 2;
          if (size !== one.size) forget();
          if (i) one.size = size; else { one.from = full(other - size); one.size = size; }
        } else {
          const old = { ...state.cross };
          state.cross[i ? 't2' : 't1'] = full(d);
          const a = crossing();
          if (a < 8 || a > 172) state.cross = old; else if (a !== full(old.t2 - old.t1) % 180) forget();
        }
      }
      state.said = '';
      changed();
    },
    onEnd() { hold = null; setTimeout(changed, 0); },
    handles: () => {
      if (!place || state.torn) return [];
      const spot = (id, p, label) => ({ id, x: px(p.x), y: py(p.y), label });
      const names = { arm: T('End of arm', 'Ujung lengan'), line: T('End of line', 'Ujung garis'), corner: T('Corner', 'Titik') };
      return [...ends().map((e) => spot(e.id, e, `${names[e.id.slice(0, -1)]} ${state.mode === 'tri' ? 'ABC'[e.id.at(-1)] : Number(e.id.at(-1)) + 1}`)),
        spot('pro', state.pro, T('Protractor, middle mark: move', 'Busur derajat, tanda tengah: geser')), spot('knob', knob(), T('Protractor: turn', 'Busur derajat: putar'))];
    },
    keyStep: 3,
    cursor: 'default',
    hoverCursor: 'grab',
  });

  // ---- Controls
  const modeS = select({
    label: { en: 'On the paper', id: 'Di atas kertas' }, key: 'mode', value: 'one', onChange: setMode,
    options: [{ value: 'one', label: { en: 'One angle', id: 'Satu sudut' } }, { value: 'tri', label: { en: 'Triangle', id: 'Segitiga' } }, { value: 'cross', label: { en: 'Two crossing lines', id: 'Dua garis berpotongan' } }],
  });
  const layB = button({ label: { en: 'Protractor on the angle', id: 'Busur ke sudutnya' }, onClick: lay });
  const newB = button({ label: { en: 'New drawing', id: 'Gambar baru' }, onClick: newDrawing });
  const tearB = button({ label: { en: 'Tear off the corners', id: 'Sobek sudut-sudutnya' }, onClick: () => { state.tearing = !state.tearing; state.said = ''; if (reduced) state.torn = state.tearing ? 1 : 0; changed(); } });
  const checkB = button({ label: { en: 'Check', id: 'Periksa' }, primary: true, onClick: check });
  const reading = document.createElement('div'), fieldName = document.createElement('label'), field = document.createElement('input'), unit = document.createElement('span'), line = document.createElement('div');
  reading.style.cssText = 'display:grid;gap:4px';
  fieldName.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted)';
  fieldName.htmlFor = field.id = 'angles-reading';
  Object.assign(field, { type: 'text', inputMode: 'numeric', autocomplete: 'off', maxLength: 5 });
  field.className = 'btn';
  field.style.cssText = 'width:5em;min-height:44px;text-align:right;cursor:text;font-size:1rem';
  field.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  unit.textContent = '°';
  line.style.cssText = 'display:flex;align-items:center;gap:6px';
  line.append(field, unit, checkB.el);
  reading.append(fieldName, line);
  const names = document.createElement('div'), namesLine = document.createElement('div'), namesTitle = document.createElement('div');
  names.style.cssText = 'display:grid;gap:4px';
  names.setAttribute('role', 'group');
  names.setAttribute('aria-labelledby', namesTitle.id = 'angles-kind');
  namesTitle.textContent = T('What kind of angle is it?', 'Sudut apakah ini?');
  namesTitle.style.cssText = fieldName.style.cssText;
  namesLine.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
  for (const k of Object.keys(KINDS)) { const b = button({ label: KINDS[k].name, onClick: () => name(k) }); b.el.style.cssText = 'min-height:40px;padding:6px 10px'; namesLine.append(b.el); }
  names.append(namesTitle, namesLine);
  for (const b of [layB, newB, tearB, checkB]) b.el.style.minHeight = '44px';
  const degreesT = toggle({ label: { en: 'Show degrees', id: 'Tampilkan derajat' }, key: 'degrees', value: false, onChange: (on) => { state.degrees = on; state.said = ''; changed(); } });
  const lensT = toggle({ label: { en: 'Magnifying glass', id: 'Kaca pembesar' }, key: 'lens', value: false, onChange: (on) => { state.lens = on; if (on) { state.tearing = false; if (reduced) state.torn = 0; } changed(); } });
  const buttons = row(layB, newB, tearB);
  ctrlPanel.append(modeS.el, buttons, reading, names, row(degreesT, lensT));
  /** In one column (phone, tablet) all that changes or reads the picture comes right under it, then the message. */
  let stacked = null;
  function arrange() {
    names.style.display = state.mode === 'one' ? 'grid' : 'none';
    tearB.el.style.display = state.mode === 'tri' ? '' : 'none';
    const one = window.innerWidth < 1024 || document.body.classList.contains('is-embed');
    if (one === stacked) return;
    stacked = one;
    for (const e of [...modeS.el.children].slice(0, 2)) e.style.display = one ? 'none' : ''; // the menu says it by itself
    status.style.padding = one ? '0' : 'var(--space-3) var(--space-4)';
    ctrlPanel.prepend(modeS.el, buttons, reading, ...(one ? [status] : []), names);
    if (!one) main.append(status);
  }

  const lab = labPanel({
    title: { en: 'Lab: the three angles of a triangle', id: 'Lab: ketiga sudut segitiga' },
    filename: 'angles-data.csv',
    columns: [
      { key: 'A', label: { en: 'A (°)', id: 'A (°)' } },
      { key: 'B', label: { en: 'B (°)', id: 'B (°)' } },
      { key: 'C', label: { en: 'C (°)', id: 'C (°)' } },
      { key: 'sum', label: { en: 'A + B + C', id: 'A + B + C' } },
    ],
    graph: false,
    sheetRows: 5,
    predict: {
      en: 'You make one angle of a triangle larger. What happens to the other two angles? And what happens when you add all three?',
      id: 'Kamu memperbesar satu sudut segitiga. Apa yang terjadi pada dua sudut lainnya? Dan apa yang terjadi kalau ketiganya dijumlahkan?',
    },
    procedure: [
      { en: 'Choose Triangle. Lay the protractor on A, read, type the number and press Check. Do the same for B and C. Record.', id: 'Pilih Segitiga. Letakkan busur derajat di A, baca, ketik angkanya, dan tekan Periksa. Lakukan juga untuk B dan C. Catat.' },
      { en: 'Switch on Show degrees. Drag a corner to make a very flat triangle. Record.', id: 'Nyalakan Tampilkan derajat. Geser satu titik sudut sampai segitiganya sangat pipih. Catat.' },
      { en: 'Make a tall, narrow triangle. Record.', id: 'Buat segitiga yang tinggi dan sempit. Catat.' },
      { en: 'Press New drawing twice and record both triangles.', id: 'Tekan Gambar baru dua kali dan catat kedua segitiga itu.' },
      { en: 'Press Tear off the corners. What do the three corners make together?', id: 'Tekan Sobek sudut-sudutnya. Ketiga sudut itu bersama-sama membentuk apa?' },
    ],
    conclude: {
      en: 'What do you notice in the last column? Explain it with the torn corners. If your measured triangle is one or two degrees off: why?',
      id: 'Apa yang kamu lihat di kolom terakhir? Jelaskan dengan sudut-sudut yang disobek tadi. Kalau segitiga yang kamu ukur berbeda satu atau dua derajat: mengapa?',
    },
    source: () => {
      if (state.mode !== 'tri') throw new Error(T('This lab is about a triangle: choose Triangle first.', 'Lab ini tentang segitiga: pilih dulu Segitiga.'));
      const [A, B, C] = marks().map(shownValue);
      if ([A, B, C].includes(null)) throw new Error(T('Measure A, B and C first, or switch on Show degrees.', 'Ukur dulu A, B, dan C, atau nyalakan Tampilkan derajat.'));
      return { A, B, C, sum: Math.round((A + B + C) * 10) / 10 };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Time
  const animator = loop((dt) => {
    if (cv.width < 10 || cv.height < 10) return;
    if (seenResizes !== cv.resizes) {
      seenResizes = cv.resizes;
      layout();
      if (state.away) putAway();
      state.tri = state.tri.map((p) => ({ x: clamp(p.x, -place.u, place.u), y: clamp(p.y, -place.v, place.v) }));
      arrange();
      changed();
    }
    if (state.glide) {
      const g = state.glide;
      g.t = Math.min(1, g.t + dt / 0.55);
      const s = g.t * g.t * (3 - 2 * g.t);
      Object.assign(state.pro, { x: g.from.x + (g.goal.x - g.from.x) * s, y: g.from.y + (g.goal.y - g.from.y) * s, turn: full(g.from.turn + g.turn * s) });
      if (g.t === 1) { Object.assign(state.pro, g.goal); state.glide = null; changed(); }
      dirty = true;
    }
    const goal = state.tearing ? 1 : 0;
    if (state.torn !== goal) { state.torn = goal > state.torn ? Math.min(1, state.torn + dt / 1.1) : Math.max(0, state.torn - dt / 0.7); if (state.torn === goal) changed(); dirty = true; }
    if (dirty) { dirty = false; draw(); }
  });
  animator.start();
  return () => {
    animator.stop();
    cv.canvas.removeEventListener('pointerdown', markPointer, true);
    drag.destroy();
    cv.destroy();
  };
}
