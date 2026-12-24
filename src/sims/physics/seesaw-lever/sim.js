import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { PEOPLE, MARKS, STEP, AXLE, SEAT, STOP, person, effect, turn, result, atRest } from './model.js';
// Rendered with Blender for this sim.
import parkUrl from './park.webp';
import peopleUrl from './people.webp';
import thingsUrl from './things.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#1f2937';

// The rendered pictures: pixels per metre, and where each thing lies in things.webp with its lower left corner in metres.
const PPM = 340;
const FIGURE = { x0: -0.4, top: 1.06, w: 306, h: 537 };          // one person in people.webp; the seat is at (0, 0)
const THING = {
  board: { x: 0, y: 0, w: 1564, h: 61, x0: -2.3, top: 0.08 },    // (0, 0) = middle of the upper side
  beam: { x: 0, y: 65, w: 1666, h: 150, x0: -2.45, top: 0.08 },
  stand: { x: 0, y: 219, w: 354, h: 337, x0: -0.52, top: AXLE + SEAT }, // (0, 0) = on the ground
  post: { x: 358, y: 219, w: 95, h: 326, x0: -0.14, top: AXLE + SEAT },
  tyre: { x: 457, y: 219, w: 245, h: 150, x0: -0.36, top: 0.36 },
};
const PARK = { half: 2.45, up: 2.42, down: 0.42 };               // what park.webp shows around the foot of the stand, in metres
const HALF = 2.25, TYRE = 1.95, POST = 2.16;                     // metres from the middle
const KEY = 3.137;                                               // an arrow key moves by this odd number, so that it can be told from a finger

export function mount(rootEl) {
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const START = { L: { who: 'raka', mark: 2 }, R: { who: 'sari', mark: 2 } };
  const seats = structuredClone(START);
  const state = { free: false, angle: 0, speed: 0, numbers: false };
  let chosen = null;          // tapped once: the next tap says where to sit
  let held = null;            // being dragged: { id, x, y, dx, dy, far, before, on }
  let hint = null;            // a sentence about the last thing that was done
  let dirty = true;

  const cv = createCanvas(picture, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  const pics = {};
  for (const [name, src] of Object.entries({ park: parkUrl, people: peopleUrl, things: thingsUrl })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 600, m = Math.min((W - (narrow ? 4 : 16)) / 4.62, 180), label = narrow ? 32 : 22;
    const ground = Math.round(2.17 * m + label + 8), ruler = ground + Math.max(12, Math.round(0.11 * m)), rulerH = narrow ? 20 : 24, scene = ruler + rulerH + 20;
    const k = Math.min(84, W / 6 / 1.12), trayH = Math.round(1.24 * k + 44);
    return { W, H: scene + trayH + 6, narrow, m, mid: W / 2, ground, ruler, rulerH, scene, k, trayY: scene, trayH, seatY: scene + 6 + 0.84 * k, cell: Math.min(W, 860) / 6 };
  }
  let view = layout(600);
  /** A place on the board, `s` metres to the right of the middle and `up` metres above the seat. */
  function onBoard(s, up = 0) {
    const c = Math.cos(state.angle), n = Math.sin(state.angle), h = SEAT + up;
    return { x: view.mid + (s * c + h * n) * view.m, y: view.ground - (AXLE + h * c - s * n) * view.m };
  }
  const seatAt = (side) => (side === 'L' ? -1 : 1) * seats[side].mark * STEP;
  const sideOf = (id) => (seats.L.who === id ? 'L' : seats.R.who === id ? 'R' : null);
  const bench = (id) => ({ x: view.mid + (PEOPLE.findIndex((p) => p.id === id) - 2.5) * view.cell, y: view.seatY });

  // ---- The picture
  function thing(ctx, name, x, y, m, flip = 1) {     // (x, y) is the point (0, 0) of the thing
    const t = THING[name], f = m / PPM;
    ctx.save();
    ctx.translate(x, y); ctx.scale(flip, 1);
    if (pics.things) ctx.drawImage(pics.things, t.x, t.y, t.w, t.h, t.x0 * m, -t.top * m, t.w * f, t.h * f);
    else plain[name](ctx, m);
    ctx.restore();
  }
  const plain = {
    board(ctx, m) { ctx.fillStyle = '#c98f52'; ctx.fillRect(-HALF * m, 0, 2 * HALF * m, 0.06 * m); ctx.fillStyle = '#fff'; for (let i = -MARKS; i <= MARKS; i++) ctx.fillRect(i * STEP * m - 1.5, 0, 3, 0.06 * m); },
    stand(ctx, m) { ctx.strokeStyle = '#2560a8'; ctx.lineWidth = 0.06 * m; ctx.beginPath(); ctx.moveTo(-0.4 * m, 0); ctx.lineTo(0, -AXLE * m); ctx.lineTo(0.4 * m, 0); ctx.stroke(); },
    post(ctx, m) { ctx.fillStyle = '#a87a4c'; ctx.fillRect(-0.045 * m, -(AXLE + 0.03) * m, 0.09 * m, (AXLE + 0.03) * m); },
    tyre(ctx, m) { ctx.strokeStyle = '#26262a'; ctx.lineWidth = 0.14 * m; ctx.beginPath(); ctx.arc(0, 0, 0.25 * m, Math.PI, 0); ctx.stroke(); },
  };
  function figure(ctx, p, x, y, m, face, angle = 0) { // face 1: looks to the right
    ctx.save();
    ctx.translate(x, y); ctx.rotate(angle); ctx.scale(face * m, m);
    if (pics.people) ctx.drawImage(pics.people, p.pic * FIGURE.w, 0, FIGURE.w, FIGURE.h, FIGURE.x0, -FIGURE.top, FIGURE.w / PPM, FIGURE.h / PPM);
    else {
      ctx.fillStyle = p.color; ctx.beginPath(); ctx.ellipse(0, -p.crown * 0.36, 0.13, p.crown * 0.34, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#3b4252'; ctx.lineWidth = 0.09; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -0.05); ctx.lineTo(0.2, 0); ctx.lineTo(0.1, 0.27); ctx.stroke();
      ctx.fillStyle = '#c98f66'; ctx.beginPath(); ctx.arc(0.02, -p.crown + 0.12, 0.12, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  function write(ctx, text, x, y, px, { bold = false, color = INK, align = 'center' } = {}) {
    ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align; ctx.fillStyle = color; ctx.fillText(text, x, y);
  }
  /** Name and weight on a white label. (x, y) is the middle of its lower side. */
  function label(ctx, p, x, y) {
    const { narrow, W } = view, px = narrow ? 11 : 13, lines = narrow ? [tr(p.name), `${p.kg} kg`] : [`${tr(p.name)}, ${p.kg} kg`];
    ctx.font = `700 ${px}px ${FONT}`;
    const w = Math.max(...lines.map((s) => ctx.measureText(s).width)) + (narrow ? 8 : 14), h = lines.length * (px + 2) + 5;
    x = Math.min(W - w / 2 - 2, Math.max(w / 2 + 2, x)); y = Math.max(h + 2, y);
    ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 5); ctx.fill();
    ctx.strokeStyle = 'rgba(31,41,55,0.35)'; ctx.lineWidth = 1; ctx.stroke();
    lines.forEach((s, i) => write(ctx, s, x, y - h + (i + 1) * (px + 2) - 0.5, px, { bold: true }));
  }
  function arrow(ctx, x, y, len, w, color) {         // straight down
    const head = Math.min(len * 0.6, w * 1.5);
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + len - head); ctx.lineTo(x + w * 1.15, y + len - head); ctx.lineTo(x, y + len);
    ctx.lineTo(x - w * 1.15, y + len - head); ctx.lineTo(x - w / 2, y + len - head); ctx.closePath();
    ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
  }

  function draw() {
    const ctx = cv.ctx, { W, H, m, mid, ground, ruler, rulerH, scene, narrow, k, trayY, trayH } = view;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, scene); ctx.clip();
    if (pics.park) {
      const z = Math.max(W / 2 / PARK.half, ground / PARK.up, (scene - ground) / PARK.down);
      ctx.drawImage(pics.park, mid - PARK.half * z, ground - PARK.up * z, 2 * PARK.half * z, (PARK.up + PARK.down) * z);
    } else {
      const sky = ctx.createLinearGradient(0, 0, 0, ground); sky.addColorStop(0, '#8ec5ea'); sky.addColorStop(1, '#dcecf4');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, ground); ctx.fillStyle = '#7fae4f'; ctx.fillRect(0, ground - 0.5 * m, W, scene);
    }
    // soft shadows on the ground
    const shade = (x, rx, a) => { ctx.save(); ctx.translate(x, ground + 0.02 * m); ctx.scale(rx, 0.07 * m); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(30,24,10,${a})`); g.addColorStop(0.6, `rgba(30,24,10,${a * 0.6})`); g.addColorStop(1, 'rgba(30,24,10,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill(); ctx.restore(); };
    shade(mid, 2.4 * m, 0.34); shade(mid, 0.55 * m, 0.4);
    for (const s of [-1, 1]) shade(mid + s * TYRE * m, 0.42 * m, 0.5);
    for (const s of [-1, 1]) thing(ctx, 'tyre', mid + s * TYRE * m, ground, m);

    const o = onBoard(0);
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(state.angle); ctx.translate(-o.x, -o.y); thing(ctx, 'board', o.x, o.y, m); ctx.restore();
    thing(ctx, 'stand', mid, ground, m);
    if (!state.free && Math.abs(state.angle) < 0.02) for (const s of [-1, 1]) thing(ctx, 'post', mid + s * POST * m, ground, m);

    // the scale on the ground, from the middle to both sides
    const x5 = (MARKS + 0.42) * STEP * m;
    ctx.fillStyle = 'rgba(40,30,10,0.3)'; ctx.beginPath(); ctx.roundRect(mid - x5 + 1, ruler + 2, 2 * x5, rulerH, 4); ctx.fill();
    ctx.fillStyle = '#fbf7ea'; ctx.beginPath(); ctx.roundRect(mid - x5, ruler, 2 * x5, rulerH, 4); ctx.fill();
    for (const side of ['L', 'R']) {                 // a line from every seat down to its number
      const p = seats[side].who && person(seats[side].who); if (!p) continue;
      const s = seatAt(side), b = onBoard(s, -0.06), x = mid + s * m;
      if (state.numbers) { ctx.fillStyle = '#fbbf24'; ctx.fillRect(Math.min(mid, x), ruler, Math.abs(s) * m, rulerH); }
      ctx.setLineDash([4, 3]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(x, ruler); ctx.stroke();
      ctx.lineWidth = 1.5; ctx.strokeStyle = '#7c2d12'; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(x, ruler); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#7c2d12'; ctx.beginPath(); ctx.arc(x, ruler + rulerH / 2, rulerH / 2 - 1, 0, 7); ctx.fill();
    }
    for (let i = -MARKS; i <= MARKS; i++) {
      const x = mid + i * STEP * m, on = (i < 0 && seats.L.who && -i === seats.L.mark) || (i > 0 && seats.R.who && i === seats.R.mark);
      ctx.fillStyle = '#6b5a3a'; ctx.fillRect(x - 0.75, ruler, 1.5, 3);
      write(ctx, String(Math.abs(i)), x, ruler + rulerH / 2 + 4.5, narrow ? 12 : 14, { bold: true, color: on ? '#fff' : i ? INK : '#7c2d12' });
    }
    ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(30,50,10,0.75)'; ctx.font = `600 ${narrow ? 11 : 12.5}px ${FONT}`; ctx.textAlign = 'center';
    const caption = T('Distance from the middle, in marks', 'Jarak dari tengah, dalam tanda');
    ctx.strokeText(caption, mid, scene - 6); ctx.fillStyle = '#fff'; ctx.fillText(caption, mid, scene - 6);

    // the riders
    for (const side of ['L', 'R']) {
      const id = seats[side].who; if (!id) continue;
      const p = person(id), at = onBoard(seatAt(side)), face = side === 'L' ? 1 : -1;
      if (chosen === id || held?.id === id) ring(ctx, onBoard(seatAt(side), p.crown * 0.45), p.crown * 0.62 * m);
      figure(ctx, p, at.x, at.y, m, face, state.angle);
      if (state.numbers) { const a = onBoard(seatAt(side) + face * 0.02, 0.22); arrow(ctx, a.x, a.y, p.kg * 0.0105 * m, narrow ? 7 : 12, 'rgba(234,88,12,0.92)'); }
    }
    for (const side of ['L', 'R']) {
      const id = seats[side].who; if (!id) continue;
      const p = person(id), top = onBoard(seatAt(side) + (side === 'L' ? 0.03 : -0.03), p.crown + 0.03);
      label(ctx, p, top.x, top.y - 2);
    }
    ctx.restore();

    // the bench with everybody who waits
    ctx.fillStyle = '#efe9dc'; ctx.fillRect(0, trayY, W, H - trayY);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, trayY, W, 2);
    const bx = 3 * view.cell - 4, t = THING.beam, f = k / PPM, end = 0.5 * PPM, y = view.seatY;
    if (pics.things) {                               // both ends as they are, the wood between them stretched
      const top = y - t.top * k, h = t.h * f;
      ctx.drawImage(pics.things, t.x + end, t.y, t.w - 2 * end, t.h, mid - bx + end * f - 0.5, top, 2 * bx - 2 * end * f + 1, h);
      ctx.drawImage(pics.things, t.x, t.y, end, t.h, mid - bx, top, end * f, h);
      ctx.drawImage(pics.things, t.x + t.w - end, t.y, end, t.h, mid + bx - end * f, top, end * f, h);
    } else { ctx.fillStyle = '#a87a4c'; ctx.fillRect(mid - bx, y, 2 * bx, 0.1 * k); }
    for (const p of PEOPLE) {
      const b = bench(p.id), away = sideOf(p.id) || held?.id === p.id, px = narrow ? 11 : 13, ty = y + 0.4 * k + px + 5;
      if (chosen === p.id && !away) ring(ctx, { x: b.x, y: b.y - p.crown * 0.4 * k }, 0.62 * k);
      if (away) { ctx.setLineDash([4, 4]); ctx.strokeStyle = '#8b8171'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(b.x + 0.04 * k, b.y - p.crown * 0.48 * k, 0.2 * k, p.crown * 0.5 * k, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]); } else figure(ctx, p, b.x - 0.04 * k, b.y, k, 1);
      const color = away ? '#6f675a' : INK;
      write(ctx, tr(p.name), b.x, ty, px, { bold: true, color }); write(ctx, `${p.kg} kg`, b.x, ty + px + 3, px, { color });
    }
    if (held && !held.on) figure(ctx, person(held.id), held.x, held.y, held.y < scene ? m : Math.max(k, m * 0.6), held.x < mid ? 1 : -1);
  }
  function ring(ctx, at, r) {
    const g = ctx.createRadialGradient(at.x, at.y, r * 0.4, at.x, at.y, r);
    g.addColorStop(0, 'rgba(255,214,64,0.95)'); g.addColorStop(0.7, 'rgba(255,214,64,0.6)'); g.addColorStop(1, 'rgba(255,214,64,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(at.x, at.y, r, 0, 7); ctx.fill();
  }

  // ---- What the page says
  const say = document.createElement('div');
  say.setAttribute('aria-live', 'polite'); say.style.cssText = 'font-weight:600;min-height:2.9em';
  const table = document.createElement('table');
  table.style.cssText = 'width:100%;border-collapse:collapse;font-size:var(--type-sm);font-variant-numeric:tabular-nums;table-layout:fixed';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  const howTo = T('Drag a person to a mark on the board, or tap the person and then the mark. Drag somebody back to the bench to take them off the board. The marks are 40 cm apart. On a real seesaw the riders push a little with their feet until the board is level. Here it becomes level by itself.',
    'Seret seseorang ke sebuah tanda di papan, atau ketuk orangnya lalu tandanya. Untuk menurunkan seseorang, seret dia kembali ke bangku. Jarak antartanda 40 cm. Pada jungkat-jungkit sungguhan, penumpang mendorong sedikit dengan kaki sampai papan mendatar. Di sini papan mendatar sendiri.');
  const nameOf = (side) => tr(person(seats[side].who).name);
  function sentence() {
    const { L, R } = seats, a = effect(L), b = effect(R), still = atRest(state, L, R);
    if (hint) return hint;
    if (chosen) return T(`${tr(person(chosen).name)} is chosen. Now tap a mark on the board.`, `${tr(person(chosen).name)} terpilih. Sekarang ketuk sebuah tanda di papan.`);
    if (!state.free) return L.who && R.who ? T('Two posts hold the board. What will the board do without them? Guess first, then press “Let go”.', 'Dua tiang menahan papan. Apa yang akan terjadi pada papan tanpa tiang itu? Tebak dulu, lalu tekan “Lepaskan”.') : T('Two posts hold the board.', 'Dua tiang menahan papan.');
    if (!still) return T('The board is moving.', 'Papan sedang bergerak.');
    if (!L.who && !R.who) return T('Nobody sits on the board. It is level.', 'Tidak ada yang duduk di papan. Papannya mendatar.');
    if (a === b) return `${T('The board is level. It is balanced.', 'Papan mendatar. Papannya seimbang.')}${state.numbers ? T(` Both sides have ${num(a)}.`, ` Kedua sisi sama-sama ${num(a)}.`) : ''}`;
    const down = a > b ? 'L' : 'R', up = a > b ? 'R' : 'L';
    const what = down === 'L' ? T('The left side is down.', 'Sisi kiri turun.') : T('The right side is down.', 'Sisi kanan turun.');
    const who = seats[up].who ? T(` ${nameOf(down)} has lifted ${nameOf(up)}.`, ` ${nameOf(down)} mengangkat ${nameOf(up)}.`) : '';
    return what + who + (state.numbers ? T(` ${num(Math.max(a, b))} is more than ${num(Math.min(a, b))}.`, ` ${num(Math.max(a, b))} lebih besar daripada ${num(Math.min(a, b))}.`) : '');
  }
  let told = '';
  function tell() {
    const text = sentence(), { L, R } = seats, nb = '\u00a0';
    const cell = (s, what) => (!s.who ? '–' : what === 'kg' ? `${person(s.who).kg}${nb}kg` : what === 'mark' ? `${s.mark}${nb}${T(s.mark === 1 ? 'mark' : 'marks', 'tanda')}` : `${person(s.who).kg} × ${s.mark} = <b>${num(effect(s))}</b>`);
    const rows = [[T('Who', 'Siapa'), ...[L, R].map((s) => (s.who ? tr(person(s.who).name) : T('nobody', 'tidak ada')))], [T('Weight', 'Berat'), cell(L, 'kg'), cell(R, 'kg')], [T('Distance from the middle', 'Jarak dari tengah'), cell(L, 'mark'), cell(R, 'mark')]];
    if (state.numbers) {
      const bar = (s) => `<div style="height:8px;margin-top:4px;border-radius:4px;background:#ea580c;width:${Math.max(1, (effect(s) / 300) * 100)}%"></div>`;
      rows.push([T('Weight × distance', 'Berat × jarak'), ...[L, R].map((s) => (s.who ? cell(s) : '0') + bar(s))]);
    }
    const css = 'padding:4px 6px;text-align:left;vertical-align:top;border-bottom:1px solid var(--color-border)';
    const html = `<thead><tr><td style="${css}"></td><th scope="col" style="${css}">${T('Left', 'Kiri')}</th><th scope="col" style="${css}">${T('Right', 'Kanan')}</th></tr></thead><tbody>${rows.map(([h, a, b]) => `<tr><th scope="row" style="${css};font-weight:400">${h}</th><td style="${css}">${a}</td><td style="${css}">${b}</td></tr>`).join('')}</tbody>`;
    if (told === text + html) return;
    told = text + html;
    if (say.textContent !== text) say.textContent = text;
    note.textContent = (state.numbers ? T('A long arrow means a great weight. The yellow band is the distance from the middle. ', 'Panah panjang berarti berat yang besar. Pita kuning adalah jarak dari tengah. ') : '') + howTo;
    table.innerHTML = html;
    const sits = (side) => (seats[side].who ? T(`${nameOf(side)}, ${person(seats[side].who).kg} kg, at mark ${seats[side].mark}`, `${nameOf(side)}, ${person(seats[side].who).kg} kg, di tanda ${seats[side].mark}`) : T('nobody', 'tidak ada orang'));
    cv.canvas.setAttribute('aria-label', T(`A seesaw on a playground. Left: ${sits('L')}. Right: ${sits('R')}. ${text}`, `Jungkat-jungkit di taman bermain. Kiri: ${sits('L')}. Kanan: ${sits('R')}. ${text}`));
  }

  // ---- Who sits where
  function changed(text = null) {
    hint = text; dirty = true;
    leftS.value = seats.L.who ? person(seats.L.who).value : 'none'; rightS.value = seats.R.who ? person(seats.R.who).value : 'none';
    leftM.value = seats.L.mark; rightM.value = seats.R.mark;
  }
  function sit(id, side, mark = seats[side].mark) {
    const from = sideOf(id);
    if (from) seats[from].who = null;
    seats[side].who = id; seats[side].mark = Math.min(MARKS, Math.max(1, mark));
    chosen = null;
  }
  function getOff(id) { const s = sideOf(id); if (s) seats[s].who = null; chosen = null; }
  /** The side and mark that belong to a place in the picture; null when it is not at the board. */
  function markAt(x, y, m = view.m) {
    const s = (x - view.mid) / (STEP * m), mark = Math.min(MARKS, Math.max(1, Math.round(Math.abs(s))));
    return y > view.scene || Math.abs(s) > MARKS + 1.2 ? null : { side: s < 0 ? 'L' : 'R', mark };
  }

  // ---- Touching the picture
  function hitTest(x, y) {
    if (y >= view.trayY) {
      const i = Math.floor((x - view.mid) / view.cell + 3), p = PEOPLE[i];
      if (!p) return null;
      return sideOf(p.id) ? (chosen && sideOf(chosen) ? 'bench' : null) : p.id;
    }
    for (const side of ['L', 'R']) {
      const id = seats[side].who; if (!id) continue;
      const o = onBoard(seatAt(side)), c = Math.cos(state.angle), n = Math.sin(state.angle), u = ((x - o.x) * c + (y - o.y) * n) * (side === 'L' ? 1 : -1), up = -(-(x - o.x) * n + (y - o.y) * c);
      const least = Math.max(0.2 * view.m, 20);
      if (u > -least && u < least + 0.1 * view.m && up < (person(id).crown + 0.05) * view.m && up > -0.36 * view.m) return id;
    }
    return chosen && y > view.ground - 1.7 * view.m ? 'place' : null;
  }
  const drag = dragHandle(cv.canvas, {
    hitTest,
    onStart(id, x, y) {
      hint = null; dirty = true;
      if (id === 'place') { const at = markAt(x, y); if (at) { sit(chosen, at.side, at.mark); changed(); } return; }
      if (id === 'bench') { getOff(chosen); changed(); return; }
      const side = sideOf(id), p = side ? onBoard(seatAt(side)) : bench(id);
      held = { id, x: p.x, y: p.y, sx: x, sy: y, dx: p.x - x, dy: p.y - y, far: 0, on: !!side, before: structuredClone(seats) };
    },
    onDrag(id, x, y) {
      if (!held) return;
      const dx = x - held.sx, dy = y - held.sy, is = (v) => Math.abs(Math.abs(v) - KEY) < 1e-6 || Math.abs(Math.abs(v) - 5 * KEY) < 1e-6;
      dirty = true;
      if (!held.far && ((is(dx) && !dy) || (is(dy) && !dx))) { arrowKey(id, Math.sign(dx), Math.sign(dy)); held = null; return; }
      held.far = Math.max(held.far, Math.hypot(dx, dy));
      if (held.far < 8) return;
      chosen = null;
      held.x = x + held.dx; held.y = y + held.dy;
      // Near the board the person already sits at the nearest mark; whoever sat there comes back when the finger goes on.
      Object.assign(seats.L, held.before.L); Object.assign(seats.R, held.before.R);
      getOff(id);
      const at = markAt(held.x, held.y), near = at && Math.abs(held.y - (view.ground - (AXLE + SEAT) * view.m)) < 0.85 * view.m;
      held.on = !!near;
      if (near) sit(id, at.side, at.mark);
      changed();
    },
    onEnd(id) {
      dirty = true;
      if (!held) return;
      const tap = held.far < 8; held = null;
      if (tap) chosen = chosen === id ? null : id;
      changed();
    },
    handles: () => [...PEOPLE].map((p) => {
      const side = sideOf(p.id), at = side ? onBoard(seatAt(side), p.crown * 0.45) : bench(p.id), name = `${tr(p.name)}, ${p.kg} kg`;
      return { id: p.id, x: at.x, y: side ? at.y : at.y - p.crown * 0.45 * view.k,
        label: side ? `${name}, ${side === 'L' ? T('left', 'kiri') : T('right', 'kanan')}, ${T('mark', 'tanda')} ${seats[side].mark}. ${T('Arrow keys left and right: move along the board. Arrow down: get off', 'Panah kiri dan kanan: bergeser di papan. Panah bawah: turun')}`
          : `${name}, ${T('on the bench. Arrow key left or right: sit on that side of the board', 'di bangku. Panah kiri atau kanan: duduk di sisi papan itu')}` };
    }),
    cursor: 'default', hoverCursor: 'grab', keyStep: KEY,
  });
  function arrowKey(id, dx, dy) {
    const side = sideOf(id); chosen = null;
    if (!side) {
      const to = dx < 0 ? 'L' : dx > 0 ? 'R' : dy < 0 ? (!seats.L.who ? 'L' : !seats.R.who ? 'R' : null) : null;
      if (to) sit(id, to); else if (dy < 0) { changed(T('Both sides are taken. Press arrow left or right to change places.', 'Kedua sisi sudah terisi. Tekan panah kiri atau kanan untuk bertukar.')); return; }
      changed(); return;
    }
    if (dy > 0) { getOff(id); changed(); return; }
    if (!dx) return;
    const out = (side === 'L' ? -1 : 1) * dx, mark = seats[side].mark + out, other = side === 'L' ? 'R' : 'L';
    if (mark < 1) { if (seats[other].who) { changed(T('Somebody sits on the other side.', 'Sudah ada orang di sisi lain.')); return; } sit(id, other, 1); } else sit(id, side, mark);
    changed();
  }

  // ---- Controls
  function letGo(on) { state.free = on; hint = null; chosen = null; goB.label = on ? HOLD : GO; dirty = true; }
  const GO = { en: 'Let go', id: 'Lepaskan' }, HOLD = { en: 'Hold the board', id: 'Tahan papan' };
  const goB = button({ label: GO, primary: true, onClick: () => letGo(!state.free) });
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { Object.assign(seats.L, START.L); Object.assign(seats.R, START.R); letGo(false); state.angle = state.speed = 0; state.numbers = numT.value = false; changed(); } });
  for (const b of [goB, againB]) b.el.style.minHeight = '44px';
  registerParam('free', { get: () => (state.free ? 1 : 0), set: (v) => letGo(v === '1' || v === 'true'), initial: 0 });

  const options = [...PEOPLE.map((p) => ({ value: p.value, label: `${tr(p.name)}, ${p.kg} kg` })), { value: 'none', label: { en: 'Nobody', id: 'Tidak ada' } }];
  const choose = (side) => (v) => { const p = PEOPLE.find((q) => q.value === v); if (p) sit(p.id, side); else { seats[side].who = null; chosen = null; } changed(); };
  const slide = (side) => (v) => { seats[side].mark = v; chosen = null; changed(seats[side].who ? null : side === 'L' ? T('Nobody sits on the left.', 'Tidak ada yang duduk di kiri.') : T('Nobody sits on the right.', 'Tidak ada yang duduk di kanan.')); };
  const leftS = select({ label: { en: 'On the left', id: 'Di kiri' }, key: 'left-kg', value: '40', options, onChange: choose('L') });
  const leftM = slider({ label: { en: 'Left: mark', id: 'Kiri: tanda' }, key: 'left-mark', min: 1, max: MARKS, step: 1, value: 2, onInput: slide('L') });
  const rightS = select({ label: { en: 'On the right', id: 'Di kanan' }, key: 'right-kg', value: '20', options, onChange: choose('R') });
  const rightM = slider({ label: { en: 'Right: mark', id: 'Kanan: tanda' }, key: 'right-mark', min: 1, max: MARKS, step: 1, value: 2, onInput: slide('R') });
  const numT = toggle({ label: { en: 'Show arrows and calculation', id: 'Tampilkan panah dan hitungan' }, key: 'numbers', value: false, onChange: (v) => { state.numbers = v; dirty = true; } });
  // Links from before there were riders give 1 to 5 kg for each side: the heavier side stays the heavier one, equal stays equal.
  let twins = null;
  for (const [api, side, other] of [[leftS, 'L', 'R'], [rightS, 'R', 'L']]) {
    const now = api.apply;
    api.apply = (v) => {
      const old = { 1: '20', 2: '25', 3: '30', 4: '40', 5: '60' }[v];
      now(old ?? v);
      if (old && !seats[other].who) twins = { side, other };
    };
  }
  ctrlPanel.append(leftS.el, leftM.el, rightS.el, rightM.el, row(numT));
  below.append(row(goB, againB), say, table, note);

  // Rows saved in the other language, or by the older sim (numbers for kg, yes/no for balanced), are shown in the words of today.
  const kg = (v) => (typeof v === 'number' ? `${v} kg` : v);
  const down = (v) => [T('none', 'tidak'), T('left', 'kiri'), T('right', 'kanan')][[['none', 'tidak', 'yes'], ['left', 'kiri'], ['right', 'kanan']].findIndex((l) => l.includes(v))] ?? '–';
  const lab = labPanel({
    title: { en: 'Lab: when is the board level?', id: 'Lab: kapan papannya mendatar?' },
    filename: 'seesaw-lever-data.csv',
    sheetRows: 7,
    graph: false,
    predict: {
      en: 'Raka weighs 40 kg and Sari weighs 20 kg. Raka sits on the left at mark 2. Can Sari lift him? If you think so, at which mark must she sit on the right?',
      id: 'Berat Raka 40 kg dan berat Sari 20 kg. Raka duduk di kiri, di tanda 2. Dapatkah Sari mengangkatnya? Jika menurutmu bisa, di tanda berapa Sari harus duduk di kanan?',
    },
    procedure: [
      { en: 'Press Start again. Raka sits on the left and Sari on the right, both at mark 2. Press “Let go”, wait until the board stands still, then press Record. The last column says which side went down.', id: 'Tekan Mulai lagi. Raka duduk di kiri dan Sari di kanan, keduanya di tanda 2. Tekan “Lepaskan”, tunggu sampai papan diam, lalu tekan tombol Catat. Kolom terakhir menunjukkan sisi yang turun.' },
      { en: 'Move only Sari: to mark 3, mark 4 and mark 5. Guess before each move. Record each time.', id: 'Pindahkan hanya Sari: ke tanda 3, tanda 4, lalu tanda 5. Tebak dulu sebelum setiap perpindahan. Catat setiap kali.' },
      { en: 'Put Maya (30 kg) on the right instead of Sari. Find a mark for Raka and a mark for Maya so that the board is level. Record.', id: 'Ganti Sari dengan Maya (30 kg) di kanan. Cari satu tanda untuk Raka dan satu tanda untuk Maya supaya papan mendatar. Catat.' },
      { en: 'Put Mr Adi (60 kg) on the left at mark 2. Who can sit on the right, and at which mark, so that the board is level? Find two ways. Record both.', id: 'Taruh Pak Adi (60 kg) di kiri, di tanda 2. Siapa yang bisa duduk di kanan, dan di tanda berapa, supaya papan mendatar? Temukan dua cara. Catat keduanya.' },
      { en: 'Look at the rows where no side went down. For each side, add the weight and the mark. Then multiply them instead. Which of the two gives the same number on the left and on the right? Try it on the other rows too. Then tick “Show arrows and calculation” and check your numbers.', id: 'Lihat baris yang papannya mendatar. Untuk setiap sisi, jumlahkan berat dan tandanya. Setelah itu, coba kalikan. Cara mana yang memberi angka yang sama di kiri dan di kanan? Coba juga pada baris yang lain. Lalu centang “Tampilkan panah dan hitungan” dan periksa angkamu.' },
    ],
    columns: [
      { key: 'leftKg', label: { en: 'Left', id: 'Kiri' }, format: kg },
      { key: 'leftD', label: { en: 'mark', id: 'tanda' } },
      { key: 'rightKg', label: { en: 'Right', id: 'Kanan' }, format: kg },
      { key: 'rightD', label: { en: 'mark', id: 'tanda' } },
      { key: 'balanced', label: { en: 'Down', id: 'Turun' }, format: down },
    ],
    conclude: {
      en: 'When is the board level, and when does a side go down? Write a rule. Show with at least two rows of your table that it works.',
      id: 'Kapan papan mendatar, dan kapan satu sisi turun? Tulis aturannya. Tunjukkan dengan paling sedikit dua baris dari tabelmu bahwa aturanmu berlaku.',
    },
    source: () => {
      const { L, R } = seats;
      if (!L.who || !R.who) throw new Error(T('One person must sit on each side.', 'Harus ada satu orang di setiap sisi.'));
      if (!state.free) throw new Error(T('Press “Let go” first.', 'Tekan “Lepaskan” dulu.'));
      if (!atRest(state, L, R)) throw new Error(T('Wait until the board stands still.', 'Tunggu sampai papan diam.'));
      const r = result(L, R);
      return { leftKg: `${person(L.who).kg} kg`, leftD: L.mark, rightKg: `${person(R.who).kg} kg`, rightD: R.mark, balanced: r === 0 ? T('none', 'tidak') : r < 0 ? T('left', 'kiri') : T('right', 'kanan') };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let seen = -1;
  const animator = loop((dt) => {
    if (cv.width < 20) return;
    if (cv.resizes !== seen || cv.width !== view.W) { seen = cv.resizes; view = layout(cv.width); dirty = true; }
    if (twins) { if (!seats[twins.other].who) { sit('budi', twins.other); sit('maya', twins.side); changed(); } twins = null; }
    if (!atRest(state, seats.L, seats.R)) {
      if (animator.reduceMotion) { state.speed = 0; state.angle = state.free ? result(seats.L, seats.R) * STOP : 0; } else for (let i = 0; i < 4; i++) turn(state, seats.L, seats.R, dt / 4);
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    draw();
    tell();
  });
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
