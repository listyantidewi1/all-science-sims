import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, select, slider, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { COIN, GROUPS, LISTS, MOST, mean, median, sum } from './model.js';
// Rendered with Blender for this project: a stack of 100 coins and, under it, one coin alone; and a table top.
import coinsPic from './coins.webp';
import tablePic from './table.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const BLUE = '#1d4ed8', GREEN = '#047857', ORANGE = '#f59e0b', INK = '#2a2118';

// The picture of the coins, in its own pixels: the stack is seen 9° from above, one coin is 7.9 px high and 121 px wide.
const PIC = { w: 130, stack: 820, cap: 824, capH: 38, coin: 0.16 * Math.cos((9 * Math.PI) / 180) * 50, foot: 15 };

const coins = (v) => T(`${num(v)} ${v === 1 ? 'coin' : 'coins'}`, `${num(v)} koin`);
const rupiah = (v) => `Rp${num(Math.round(v * COIN))}`;
const NUMBER = { 4: ['four', 'empat'], 5: ['five', 'lima'], 10: ['ten', 'sepuluh'] };

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;font-size:var(--type-sm)';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.fontWeight = '600';
  status.append(facts, message);
  main.append(canvasWrap, status);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const state = { n: 5, list: 'free', shared: false, asked: false, done: false, reply: '' };
  let friends = []; // { name, coins, start, x, h }: x is the place in the row and h the height, both on their way
  let chosen = null, lines = { mean: 0, median: 0 };
  let dirty = true, moving = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  const cv = createCanvas(canvasWrap, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  const pics = {};
  for (const [name, src] of Object.entries({ coins: coinsPic, table: tablePic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- The numbers
  const values = () => friends.map((f) => f.coins);
  const starts = () => friends.map((f) => f.start);
  const inOrder = () => [...friends].sort((a, b) => a.coins - b.coins || friends.indexOf(a) - friends.indexOf(b));
  const middle = () => { const s = inOrder(), m = s.length >> 1; return s.length % 2 ? [s[m]] : [s[m - 1], s[m]]; };

  function restart() {
    const from = state.list === 'free' ? GROUPS[state.n] : LISTS[state.list].friends;
    friends = from.map(([name, c]) => ({ name, coins: c, start: c, x: 0, h: c }));
    inOrder().forEach((f, i) => { f.x = i; });
    state.asked = state.done = false; state.reply = '';
    lines = { mean: mean(values()), median: median(values()) };
    choose(friends[friends.length - 1]);
  }
  function choose(f) {
    chosen = f;
    const text = T(`Coins that ${f.name} has`, `Koin milik ${f.name}`);
    amount.el.querySelector('label').textContent = text;
    amount.el.querySelector('input').setAttribute('aria-label', text);
    amount.value = f.coins;
    dirty = true;
  }
  function give(v) {
    chosen.coins = Math.max(0, Math.min(MOST, Math.round(v)));
    if (amount.value !== chosen.coins) amount.value = chosen.coins;
    dirty = true;
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 600, H = narrow ? 330 : Math.round(Math.max(418, Math.min(470, W * 0.56)));
    const left = narrow ? 25 : 46, right = narrow ? 62 : 124, base = H - (narrow ? 52 : 66), head = narrow ? 34 : 42;
    const slot = (W - left - right) / Math.max(5, friends.length), one = (base - head) / MOST;
    return { narrow, W, H, left, right, base, slot, one, wide: Math.min(slot * 0.9, one * 15.3) };
  }
  let view = layout(800);
  const X = (place) => view.left + (place + 0.5 + (Math.max(5, friends.length) - friends.length) / 2) * view.slot;
  const Y = (c) => view.base - c * view.one;

  // ---- Drawing
  function stack(ctx, x, h) {
    if (h < 0.02) return;
    const { base, one, wide } = view, w = (wide * PIC.w) / 121, sy = one / PIC.coin, up = Math.max(0, h - 1);
    ctx.fillStyle = 'rgba(40,20,5,0.28)';
    ctx.beginPath(); ctx.ellipse(x + wide * 0.1, base + 1, wide * 0.6, wide * 0.13 + 2, 0, 0, 7); ctx.fill();
    if (!pics.coins) {
      ctx.fillStyle = '#9aa1a8'; ctx.fillRect(x - wide / 2, base - h * one, wide, h * one);
      ctx.fillStyle = '#d5d9dc'; ctx.beginPath(); ctx.ellipse(x, base - h * one, wide / 2, wide * 0.08, 0, 0, 7); ctx.fill();
      return;
    }
    // the lower part of the high stack, and one coin on top of it
    const cut = PIC.foot + up * PIC.coin;
    ctx.drawImage(pics.coins, 0, PIC.stack - cut, PIC.w, cut, x - w / 2, base - up * one, w, cut * sy);
    ctx.drawImage(pics.coins, 0, PIC.cap, PIC.w, PIC.capH, x - w / 2, base - up * one - (PIC.capH - PIC.foot) * sy, w, PIC.capH * sy);
  }

  function draw() {
    const { ctx } = cv, { W, H, narrow, left, right, base, slot, one, wide } = view;
    const wall = ctx.createLinearGradient(0, 0, 0, base);
    wall.addColorStop(0, '#f6f0e3'); wall.addColorStop(1, '#e6dac3');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
    // the scale on the wall
    const small = narrow ? 10.5 : 12.5, edge = W - right + 4;
    ctx.font = `500 ${small}px ${FONT}`;
    for (let c = 0; c <= MOST; c += 20) {
      ctx.strokeStyle = c ? 'rgba(90,70,45,0.18)' : 'rgba(90,70,45,0)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(left, Math.round(Y(c)) + 0.5); ctx.lineTo(edge, Math.round(Y(c)) + 0.5); ctx.stroke();
    }
    const back = base - wide * 0.16 - 5;
    if (pics.table) ctx.drawImage(pics.table, 0, back, W, H - back);
    else { ctx.fillStyle = '#b98552'; ctx.fillRect(0, back, W, H - back); }
    const shade = ctx.createLinearGradient(0, back, 0, H);
    shade.addColorStop(0, 'rgba(60,30,10,0.30)'); shade.addColorStop(0.25, 'rgba(60,30,10,0.04)'); shade.addColorStop(1, 'rgba(60,30,10,0.22)');
    ctx.fillStyle = shade; ctx.fillRect(0, back, W, H - back);
    ctx.fillStyle = INK; ctx.textAlign = 'right';
    for (let c = 20; c <= MOST; c += 20) ctx.fillText(String(c), left - 5, Y(c) + small * 0.35);
    ctx.textAlign = 'left';
    ctx.fillText(T(`1 coin = ${rupiah(1)}`, `1 koin = ${rupiah(1)}`), 7, narrow ? 15 : 20);

    const mid = middle();
    for (const f of friends) stack(ctx, X(f.x), f.h);
    // shared out: a dashed outline shows what the friend had
    if (state.shared) {
      ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(42,33,24,0.75)';
      for (const f of friends) ctx.strokeRect(X(f.x) - wide / 2, Y(f.coins), wide, f.coins * one);
      if (!state.asked || state.done) { // else the friend speaks there
        const x = left + (narrow ? 6 : 12), y = Y(MOST) + (narrow ? 9 : 12), s = narrow ? 11 : 14;
        ctx.strokeRect(x, y, s, s);
        ctx.fillStyle = INK; ctx.font = `600 ${narrow ? 11.5 : 13.5}px ${FONT}`; ctx.fillText(T('what each friend had', 'koin setiap teman semula'), x + s + 7, y + s * 0.85);
      }
      ctx.setLineDash([]);
    }
    // median under mean, so that both can be seen when they are the same
    line(ctx, lines.median, GREEN, []);
    line(ctx, lines.mean, BLUE, [9, 7]);
    tags(ctx);

    // who it is, and how many coins
    const w = Math.min(slot - (narrow ? 2 : 8), 76), h = narrow ? 36 : 44, y = H - h - (narrow ? 5 : 7);
    ctx.textAlign = 'center';
    for (const f of friends) {
      const x = X(f.x), on = mid.includes(f);
      ctx.fillStyle = on ? GREEN : '#fffaf0'; ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 6); ctx.fill();
      if (f === chosen && state.list === 'free') { ctx.strokeStyle = ORANGE; ctx.lineWidth = 2.5; ctx.stroke(); }
      ctx.fillStyle = on ? '#fff' : INK;
      ctx.font = `600 ${!narrow ? 13 : friends.length > 5 ? 10 : 11.5}px ${FONT}`; ctx.fillText(f.name, x, y + (narrow ? 14 : 17));
      ctx.font = `700 ${narrow ? 13 : 16}px ${FONT}`; ctx.fillText(num(f.coins), x, y + (narrow ? 30 : 36));
    }
    if (state.list === 'free') grip(ctx); else speech(ctx);
  }

  function line(ctx, c, color, dash) {
    const y = Y(c), x0 = view.left, x1 = view.W - view.right + 4;
    ctx.lineCap = 'butt';
    if (!dash.length) { ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }
    ctx.setLineDash(dash); ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
  }

  /** The names of the two lines, at their right end. They make room for each other. */
  function tags(ctx) {
    const { narrow, W, right } = view, h = narrow ? 29 : 25, x = W - right + (narrow ? 9 : 12), w = right - (narrow ? 12 : 16), gap = h + 3;
    const list = [
      { text: T('Mean', 'Rata-rata'), v: mean(values()), at: lines.mean, color: BLUE },
      { text: 'Median', v: median(values()), at: lines.median, color: GREEN },
    ].sort((a, b) => b.at - a.at); // the higher one first; the mean when they are the same
    let [a, b] = list.map((t) => Y(t.at));
    if (b - a < gap) { const m = (a + b) / 2; a = m - gap / 2; b = m + gap / 2; }
    [a, b].forEach((y, i) => {
      const t = list[i], line0 = Y(t.at);
      ctx.strokeStyle = t.color; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(W - right + 4, line0); ctx.lineTo(x + 2, y); ctx.stroke();
      ctx.fillStyle = t.color; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, 6); ctx.fill();
      ctx.fillStyle = '#fff';
      if (narrow) {
        ctx.textAlign = 'center';
        ctx.font = `600 10px ${FONT}`; ctx.fillText(t.text, x + w / 2, y - 3);
        ctx.font = `700 12.5px ${FONT}`; ctx.fillText(num(t.v), x + w / 2, y + 11);
      } else {
        ctx.textAlign = 'left'; ctx.font = `600 12.5px ${FONT}`; ctx.fillText(t.text, x + 8, y + 4.5);
        ctx.textAlign = 'right'; ctx.font = `700 14px ${FONT}`; ctx.fillText(num(t.v), x + w - 7, y + 5);
      }
    });
  }

  const gripAt = () => ({ x: X(chosen.x), y: Y(state.shared ? chosen.coins : chosen.h) - (view.narrow ? 14 : 18) });
  function grip(ctx) {
    const { x, y } = gripAt(), r = view.narrow ? 10 : 12;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = ORANGE; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#1b1306';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x - 4, y + s * 2); ctx.lineTo(x + 4, y + s * 2); ctx.lineTo(x, y + s * 7); ctx.fill(); }
  }

  /** What the friend says. The empty wall above the low stacks has room for it. */
  function speech(ctx) {
    if (!state.asked || state.done) return;
    const { narrow, left, slot, base } = view, f = friends.find((o) => o.name === LISTS[state.list].who), low = f.coins < 50;
    const size = narrow ? 12.5 : 16, pad = narrow ? 9 : 14, x = left + (narrow ? 4 : 14), w = slot * 4 - (narrow ? 12 : 40);
    ctx.font = `600 ${size}px ${FONT}`; ctx.textAlign = 'left';
    const rows = wrap(ctx, tr(SAYS[state.list]), w - 2 * pad), h = rows.length * size * 1.35 + 2 * pad, y = low ? Y(26) - h : narrow ? 40 : 56;
    ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(42,33,24,0.55)'; ctx.lineWidth = 1.5;
    const tip = low ? { x: X(f.x), y: base - 34 } : { x: X(f.x) - view.wide / 2 - 4, y: y + h / 2 };
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    if (low) { ctx.moveTo(tip.x - 9, y + h - 1); ctx.lineTo(tip.x, tip.y); ctx.lineTo(tip.x + 9, y + h - 1); } else { ctx.moveTo(x + w - 1, tip.y - 9); ctx.lineTo(tip.x, tip.y); ctx.lineTo(x + w - 1, tip.y + 9); }
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    rows.forEach((r, i) => ctx.fillText(r, x + pad, y + pad + size * (0.95 + i * 1.35)));
  }
  function wrap(ctx, text, w) {
    const rows = [''];
    for (const word of text.split(' ')) {
      const next = rows[rows.length - 1] ? `${rows[rows.length - 1]} ${word}` : word;
      if (ctx.measureText(next).width > w && rows[rows.length - 1]) rows.push(word); else rows[rows.length - 1] = next;
    }
    return rows;
  }

  // ---- Words
  const SAYS = {
    raka: { en: 'Raka: “I have 10 coins. There is one zero too many on the list.”', id: 'Raka: “Koinku 10. Di daftar itu kelebihan satu nol.”' },
    sari: { en: 'Sari: “Yes, 100. I have been saving for the school trip for months.”', id: 'Sari: “Benar, 100. Sudah berbulan-bulan aku menabung untuk karyawisata.”' },
    budi: { en: 'Budi: “I was ill that day. Nobody asked me.”', id: 'Budi: “Hari itu aku sakit. Tidak ada yang bertanya kepadaku.”' },
  };
  const NEXT = { raka: 'sari', sari: 'budi', budi: 'free' };
  function judge(what) {
    const l = LISTS[state.list];
    if (state.done) return;
    if (!state.asked) state.reply = T(`Ask ${l.who} first. The number alone does not tell you whether it is a mistake.`, `Tanya ${l.who} dulu. Dari angkanya saja kamu tidak tahu apakah itu salah.`);
    else if (what !== l.right) state.reply = {
      raka: { keep: T('But Raka has 10 coins. If you keep a number that you know is wrong, the mean is wrong too.', 'Padahal koin Raka 10. Kalau angka yang kamu tahu salah tetap dipakai, rata-ratanya juga salah.'), leave: T('Then Raka is missing from the list, although you know his correct number.', 'Kalau begitu Raka hilang dari daftar, padahal kamu tahu angkanya yang benar.') },
      sari: { correct: T('There is nothing to correct. Sari really has 100 coins.', 'Tidak ada yang perlu dibetulkan. Koin Sari memang 100.'), leave: T('Then the list hides that one friend has saved a lot. The number is true.', 'Kalau begitu daftarnya menyembunyikan bahwa ada teman yang menabung banyak. Angkanya memang benar.') },
      budi: { keep: T('But nobody knows whether Budi has 0 coins. The 0 only means that he was not there.', 'Padahal tidak ada yang tahu apakah koin Budi 0. Angka 0 itu hanya berarti ia tidak hadir.'), correct: T('Correct it to what? Nobody knows how many coins Budi has.', 'Dibetulkan menjadi berapa? Tidak ada yang tahu berapa koin Budi.') },
    }[state.list][what];
    else {
      const before = { mean: mean(values()), median: median(values()) }, f = friends.find((o) => o.name === l.who);
      if (what === 'correct') f.coins = l.then;
      if (what === 'leave') { friends = friends.filter((o) => o !== f); chosen = friends[friends.length - 1]; }
      state.done = true;
      askBtn.label = state.list === 'budi' ? { en: 'Back to the pocket money', id: 'Kembali ke uang saku' } : { en: 'Next list', id: 'Daftar berikutnya' };
      askBtn.el.focus({ preventScroll: true }); // the button that had the focus is switched off now
      for (const b of [correctBtn, keepBtn, leaveBtn]) b.el.disabled = true;
      const now = { mean: mean(values()), median: median(values()) }, moved = T(`The mean goes from ${num(before.mean)} to ${num(now.mean)}, and the median from ${num(before.median)} to ${num(now.median)}.`, `Rata-ratanya berubah dari ${num(before.mean)} menjadi ${num(now.mean)} dan mediannya dari ${num(before.median)} menjadi ${num(now.median)}.`);
      state.reply = {
        raka: T('Right: it was a writing mistake, and you know the correct number. ', 'Tepat: itu salah tulis, dan kamu tahu angka yang benar. ') + moved,
        sari: T(`Right: the number is true, so it stays. But a mean of ${num(now.mean)} fits none of these friends. The median, ${num(now.median)}, says better what a usual friend has.`, `Tepat: angkanya benar, jadi tetap dipakai. Namun, rata-rata ${num(now.mean)} tidak cocok untuk satu teman pun. Median, ${num(now.median)}, lebih menggambarkan uang teman pada umumnya.`),
        budi: T('Right: this 0 means “not asked”, not “no money”. Four friends are left. ', 'Tepat: angka 0 ini berarti “belum ditanya”, bukan “tidak punya uang”. Tersisa empat teman. ') + moved,
      }[state.list];
    }
    dirty = true;
  }

  function story() {
    const v = values(), now = { mean: mean(v), median: median(v), sum: sum(v) }, old = { mean: mean(starts()), median: median(starts()), sum: sum(starts()) };
    if (state.list !== 'free') {
      if (state.reply) return state.reply;
      const l = LISTS[state.list], c = friends.find((f) => f.name === l.who).coins;
      if (state.asked) return `${tr(SAYS[state.list])} ${T('What do you do with the number?', 'Apa yang kamu lakukan dengan angka itu?')}`;
      return T(`Somebody wrote this list for the class. One number is far from the others: ${l.who} has ${coins(c)}. Is it a mistake?`, `Seseorang menulis daftar ini untuk kelas. Satu angka jauh dari yang lain: ${l.who} punya ${coins(c)}. Salahkah angka itu?`);
    }
    if (state.shared) return T(`All ${num(now.sum)} coins together, shared equally among ${NUMBER[v.length][0]} friends: ${coins(now.mean)} each. Under the names you still see what each friend had.`, `${num(now.sum)} koin dikumpulkan, lalu dibagi rata kepada ${NUMBER[v.length][1]} teman: masing-masing ${coins(now.mean)}. Di bawah nama masih tertulis koin setiap teman semula.`);
    const other = friends.filter((f) => f.coins !== f.start), d = now.sum - old.sum;
    if (!other.length) return T(`This is the pocket money of ${NUMBER[v.length][0]} friends. Drag a stack up or down, or use the slider.`, `Ini uang saku ${NUMBER[v.length][1]} teman. Seret satu tumpukan ke atas atau ke bawah, atau pakai slider.`);
    const who = other.length === 1 ? other[0].name : T('Together the friends', 'Semua teman bersama-sama');
    const one = other.length === 1;
    const first = d === 0 ? T(`${who} have as many coins as at the start.`, `${who} punya koin sebanyak di awal.`)
      : T(`${who} ${one ? 'has' : 'have'} ${coins(Math.abs(d))} ${d > 0 ? 'more' : 'fewer'} than at the start.`, `${who} punya ${coins(Math.abs(d))} ${d > 0 ? 'lebih banyak' : 'lebih sedikit'} daripada di awal.`);
    const say = (a, b) => (Math.abs(a - b) < 1e-9 ? T(`is still ${num(b)}`, `tetap ${num(b)}`) : T(`went from ${num(a)} to ${num(b)}`, `berubah dari ${num(a)} menjadi ${num(b)}`));
    return T(`${first} The mean ${say(old.mean, now.mean)}, and the median ${say(old.median, now.median)}.`, `${first} Rata-ratanya ${say(old.mean, now.mean)} dan mediannya ${say(old.median, now.median)}.`);
  }

  let told = '';
  function tell() {
    const v = values(), m = mean(v), d = median(v);
    const text = [[T('Mean', 'Rata-rata'), `${coins(m)} = ${rupiah(m)}`], ['Median', `${coins(d)} = ${rupiah(d)}`], [T('All together', 'Semuanya'), coins(sum(v))]];
    const say = story(), key = JSON.stringify([text, say, state.shared]);
    if (key === told) return;
    told = key;
    facts.replaceChildren(...text.map(([a, b]) => { const s = document.createElement('span'), bold = document.createElement('strong'); bold.textContent = b; s.append(`${a}: `, bold); return s; }));
    message.textContent = say;
    cv.canvas.setAttribute('aria-label', T(
      `Stacks of coins on a table, from the lowest to the highest: ${inOrder().map((f) => `${f.name} ${f.coins}`).join(', ')}. A blue line shows the mean, ${num(m)}, and a green line the median, ${num(d)}.${state.shared ? ` Now all coins are shared equally: every stack has ${coins(m)}.` : ''}`,
      `Tumpukan koin di atas meja, dari yang terendah ke yang tertinggi: ${inOrder().map((f) => `${f.name} ${f.coins}`).join(', ')}. Garis biru menunjukkan rata-rata, ${num(m)}, dan garis hijau menunjukkan median, ${num(d)}.${state.shared ? ` Sekarang semua koin dibagi rata: setiap tumpukan berisi ${coins(m)}.` : ''}`));
  }

  // ---- Dragging
  let held = null;
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (state.list !== 'free') return null;
      const g = gripAt();
      if (Math.hypot(x - g.x, y - g.y) < 24) return String(friends.indexOf(chosen));
      const i = friends.findIndex((f) => Math.abs(x - X(f.x)) < view.slot / 2 && y > Math.min(Y(f.h), Y(f.coins)) - 12);
      return i < 0 ? null : String(i);
    },
    onStart(id, x, y) { choose(friends[id]); held = { y, coins: chosen.coins }; },
    onDrag(id, x, y) { if (held) give(held.coins + (held.y - y) / view.one); },
    onEnd() { held = null; },
    handles: () => (state.list === 'free' ? friends.map((f, i) => ({ id: String(i), x: X(f.x), y: f === chosen ? gripAt().y : Y(f.coins) - 10, label: `${f.name}, ${coins(f.coins)}` })) : []),
    keyStep: 3,
    cursor: 'default', hoverCursor: 'grab',
  });

  // ---- Controls
  const amount = slider({ label: { en: 'Coins that Raka has', id: 'Koin milik Raka' }, key: 'coins', min: 0, max: MOST, step: 1, value: 12, onInput: (v) => { if (state.list === 'free') give(v); } });
  const share = toggle({ label: { en: 'Share all coins equally', id: 'Bagi rata semua koin' }, key: 'share', onChange: (on) => { state.shared = on; dirty = true; } });
  const askBtn = button({ label: '', primary: true, onClick: () => {
    if (state.done) { which.apply(NEXT[state.list]); return; }
    state.asked = true; state.reply = ''; dirty = true;
  } });
  const correctBtn = button({ label: { en: 'Correct it', id: 'Betulkan' }, onClick: () => judge('correct') });
  const keepBtn = button({ label: { en: 'Keep it', id: 'Tetap dipakai' }, onClick: () => judge('keep') });
  const leaveBtn = button({ label: { en: 'Leave it out', id: 'Keluarkan' }, onClick: () => judge('leave') });
  const asking = row(askBtn, correctBtn, keepBtn, leaveBtn);
  const group = select({
    label: { en: 'How many friends?', id: 'Berapa orang teman?' }, key: 'friends', value: '5', options: [5, 10].map((n) => ({ value: String(n), label: String(n) })),
    onChange: (v) => { const raka = state.list === 'free' && chosen.name === 'Raka' && friends.every((f) => f === chosen || f.coins === f.start) ? chosen.coins : 12; state.n = Number(v); restart(); if (state.list === 'free') give(raka); }, // Raka keeps his coins, so that the two groups can be compared
  });
  const which = select({
    label: { en: 'Numbers', id: 'Angka-angkanya' }, key: 'list', value: 'free',
    options: [{ value: 'free', label: { en: 'Pocket money that you change', id: 'Uang saku yang bisa kamu ubah' } }, { value: 'raka', label: { en: 'List 1: what about Raka?', id: 'Daftar 1: ada apa dengan Raka?' } }, { value: 'sari', label: { en: 'List 2: what about Sari?', id: 'Daftar 2: ada apa dengan Sari?' } }, { value: 'budi', label: { en: 'List 3: what about Budi?', id: 'Daftar 3: ada apa dengan Budi?' } }],
    onChange: (v) => { state.list = v; again(); },
  });
  function again() {
    state.shared = share.value = false;
    restart();
    const free = state.list === 'free';
    // not `hidden`: the site's styles for these rows are stronger
    for (const c of [amount.el, group.el]) c.style.display = free ? '' : 'none';
    asking.style.display = free ? 'none' : '';
    for (const b of [correctBtn, keepBtn, leaveBtn]) b.el.disabled = false;
    if (!free) askBtn.label = T(`Ask ${LISTS[state.list].who}`, `Tanya ${LISTS[state.list].who}`);
  }
  const againBtn = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => again() });
  const note = document.createElement('p');
  note.style.cssText = 'margin:0;color:var(--color-muted);font-size:var(--type-xs)';
  note.textContent = T(
    'The friends stand in order, from few coins to many. Green: the middle. For equal shares, some coins are changed into smaller money. Computer drawing; 100 real coins make a stack of about 15 cm.',
    'Teman-teman berdiri urut, dari koin paling sedikit ke paling banyak. Hijau: yang di tengah. Supaya bisa dibagi rata, sebagian koin ditukar dengan uang yang lebih kecil. Gambar komputer; tumpukan 100 koin asli tingginya sekitar 15 cm.');
  const againRow = row(againBtn);
  ctrlPanel.append(amount.el, asking, share.el, group.el, which.el, againRow, note);
  /** On a phone the slider comes first and the text after it, so that picture and slider are on the screen together. */
  function placeStatus() {
    status.style.padding = view.narrow ? '0' : 'var(--space-3) var(--space-4)';
    if (view.narrow) share.el.after(status); else main.appendChild(status);
  }

  const lab = labPanel({
    title: { en: 'Lab: one friend gets much more', id: 'Lab: satu teman mendapat jauh lebih banyak' },
    filename: 'outliers-lab.csv',
    predict: {
      en: 'Five friends have 8, 9, 10, 11 and 12 coins. Now Raka, who has 12, gets 50 coins more. By how many coins does the mean move? And the median? Say why you think so.',
      id: 'Lima teman punya 8, 9, 10, 11, dan 12 koin. Sekarang Raka, yang punya 12 koin, mendapat 50 koin lagi. Rata-ratanya bergeser berapa koin? Mediannya? Jelaskan alasanmu.',
    },
    procedure: [
      { en: 'Choose 5 friends and press “Start again”. Now Raka has 12 coins. Record.', id: 'Pilih 5 teman, lalu tekan “Mulai lagi”. Sekarang Raka punya 12 koin. Catat.' },
      { en: 'Give Raka 37 coins and record. Give him 62 coins and record.', id: 'Beri Raka 37 koin, lalu catat. Beri ia 62 koin, lalu catat.' },
      { en: 'Choose 10 friends. Record again with 12, 37 and 62 coins for Raka. Which points in the graph belong to 10 friends?', id: 'Pilih 10 teman. Catat lagi dengan 12, 37, dan 62 koin untuk Raka. Titik mana di grafik yang berasal dari 10 teman?' },
    ],
    columns: [
      { key: 'n', label: { en: 'Friends', id: 'Teman' } },
      { key: 'raka', label: { en: 'Raka', id: 'Raka' } },
      { key: 'mean', label: { en: 'Mean', id: 'Rata-rata' } },
      { key: 'median', label: { en: 'Median', id: 'Median' } },
    ],
    graph: { x: 'raka', y: 'mean' },
    sheetRows: 6,
    conclude: {
      en: 'Raka gets 25 coins more each time. By how much does the mean move with 5 friends, and with 10? Write a rule that also works for 20 friends. What does the median do, and why? When Raka has 62 coins, how many friends have less than the mean?',
      id: 'Setiap kali Raka mendapat 25 koin lagi. Rata-ratanya bergeser berapa untuk 5 teman, dan berapa untuk 10 teman? Tulis aturan yang juga berlaku untuk 20 teman. Apa yang terjadi pada median, dan mengapa? Ketika Raka punya 62 koin, berapa teman punya kurang dari rata-rata?',
    },
    source: () => {
      if (state.list !== 'free') throw new Error(T('Choose “Pocket money that you change” first.', 'Pilih “Uang saku yang bisa kamu ubah” dulu.'));
      const raka = friends.find((f) => f.name === 'Raka');
      if (friends.some((f) => f !== raka && f.coins !== f.start)) throw new Error(T('Press “Start again” and change only Raka.', 'Tekan “Mulai lagi” dan ubah koin Raka saja.'));
      const v = values(), exact = (x) => Math.round(x * 1000) / 1000;
      return { n: v.length, raka: raka.coins, mean: exact(mean(v)), median: exact(median(v)) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  /** Everything goes to its new place; true while something still moves. */
  function settle(dt) {
    const v = values(), m = mean(v), k = calm.matches ? 1 : 1 - Math.exp(-dt * 13);
    let far = 0;
    const to = (o, key, goal) => { const d = goal - o[key]; if (Math.abs(d) < 0.004 || k === 1) o[key] = goal; else { o[key] += d * k; far = 1; } };
    inOrder().forEach((f, i) => { to(f, 'x', i); to(f, 'h', state.shared ? m : f.coins); });
    to(lines, 'mean', m); to(lines, 'median', median(v));
    return !!far;
  }
  let resizes = -1;
  const animator = loop((dt) => {
    if (resizes !== cv.resizes) { resizes = cv.resizes; dirty = true; view = layout(cv.width); placeStatus(); }
    if (!dirty && !moving) return;
    dirty = false;
    view = layout(cv.width);
    moving = settle(dt);
    tell();
    draw();
  });
  again();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
