import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, toggle, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { GAMELAN, ROOTS, SCALES, SHARPS, TUNE, hz, isBlack, names, octaveOf, recognise, solfa, toneOf } from './theory.js';
import { close, hush, strike } from './sound.js';
// Rendered with Blender for this sim. Three pictures show the same octave with some keys down.
import upPic from './up.webp';
import p1Pic from './p1.webp';
import p2Pic from './p2.webp';
import p3Pic from './p3.webp';
import saron7Pic from './saron7.webp';
import saron9Pic from './saron9.webp';
import gambangPic from './gambang.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#23272e', SOFT = '#5b6470', ROOT = '#f2b11b', NOTE = '#0f766e', STEP = { 1: '#b3261e', 2: '#0f5e9c' }, OTHER = '#6b3fa0';
// The keyboard picture: one octave is 16.45 cm wide (7 white keys of 2.35 cm), seen from 35 degrees above; it shows from 10.75 cm down to -2.35 cm.
const OCT = 16.45, HIGH = 10.75, LOW = -2.35, SIN = Math.sin((35 * Math.PI) / 180), COS = Math.cos((35 * Math.PI) / 180);
const DOWN = { p1: [0, 4, 7, 10], p2: [2, 5, 9], p3: [11, 1, 3, 6, 8] };
const WHITE = [0, 2, 4, 5, 7, 9, 11];
// The bars in the pictures: middle, width and length in cm; the picture is `wide` cm wide and shows from `hi` down to `lo`.
const PLACE = {
  saron7: { wide: 61.3, lo: -7.6, hi: 12.4, bars: [[-20.45, 7, 25], [-12.833, 6.733, 24.083], [-5.483, 6.467, 23.167], [1.6, 6.2, 22.25], [8.417, 5.933, 21.333], [14.967, 5.667, 20.417], [21.25, 5.4, 19.5]] },
  saron9: { wide: 75.2, lo: -7.6, hi: 12.4, bars: [[-27.4, 7, 25], [-19.75, 6.8, 24.312], [-12.3, 6.6, 23.625], [-5.05, 6.4, 22.938], [2, 6.2, 22.25], [8.85, 6, 21.562], [15.5, 5.8, 20.875], [21.95, 5.6, 20.188], [28.2, 5.4, 19.5]] },
  gambang: { wide: 47.5, lo: -7.9, hi: 12, bars: [[-18.75, 5, 27], [-13.093, 4.914, 26.143], [-7.521, 4.829, 25.286], [-2.036, 4.743, 24.429], [3.364, 4.657, 23.571], [8.679, 4.571, 22.714], [13.907, 4.486, 21.857], [19.05, 4.4, 21]] },
};
const cap = (s) => s[0].toUpperCase() + s.slice(1);
/** 1 half step is ½, 2 is 1, 3 is 1½. Steps between the keys get one decimal. */
const stepText = (s) => (Number.isInteger(s) ? `${s > 1 ? Math.floor(s / 2) : ''}${s % 2 ? '½' : ''}` : num(s / 2, 1));

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const [headline, stepLine, noteLine] = [0, 1, 2].map(() => status.appendChild(document.createElement('div')));
  headline.style.fontWeight = '600';
  main.append(canvasWrap, status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? w / (w * 0.7 + 128) : w / (w * 0.398 + 128)) });
  cv.canvas.setAttribute('role', 'img');

  const state = { root: 0, scale: 'major', own: [0, 2, 4, 5, 7, 9, 11], solfa: true, last: null, cursor: null, message: '' };
  let playing = null, ownFromLink = false, dirty = true, resizes = -1, speaking = 0;
  const down = new Map(); // what is struck now: 'k60' a piano key, 'b3' a bar; value: until when
  const pics = {};
  for (const [name, src] of Object.entries({ up: upPic, p1: p1Pic, p2: p2Pic, p3: p3Pic, saron7: saron7Pic, saron9: saron9Pic, gambang: gambangPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- What is chosen
  const gamelan = () => GAMELAN[state.scale] ?? null;
  const known = () => (state.scale === 'own' ? recognise(state.own) : state.scale); // the name of the notes, if they have one
  const steps = () => (state.scale === 'own' ? state.own : SCALES[state.scale].at);
  const base = () => 60 + state.root;
  /** The notes from the first one to its octave: tone number, name, do re mi. */
  function notes() {
    const g = gamelan();
    if (g) return octaveOf(g).map((m, i) => ({ m, name: i < g.count ? g.labels[g.first + i] : '1', high: i === g.count, bar: g.first + i < g.bars.length ? g.first + i : null }));
    const at = steps(), k = known(), scale = SCALES[k] ?? null, spelled = names(state.root, at, scale?.letters === undefined ? undefined : scale.letters);
    const list = !scale && spelled.some((n) => /[EB]♯|[CF]♭/.test(n)) ? names(state.root, at, null) : spelled; // in a scale without a name a white key keeps its plain name
    const dos = scale ? solfa(scale, getLocale()) : null;
    return [...at, 12].map((s, i) => ({ m: base() + s, name: list[i % at.length], sol: dos?.[i % at.length] ?? null }));
  }
  const gaps = (list = notes()) => list.slice(1).map((n, i) => { const d = n.m - list[i].m; return gamelan() ? Math.round(d * 100) / 100 : d; });
  /** B♯4 is the key C5, so the number belongs to the letter. */
  const octave = (n) => Math.floor(n.m / 12) - 1 + (n.name === 'B♯' ? -1 : n.name === 'C♭' ? 1 : 0);
  const pianoName = (m) => `${SHARPS[((m % 12) + 12) % 12]}${Math.floor(m / 12) - 1}`;
  const hertz = (f) => `${num(f, 1)}\u00a0Hz`;
  const barName = (g, i) => `${g.labels[i]}${g.octave[i] > 0 ? T(' (high)', ' (tinggi)') : g.octave[i] < 0 ? T(' (low)', ' (rendah)') : ''}`;

  // ---- Where things are
  function place() {
    const W = cv.width, H = cv.height, narrow = W < 600, span = narrow ? 14 : 24, slot = W / span, u = (slot * 12) / OCT, kb = u * (HIGH - LOW), g = gamelan();
    if (!g) return { W, H, narrow, span, slot, u, ky: H - kb, start: narrow ? base() - 1 + (isBlack(base()) ? 0 : ((WHITE.indexOf(state.root) + 0.5) * 12 / 7 - state.root - 0.5) / 2) : 59.5 };
    const p = PLACE[g.pic], used = p.bars.slice(g.first, g.first + g.count + 1), a = used[0][0] - used[0][1] / 2, b = used.at(-1)[0] + used.at(-1)[1] / 2;
    const link = narrow ? 58 : 66, room = Math.min(0.41 * H, H - link - 4 - u * (HIGH - 5.2 * SIN) - (narrow ? 24 : 28)), k = Math.min(room / (p.hi - p.lo), W / (narrow ? b - a + 2.4 : p.wide)), all = octaveOf(g);
    const mid = narrow ? (a + b) / 2 : 0, from = narrow ? all[0] : Math.min(all[0], toneOf(g.bars[0])), to = narrow ? all.at(-1) : Math.max(all.at(-1), toneOf(g.bars.at(-1)));
    const top = 4, foot = top + k * (p.hi - p.lo);
    return { W, H, narrow, span, slot, u, ky: foot + link, start: (from + to) / 2 - span / 2, k, p, top, foot, bx: (x) => W / 2 + (x - mid) * k, by: (up) => top + (p.hi - up) * k };
  }
  const X = (L, m) => (m - L.start) * L.slot; // the middle of key m; at the back all twelve keys are equally wide
  const edge = (L, n) => X(L, 12 * n) - L.slot / 2; // the left side of an octave
  const Y = (L, y, z = 0) => L.ky + (HIGH - y * SIN - z * COS) * L.u;
  function keyAt(L, x, y) {
    if (y < L.ky) return null;
    const n = Math.floor((x - edge(L, 0)) / (12 * L.slot)), in_ = x - edge(L, n);
    if (y < Y(L, 5.1)) for (const k of [1, 3, 6, 8, 10]) if (Math.abs(in_ - (k + 0.5) * L.slot) < 0.72 * L.u) return 12 * n + k;
    return 12 * n + WHITE[Math.min(6, Math.floor(in_ / (2.35 * L.u)))];
  }
  function barAt(L, x, y) {
    if (!L.p || y > L.foot) return null;
    const i = L.p.bars.findIndex(([c, w, l]) => Math.abs(x - L.bx(c)) <= (w / 2 + 0.35) * L.k && Math.abs(y - L.by(3.6)) <= l * 0.31 * L.k);
    return i < 0 ? null : i;
  }
  const visible = (L) => { const list = []; for (let m = Math.ceil(L.start); X(L, m) < L.W; m++) list.push(m); return list; };

  // ---- Sound and text
  const now = () => performance.now();
  /** Strikes a piano key or a bar. */
  function hit(what, id, seconds = 0.5) {
    const g = gamelan();
    if (what === 'b') { strike(g.bars[id], g.wood ? 'wood' : 'bronze', seconds); state.last = { bar: id }; } else { strike(hz(id), 'piano', seconds); state.last = { m: id }; }
    down.clear();
    down.set(what + id, now() + seconds * 850);
    dirty = true;
    write();
  }
  function stop() {
    if (!playing) return;
    clearTimeout(playing.timer);
    playing = null;
    hush();
    labels();
  }
  function play(which, list, beat) {
    const same = playing?.which === which;
    stop();
    if (same) return;
    const go = (i) => {
      if (i === list.length) { stop(); return; }
      playing.at = i;
      const [what, id, beats = 1] = list[i];
      hit(what, id, beat * beats);
      playing.timer = setTimeout(() => go(i + 1), beat * beats * 1000);
    };
    playing = { which, at: 0, timer: 0 };
    state.message = '';
    labels();
    go(0);
  }

  const say = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  function title() {
    const g = gamelan(), list = notes();
    if (g) return cap(tr(g.name));
    const k = known();
    if (k) return `${list[0].name} ${tr(SCALES[k].name)}`;
    return T(`My own scale from ${list[0].name}`, `Tangga nadaku dari ${list[0].name}`);
  }
  function noteText() {
    const g = gamelan(), last = state.last, list = notes();
    if (!last) return g ? T('Press a bar or a piano key to hear it.', 'Tekan sebuah bilah atau tuts piano untuk mendengarnya.') : state.scale === 'own' ? T('Press a key to put it into your scale or to take it out.', 'Tekan sebuah tuts untuk memasukkannya ke tangga nadamu atau mengeluarkannya.') : T('Press a key to hear it.', 'Tekan sebuah tuts untuk mendengarnya.');
    if (last.bar != null && g) {
      const f = g.bars[last.bar], m = toneOf(f), near = Math.round(m), off = Math.round((m - near) * 10) / 10;
      const where = off === 0 ? T('almost the same', 'hampir sama') : off > 0 ? T(`this bar is ${num(off, 1)} of a half step higher`, `bilah ini ${num(off, 1)} kali setengah nada lebih tinggi`) : T(`this bar is ${num(-off, 1)} of a half step lower`, `bilah ini ${num(-off, 1)} kali setengah nada lebih rendah`);
      return T(`Tone ${barName(g, last.bar)}: ${hertz(f)}. Nearest piano key ${pianoName(near)}: ${hertz(hz(near))}, ${where}.`, `Nada ${barName(g, last.bar)}: ${hertz(f)}. Tuts piano terdekat ${pianoName(near)}: ${hertz(hz(near))}, ${where}.`);
    }
    const m = last.m, f = hertz(hz(m));
    if (g) return `${pianoName(m)}: ${f}.`;
    const n = list.find((x) => x.m === m) ?? list.find((x) => (x.m - m) % 12 === 0), name = n ? `${n.name}${octave({ ...n, m })}` : pianoName(m), first = `${list[0].name}${octave(list[0])}`, d = m - base(), many = Math.abs(d);
    const out = state.scale === 'own' ? (playing ? '' : n ? T(' It belongs to your scale now.', ' Nada ini sekarang ada di tangga nadamu.') : T(' It is not in your scale now.', ' Nada ini sekarang tidak ada di tangga nadamu.')) : n ? '' : T(' It does not belong to this scale.', ' Nada ini tidak termasuk tangga nada ini.');
    if (d === 0) return T(`${name}: ${f}. The first note.`, `${name}: ${f}. Nada pertama.`);
    if (d === 12) return T(`${name}: ${f}. The octave: twice the frequency of ${first}.`, `${name}: ${f}. Oktafnya: dua kali frekuensi ${first}.`);
    return T(`${name}: ${f}. ${many} half ${many === 1 ? 'step' : 'steps'} ${d > 0 ? 'above' : 'below'} ${first}.`, `${name}: ${f}. ${many === 1 ? 'Setengah nada' : `${many} kali setengah nada`} di ${d > 0 ? 'atas' : 'bawah'} ${first}.`) + out;
  }
  function write() {
    const g = gamelan(), list = notes(), k = known();
    say(headline, `${title()}: ${list.map((n) => n.name).join(' ')}`);
    say(stepLine, `${T('Steps', 'Langkah')}: ${gaps(list).map(stepText).join('  ')}  (${g ? T('1 = a whole step', '1 = satu nada') : T('1 = a whole step, ½ = a half step', '1 = satu nada, ½ = setengah nada')})`);
    say(noteLine, state.message || noteText());
    say(aboutLine, g ? `${tr(g.about)} ${g.bars.length === g.count ? T('The high 1 is not on this instrument. It is drawn at twice the frequency of 1.', 'Nada 1 tinggi tidak ada pada alat ini. Letaknya digambar pada dua kali frekuensi 1.') : ''}`
      : state.scale === 'own' ? (k ? T(`These steps have a name: ${tr(SCALES[k].name)}.`, `Langkah-langkah ini punya nama: ${tr(SCALES[k].name)}.`) : state.own.join() === '0,4,5,7,11' ? T('School books write pelog in this way. Compare it with a measured pelog.', 'Buku sekolah menuliskan pelog dengan cara ini. Bandingkan dengan pelog yang diukur.') : T('These steps are not in the list of scales.', 'Langkah-langkah ini tidak ada dalam daftar tangga nada.')) : tr(SCALES[k].about));
    if (!speaking) speaking = setTimeout(() => {
      speaking = 0;
      const all = notes(), about = `${title()}: ${all.map((n) => n.name).join(', ')}. ${T('Steps', 'Langkah')}: ${gaps(all).map(stepText).join(', ')}.`;
      cv.canvas.setAttribute('aria-label', `${gamelan() ? T(`A gamelan instrument above a piano keyboard. Lines lead from its bars to their pitch between the piano keys. ${about}`, `Alat gamelan di atas papan tuts piano. Garis menghubungkan bilahnya dengan tinggi nadanya di antara tuts piano. ${about}`) : T(`A piano keyboard with stickers on the notes of the scale. ${about}`, `Papan tuts piano dengan stiker pada nada-nada tangga nada. ${about}`)} ${T('The arrow keys choose a key or a bar, Enter strikes it.', 'Tombol panah memilih tuts atau bilah, Enter membunyikannya.')}`);
    }, 500);
  }

  // ---- Picture
  function plainKeys(ctx, L, n) {
    const x0 = edge(L, n), w = 2.35 * L.u, lit = (k) => down.has(`k${12 * n + k}`);
    WHITE.forEach((k, i) => { ctx.fillStyle = lit(k) ? '#e6dfc8' : '#fbfaf5'; ctx.fillRect(x0 + i * w, Y(L, 15.6), w - 1, Y(L, 0, -2.4) - Y(L, 15.6)); ctx.strokeStyle = '#55585e'; ctx.lineWidth = 1; ctx.strokeRect(x0 + i * w + 0.5, Y(L, 15.6), w - 1, Y(L, 0, -2.4) - Y(L, 15.6)); });
    for (const k of [1, 3, 6, 8, 10]) { ctx.fillStyle = lit(k) ? '#4a4f58' : '#17191d'; ctx.fillRect(x0 + (k + 0.5) * L.slot - 0.56 * L.u, Y(L, 15.6), 1.12 * L.u, Y(L, 5.2) - Y(L, 15.6)); }
  }
  function keyboard(ctx, L) {
    const w = 12 * L.slot, h = L.u * (HIGH - LOW), ready = pics.up && pics.p1 && pics.p2 && pics.p3;
    ctx.fillStyle = '#17181b'; ctx.fillRect(0, L.ky, L.W, L.H - L.ky);
    for (let n = Math.floor((L.start - 1) / 12); edge(L, n) < L.W; n++) {
      if (edge(L, n + 1) <= 0) continue;
      if (!ready) { plainKeys(ctx, L, n); continue; }
      ctx.drawImage(pics.up, edge(L, n) - 0.3, L.ky, w + 0.6, h);
    }
    if (ready) for (const [id] of down) {
      if (id[0] !== 'k') continue;
      const m = +id.slice(1), n = Math.floor(m / 12), k = m - 12 * n, i = WHITE.indexOf(k), x0 = edge(L, n);
      ctx.save(); ctx.beginPath();
      if (i >= 0) ctx.rect(x0 + i * 2.35 * L.u, L.ky, 2.35 * L.u, h); else ctx.rect(x0 + (k + 0.5) * L.slot - 0.78 * L.u, L.ky, 1.56 * L.u, Y(L, 4.6) - L.ky);
      ctx.clip();
      ctx.drawImage(pics[Object.keys(DOWN).find((p) => DOWN[p].includes(k))], x0 - 0.3, L.ky, w + 0.6, h);
      ctx.restore();
    }
  }
  /** The middle of a key where its sticker lies. */
  function spot(L, m) {
    const n = Math.floor(m / 12), k = m - 12 * n, i = WHITE.indexOf(k), pressed = down.has(`k${m}`) ? 0.45 * L.u : 0;
    return i >= 0 ? { x: edge(L, n) + (i + 0.5) * 2.35 * L.u, y: Y(L, 1.9) + pressed, black: false } : { x: X(L, m), y: Y(L, 7.4, 1.2) + pressed, black: true };
  }
  function sticker(ctx, L, m, text, color, on) {
    const s = spot(L, m), r = L.narrow ? 14 : Math.min(18, L.slot * 0.52), wide = s.black ? (L.narrow ? 12.5 : Math.min(15, L.slot * 0.45)) : r;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1;
    ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(s.x - wide, s.y - r, 2 * wide, 2 * r, wide); ctx.fill();
    ctx.restore();
    if (on) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(s.x - wide - 2, s.y - r - 2, 2 * wide + 4, 2 * r + 4, wide + 2); ctx.stroke(); }
    ctx.fillStyle = color === ROOT ? INK : '#fff'; ctx.textAlign = 'center'; ctx.font = `700 ${L.narrow ? 13 : 15}px ${FONT}`;
    ctx.fillText(text, s.x, s.y + (L.narrow ? 4.6 : 5.4));
  }
  const paper = (ctx, L) => { const g = ctx.createLinearGradient(0, 0, 0, L.ky); g.addColorStop(0, '#fbf8f1'); g.addColorStop(1, '#eee6d6'); ctx.fillStyle = g; ctx.fillRect(0, 0, L.W, L.H); };
  const colorOf = (s) => STEP[s] ?? OTHER;

  function piano(ctx, L) {
    const list = notes(), sol = state.solfa && list[0].sol, y0 = L.ky - (sol ? (L.narrow ? 24 : 28) : 8), size = L.narrow ? 13 : 15;
    ctx.textAlign = 'left'; ctx.fillStyle = INK; ctx.font = `700 ${L.narrow ? 16 : 20}px ${FONT}`;
    ctx.fillText(title(), L.narrow ? 10 : 16, L.narrow ? 22 : 28);
    const struck = [...down.keys()].find((k) => k[0] === 'k'), at = struck ? list.findIndex((n) => n.m === +struck.slice(1)) : -1;
    gaps(list).forEach((d, i) => { // one arc for each step
      const a = X(L, list[i].m), b = X(L, list[i + 1].m), high = Math.min(38, 13 + (b - a) * (L.narrow ? 0.48 : 0.34)), on = playing && at === i + 1;
      ctx.strokeStyle = colorOf(d); ctx.lineWidth = on ? 4.5 : 2.2;
      ctx.beginPath(); ctx.moveTo(a + 1.5, y0); ctx.bezierCurveTo(a + 1.5, y0 - high * 1.33, b - 1.5, y0 - high * 1.33, b - 1.5, y0); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = colorOf(d); ctx.font = `700 ${size}px ${FONT}`;
      ctx.fillText(stepText(d), (a + b) / 2, y0 - high - 6);
    });
    list.forEach((n, i) => {
      const x = X(L, n.m), end = i === 0 || i === list.length - 1;
      ctx.fillStyle = end ? '#a87400' : NOTE; ctx.beginPath(); ctx.arc(x, y0, 3, 0, 7); ctx.fill();
      if (sol) { ctx.textAlign = 'center'; ctx.fillStyle = INK; ctx.font = `${end ? 700 : 600} ${L.narrow ? 12 : 14}px ${FONT}`; ctx.fillText(n.sol, x, L.ky - 8); }
    });
    keyboard(ctx, L);
    const inside = new Set(list.map((n) => n.m));
    for (const m of visible(L)) { // the same notes in the next octave
      if (inside.has(m) || !steps().includes((((m - base()) % 12) + 12) % 12)) continue;
      const s = spot(L, m);
      ctx.fillStyle = (m - base()) % 12 === 0 ? ROOT : s.black ? '#5fb5ab' : NOTE; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.arc(s.x, s.y, L.narrow ? 4 : 5, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
    list.forEach((n, i) => sticker(ctx, L, n.m, n.name, i === 0 || i === list.length - 1 ? ROOT : NOTE, down.has(`k${n.m}`)));
  }

  function saron(ctx, L) {
    const g = gamelan(), { p, k } = L, list = notes(), pic = pics[g.pic], struck = [...down.keys()][0];
    const x = L.bx(-p.wide / 2), w = p.wide * k, h = (p.hi - p.lo) * k;
    if (pic) ctx.drawImage(pic, x, L.top, w, h);
    else { ctx.fillStyle = '#6b2a1e'; ctx.fillRect(x, L.by(3), w, h * 0.42); p.bars.forEach(([c, bw, l]) => { ctx.fillStyle = g.wood ? '#9a6236' : '#c99a45'; ctx.fillRect(L.bx(c - bw / 2), L.by(3.6 + l * 0.31), bw * k, l * 0.62 * k); }); }
    const on = (i) => struck === `b${i}`, ruler = L.ky - (L.narrow ? 19 : 22);
    // each bar leads to its pitch
    const lines = g.bars.map((f, i) => ({ i, m: toneOf(f), inside: i >= g.first && i <= g.first + g.count }));
    for (const { i, m, inside } of lines) {
      const a = L.bx(p.bars[i][0]), b = X(L, m);
      if (a < 0 || a > L.W || b < 0 || b > L.W) continue;
      ctx.strokeStyle = on(i) ? '#b3261e' : inside ? NOTE : 'rgba(91,100,112,.55)'; ctx.lineWidth = on(i) ? 4 : inside ? 2 : 1.3;
      const y = L.by(3.0 - p.bars[i][2] * 0.3); ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(a, L.foot); ctx.bezierCurveTo(a, (L.foot + ruler) / 2 + 6, b, (L.foot + ruler) / 2 - 6, b, ruler); ctx.stroke();
    }
    p.bars.forEach(([c, bw], i) => { // the number on each bar, with a dot above for high and below for low, as in gamelan notation
      const bx = L.bx(c), y = L.by(3.4), r = Math.min(13, bw * k * 0.36);
      if (bx < 8 || bx > L.W - 8) return;
      if (on(i)) { ctx.fillStyle = 'rgba(255,224,130,.4)'; ctx.strokeStyle = '#b3261e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(L.bx(c - bw / 2), L.by(3.6 + p.bars[i][2] * 0.31), bw * k, p.bars[i][2] * 0.62 * k, 5); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = g.octave[i] === 0 && i === g.first || (i === g.first + g.count) ? ROOT : '#fffaf0'; ctx.beginPath(); ctx.arc(bx, y, r + 2, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(35,39,46,.65)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = `700 ${Math.round(r * 1.15) + 1}px ${FONT}`; ctx.fillText(g.labels[i], bx, y + r * 0.45);
      if (g.octave[i]) { ctx.beginPath(); ctx.arc(bx, y - g.octave[i] * r * 0.86 + (g.octave[i] > 0 ? 1 : 1), 1.7, 0, 7); ctx.fill(); }
    });
    keyboard(ctx, L);
    // where the pitch falls between the keys
    const needle = Y(L, 6.6, 1.2);
    for (const { i, m, inside } of lines) {
      const b = X(L, m);
      if (b < 4 || b > L.W - 4 || (!inside && L.narrow)) continue;
      ctx.lineWidth = on(i) ? 5 : inside ? 4 : 2.6; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.moveTo(b, ruler); ctx.lineTo(b, needle); ctx.stroke();
      ctx.lineWidth = on(i) ? 3 : inside ? 2.2 : 1.2; ctx.strokeStyle = on(i) ? '#b3261e' : inside ? '#0a8f7f' : SOFT; ctx.stroke();
    }
    const last = list.at(-1);
    if (last.bar == null) { // the high 1 that was not measured
      const b = X(L, last.m);
      ctx.setLineDash([4, 4]); ctx.lineWidth = 3.4; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.moveTo(b, ruler); ctx.lineTo(b, needle); ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = '#a87400'; ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.font = `700 ${L.narrow ? 12 : 14}px ${FONT}`; ctx.textAlign = 'center';
    gaps(list).forEach((d, i) => { ctx.fillStyle = INK; ctx.fillText(stepText(d), (X(L, list[i].m) + X(L, list[i + 1].m)) / 2, L.ky - 7); });
    for (const n of list) { const b = X(L, n.m); ctx.fillStyle = n.name === '1' ? ROOT : NOTE; ctx.beginPath(); ctx.arc(b, ruler, L.narrow ? 4.5 : 5.5, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; ctx.stroke(); }
    if (last.bar == null) { const b = X(L, last.m); ctx.fillStyle = INK; ctx.font = `700 ${L.narrow ? 13 : 15}px ${FONT}`; ctx.fillText('1', b, ruler - 9); ctx.beginPath(); ctx.arc(b, ruler - (L.narrow ? 22 : 24), 1.7, 0, 7); ctx.fill(); }
    // names of the white keys
    ctx.font = `600 ${L.narrow ? 11 : 13}px ${FONT}`; ctx.fillStyle = '#4a515b';
    for (const m of visible(L)) if (!isBlack(m)) { const s = spot(L, m); if (s.x > 14 && s.x < L.W - 14) ctx.fillText(pianoName(m), s.x, Math.min(L.H - 9, Y(L, 0.6))); }
  }

  function draw() {
    const { ctx } = cv, L = place();
    ctx.clearRect(0, 0, L.W, L.H);
    paper(ctx, L);
    if (gamelan()) saron(ctx, L); else piano(ctx, L);
    if (state.cursor && document.activeElement === cv.canvas) { // the place of the arrow keys
      let r;
      if (state.cursor[0] === 'b' && L.p) { const [c, bw, l] = L.p.bars[+state.cursor.slice(1)]; r = [L.bx(c - bw / 2) - 2, L.by(3.6 + l * 0.31) - 2, bw * L.k + 4, l * 0.62 * L.k + 4]; } else if (state.cursor[0] === 'k') { const s = spot(L, +state.cursor.slice(1)), q = (s.black ? 0.75 : 1.12) * L.u; r = [s.x - q, s.black ? Y(L, 15.6, 1.2) : Y(L, 5), 2 * q, s.black ? Y(L, 5.2) - Y(L, 15.6, 1.2) : Math.min(L.H - 3, Y(L, 0)) - Y(L, 5)]; }
      if (r) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(...r, 5); ctx.stroke(); ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 2.6; ctx.stroke(); }
    }
    ctx.textAlign = 'left';
  }

  // ---- Controls
  const upper = (o) => ({ en: cap(o.en), id: cap(o.id) });
  const rootSelect = select({ label: { en: 'Starts on', id: 'Mulai dari' }, key: 'root-note', value: '0', options: ROOTS.map((label, i) => ({ value: String(i), label })), onChange: (v) => { state.root = +v; changed(); } });
  const LONG = { major: { en: 'Major (Ionian)', id: 'Mayor (Ionian)' }, 'natural-minor': { en: 'Natural minor (Aeolian)', id: 'Minor asli (Aeolian)' }, own: { en: 'My own scale', id: 'Tangga nadaku sendiri' } };
  const scaleSelect = select({
    label: { en: 'Scale', id: 'Tangga nada' }, key: 'scale-mode', value: 'major',
    options: [...Object.keys(SCALES).map((value) => ({ value, label: LONG[value] ?? upper(SCALES[value].name) })), { value: 'own', label: LONG.own }, ...Object.keys(GAMELAN).map((value) => ({ value, label: upper(GAMELAN[value].name) }))],
    onChange: (v) => {
      if (v === 'own' && state.scale !== 'own' && !ownFromLink) state.own = gamelan() ? [0] : [...steps()]; // go on from the notes that are there
      state.scale = v;
      changed();
    },
  });
  const pair = document.createElement('div');
  pair.style.cssText = 'display:grid;grid-template-columns:minmax(96px,2fr) minmax(0,5fr);gap:var(--space-3)';
  for (const s of [rootSelect, scaleSelect]) { s.el.style.minWidth = '0'; s.el.querySelector('select').style.width = '100%'; pair.appendChild(s.el); }
  const first = document.createElement('div'); // the menus and the play buttons
  first.style.cssText = 'display:grid;gap:var(--space-3)';
  first.appendChild(pair);
  ctrlPanel.appendChild(first);
  /** Where the controls stand below the picture (phone, tablet), the first ones come directly under it. */
  function seat() {
    const below = ctrlPanel.getBoundingClientRect().top >= main.getBoundingClientRect().bottom - 2;
    if (below === (first.parentElement === main)) return;
    first.style.padding = below ? 'var(--space-3) var(--space-4) 0' : '';
    if (below) status.before(first); else ctrlPanel.prepend(first);
  }

  const playButton = button({ label: { en: '▶ Play the scale', id: '▶ Mainkan tangga nada' }, primary: true, onClick: () => { const list = notes(); play('scale', list.map((n) => (n.bar != null ? ['b', n.bar] : ['k', n.m])).filter(([w]) => !gamelan() || w === 'b'), 0.5); } });
  const tuneButton = button({ label: { en: '▶ Play a tune', id: '▶ Mainkan lagu' }, onClick: () => {
    const list = notes();
    if (list.length !== 8) { stop(); state.message = T('The tune needs a scale of seven notes. This one has another number.', 'Lagu ini memerlukan tangga nada dengan tujuh nada. Jumlah nada di sini berbeda.'); write(); return; }
    play('tune', TUNE.map(([n, beats]) => ['k', list[n - 1].m, beats]), 0.45);
  } });
  const nearButton = button({ label: { en: '▶ Nearest piano keys', id: '▶ Tuts piano terdekat' }, onClick: () => play('near', notes().filter((n) => n.bar != null).map((n) => ['k', Math.round(n.m)]), 0.5) });
  const solfaToggle = toggle({ label: { en: 'Show do re mi', id: 'Tampilkan do re mi' }, key: 'do-re-mi', value: true, onChange: (on) => { state.solfa = on; dirty = true; } });
  const again = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { stop(); state.root = 0; state.scale = 'major'; state.own = [0, 2, 4, 5, 7, 9, 11]; ownFromLink = false; solfaToggle.value = state.solfa = true; changed(); } });
  first.appendChild(row(playButton, tuneButton, nearButton));
  ctrlPanel.appendChild(row(solfaToggle, again));
  const [aboutLine, hint] = [0, 1].map(() => {
    const p = document.createElement('p');
    p.style.cssText = 'margin:0;color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
    return ctrlPanel.appendChild(p);
  });
  function labels() {
    playButton.label = playing?.which === 'scale' ? { en: '■ Stop', id: '■ Berhenti' } : { en: '▶ Play the scale', id: '▶ Mainkan tangga nada' };
    tuneButton.label = playing?.which === 'tune' ? { en: '■ Stop', id: '■ Berhenti' } : { en: '▶ Play a tune', id: '▶ Mainkan lagu' };
    nearButton.label = playing?.which === 'near' ? { en: '■ Stop', id: '■ Berhenti' } : { en: '▶ Nearest piano keys', id: '▶ Tuts piano terdekat' };
  }
  function changed() {
    stop();
    down.clear();
    state.last = null; state.cursor = null; state.message = '';
    rootSelect.value = String(state.root); scaleSelect.value = state.scale;
    const g = gamelan();
    tuneButton.el.style.display = g ? 'none' : ''; nearButton.el.style.display = g ? '' : 'none';
    for (const c of [rootSelect, solfaToggle]) { c.el.querySelector('select, input').disabled = !!g; c.el.style.opacity = g ? 0.5 : ''; }
    hint.style.display = g || state.scale === 'own' || cv.width >= 600 ? '' : 'none';
    hint.textContent = g ? T('The bars were tuned when the instrument was made, so “Starts on” and “do re mi” are switched off here. Gamelan tones have numbers.', 'Bilah gamelan dilaras saat dibuat, jadi “Mulai dari” dan “do re mi” dimatikan di sini. Nada gamelan memakai angka.')
      : state.scale === 'own' ? T('Press keys to put notes in or take them out. The first note and its octave stay. Do re mi is shown when your steps have a name.', 'Tekan tuts untuk memasukkan atau mengeluarkan nada. Nada pertama dan oktafnya tetap ada. Do re mi muncul jika langkah-langkahmu punya nama.')
        : T('Small dots: the same notes, one octave higher or lower.', 'Titik kecil: nada yang sama, satu oktaf lebih tinggi atau lebih rendah.');
    write();
    dirty = true;
  }
  registerParam('own-notes', {
    get: () => (state.scale === 'own' ? state.own.join('-') : ''), initial: '',
    set: (text) => {
      const at = [...new Set(String(text).split('-').map(Number).filter((n) => Number.isInteger(n) && n > 0 && n < 12))].sort((a, b) => a - b);
      state.own = [0, ...at]; ownFromLink = true;
      if (state.scale === 'own') changed();
    },
  });

  const lab = labPanel({
    title: { en: 'What makes a scale?', id: 'Apa yang membentuk tangga nada?' },
    filename: 'scales-modes-data.csv',
    predict: {
      en: 'C major uses only white keys. You start major on another white key, for example on D. Which of these stays the same as in C major: the number of black keys, the steps from note to note, or both? Why do you think so?',
      id: 'C mayor hanya memakai tuts putih. Sekarang tangga nada mayor dimulai dari tuts putih lain, misalnya dari D. Mana yang tetap sama seperti pada C mayor: banyaknya tuts hitam, langkah dari nada ke nada, atau keduanya? Mengapa menurutmu begitu?',
    },
    procedure: [
      { en: 'Press “Start again”. This is C major. Play the scale, then record.', id: 'Tekan “Mulai lagi”. Ini C mayor. Mainkan tangga nadanya, lalu catat.' },
      { en: 'Leave the scale on major. Start on D and on two other notes. Play and record each time.', id: 'Biarkan tangga nadanya mayor. Mulai dari D dan dari dua nada lain. Mainkan dan catat setiap kali.' },
      { en: 'Start on D again. Look in the list for a scale of seven notes that uses white keys only. Record it. Do the same for the start on E.', id: 'Mulai lagi dari D. Cari dalam daftar tangga nada dengan tujuh nada yang hanya memakai tuts putih. Catat. Lakukan hal yang sama untuk awal E.' },
      { en: 'Choose one slendro and one pelog. Listen and record each.', id: 'Pilih satu slendro dan satu pelog. Dengarkan dan catat masing-masing.' },
    ],
    columns: [
      { key: 'start', label: { en: 'Start', id: 'Awal' } },
      { key: 'scale', label: { en: 'Scale', id: 'Tangga nada' }, format: (id) => (id === 'own' ? T('my own', 'buatanku') : GAMELAN[id] ? tr(GAMELAN[id].short) : SCALES[id] ? tr(SCALES[id].name) : id) },
      { key: 'steps', label: { en: 'Steps', id: 'Langkah' }, format: (s) => String(s).split('-').map((x) => stepText(Number(x))).join(' ') },
      { key: 'black', label: { en: 'Black keys', id: 'Tuts hitam' }, format: (n) => (n === '' || n == null ? '–' : num(n, 0)) },
    ],
    graph: false,
    sheetRows: 8,
    conclude: {
      en: 'What is the same in every major scale, and what changes? Give two rows as evidence. How do you get another scale without a single black key? How do the steps of slendro and pelog differ from those of the piano?',
      id: 'Apa yang sama pada setiap tangga nada mayor, dan apa yang berubah? Pakai dua baris sebagai bukti. Bagaimana mendapatkan tangga nada lain tanpa satu pun tuts hitam? Apa beda langkah slendro dan pelog dengan langkah pada piano?',
    },
    source: () => {
      const g = gamelan(), list = notes();
      return { start: list[0].name, scale: known() && state.scale === 'own' ? known() : state.scale, steps: gaps(list).join('-'), black: g ? '' : list.slice(0, -1).filter((n) => isBlack(n.m)).length };
    },
  });
  // the row of steps may go on in a second line, so that the table fits on a phone
  lab.el.querySelector('table').classList.add('scale-steps');
  const wrap = document.createElement('style');
  wrap.textContent = '.scale-steps th, .scale-steps td { white-space: normal; padding-inline: 5px; } .scale-steps td:nth-child(4) { min-width: calc(13ch + 12px); text-align: left; }';
  ctrlPanel.append(wrap, lab.el);

  // ---- Press a key or a bar
  function press(what, id) {
    stop();
    state.message = '';
    if (what === 'k' && state.scale === 'own') {
      const at = (((id - base()) % 12) + 12) % 12;
      if (at) state.own = state.own.includes(at) ? state.own.filter((s) => s !== at) : [...state.own, at].sort((a, b) => a - b);
    }
    hit(what, id, 0.7);
  }
  const under = (e) => { const p = cv.at(e), L = place(), b = barAt(L, p.x, p.y), k = b == null ? keyAt(L, p.x, p.y) : null; return b != null ? ['b', b] : k != null ? ['k', k] : null; };
  cv.canvas.tabIndex = 0;
  cv.canvas.addEventListener('click', (e) => { const it = under(e); if (it) press(...it); });
  cv.canvas.addEventListener('pointermove', (e) => { cv.canvas.style.cursor = under(e) ? 'pointer' : ''; });
  cv.canvas.addEventListener('keydown', (e) => {
    const L = place(), g = gamelan(), keys = visible(L).filter((m) => { const x = spot(L, m).x; return x > 4 && x < L.W - 4; });
    const kind = state.cursor?.[0] ?? (g ? 'b' : 'k'), id = state.cursor ? +state.cursor.slice(1) : null;
    const bars = g ? g.bars.map((_, i) => i).filter((i) => { const x = L.bx(L.p.bars[i][0]); return x > 8 && x < L.W - 8; }) : [], list = kind === 'b' ? bars : keys, first = kind === 'b' ? g.first : base();
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') state.cursor = kind + (id == null ? first : list[Math.max(0, Math.min(list.length - 1, list.indexOf(id) + (e.key === 'ArrowRight' ? 1 : -1)))]);
    else if (g && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) state.cursor = e.key === 'ArrowDown' ? `k${Math.round(notes()[0].m)}` : `b${g.first}`;
    else if (e.key === 'Enter' || e.key === ' ') { if (id == null) state.cursor = kind + first; press(kind, id ?? first); } else return;
    e.preventDefault();
    dirty = true;
  });
  for (const type of ['focus', 'blur']) cv.canvas.addEventListener(type, () => { dirty = true; });

  changed();
  const animator = loop(() => {
    if (cv.resizes !== resizes) { resizes = cv.resizes; seat(); dirty = true; }
    for (const [id, until] of down) if (now() > until) { down.delete(id); dirty = true; }
    if (!dirty) return;
    dirty = false;
    draw();
  });
  animator.start();
  return () => { stop(); animator.stop(); clearTimeout(speaking); close(); cv.destroy(); };
}
