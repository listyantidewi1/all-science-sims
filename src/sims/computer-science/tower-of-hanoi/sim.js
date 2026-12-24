import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { GOAL, tower, topOf, legal, fewest, plan, nextGoal } from './model.js';
// Rendered with Blender for this sim: the board with its pegs, and the eight disks.
import boardPic from './board.webp';
import disksPic from './disks.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const NAMES = ['A', 'B', 'C'];

// The tower in units of the rendered pictures. The camera has no perspective, so a disk looks the same at every place.
const WIDE = 8.7, UP = 3.75, DOWN = 0.95; // the part that the picture shows, seen from the foot of peg B
const STEP = 2.65, THICK = 0.34, PEG_TOP = 8 * THICK + 0.24, PEG_R = 0.11, HOVER = PEG_TOP + 0.12;
const SIN = 0.2, COS = Math.sqrt(1 - SIN * SIN); // the camera looks down by 11.5 degrees
const BOARD = { w: 9, h: 4.2, up: 3.1 }, CELL = { w: 2.7, h: 0.95 };
const radius = (d) => (0.95 + ((d - 1) * 1.55) / 7) / 2;
const pegX = (p) => (p - 1) * STEP;
const PAINT = ['#b5281f', '#c96a12', '#d9a326', '#3f8a35', '#1d8585', '#2457ad', '#6b2f9e', '#7f4a2c'];
const INK = (d) => (d === 2 || d === 3 ? '#241200' : '#ffffff');

const MOST = 8;
const BEAT = (n) => Math.min(0.8, Math.max(0.11, 28 / fewest(n))); // seconds for one move of the computer

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  main.appendChild(canvasWrap);
  const pegRow = document.createElement('div');
  pegRow.setAttribute('role', 'group');
  pegRow.setAttribute('aria-label', T('The three pegs', 'Ketiga pasak'));
  // As wide as the three pegs in the picture above, so that each button stands under its peg.
  pegRow.style.cssText = `display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:var(--space-2) ${(50 - (150 * STEP) / WIDE).toFixed(2)}% 0`;
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-size:var(--type-md);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('role', 'status');
  message.style.cssText = 'font-weight:600;min-height:3em';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  note.textContent = T('Disk 1 is the smallest. Drag a disk to another peg, or use the three buttons: first the peg to lift from, then the peg to put it on.', 'Cakram 1 paling kecil. Seret cakram ke pasak lain, atau pakai ketiga tombol: pertama pasak asal, lalu pasak tujuan.')
    + (matchMedia('(any-pointer: fine)').matches ? T(' On a keyboard: Tab to the pegs, arrow keys to choose, Enter to lift and to put down, Esc to put it back.', ' Dengan papan ketik: Tab ke tombol pasak, tombol panah untuk memilih, Enter untuk mengangkat dan meletakkan, Esc untuk mengembalikan.') : '');
  status.append(facts, message);
  main.append(pegRow, status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  // A narrow screen gets thicker disks: the same picture, stretched upwards.
  const tall = (w) => (window.innerHeight < 500 ? 1 : Math.min(1.7, Math.max(1, 1.7 - ((w - 420) * 0.7) / 380))); // not on a phone that lies on its side
  const cv = createCanvas(canvasWrap, { aspect: (w) => WIDE / ((UP + DOWN) * tall(w)) });
  cv.canvas.setAttribute('role', 'img');

  const state = { n: 3, pegs: tower(3), moves: 0, helped: false, best: {} };
  let air = null;    // the disk that is not on a peg: { d, from, over, x, z, tx, to, speed }; `to` once it is on its way down
  let auto = null;   // the computer plays: { wait, big, from, aside }
  let hint = null;   // { level, move }
  let dirty = true;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const pics = {};
  for (const [name, src] of Object.entries({ board: boardPic, disks: disksPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Words
  const some = (n) => (n === 1 ? T('disk 1', 'cakram 1') : n === 2 ? T('disks 1 and 2', 'cakram 1 dan 2') : T(`disks 1 to ${n}`, `cakram 1 sampai ${n}`));
  const Some = (n) => some(n).replace(/^./, (c) => c.toUpperCase());
  const count = (n) => T(`${num(n)} ${n === 1 ? 'move' : 'moves'}`, `${num(n)} langkah`);
  const say = (text) => { if (message.textContent !== text) message.textContent = text; };
  const sayAgain = (text) => say(message.textContent === text ? `${text}\u00a0` : text); // also read aloud when it is the same as before
  const solved = () => state.pegs[GOAL].length === state.n;
  const task = () => (state.n === 1
    ? T('Move the disk from peg A to peg C.', 'Pindahkan cakram dari pasak A ke pasak C.')
    : T('Move the whole tower from A to C, one disk at a time. Never put a larger disk on a smaller one.', 'Pindahkan seluruh menara dari A ke C, satu cakram setiap kali. Cakram besar tidak boleh berada di atas cakram yang lebih kecil.'));
  function result() {
    const { n, moves } = state;
    const where = n === 1 ? T(`The disk stands on C after ${count(moves)}.`, `Cakram sudah berada di C setelah ${count(moves)}.`) : T(`The whole tower stands on C after ${count(moves)}.`, `Seluruh menara sudah berada di C setelah ${count(moves)}.`);
    return `${where} ${moves === fewest(n) ? T('There is no shorter way.', 'Tidak ada cara yang lebih singkat.') : T('There is a shorter way. Press “Start again” to look for it.', 'Masih ada cara yang lebih singkat. Tekan “Mulai lagi” untuk mencarinya.')}`;
  }

  // ---- Moving disks. The puzzle itself (state.pegs) changes when a disk has landed.
  const height = (peg) => state.pegs[peg].filter((d) => d !== air?.d).length * THICK;
  function lift(peg) {
    const d = topOf(state.pegs, peg);
    if (!d) { sayAgain(T(`Peg ${NAMES[peg]} is empty. Choose a peg with a disk.`, `Pasak ${NAMES[peg]} kosong. Pilih pasak yang ada cakramnya.`)); return; }
    const shown = hint?.move?.[0] === peg; // the arrow stays until its disk is put down
    if (!shown) hint = null;
    const z = (state.pegs[peg].length - 1) * THICK;
    air = { d, from: peg, over: peg, x: pegX(peg), z: still ? HOVER : z, tx: pegX(peg), to: null, speed: 14 };
    say(shown ? T(`Disk ${d} is in the air. Put it on peg ${NAMES[hint.move[1]]}, where the arrow points.`, `Cakram ${d} sedang diangkat. Taruh di pasak ${NAMES[hint.move[1]]}, sesuai arah panah.`) : T(`Disk ${d} is in the air. Where should it go?`, `Cakram ${d} sedang diangkat. Mau diletakkan di mana?`));
    changed();
  }
  function drop(peg, dragged = false) {
    const { d, from } = air, under = topOf(state.pegs, peg);
    if (peg !== from && !legal(state.pegs, from, peg)) {
      const why = T(`Disk ${d} is larger than disk ${under}, so it may not lie on top of it.`, `Cakram ${d} lebih besar daripada cakram ${under}, jadi tidak boleh diletakkan di atasnya.`);
      sayAgain(`${why} ${dragged ? T(`It goes back to peg ${NAMES[from]}.`, `Cakram itu kembali ke pasak ${NAMES[from]}.`) : T('Choose another peg.', 'Pilih pasak lain.')}`);
      if (!dragged) { over(peg); return; }
      peg = from;
    } else if (peg === from) say(T(`Disk ${d} is back on peg ${NAMES[from]}. That does not count as a move.`, `Cakram ${d} kembali ke pasak ${NAMES[from]}. Itu tidak dihitung sebagai langkah.`));
    else { hint = null; say(''); }
    over(peg);
    air.to = peg;
    if (still) land();
    changed();
  }
  function over(peg) { if (air && air.to === null) { air.over = peg; air.tx = pegX(peg); if (still) air.x = air.tx; dirty = true; } }
  function land() {
    const { d, from, to } = air;
    air = null;
    if (from !== to) {
      state.pegs[from].pop();
      state.pegs[to].push(d);
      state.moves++;
      if (auto) state.helped = true;
      if (solved()) {
        if (!state.helped) state.best[state.n] = Math.min(state.moves, state.best[state.n] ?? Infinity);
        stop();
        say(result());
      } else if (auto) tellPlan(); else say(T(`Disk ${d} is on peg ${NAMES[to]} now.`, `Cakram ${d} sekarang di pasak ${NAMES[to]}.`));
    } else if (solved()) say(result());
    changed();
  }
  const settle = () => { if (air && air.to !== null) land(); }; // a quick player need not wait for the disk

  function choose(peg) {
    if (auto) { halt(); return; }
    settle();
    if (air) drop(peg); else lift(peg);
  }

  function restart() {
    stop();
    Object.assign(state, { pegs: tower(state.n), moves: 0, helped: false });
    air = hint = null;
    say(task());
    changed();
  }

  // ---- The computer plays the shortest way from the present position
  function play() {
    settle();
    if (solved()) restart();
    air = hint = null;
    const goal = nextGoal(state.pegs);
    auto = { wait: 0.25, goal };
    playB.label = STOP;
    hintOff(true);
    tellPlan();
    changed();
  }
  function stop() {
    if (!auto) return;
    auto = null;
    if (air && air.to !== null) { state.helped = true; land(); }
    playB.label = PLAY;
    hintOff(false);
    changed();
  }
  function halt() {
    stop();
    if (!solved()) say(T('The computer has stopped. Go on from here yourself, or let it finish.', 'Komputer sudah berhenti. Lanjutkan sendiri dari sini, atau biarkan komputer menyelesaikannya.'));
  }
  /** Two sentences for the whole solution, because it has two halves: first the way must be free, then the rest follows. */
  function tellPlan() {
    const { disk, aside, free } = auto.goal, there = state.pegs[GOAL].includes(disk), rest = disk - 1;
    if (there) say(T(`Disk ${disk} is on C. Now ${some(rest)} must go on top of it.`, `Cakram ${disk} sudah di C. Sekarang ${some(rest)} harus pindah ke atasnya.`));
    else if (!rest || free) say(T(`The way is free: disk ${disk} goes to C.`, `Jalannya bebas: cakram ${disk} pindah ke C.`));
    else say(T(`${Some(rest)} must go to peg ${NAMES[aside]} first. Then disk ${disk} can go to C.`, `${Some(rest)} harus pindah ke pasak ${NAMES[aside]} dulu. Setelah itu cakram ${disk} bisa pindah ke C.`));
  }

  const hintOff = (off) => { hintB.el.disabled = off; hintB.el.style.opacity = off ? 0.5 : ''; }; // no hint while the computer plays

  // ---- A hint: first an idea, then the next move. The student makes the move.
  function help() {
    settle();
    if (air) { drop(air.from); settle(); }
    const goal = nextGoal(state.pegs);
    if (!goal) { say(T('The whole tower is on C already. Press “Start again” for a new try.', 'Seluruh menara sudah di C. Tekan “Mulai lagi” untuk mencoba lagi.')); return; }
    const { disk, aside, free } = goal, level = (hint?.level ?? 0) + 1;
    if (level === 1) {
      hint = { level };
      say(`${free
        ? T(`Look for the largest disk that is not on C yet. It is disk ${disk}, and its way to C is free.`, `Cari cakram terbesar yang belum di C. Itu cakram ${disk}, dan jalannya ke C sudah bebas.`)
        : T(`Look for the largest disk that is not on C yet. It is disk ${disk}. It can go straight to C only when ${some(disk - 1)} ${disk === 2 ? 'stands' : 'stand'} on peg ${NAMES[aside]}.`, `Cari cakram terbesar yang belum di C. Itu cakram ${disk}. Cakram itu bisa langsung ke C hanya kalau ${some(disk - 1)} berada di pasak ${NAMES[aside]}.`)} ${T('Press Hint again to see one move.', 'Tekan Petunjuk lagi untuk melihat satu langkah.')}`);
    } else {
      const move = plan(state.pegs)[0];
      hint = { level, move };
      say(T(`Next move: disk ${topOf(state.pegs, move[0])} from peg ${NAMES[move[0]]} to peg ${NAMES[move[1]]}.`, `Langkah berikutnya: cakram ${topOf(state.pegs, move[0])} dari pasak ${NAMES[move[0]]} ke pasak ${NAMES[move[1]]}.`));
    }
    changed();
  }

  // ---- The buttons under the pegs: they do everything that a finger does in the picture
  const pegB = NAMES.map((name, p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn';
    b.style.cssText = 'justify-content:center;min-height:46px;padding:4px 2px;line-height:1.2;text-align:center';
    b.addEventListener('click', () => choose(p));
    b.addEventListener('focus', () => over(p));
    pegRow.appendChild(b);
    return b;
  });
  pegRow.addEventListener('keydown', (e) => {
    const at = pegB.indexOf(document.activeElement);
    if (e.key === 'Escape' && air && air.to === null && !auto) { e.preventDefault(); drop(air.from); return; }
    const by = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (!by || at < 0) return;
    e.preventDefault();
    pegB[Math.min(2, Math.max(0, at + by))].focus();
  });

  /** Everything beside the picture. */
  function changed() {
    dirty = true;
    const best = state.best[state.n], held = Boolean(air);
    facts.innerHTML = `<span>${T('Moves', 'Langkah')}: <b>${num(state.moves)}</b></span>${best ? `<span>${T(`Your best with ${num(state.n)} ${state.n === 1 ? 'disk' : 'disks'}`, `Hasil terbaikmu dengan ${num(state.n)} cakram`)}: <b>${num(best)}</b></span>` : ''}`;
    pegB.forEach((b, p) => {
      if (auto) { // these buttons stop the computer now; their names do not change with every move
        b.textContent = T(`Peg ${NAMES[p]}`, `Pasak ${NAMES[p]}`);
        b.setAttribute('aria-label', T(`Peg ${NAMES[p]}. The computer is playing. Press to stop it.`, `Pasak ${NAMES[p]}. Komputer sedang bermain. Tekan untuk menghentikannya.`));
        b.setAttribute('aria-disabled', false);
        b.style.opacity = 0.6;
        return;
      }
      const name = NAMES[p], disks = state.pegs[p].filter((d) => d !== air?.d), none = !disks.length;
      const text = held ? (p === air.from ? T(`Back on ${name}`, `Kembali ke ${name}`) : T(`Put on ${name}`, `Taruh di ${name}`)) : none ? T(`${name} is empty`, `${name} kosong`) : T(`Lift from ${name}`, `Angkat dari ${name}`);
      const about = none ? T(`Peg ${name} is empty.`, `Pasak ${name} kosong.`) : T(`Peg ${name} from bottom to top: ${disks.join(', ')}.`, `Pasak ${name} dari bawah ke atas: ${disks.join(', ')}.`);
      if (b.textContent !== text) b.textContent = text;
      b.setAttribute('aria-disabled', !held && none);
      b.style.opacity = !held && none ? 0.6 : 1;
      b.setAttribute('aria-label', `${text}. ${about}`);
    });
    if (auto) cv.canvas.setAttribute('aria-label', T('A wooden board with three pegs. The computer is moving the disks.', 'Papan kayu dengan tiga pasak. Komputer sedang memindahkan cakram.'));
    else {
      const pegs = state.pegs.map((all) => all.filter((d) => d !== air?.d)).map((s, p) => (s.length ? T(`Peg ${NAMES[p]} holds, from bottom to top, ${s.length === 1 ? 'disk' : 'disks'} ${s.join(', ')}.`, `Di pasak ${NAMES[p]}, dari bawah ke atas: cakram ${s.join(', ')}.`) : T(`Peg ${NAMES[p]} is empty.`, `Pasak ${NAMES[p]} kosong.`))).join(' ');
      cv.canvas.setAttribute('aria-label', `${T('A wooden board with three pegs. The number on a disk is its size.', 'Papan kayu dengan tiga pasak. Angka pada cakram menunjukkan ukurannya.')} ${pegs}${air ? T(` Disk ${air.d} is in the air.`, ` Cakram ${air.d} sedang diangkat.`) : ''}`);
    }
  }

  // ---- Where things are in the picture
  const unit = () => cv.width / WIDE;
  const rise = () => cv.height / (UP + DOWN); // the same, upwards
  const X = (x) => cv.width / 2 + x * unit();
  const Y = (z) => (UP - z * COS) * rise();
  const nearest = (px) => [0, 1, 2].reduce((a, b) => (Math.abs(px - X(pegX(b))) < Math.abs(px - X(pegX(a))) ? b : a));

  // ---- The picture
  function ellipse(ctx, x, y, r, from = 0, to = 2 * Math.PI) { ctx.ellipse(X(x), y, r * unit(), r * SIN * rise(), 0, from, to); }
  function soft(ctx, x, z, r, dark) { // a shadow on a level surface
    ctx.save();
    ctx.translate(X(x), Y(z)); ctx.scale(1, (SIN * rise()) / unit());
    const R = r * unit(), g = ctx.createRadialGradient(0, 0, R * 0.7, 0, 0, R);
    g.addColorStop(0, `rgba(30,14,4,${dark})`); g.addColorStop(1, 'rgba(30,14,4,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 2 * Math.PI); ctx.fill();
    ctx.restore();
  }
  function board(ctx) {
    if (pics.board) { ctx.drawImage(pics.board, X(-BOARD.w / 2), (UP - BOARD.up) * rise(), BOARD.w * unit(), BOARD.h * rise()); return; }
    ctx.fillStyle = '#b98a56'; ctx.fillRect(X(-4.05), Y(0) - 0.29 * rise(), 8.1 * unit(), 0.93 * rise());
    ctx.fillStyle = '#a3743f'; ctx.fillRect(X(-4.05), Y(0) + 0.29 * rise(), 8.1 * unit(), 0.35 * rise());
    ctx.fillStyle = '#c79a63';
    for (const p of [0, 1, 2]) { ctx.beginPath(); ctx.roundRect(X(pegX(p) - PEG_R), Y(PEG_TOP), 2 * PEG_R * unit(), Y(0) - Y(PEG_TOP), PEG_R * unit()); ctx.fill(); }
  }
  /** The part of a peg that comes out of a disk whose upper side is at height z. */
  function pegAbove(ctx, x, z) {
    if (z >= PEG_TOP) return;
    ctx.save();
    ctx.beginPath();
    ellipse(ctx, x, Y(z), PEG_R + 1 / unit(), 0, Math.PI);
    ctx.lineTo(X(x - PEG_R) - 1, 0); ctx.lineTo(X(x + PEG_R) + 1, 0); ctx.closePath();
    ctx.clip();
    board(ctx);
    ctx.restore();
  }
  function disk(ctx, d, x, z) {
    const r = radius(d), top = Y(z + THICK), low = Y(z);
    if (pics.disks) {
      const w = pics.disks.width / 2, h = pics.disks.height / 4;
      ctx.drawImage(pics.disks, ((d - 1) % 2) * w, Math.floor((d - 1) / 2) * h, w, h, X(x - CELL.w / 2), (top + low) / 2 - (CELL.h / 2) * rise(), CELL.w * unit(), CELL.h * rise());
    } else {
      ctx.fillStyle = PAINT[d - 1]; ctx.beginPath(); ellipse(ctx, x, low, r, 0, Math.PI); ctx.lineTo(X(x - r), top); ctx.lineTo(X(x + r), top); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ellipse(ctx, x, top, r); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ellipse(ctx, x, top, 0.135); ctx.fill();
    }
    const size = THICK * rise() * 0.68, y = (top + low) / 2 + r * SIN * rise() + size * 0.36;
    ctx.font = `800 ${size}px ${FONT}`; ctx.textAlign = 'center';
    ctx.lineWidth = size * 0.16; ctx.lineJoin = 'round';
    ctx.strokeStyle = INK(d) === '#ffffff' ? 'rgba(0,0,0,0.45)' : 'rgba(255,240,200,0.45)';
    ctx.strokeText(String(d), X(x), y);
    ctx.fillStyle = INK(d); ctx.fillText(String(d), X(x), y);
  }
  function arrow(ctx, [from, to]) {
    const held = air?.to === null; // the disk is up already: the arrow begins at the disk
    const x0 = X(held ? air.x : pegX(from)), x1 = X(pegX(to)), y = Y(PEG_TOP + 0.3), y0 = Y(state.pegs[from].length * THICK + 0.06), z1 = state.pegs[to].length * THICK, y1 = Y(z1) - 5, side = Math.sign(x1 - x0), bend = Math.min(18, 0.3 * unit(), Math.abs(x1 - x0) / 2), tip = Math.max(9, 0.16 * unit());
    ctx.save();
    ctx.lineCap = ctx.lineJoin = 'round';
    const way = new Path2D();
    if (held) way.moveTo(x0, y); else { way.moveTo(x0, y0); way.lineTo(x0, y + bend); way.quadraticCurveTo(x0, y, x0 + side * bend, y); }
    way.lineTo(x1 - side * bend, y); way.quadraticCurveTo(x1, y, x1, y + bend); way.lineTo(x1, y1 - tip);
    const head = new Path2D();
    head.moveTo(x1, y1); head.lineTo(x1 - tip, y1 - 1.5 * tip); head.lineTo(x1 + tip, y1 - 1.5 * tip); head.closePath();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8; ctx.stroke(way); ctx.lineWidth = 5; ctx.stroke(head);
    ctx.strokeStyle = ctx.fillStyle = '#c2410c'; ctx.lineWidth = 4; ctx.stroke(way); ctx.fill(head);
    ctx.restore();
  }
  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height, back = Y(0) - 0.62 * rise();
    const wall = ctx.createLinearGradient(0, 0, 0, back);
    wall.addColorStop(0, '#dfe8ee'); wall.addColorStop(1, '#c6d3dc');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, back + 1);
    const table = ctx.createLinearGradient(0, back, 0, H);
    table.addColorStop(0, '#d5cfc4'); table.addColorStop(1, '#efebe3');
    ctx.fillStyle = table; ctx.fillRect(0, back, W, H - back);
    board(ctx);

    // the names of the pegs, burnt into the front of the board
    const front = Y(0) + (0.29 + 0.176) * rise(), size = Math.max(12, 0.21 * rise());
    ctx.fillStyle = '#2a1204'; ctx.textAlign = 'center';
    ctx.font = `800 ${size}px ${FONT}`;
    [T('A · start', 'A · awal'), 'B', T('C · goal', 'C · tujuan')].forEach((s, p) => ctx.fillText(s, X(pegX(p)), front + size * 0.36));

    state.pegs.forEach((all, p) => {
      const disks = all.filter((d) => d !== air?.d), x = pegX(p);
      disks.forEach((d, i) => {
        const z = i * THICK;
        ctx.save();
        if (i) { ctx.beginPath(); ellipse(ctx, x, Y(z), radius(disks[i - 1]) - 0.05); ctx.clip(); }
        soft(ctx, x + 0.06, z, radius(d) + (i ? 0.1 : 0.16), i ? 0.35 : 0.45);
        ctx.restore();
        disk(ctx, d, x, z);
      });
      if (disks.length) pegAbove(ctx, x, disks.length * THICK);
    });
    const at = air && nearest(X(air.x)), aligned = air && Math.abs(air.x - pegX(at)) < 0.01, floor = air && height(at);
    if (aligned && air.z > floor) soft(ctx, air.x, floor, radius(air.d) * 0.9, 0.2);
    if (aligned && disksOn(at)) pegAbove(ctx, air.x, floor);
    if (hint?.move) arrow(ctx, hint.move);
    if (air) {
      disk(ctx, air.d, air.x, air.z);
      if (aligned) pegAbove(ctx, air.x, air.z + THICK);
    }
    ctx.textAlign = 'left';
  }
  const disksOn = (p) => state.pegs[p].some((d) => d !== air?.d);

  /** Up, across, down: a disk never goes through a peg. */
  function fly(dt) {
    let way = air.speed * dt;
    const down = air.to !== null ? height(air.to) : HOVER, side = air.tx - air.x;
    if (Math.abs(side) > 1e-6) {
      const up = Math.min(way, HOVER - air.z);
      air.z += up; way -= up;
      const go = Math.min(way * (auto ? 1 : 1.6), Math.abs(side));
      air.x = go >= Math.abs(side) ? air.tx : air.x + Math.sign(side) * go;
      way -= go;
    }
    if (air.x === air.tx) {
      const dz = down - air.z, go = Math.min(Math.max(0, way), Math.abs(dz));
      air.z = go >= Math.abs(dz) ? down : air.z + Math.sign(dz) * go;
      if (air.to !== null && air.z === down) land();
    }
    dirty = true;
  }

  // ---- Touching the picture: drag a disk, or tap a peg and then another one
  let grab = null, press = null;
  function hitTest(x, y) {
    if (auto) return null;
    const u = unit(), r = rise();
    if (air && air.to === null && Math.abs(x - X(air.x)) < Math.max(26, radius(air.d) * u) && Math.abs(y - Y(air.z + THICK / 2)) < Math.max(24, 0.5 * r)) return 'air';
    if (air && air.to === null) return null;
    for (const p of [0, 1, 2]) {
      const s = state.pegs[p];
      if (s.length && Math.abs(x - X(pegX(p))) < Math.max(26, radius(s[0]) * u) && y > Y(s.length * THICK) - Math.max(16, 0.3 * r) && y < Y(0) + 0.3 * r) return p;
    }
    return null;
  }
  const down = (e) => { press = { x: e.clientX, y: e.clientY, grabbed: false }; };
  cv.canvas.addEventListener('pointerdown', down);
  const drag = dragHandle(cv.canvas, {
    hitTest,
    onStart(id, x, y) {
      press.grabbed = true;
      settle();
      grab = { x, y, far: false, was: Boolean(air) };
      if (!air && id !== 'air') lift(id);
    },
    onDrag(id, x, y) {
      if (!grab || !air || air.to !== null) return;
      if (Math.hypot(x - grab.x, y - grab.y) > 9) grab.far = true;
      if (!grab.far) return;
      air.tx = Math.min(pegX(2), Math.max(pegX(0), (x - cv.width / 2) / unit()));
      air.over = nearest(x);
      air.px = x;
      if (still) air.x = air.tx;
      dirty = true;
    },
    onEnd() {
      const g = grab;
      grab = null;
      if (!g || !air || air.to !== null) return;
      if (g.far) drop(nearest(air.px), true); else if (g.was) drop(air.over);
    },
    cursor: 'default',
    hoverCursor: 'grab',
  });
  const click = (e) => {
    if (!press || press.grabbed || Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10) return; // a wipe is not a tap
    choose(nearest(cv.at(e).x));
  };
  cv.canvas.addEventListener('click', click);

  // ---- Controls
  const PLAY = { en: 'Let the computer play', id: 'Biarkan komputer bermain' }, STOP = { en: 'Stop the computer', id: 'Hentikan komputer' };
  const disks = slider({ label: { en: 'Number of disks', id: 'Jumlah cakram' }, key: 'number-of-disks', min: 1, max: MOST, step: 1, value: state.n, onInput: (v) => { state.n = v; restart(); } });
  const again = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: restart });
  const hintB = button({ label: { en: 'Hint', id: 'Petunjuk' }, onClick: help });
  const playB = button({ label: PLAY, onClick: () => { if (auto) halt(); else play(); } });
  for (const b of [again, hintB, playB]) b.el.style.minHeight = '44px';
  ctrlPanel.append(disks.el, row(again, hintB), row(playB), note);

  const lab = labPanel({
    title: { en: 'Lab: one more disk', id: 'Lab: satu cakram lagi' },
    filename: 'tower-of-hanoi.csv',
    sheetRows: 5,
    graph: { x: 'disks', y: 'moves' },
    predict: {
      en: 'At the start the tower has 3 disks. How much longer is the shortest way with 4 disks: one move more, a few moves more, or about twice as many moves? Write your guess and your reason.',
      id: 'Pada awalnya menara punya 3 cakram. Jika cakramnya 4, apakah cara tersingkat bertambah satu langkah, beberapa langkah, atau menjadi kira-kira dua kali lipat? Tulis dugaan dan alasanmu.',
    },
    procedure: [
      { en: 'Set the number of disks to 1. Move the disk to peg C and press Record.', id: 'Atur jumlah cakram menjadi 1. Pindahkan cakram itu ke pasak C, lalu tekan Catat.' },
      { en: 'Do the same with 2 disks. If the text under the picture says that there is a shorter way, press Start again and look for it. Record the shortest way.', id: 'Lakukan hal yang sama dengan 2 cakram. Jika menurut teks di bawah gambar masih ada cara yang lebih singkat, tekan Mulai lagi dan carilah. Catat cara tersingkat.' },
      { en: 'Do the same with 3 disks, and then with 4 disks.', id: 'Lakukan hal yang sama dengan 3 cakram, lalu dengan 4 cakram.' },
      { en: 'Look at your table. Write on paper how many moves you expect for 5 disks.', id: 'Perhatikan tabelmu. Tulis di kertas berapa langkah perkiraanmu untuk 5 cakram.' },
      { en: 'Set the number of disks to 5. Play yourself or let the computer play. Record and compare.', id: 'Atur jumlah cakram menjadi 5. Main sendiri atau biarkan komputer bermain. Catat dan bandingkan.' },
    ],
    columns: [
      { key: 'disks', label: { en: 'Disks', id: 'Cakram' } },
      { key: 'moves', label: { en: 'Moves', id: 'Langkah' } },
      { key: 'shortest', label: { en: 'Shortest?', id: 'Tersingkat?' }, format: (v) => (v === 'yes' ? T('yes', 'ya') : T('no', 'tidak')) },
    ],
    conclude: {
      en: 'What happens to the smallest number of moves each time you add one disk? Write a rule, show it with numbers from your table, and use it to work out the number for 7 disks.',
      id: 'Apa yang terjadi pada jumlah langkah paling sedikit setiap kali cakram ditambah satu? Tulis aturannya dengan bukti dari tabelmu, lalu hitung jumlah langkah untuk 7 cakram.',
    },
    source: () => {
      if (!auto) settle(); // the last disk may still be on its way down
      if (!solved() || air) throw new Error(T('First move the whole tower to C.', 'Pindahkan dulu seluruh menara ke C.'));
      return { disks: state.n, moves: state.moves, shortest: state.moves === fewest(state.n) ? 'yes' : 'no' };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let seen = -1;
  const animator = loop((dt) => {
    if (auto && !air) {
      auto.wait -= dt;
      if (auto.wait <= 0) nextMove(BEAT(state.n));
    }
    if (air && !still) fly(dt);
    if (cv.resizes !== seen) { seen = cv.resizes; dirty = true; }
    if (!dirty) return;
    dirty = false;
    draw();
  });
  function nextMove(beat) {
    const [from, to] = plan(state.pegs)[0], d = topOf(state.pegs, from), z = (state.pegs[from].length - 1) * THICK, pause = Math.min(0.12, 0.2 * beat);
    air = { d, from, over: to, x: pegX(from), z, tx: pegX(to), to, speed: (2 * HOVER - z - state.pegs[to].length * THICK + Math.abs(from - to) * STEP) / (beat - pause) };
    auto.wait = still ? beat : pause;
    if (still) land();
  }

  say(task());
  changed();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.canvas.removeEventListener('pointerdown', down); cv.canvas.removeEventListener('click', click); cv.destroy(); };
}
