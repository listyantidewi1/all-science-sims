import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { JARS, ITEMS, MOST, GOALS, SMALLER, STEP, sum, isCoin, bank } from './model.js';
import { FONT, drawPiece, wide, high } from './money.js';
// Made with Blender for this sim: the things in 6 × 2 cells, a glass jar, a wooden table.
import thingsPic from './things.webp';
import jarPic from './jar.webp';
import woodPic from './wood.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const rp = (v) => `Rp\u00a0${num(v)}`;
const CELLS = ['angkot', 'snack', 'tea', 'pencil', 'copy', 'stickers', 'charity', 'game', 'ball', 'bag', 'c500', 'c1000'], CELL = 200;
const NAME = { save: { en: 'Save', id: 'Menabung' }, spend: { en: 'Spend', id: 'Belanja' }, share: { en: 'Share', id: 'Berbagi' } };
const POCKET = 50000, FULL = 12; // more pieces than this do not fit on the table
const LONG = 15; // after this many weeks in a row the weeks go by faster, without falling money
const FOOT = { angkot: [0.25, 0.44], tea: [0.43, 0.27], charity: [0.33, 0.4] };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), ctrlPanel = document.createElement('div');
  canvasWrap.style.position = 'relative';
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  let purse = bank(POCKET);
  const state = { goal: GOALS[1], list: Object.fromEntries(ITEMS.map((i) => [i.key, 0])), auto: false, wait: 0, drop: 1, held: null, aim: null, say: '' };
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dirty = true;
  const price = (jar) => ITEMS.reduce((s, i) => s + (i.jar === jar ? i.price * state.list[i.key] : 0), 0);
  const enough = () => purse.in('save') >= state.goal.price;

  // ---- The picture: jars on a shelf, and below it the table, seen from above
  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? 360 / 384 : 1.72) });
  cv.canvas.setAttribute('role', 'img');
  const pics = {};
  for (const [name, src] of Object.entries({ things: thingsPic, jar: jarPic, wood: woodPic })) { const i = new Image(); i.onload = () => { pics[name] = i; dirty = true; }; i.src = src; } // plain colours until they are there
  const thing = (c, key, x, y, s) => {
    const i = CELLS.indexOf(key);
    if (!pics.things) return false;
    c.drawImage(pics.things, (i % 6) * CELL, Math.floor(i / 6) * CELL, CELL, CELL, x - s / 2, y - s / 2, s, s);
    return true;
  };
  const faces = (c, d, v) => thing(c, `c${v}`, 0, 0, d * 1.03);

  function sizes() {
    const W = cv.width, H = cv.height, phone = W < 600, S = phone ? W * 0.42 : Math.min(W * 0.31, H * 0.55), front = phone ? 42 : 48, shelf = S * 0.985 + (phone ? 4 : 10);
    return { W, H, phone, S, front, shelf, top: shelf + front, k: phone ? W / 565 : Math.min(0.86, W / 980), at: (j) => W * (JARS.indexOf(j) + 0.5) / 3 };
  }
  /** Where the money lies on the table: in rows, a little crooked. */
  function lying() {
    const { W, H, top, k } = sizes(), gap = 9, rows = [[]], out = [];
    let x = 0;
    purse.table.forEach((v, i) => {
      const w = wide(v) * k;
      if (x + w > W - 14 && rows.at(-1).length) { rows.push([]); x = 0; }
      rows.at(-1).push({ v, i, w }); x += w + gap;
    });
    const rowH = Math.min(high(2000) * k + 12, (H - top - 6) / rows.length), y0 = (top + H) / 2 - ((rows.length - 1) * rowH) / 2;
    rows.forEach((r, n) => {
      let left = (W - r.reduce((s, p) => s + p.w + gap, -gap)) / 2;
      for (const p of r) { out.push({ ...p, x: left + p.w / 2, y: y0 + n * rowH, angle: (((p.i * 37 + p.v / 500) % 7) - 3) * 0.013 }); left += p.w + gap; }
    });
    return out;
  }
  function draw() {
    const c = cv.ctx, { W, H, phone, S, front, shelf, top, k, at } = sizes(), dpr = cv.canvas.width / W;
    const wall = c.createLinearGradient(0, 0, 0, shelf); wall.addColorStop(0, '#dfe9ea'); wall.addColorStop(1, '#c3d3d5');
    c.fillStyle = wall; c.fillRect(0, 0, W, shelf);
    // the table
    if (pics.wood) c.drawImage(pics.wood, 0, 0, 1200, Math.min(600, (1200 * (H - top)) / W), 0, top, W, H - top); else { c.fillStyle = '#c0894f'; c.fillRect(0, top, W, H - top); }
    // the shelf: its top, a little of it to be seen, and its front with the labels
    c.fillStyle = '#e2b67f'; c.fillRect(0, shelf - S * 0.045, W, S * 0.06);
    if (pics.wood) c.drawImage(pics.wood, 0, 60, 1200, 130, 0, shelf, W, front); else { c.fillStyle = '#b57d45'; c.fillRect(0, shelf, W, front); }
    const sh = c.createLinearGradient(0, shelf, 0, top); sh.addColorStop(0, 'rgba(255,240,215,0.35)'); sh.addColorStop(0.1, 'rgba(60,30,5,0.12)'); sh.addColorStop(1, 'rgba(60,30,5,0.34)'); c.fillStyle = sh; c.fillRect(0, shelf, W, front);
    const under = c.createLinearGradient(0, top, 0, top + 26); under.addColorStop(0, 'rgba(45,22,4,0.55)'); under.addColorStop(1, 'rgba(45,22,4,0)'); c.fillStyle = under; c.fillRect(0, top, W, 26);
    for (const j of JARS) drawJar(c, j, at(j), shelf, S, k, dpr);
    for (const j of JARS) {
      const w = Math.min(S * 0.8, 168, W / 3 - 12), h = front - 8, x = at(j), y = shelf + 4;
      c.save(); c.shadowColor = 'rgba(40,20,0,0.4)'; c.shadowBlur = 4; c.shadowOffsetY = 1.5; c.fillStyle = state.aim === j ? '#fff3b8' : '#fffdf6'; c.beginPath(); c.roundRect(x - w / 2, y, w, h, 3); c.fill(); c.restore();
      c.textAlign = 'center'; c.fillStyle = '#5b4632'; c.font = `700 ${phone ? 12 : 14}px ${FONT}`; c.fillText(tr(NAME[j]), x, y + h * 0.42);
      c.fillStyle = '#1b1b1b'; c.font = `800 ${phone ? 13 : 16}px ${FONT}`; c.fillText(rp(purse.in(j)), x, y + h * 0.88);
    }
    // on the table: this week's money, or the things on the list
    const list = ITEMS.filter((i) => state.list[i.key]);
    if (!purse.table.length && list.length) {
      const rows = phone && list.length > 4 ? 2 : 1, s = Math.min(phone ? 62 : 92, ((H - top) / rows) * 0.78), per = Math.ceil(list.length / rows);
      list.forEach((it, i) => {
        const r = Math.floor(i / per), n = r === rows - 1 ? list.length - per * r : per, step = Math.min(W / per, s * 1.7), x = W / 2 + ((i % per) - (n - 1) / 2) * step, px = phone ? 14 : 18, y = top + ((H - top) * (r + 0.5)) / rows - px * 0.5;
        const foot = FOOT[it.key]; // [how far below the middle, half as wide] for what stands; what lies flat has a shadow of its own shape
        c.save();
        if (foot) { c.fillStyle = 'rgba(40,20,0,0.3)'; c.beginPath(); c.ellipse(x + s * 0.03, y + s * foot[0], s * foot[1], s * foot[1] * 0.24, 0, 0, 7); c.fill(); } else { c.shadowColor = 'rgba(40,20,0,0.5)'; c.shadowBlur = 5 * (dpr || 1); c.shadowOffsetX = 1.5 * dpr; c.shadowOffsetY = 3 * dpr; }
        thing(c, it.key, x, y, s);
        c.restore();
        const times = `× ${state.list[it.key]}`, ty = y + s * 0.47 + px * 0.8;
        c.textAlign = 'center'; c.font = `800 ${px}px ${FONT}`; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,250,238,0.9)'; c.strokeText(times, x, ty); c.fillStyle = '#26190c'; c.fillText(times, x, ty);
      });
    }
    for (const p of lying()) if (!state.held?.moved || state.held.i !== p.i) drawPiece(c, p.v, p.x, p.y, k, { angle: p.angle, dpr, faces });
    if (state.held?.moved) drawPiece(c, state.held.v, state.held.x, state.held.y, k, { angle: -0.05, lift: 1, dpr, faces });
  }
  function drawJar(c, j, x, bottom, S, k, dpr) {
    const inner = S * 0.305, floor = bottom - S * 0.045, neck = bottom - S * 0.93;
    c.fillStyle = 'rgba(40,40,30,0.22)'; c.beginPath(); c.ellipse(x + S * 0.05, bottom - S * 0.02, S * 0.36, S * 0.035, 0, 0, 7); c.fill();
    if (state.aim === j) { c.fillStyle = 'rgba(255,236,140,0.5)'; c.beginPath(); c.roundRect(x - S * 0.34, neck, S * 0.68, S * 0.93, S * 0.1); c.fill(); }
    c.save();
    c.beginPath(); c.roundRect(x - inner, bottom - S * 0.8, inner * 2, S * 0.8 - S * 0.03, S * 0.055); c.rect(x - S * 0.255, -S, S * 0.51, S + bottom - S * 0.7); c.clip();
    const pieces = [...purse.old[j].map((v) => [v, 0]), ...purse.now[j].map((v) => [v, 1])], notes = pieces.filter(([v]) => !isCoin(v)), coins = pieces.filter(([v]) => isCoin(v));
    const fall = (fresh, i) => (fresh ? S * 0.85 * (1 - Math.min(1, state.drop * 1.35 - i * 0.06)) ** 2 * (state.drop < 1 ? 1 : 0) : 0), first = Math.max(0, notes.length - 30), room = inner - (high(2000) * k) / 2 - 1;
    notes.slice(first).forEach(([v, fresh], n) => { // they stand in the jar with the number up
      const u = notes.length === 1 ? 0.1 : ((((n + first) * 0.618) % 1) - 0.5) * 2, lean = u * 0.13 + (((n + first) % 3) - 1) * 0.035;
      drawPiece(c, v, x + u * room, floor - (wide(v) * k) / 2 - ((n + first) % 4) * S * 0.012 - fall(fresh, n % 6), k, { angle: Math.PI / 2 + lean, dpr, faces });
    });
    const d = wide(1000) * k, per = Math.max(2, Math.floor((inner * 2 - d) / (d * 0.72)) + 1);
    coins.slice(-per * 5).forEach(([v, fresh], n) => {
      const r = Math.floor(n / per), i = n % per, off = r % 2 ? 0.5 : 0, px = x - inner + d * 0.52 + ((i + off * 0.5) * (inner * 2 - d * 1.04)) / (per - 0.75);
      drawPiece(c, v, px, floor - (wide(v) * k) / 2 - r * d * 0.42 - fall(fresh, n % 6), k, { angle: ((n * 29) % 9 - 4) * 0.09, dpr, faces });
    });
    c.restore();
    if (pics.jar) c.drawImage(pics.jar, x - S / 2, bottom - S * 0.985, S, S);
    const shine = c.createLinearGradient(x - S * 0.33, 0, x + S * 0.33, 0); shine.addColorStop(0, 'rgba(255,255,255,0.5)'); shine.addColorStop(0.08, 'rgba(255,255,255,0.06)'); shine.addColorStop(0.13, 'rgba(255,255,255,0.42)'); shine.addColorStop(0.2, 'rgba(255,255,255,0.02)'); shine.addColorStop(0.9, 'rgba(255,255,255,0)'); shine.addColorStop(1, 'rgba(255,255,255,0.38)');
    c.fillStyle = shine; c.beginPath(); c.roundRect(x - S * 0.325, bottom - S * 0.8, S * 0.65, S * 0.76, S * 0.07); c.fill();
    if (!pics.jar) { c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 3; c.stroke(); }
  }

  // ---- What stands under the picture
  const el = (tag, css, text) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; };
  const picture = (key, size) => { const i = CELLS.indexOf(key); return el('span', `flex:none;display:block;width:${size}px;height:${size}px;background:url(${thingsPic}) ${(i % 6) * 20}% ${Math.floor(i / 6) * 100}%/600% 200% no-repeat`); };
  const line = 'border-top:1px solid var(--color-border);padding:var(--space-2) var(--space-4)';
  const weekRow = el('div', `${line};display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-2) var(--space-3)`), weekName = el('b', 'font-size:var(--type-lg);min-width:5.4em');
  const nextB = button({ label: { en: 'Next week', id: 'Minggu berikutnya' }, primary: true, onClick: () => { stop(); next(); } });
  const autoB = button({ label: { en: 'Go on until the goal', id: 'Lanjut sampai tercapai' }, onClick: () => (state.auto ? stop() : run()) });
  for (const b of [nextB, autoB]) { b.el.style.minHeight = '44px'; b.el.style.padding = '8px 12px'; }
  weekRow.append(weekName, nextB.el, autoB.el);
  const message = el('div', 'padding:var(--space-1) var(--space-4) var(--space-2);font-size:var(--type-sm);font-weight:600;min-height:4.4em');
  message.setAttribute('aria-live', 'polite');

  const goalCard = el('div', `${line};display:flex;align-items:center;gap:var(--space-3)`), goalPic = el('span'), goalText = el('div', 'flex:1;min-width:0;display:grid;gap:3px;font-size:var(--type-sm)'), goalName = el('div', 'font-weight:600'), goalBar = el('div', 'height:10px;border-radius:5px;background:var(--color-surface-2, rgba(128,128,128,0.25));border:1px solid var(--color-border);overflow:hidden'), goalFill = el('div', 'height:100%;background:#2f9e52;width:0'), goalLeft = el('div', 'font-variant-numeric:tabular-nums');
  goalBar.append(goalFill); goalBar.setAttribute('aria-hidden', 'true');
  goalText.append(goalName, goalBar, goalLeft);
  const buyB = button({ label: { en: 'Buy it', id: 'Beli' }, onClick: () => { stop(); next(true); } });
  buyB.el.style.minHeight = '44px';
  goalCard.append(goalPic, goalText, buyB.el);

  const listBox = el('div'), listHead = el('div', 'font-size:var(--type-sm);font-weight:600;margin-bottom:2px', T('What Sari pays for every week', 'Yang dibayar Sari setiap minggu')), listGrid = el('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:2px var(--space-5)'), listSum = el('div', 'font-size:var(--type-sm);margin-top:var(--space-1);font-variant-numeric:tabular-nums;display:grid;gap:2px');
  const numbers = {};
  for (const it of ITEMS) {
    const r = el('div', 'display:flex;align-items:center;gap:var(--space-2);min-height:48px'), text = el('div', 'flex:1;min-width:0;font-size:var(--type-sm);line-height:1.25'), n = el('output', 'min-width:1.6em;text-align:center;font-weight:700;font-variant-numeric:tabular-nums');
    const what = el('span', 'color:var(--color-muted)', `${rp(it.price)}${it.jar === 'share' ? T(', from Share', ', dari Berbagi') : ''}`);
    text.append(el('div', 'font-weight:600', tr(it.name)), what);
    const step = (by, sign, word) => { const b = button({ label: sign, onClick: () => setItem(it.key, state.list[it.key] + by) }).el; b.style.cssText = 'width:42px;height:42px;padding:0;justify-content:center;font-size:20px;line-height:1'; b.setAttribute('aria-label', `${word}: ${tr(it.name)}`); return b; };
    const less = step(-1, '−', T('Less', 'Kurangi')), more = step(1, '+', T('More', 'Tambah'));
    r.append(picture(it.key, 42), text, less, n, more);
    listGrid.append(r);
    numbers[it.key] = { n, less, more };
    registerParam(it.key, { get: () => state.list[it.key], set: (v) => setItem(it.key, Number(v)), initial: 0 });
  }
  listBox.append(listHead, listGrid, listSum);
  const book = el('div', `${line};display:grid;gap:2px;font-size:var(--type-sm);font-variant-numeric:tabular-nums`), bookSum = el('div', 'display:flex;flex-wrap:wrap;gap:0 var(--space-2)');
  book.append(bookSum, el('div', 'color:var(--color-muted);font-size:var(--type-xs)', T(
    'The notes and coins are our own drawings. Real ones look different, and a real coin is much smaller next to a note. The note of Rp\u00a01,000 and the coins of Rp\u00a0200 and Rp\u00a0100 are left out. If the right notes are missing, the money is changed, and nothing is lost. A very full jar shows only some of the money, but its label counts all of it. All prices are examples.',
    'Uang kertas dan koin ini gambar buatan kami. Yang asli berbeda, dan koin asli jauh lebih kecil kalau dibandingkan dengan uang kertas. Uang kertas Rp\u00a01.000 serta koin Rp\u00a0200 dan Rp\u00a0100 tidak ada di sini. Kalau uangnya tidak pas, uang itu ditukar dulu, dan jumlahnya tetap sama. Kalau stoplesnya sangat penuh, hanya sebagian uang yang digambar, tetapi labelnya menghitung semuanya. Semua harga hanya contoh.')));
  main.append(canvasWrap, weekRow, message, goalCard, book);

  // ---- What happens
  function show() {
    const cost = price('spend'), gift = price('share'), g = state.goal, has = purse.in('save'), left = Math.max(0, g.price - has), rest = sum(purse.table);
    weekName.textContent = `${T('Week', 'Minggu')} ${purse.week}`;
    autoB.label = state.auto ? { en: 'Stop', id: 'Berhenti' } : { en: 'Go on until the goal', id: 'Lanjut sampai tercapai' };
    const text = state.say || (rest ? T(`There is ${rp(rest)} on the table. Drag the money into the jars, or use the sliders. Tap a note or coin to change it into smaller money.`, `Di atas meja ada ${rp(rest)}. Seret uangnya ke dalam stoples, atau pakai penggeser. Ketuk uang kertas atau koin untuk menukarnya dengan uang yang lebih kecil.`)
      : T('All the money of this week is in the jars. To take some back, tap a jar.', 'Semua uang minggu ini sudah ada di dalam stoples. Untuk mengambilnya kembali, ketuk stoplesnya.'));
    if (message.textContent !== text) message.textContent = text;
    if (goalPic.dataset.key !== g.key) { goalPic.dataset.key = g.key; goalPic.replaceChildren(picture(g.key, 60)); }
    goalName.textContent = `${tr(g.name)}, ${rp(g.price)}`;
    goalFill.style.width = `${Math.min(100, (has / g.price) * 100)}%`;
    goalLeft.textContent = left ? T(`Still missing: ${rp(left)}`, `Masih kurang: ${rp(left)}`) : T('There is enough in the Save jar.', 'Uang di stoples Menabung sudah cukup.');
    buyB.el.disabled = left > 0; buyB.el.style.opacity = left > 0 ? 0.45 : 1;
    for (const it of ITEMS) { const k = numbers[it.key], v = state.list[it.key]; k.n.textContent = v; k.less.disabled = v === 0; k.more.disabled = v === MOST; k.less.style.opacity = v === 0 ? 0.45 : 1; k.more.style.opacity = v === MOST ? 0.45 : 1; }
    listSum.replaceChildren(...[['spend', cost], ['share', gift]].filter(([j, v]) => v || j === 'spend').map(([j, v]) => {
      const over = v > purse.in(j) + (j === 'spend' ? rest : 0), d = el('div', over ? 'color:color-mix(in srgb, var(--color-danger) 65%, var(--color-fg));font-weight:600' : '');
      d.textContent = T(`Together: ${rp(v)} from the ${tr(NAME[j])} jar. In it: ${rp(purse.in(j))}.`, `Jumlah: ${rp(v)} dari stoples ${tr(NAME[j])}. Isinya: ${rp(purse.in(j))}.`);
      return d;
    }));
    bookSum.innerHTML = [`${T('Got so far', 'Uang diterima')} <b>${rp(purse.received())}</b>`, `= ${T('paid', 'dibayar')} <b>${rp(purse.paid)}</b>`, `+ ${T('in the jars', 'di stoples')} <b>${rp(purse.jars())}</b>`, `+ ${T('on the table', 'di meja')} <b>${rp(rest)}</b>`].map((s) => `<span>${s}</span>`).join('');
    for (const j of JARS) if (plans[j].value !== sum(purse.now[j])) plans[j].value = sum(purse.now[j]);
    cv.canvas.setAttribute('aria-label', T(`Three glass jars on a shelf. Save: ${rp(purse.in('save'))}, Spend: ${rp(purse.in('spend'))}, Share: ${rp(purse.in('share'))}. On the table in front of it: ${purse.table.length ? purse.table.map(rp).join(', ') : 'no money'}.`,
      `Tiga stoples kaca di atas rak. Menabung: ${rp(purse.in('save'))}, Belanja: ${rp(purse.in('spend'))}, Berbagi: ${rp(purse.in('share'))}. Di atas meja di depannya: ${purse.table.length ? purse.table.map(rp).join(', ') : 'tidak ada uang'}.`));
    dirty = true;
  }
  const missing = ({ jar, missing: m }) => (jar === 'spend' ? T(`The things from the Spend jar cost ${rp(price('spend'))} a week. ${rp(m)} is missing. Take something off the list, or put more money into Spend.`, `Yang dibayar dari stoples Belanja ${rp(price('spend'))} seminggu. Uangnya kurang ${rp(m)}. Kurangi daftarnya, atau masukkan lebih banyak uang ke Belanja.`)
    : T(`For the charity box ${rp(price('share'))} has to be in the Share jar. ${rp(m)} is missing.`, `Untuk kotak amal harus ada ${rp(price('share'))} di stoples Berbagi. Uangnya kurang ${rp(m)}.`));
  /** This week's things are paid, and the next pocket money goes into the jars as before. Returns false if there is too little. */
  function next(buy = false) {
    const cost = { spend: price('spend'), share: price('share') }, before = enough(), g = state.goal, done = purse.next(cost, buy ? g.price : 0);
    if (done.missing) { state.say = missing(done); stop(); show(); return false; }
    const paid = cost.spend + cost.share;
    const parts = [buy ? T(`Sari has bought ${tr(g.the)} for ${rp(g.price)}.`, `Sari sudah membeli ${tr(g.the)} seharga ${rp(g.price)}.`) : '', paid ? T(`Last week she paid ${rp(paid)}.`, `Minggu lalu ia membayar ${rp(paid)}.`) : '',
      done.rest ? T(`${rp(done.rest)} was still on the table. It went into the Spend jar.`, `${rp(done.rest)} masih ada di meja. Uang itu masuk ke stoples Belanja.`) : '',
      enough() && !before ? T(`Now there is ${rp(purse.in('save'))} in the Save jar. That is enough for ${tr(g.the)}.`, `Sekarang ada ${rp(purse.in('save'))} di stoples Menabung. Itu cukup untuk ${tr(g.the)}.`) : T(`The new pocket money, ${rp(purse.pocket)}, is in the jars, shared out as before.`, `Uang saku baru, ${rp(purse.pocket)}, sudah dibagi ke dalam stoples seperti minggu lalu.`)];
    state.say = parts.filter(Boolean).join(' ');
    state.drop = still || (state.auto && purse.week > LONG) ? 1 : 0;
    show();
    return true;
  }
  function run() {
    if (enough()) state.say = T(`There is already enough for ${tr(state.goal.the)}. Buy it, choose another goal, or go back to week 1.`, `Uangnya sudah cukup untuk ${tr(state.goal.the)}. Beli, pilih tujuan lain, atau kembali ke minggu 1.`);
    else if (!sum(purse.now.save)) state.say = T('Nothing goes into the Save jar each week. Put some money into it first.', 'Setiap minggu tidak ada uang yang masuk ke stoples Menabung. Masukkan uang ke sana dulu.');
    else { state.auto = true; state.wait = 0; if (still) while (state.auto) more(); }
    show();
  }
  function more() { if (!next() || enough() || purse.week >= 300) stop(); }
  function stop() { if (state.auto) { state.auto = false; show(); } }
  function setPlan(j, v) {
    stop();
    const had = sum(purse.now.spend), got = purse.plan(j, v);
    state.say = got < v ? T('That is all the money of this week. Take some out of another jar first.', 'Uang minggu ini sudah habis dibagi. Ambil dulu dari stoples lain.')
      : j !== 'spend' && sum(purse.now.spend) < had ? T('There was not enough on the table. The rest came out of the Spend jar.', 'Uang di meja tidak cukup. Kekurangannya diambil dari stoples Belanja.') : '';
    show();
  }
  function setItem(key, v) { stop(); state.list[key] = clamp(Math.round(v) || 0, 0, MOST); state.say = ''; show(); }
  function change(i) {
    const v = purse.table[i], to = SMALLER[v];
    if (!to) state.say = T('This is the smallest money in the simulation. In real life there are coins of Rp\u00a0200 and Rp\u00a0100 too.', 'Ini uang terkecil di simulasi. Di dunia nyata ada juga koin Rp\u00a0200 dan Rp\u00a0100.');
    else if (purse.table.length + to.length - 1 > FULL) state.say = T('The table is full. Put some money into the jars first.', 'Mejanya penuh. Masukkan dulu sebagian uang ke dalam stoples.');
    else { purse.table.splice(i, 1, ...to); state.say = T(`Changed: ${rp(v)} is ${to.map(rp).join(' + ')}.`, `Ditukar: ${rp(v)} sama dengan ${to.map(rp).join(' + ')}.`); }
    show();
  }
  function put(i, j) { const [v] = purse.table.splice(i, 1); purse.now[j].push(v); purse.now[j].sort((a, b) => b - a); state.say = ''; show(); }
  const setup = () => { stop(); state.say = ''; state.drop = 1; };

  // ---- Touching the money
  const jarUnder = (x, y) => (y < sizes().top + 8 ? JARS[clamp(Math.floor((x / cv.width) * 3), 0, 2)] : null);
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const { k } = sizes();
      for (const p of lying().reverse()) if (Math.abs(x - p.x) < p.w / 2 + 2 && Math.abs(y - p.y) < (high(p.v) * k) / 2 + 3) return `money ${p.i}`;
      return null;
    },
    onStart(id, x, y) { const i = Number(id.slice(6)), p = lying().find((q) => q.i === i); stop(); state.held = { i, v: p.v, dx: p.x - x, dy: p.y - y, x0: x, y0: y, x: p.x, y: p.y, moved: false }; },
    onDrag(id, x, y) {
      const h = state.held;
      if (!h) return;
      if (Math.hypot(x - h.x0, y - h.y0) > 7) h.moved = true;
      h.x = x + h.dx; h.y = y + h.dy; state.aim = h.moved ? jarUnder(h.x, h.y) : null; dirty = true;
    },
    onEnd() {
      const h = state.held, j = state.aim;
      state.held = state.aim = null; dirty = true;
      if (!h) return;
      if (!h.moved) { change(h.i); return; }
      if (j) put(h.i, j);
    },
    cursor: 'default', hoverCursor: 'grab',
    handles: () => lying().map((p) => ({ id: `money ${p.i}`, x: p.x, y: p.y, label: T(`${rp(p.v)}. Arrow left: into Save. Up: into Spend. Right: into Share. Down: change it into smaller money.`, `${rp(p.v)}. Panah kiri: ke Menabung. Atas: ke Belanja. Kanan: ke Berbagi. Bawah: tukar dengan uang yang lebih kecil.`) })),
  });
  // With the keyboard: each arrow has its own jar, the one down changes the money.
  const keys = (e) => {
    const i = Number(e.target.dataset?.handleId?.slice(8)), way = ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown', 'Enter', ' '].indexOf(e.key);
    if (!(i >= 0) || way < 0 || i >= purse.table.length) return;
    e.preventDefault(); e.stopPropagation(); stop();
    if (way < 3) put(i, JARS[way]); else change(i);
    // the button of the last piece is about to go: the keyboard goes on with the piece before it, or with the week
    if (i >= purse.table.length) (canvasWrap.querySelector(`[data-handle-id="s:money ${purse.table.length - 1}"]`) || nextB.el).focus();
  };
  canvasWrap.addEventListener('keydown', keys, true);
  /** A tap on a jar takes the last piece of this week out again. (A click, so that a finger on a jar still scrolls the page.) */
  const tapJar = (e) => {
    const { x, y } = cv.at(e), j = jarUnder(x, y), { shelf } = sizes();
    if (!j || y > shelf) return;
    stop();
    if (!purse.now[j].length) state.say = purse.in(j) ? T('This money is from the weeks before. It stays in the jar.', 'Uang ini dari minggu-minggu sebelumnya. Uang ini tetap di dalam stoples.') : T('This jar is empty.', 'Stoples ini kosong.');
    else if (purse.table.length >= FULL) state.say = T('The table is full. Put some money into the jars first.', 'Mejanya penuh. Masukkan dulu sebagian uang ke dalam stoples.');
    else { const v = purse.now[j].pop(); purse.table.push(v); state.say = T(`${rp(v)} is back on the table.`, `${rp(v)} kembali ke meja.`); }
    show();
  };
  let from = null; // where a tap began; the click that ends a drag or a long wipe is not a tap
  const down = (e) => { from = state.held ? null : cv.at(e); };
  const click = (e) => { const p = cv.at(e); if (from && Math.hypot(p.x - from.x, p.y - from.y) < 12) tapJar(e); };
  cv.canvas.addEventListener('pointerdown', down);
  cv.canvas.addEventListener('click', click);

  // ---- Controls
  const moneyS = slider({ label: { en: 'Pocket money per week', id: 'Uang saku per minggu' }, key: 'money', min: 10000, max: 100000, step: 5000, value: POCKET, format: rp, onInput: (v) => { setup(); purse.setPocket(v); fit(); show(); } });
  const plans = {};
  for (const j of JARS) plans[j] = slider({ label: { en: `Into ${NAME[j].en} each week`, id: `${NAME[j].id} setiap minggu` }, key: j, min: 0, max: POCKET, step: STEP, value: 0, format: rp, onInput: (v) => setPlan(j, v) });
  /** The three sliders go up to the pocket money. */
  function fit() { for (const j of JARS) plans[j].el.querySelector('input').max = purse.pocket; }
  const goalS = select({ label: { en: 'Saving goal', id: 'Tujuan menabung' }, key: 'goal', value: 'ball', options: GOALS.map((g) => ({ value: g.key, label: { en: `${g.name.en}, ${rp(g.price)}`, id: `${g.name.id}, ${rp(g.price)}` } })), onChange: (v) => { setup(); state.goal = GOALS.find((g) => g.key === v); show(); } });
  const tall = (b) => { b.el.style.minHeight = '44px'; return b; };
  const again = tall(button({
    label: { en: 'Start again', id: 'Mulai lagi' }, primary: true,
    onClick: () => { setup(); purse = bank(POCKET); state.goal = GOALS[1]; for (const it of ITEMS) state.list[it.key] = 0; moneyS.value = POCKET; fit(); goalS.value = 'ball'; show(); },
  }));
  const firstB = tall(button({ label: { en: 'Back to week 1', id: 'Kembali ke minggu 1' }, onClick: () => { setup(); purse.first(); state.say = T('Week 1 again. The plan and the list are the same as before.', 'Kembali ke minggu 1. Rencana dan daftarnya masih sama.'); show(); } }));
  const emptyB = tall(button({ label: { en: 'Put this week’s money back on the table', id: 'Kembalikan uang minggu ini ke meja' }, onClick: () => { setup(); for (const j of JARS) purse.now[j] = []; purse.setPocket(purse.pocket); show(); } }));
  ctrlPanel.append(row(again, firstB), goalS.el, moneyS.el, plans.save.el, plans.spend.el, plans.share.el, row(emptyB));
  // The list stands under the picture where there is room, and on a phone after the sliders, so that these stay near the jars.
  const roomy = window.matchMedia('(min-width: 1024px)');
  const place = () => { listBox.style.cssText = roomy.matches ? line : ''; if (roomy.matches) main.insertBefore(listBox, book); else ctrlPanel.insertBefore(listBox, emptyB.el.parentElement.nextSibling); };
  roomy.addEventListener('change', place);
  place();

  const lab = labPanel({
    title: { en: 'Lab: how long until the goal?', id: 'Lab: berapa lama sampai tercapai?' },
    filename: 'pocket-money-data.csv',
    sheetRows: 7,
    graph: { x: 'saved', y: 'week' },
    predict: {
      en: 'Sari saves Rp\u00a05,000 a week for a football. Then she thinks: what if I save twice as much each week? How many weeks does she need then, compared with before? And what if she saves four times as much?',
      id: 'Sari menabung Rp\u00a05.000 seminggu untuk membeli bola sepak. Lalu ia berpikir: bagaimana kalau aku menabung dua kali lipat setiap minggu? Berapa minggu yang ia perlukan, dibandingkan dengan sebelumnya? Bagaimana kalau empat kali lipat?',
    },
    procedure: [
      { en: 'Press Start again. The pocket money is Rp\u00a050,000 a week and the goal is the football.', id: 'Tekan Mulai lagi. Uang sakunya Rp\u00a050.000 seminggu dan tujuannya bola sepak.' },
      { en: 'Put Rp\u00a05,000 into Save and the rest into Spend. The list stays empty.', id: 'Masukkan Rp\u00a05.000 ke Menabung dan sisanya ke Belanja. Daftarnya tetap kosong.' },
      { en: 'Press Go on until the goal and wait until it stops. Record.', id: 'Tekan Lanjut sampai tercapai dan tunggu sampai berhenti. Catat.' },
      { en: 'Press Back to week 1. Put twice as much into Save. Go on until the goal and record.', id: 'Tekan Kembali ke minggu 1. Masukkan dua kali lipat ke Menabung. Lanjutkan sampai tercapai, lalu catat.' },
      { en: 'Do the same with Rp\u00a015,000, Rp\u00a020,000 and Rp\u00a025,000. Look at the column “Rp in jar” too.', id: 'Lakukan juga dengan Rp\u00a015.000, Rp\u00a020.000, dan Rp\u00a025.000. Lihat juga kolom “Terkumpul”.' },
      { en: 'What is the smallest amount a week that brings the football in week 5? Work it out first. Then try it and record.', id: 'Berapa paling sedikit yang harus ditabung setiap minggu supaya bolanya bisa dibeli pada minggu ke-5? Hitung dulu. Lalu coba dan catat.' },
    ],
    columns: [
      { key: 'saved', label: { en: 'Rp a week', id: 'Rp/minggu' }, format: (v) => num(v) },
      { key: 'week', label: { en: 'Weeks', id: 'Minggu' }, format: (v) => num(v) },
      { key: 'jar', label: { en: 'Rp in jar', id: 'Terkumpul' }, format: (v) => num(v) },
      { key: 'goal', label: { en: 'Price', id: 'Harga' }, format: (v) => num(v) },
    ],
    conclude: {
      en: 'What happens to the number of weeks when Sari saves twice as much, and when she saves four times as much? In which row is there more in the jar than the football costs? Why?',
      id: 'Apa yang terjadi pada banyaknya minggu kalau Sari menabung dua kali lipat, dan kalau empat kali lipat? Di baris mana uang di stoples lebih banyak daripada harga bolanya? Mengapa?',
    },
    source: () => {
      const g = state.goal, plan = sum(purse.now.save), weeks = purse.weeksFor(g.price);
      if (state.auto) throw new Error(T('Wait until the weeks stop.', 'Tunggu sampai minggunya berhenti.'));
      if (!enough()) throw new Error(T(`There is not enough for ${tr(g.the)} yet. Go on to the next weeks first.`, `Uangnya belum cukup untuk ${tr(g.the)}. Lanjutkan dulu ke minggu-minggu berikutnya.`));
      if (!weeks) throw new Error(sum(purse.old.save) === (purse.week - 1) * plan ? T('There was already enough in an earlier week. Press Back to week 1 and stop in the first week with enough money.', 'Uangnya sudah cukup sebelum minggu ini. Tekan Kembali ke minggu 1 dan berhentilah di minggu pertama yang uangnya cukup.')
        : T('Not the same amount went into Save every week. Press Back to week 1 and go on from there.', 'Uang yang masuk ke Menabung tidak sama setiap minggu. Tekan Kembali ke minggu 1 dan lanjutkan dari sana.'));
      return { saved: plan, week: weeks, jar: purse.in('save'), goal: g.price };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let seen = -1;
  const animator = loop((dt) => {
    if (cv.resizes !== seen) { seen = cv.resizes; dirty = true; }
    if (state.drop < 1) { state.drop = Math.min(1, state.drop + dt / 0.55); dirty = true; }
    if (state.auto && (state.wait -= dt) <= 0) { state.wait = purse.week < LONG ? 0.6 : purse.week < 3 * LONG ? 0.25 : 0.08; more(); }
    if (!dirty || cv.width < 20) return;
    dirty = false;
    draw();
  });
  show();
  animator.start();
  return () => { animator.stop(); roomy.removeEventListener('change', place); drag.destroy(); canvasWrap.removeEventListener('keydown', keys, true); cv.canvas.removeEventListener('pointerdown', down); cv.canvas.removeEventListener('click', click); cv.destroy(); };
}
