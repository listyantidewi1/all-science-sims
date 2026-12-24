import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, select, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { LIVING, AGAIN, PUPA, stageOn } from './data.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
// Rendered with Blender for this sim: one strip per living thing, its stages side by side in square pictures.
const STRIPS = {
  butterfly: new URL('./butterfly.webp', import.meta.url).href,
  hopper: new URL('./grasshopper.webp', import.meta.url).href,
  frog: new URL('./frog.webp', import.meta.url).href,
  chicken: new URL('./chicken.webp', import.meta.url).href,
  bean: new URL('./mungbean.webp', import.meta.url).href,
};
const INK = '#1f2f24', SOFT = '#52665a', PAPER = '#eaf1e4', YES = '#1b7a3d', NO = '#b3261e';
const STAGE_TIME = 4; // s that each stage takes in the film, however long it is in nature
const FADE = 0.45; // s

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const status = document.createElement('div');
  status.setAttribute('aria-live', 'polite');
  status.style.cssText = 'display:grid;gap:var(--space-2);padding:var(--space-3) var(--space-4);font-size:var(--type-sm);line-height:1.5;align-content:start;min-height:9.5em';
  const message = document.createElement('div');
  message.style.cssText = 'font-size:var(--type-lg);font-weight:700;line-height:1.3';
  const facts = document.createElement('div');
  const more = document.createElement('div');
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  status.append(message, facts, more, note);
  main.append(canvasWrap, status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? w / (0.8 * (w - 16) + 206) : 1.62) });
  cv.canvas.setAttribute('role', 'img');

  const state = { mode: 'sort', thing: LIVING.find((t) => t.id === 'butterfly'), day: 0, playing: false };
  let cards = [], judged = null, last = '', held = null, dirty = true, runner = null, fade = null, shownStage = 0;

  // ---- Pictures
  const pics = {};
  function strip(id) {
    if (!pics[id]) {
      const img = new Image();
      pics[id] = { img, ready: false, failed: false };
      img.onload = () => { pics[id].ready = true; dirty = true; };
      img.onerror = () => { pics[id].failed = true; dirty = true; };
      img.src = STRIPS[id];
    }
    return pics[id];
  }

  // ---- Sorting
  const places = () => state.thing.stages.length;
  const stageOf = (c) => c.of.stages[c.index];
  const plain = (c) => tr(stageOf(c).name);
  const at = (place) => cards.find((c) => c.place === place);
  const inRing = () => Array.from({ length: places() }, (_, k) => at(`r${k}`));

  function deal() {
    const t = state.thing;
    cards = t.stages.map((_, index) => ({ of: t, index }));
    if (t.extra) cards.push({ of: LIVING.find((o) => o.id === t.extra.from), index: t.extra.index, odd: true });
    const n = cards.length, right = (q) => q.every((c, i) => c.index === (q[0].index + i) % n && !c.odd);
    do { for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; } } while (right(cards) || cards[0].index === 0);
    cards.forEach((c, i) => { c.id = `card-${i}`; c.place = `t${i}`; c.x = c.y = null; }); // also the keyboard meets them in this order
    judged = null; last = ''; runner = null; held = null;
    strip(t.id);
    if (t.extra) strip(t.extra.from);
    dirty = true;
    tell();
  }

  function judge() {
    const ring = inRing(), n = places();
    if (ring.some((c) => !c)) { judged = null; runner = null; return; }
    judged = ring.map((c, k) => { const d = ring[(k + 1) % n]; return !c.odd && !d.odd && (c.index + 1) % n === d.index; });
    runner = judged.every(Boolean) && !animator.reduceMotion ? { a: 0 } : null;
  }

  function put(card, place) {
    const other = at(place), from = card.place;
    if (other && other !== card) other.place = from;
    card.place = place;
    last = place === from ? '' : place[0] === 'r'
      ? T(`${plain(card)}: place ${Number(place.slice(1)) + 1} in the ring.`, `${plain(card)}: tempat ${Number(place.slice(1)) + 1} di lingkaran.`)
      : T(`${plain(card)}: out of the ring.`, `${plain(card)}: di luar lingkaran.`);
    judge();
    dirty = true;
    tell();
  }
  const free = (kind, count) => Array.from({ length: count }, (_, k) => kind + k).find((p) => !at(p));
  function tap(card) {
    const to = card.place[0] === 't' ? free('r', places()) : free('t', cards.length);
    if (to) put(card, to);
    else { last = T('The ring is full. Tap a card in the ring to take it out.', 'Lingkarannya sudah penuh. Ketuk kartu di lingkaran untuk mengeluarkannya.'); tell(); }
  }

  // ---- The words under the picture
  let said = '';
  function tell() {
    const t = state.thing, words = [];
    if (state.mode === 'days') {
      const k = stageOn(t, state.day), s = t.stages[k], end = state.day >= t.end;
      words.push(T(`Day ${state.day}: ${tr(s.name)}`, `Hari ke-${state.day}: ${tr(s.name)}`));
      words.push(end ? tr(AGAIN[t.id]) : tr(s.text));
      words.push(T(`What people measured: ${tr(s.long)}.`, `Hasil pengukuran: ${tr(s.long)}.`));
      words.push(T('The days in the simulation are usual values for warm weather. Real ones differ. The white line in the picture shows the real size.', 'Hari di simulasi adalah nilai yang umum pada cuaca hangat. Kenyataannya bisa berbeda. Garis putih di gambar menunjukkan ukuran aslinya.'));
    } else if (judged) {
      const ring = inRing(), n = places(), good = judged.filter(Boolean).length, odd = ring.find((c) => c.odd);
      if (good === n) words.push(T('The ring is complete', 'Lingkarannya sudah lengkap'), tr(t.kind), '', T('Choose “Follow the days” to see how long each stage takes.', 'Pilih “Ikuti harinya” untuk melihat berapa lama tiap tahap.'));
      else if (odd) words.push(T('One card does not belong here', 'Ada satu kartu yang bukan bagian dari lingkaran ini'), tr(PUPA), '', '');
      else {
        const k = judged.indexOf(false), a = ring[k], b = ring[(k + 1) % n];
        words.push(T(`${good} of ${n} arrows fit`, `${good} dari ${n} panah sudah tepat`), T(`The arrow from “${plain(a)}” to “${plain(b)}” does not fit.`, `Panah dari “${plain(a)}” ke “${plain(b)}” belum tepat.`), tr(stageOf(a).ask), '');
      }
    } else {
      words.push(t.extra
        ? T('Which card does not belong?', 'Kartu mana yang bukan bagian dari lingkaran ini?')
        : T('What comes after what?', 'Bagaimana urutan tahapnya?'));
      words.push(t.extra
        ? T(`The ring of the ${tr(t.name).toLowerCase()} has ${places()} places, but there are ${cards.length} cards. Put the right ones into the ring in the right order. The arrows show the direction.`, `Lingkaran ${tr(t.name).toLowerCase()} punya ${places()} tempat, tetapi kartunya ${cards.length}. Pasang kartu yang benar dengan urutan yang benar. Panah menunjukkan arahnya.`)
        : T('Put the cards into the ring in the right order. The arrows show the direction. You may begin at any place.', 'Pasang kartu di lingkaran dengan urutan yang benar. Panah menunjukkan arahnya. Kamu boleh mulai dari tempat mana saja.'));
      words.push(last, T('Drag a card, or tap it. With the keyboard: Tab to a card, then the arrow keys. The pictures are not to one scale.', 'Seret kartunya, atau ketuk. Dengan papan ketik: tekan Tab sampai ke kartu, lalu tombol panah. Ukuran gambar tidak sebanding satu sama lain.'));
    }
    const now = words.join('|');
    if (now === said) return;
    said = now;
    [message, facts, more, note].forEach((el, i) => { el.textContent = words[i] || ''; el.style.display = words[i] ? '' : 'none'; });
    describe();
  }

  function describe() {
    const t = state.thing;
    let text;
    if (state.mode === 'days') {
      const k = stageOn(t, state.day);
      text = T(`${tr(t.name)} on day ${state.day} of ${t.end}. Large picture: ${tr(t.stages[k].name)}. Stages so far: ${t.stages.slice(0, k + 1).map((s) => tr(s.name)).join(', ')}.`, `${tr(t.name)} pada hari ke-${state.day} dari ${t.end}. Gambar besar: ${tr(t.stages[k].name)}. Tahap sampai sekarang: ${t.stages.slice(0, k + 1).map((s) => tr(s.name)).join(', ')}.`);
    } else {
      const ring = inRing().map((c, k) => `${k + 1}: ${c ? plain(c) : T('empty', 'kosong')}`).join('; ');
      const out = cards.filter((c) => c.place[0] === 't').map(plain).join(', ') || T('none', 'tidak ada');
      text = T(`${tr(t.name)}. Ring with ${places()} places. ${ring}. Cards outside the ring: ${out}.`, `${tr(t.name)}. Lingkaran dengan ${places()} tempat. ${ring}. Kartu di luar lingkaran: ${out}.`);
    }
    cv.canvas.setAttribute('aria-label', text);
  }

  // ---- Where everything stands
  let view = {};
  function layout() {
    const W = cv.width, H = cv.height, narrow = W < 600, n = places(), days = state.mode === 'days';
    const v = { W, H, narrow };
    if (days && narrow) {
      v.big = { x: 8, y: 8, w: W - 16, h: 0.8 * (W - 16) };
      const gap = 16, w = Math.min(78, (W - 16 - gap * 3) / 4), x0 = (W - n * w - (n - 1) * gap) / 2;
      v.card = w; v.label = 33;
      v.slots = Array.from({ length: n }, (_, k) => ({ x: x0 + k * (w + gap) + w / 2, y: v.big.y + v.big.h + 14 + (w + v.label) / 2 }));
      v.line = { x: 14, y: H - 32, w: W - 28 };
      return v;
    }
    let area;
    if (days) {
      const s = H - 12 - 88;
      v.big = { x: 12, y: 12, w: s, h: s };
      area = { x: 12 + s + 12, y: 12, w: W - s - 36, h: s };
      v.label = 36;
      v.card = Math.min(108, area.w * 0.27, (area.h - 2 * v.label) * 0.34);
      v.line = { x: 20, y: H - 36, w: W - 40 };
    } else if (narrow) {
      v.label = 34; v.card = Math.min(84, (W - 40) / 4);
      const tray = v.card + v.label + 34;
      area = { x: 6, y: 6, w: W - 12, h: H - tray - 10 };
      const gap = (W - cards.length * v.card) / (cards.length + 1);
      v.tray = cards.map((_, k) => ({ x: gap + v.card / 2 + k * (v.card + gap), y: H - 8 - (v.card + v.label) / 2 }));
      v.trayBox = { x: 0, y: H - tray, w: W, h: tray };
    } else {
      v.label = 36; v.card = Math.min(132, H * 0.25);
      const w = 2 * v.card + 54;
      area = { x: 10, y: 10, w: W - w - 20, h: H - 20 };
      v.trayBox = { x: W - w, y: 0, w, h: H };
      const step = v.card + v.label + 14, top = H / 2 + 14 - step / 2;
      v.tray = cards.map((_, k) => ({ x: W - w + 18 + v.card / 2 + (k % 2) * (v.card + 18), y: top + Math.floor(k / 2) * step }));
    }
    const ch = v.card + v.label;
    v.ring = { x: area.x + area.w / 2, y: area.y + area.h / 2, rx: Math.min((area.w - v.card) / 2 - 2, area.h * 0.62), ry: (area.h - ch) / 2 - 2 };
    if (n === 3) v.ring.y += v.ring.ry * 0.12;
    v.slots = Array.from({ length: n }, (_, k) => {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / n;
      return { x: v.ring.x + v.ring.rx * Math.cos(a), y: v.ring.y + v.ring.ry * Math.sin(a) };
    });
    return v;
  }
  const spot = (place) => (place[0] === 'r' ? view.slots[place.slice(1)] : view.tray[place.slice(1)]);

  // ---- Drawing
  const font = (size, weight = 600) => `${weight} ${size}px ${FONT}`;
  function words(ctx, text, x, y, size, color, align = 'center', weight = 600, most) {
    ctx.font = font(size, weight); ctx.textAlign = align; ctx.fillStyle = color; ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, x, y, most);
    ctx.textAlign = 'left';
  }
  function box(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

  /** A stage as a picture that fills the box. True when it is there. */
  function picture(ctx, thing, k, x, y, w, h) {
    const p = strip(thing.id);
    if (!p.ready) {
      const g = ctx.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, '#cfe0c0'); g.addColorStop(1, '#9db98a');
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      return false;
    }
    const s = p.img.naturalHeight, r = Math.min(w, h) / Math.max(w, h), sh = h < w ? s * r : s, sw = w < h ? s * r : s;
    ctx.drawImage(p.img, k * s + (s - sw) / 2, (s - sh) * 0.55, sw, sh, x, y, w, h);
    return true;
  }

  /** The name in one or two lines: what stands in brackets goes below. */
  function lines(ctx, text, size, most) {
    ctx.font = font(size, 700);
    if (text.includes(' (')) return text.split(' (').map((s, i) => (i ? `(${s}` : s));
    if (ctx.measureText(text).width <= most) return [text];
    const cut = text.lastIndexOf(' ');
    return cut < 0 ? [text] : [text.slice(0, cut), text.slice(cut + 1)];
  }

  function card(ctx, thing, k, x, y, { lift = 0, frame = '#b9c7b4', heavy = 1.5 } = {}) {
    const w = view.card, h = w + view.label, L = x - w / 2, U = y - h / 2 - lift * 4;
    ctx.save();
    ctx.shadowColor = 'rgba(20,40,20,0.35)'; ctx.shadowBlur = 5 + lift * 14; ctx.shadowOffsetY = 2 + lift * 6;
    ctx.fillStyle = '#ffffff';
    box(ctx, L, U, w, h, 9); ctx.fill();
    ctx.restore();
    ctx.save();
    box(ctx, L + 3, U + 3, w - 6, w - 6, 7); ctx.clip();
    picture(ctx, thing, k, L + 3, U + 3, w - 6, w - 6);
    ctx.restore();
    ctx.lineWidth = heavy; ctx.strokeStyle = frame;
    box(ctx, L, U, w, h, 9); ctx.stroke();
    let size = w > 100 ? 13 : 12;
    const text = lines(ctx, tr(thing.stages[k].name), size, w - 6);
    const wide = Math.max(...text.map((s) => ctx.measureText(s).width));
    size = Math.max(10.5, Math.min(size, (size * (w - 5)) / wide));
    const mid = U + w + view.label / 2 - 1;
    text.forEach((s, i) => words(ctx, s, x, mid + size * 0.36 + (i - (text.length - 1) / 2) * (size + 1.5), size, i ? SOFT : INK, 'center', i && text[1][0] === '(' ? 600 : 700, w - 3));
  }

  function hole(ctx, x, y, mark) {
    const w = view.card, h = w + view.label;
    ctx.save();
    ctx.setLineDash([6, 5]); ctx.lineWidth = 2; ctx.strokeStyle = '#8fa58a'; ctx.fillStyle = 'rgba(255,255,255,0.45)';
    box(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fill(); ctx.stroke();
    ctx.restore();
    if (mark) words(ctx, '?', x, y + 10, 30, '#71876d', 'center', 700);
  }

  /** The arrow from place k to the next one: along the ring where no card is, or straight in a row of cards. */
  function arrow(ctx, k, color, thick) {
    const n = view.slots.length, a = view.slots[k], b = view.slots[(k + 1) % n], w = view.card / 2 + 5, h = (view.card + view.label) / 2 + 5;
    let pts = [];
    if (view.ring) {
      const { x, y, rx, ry } = view.ring;
      for (let i = 0; i <= 60; i++) {
        const t = -Math.PI / 2 + ((k + i / 60) * 2 * Math.PI) / n, p = { x: x + rx * Math.cos(t), y: y + ry * Math.sin(t) };
        if ([a, b].every((c) => Math.abs(p.x - c.x) > w || Math.abs(p.y - c.y) > h)) pts.push(p);
      }
    } else if (k < n - 1) pts = [0, 0.5, 1].map((t) => ({ x: a.x + w - 3 + t * (b.x - a.x - 2 * w + 6), y: a.y - view.label / 2 }));
    else { // back to the start, under the row
      const y = a.y + h - 1, r = 8;
      pts = [{ x: a.x, y }, { x: a.x, y: y + r }, { x: b.x, y: y + r }, { x: b.x, y }];
    }
    if (pts.length < 3) return null;
    const q = pts[pts.length - 1], back = pts[Math.max(0, pts.length - (view.ring ? 4 : 2))], g = Math.atan2(q.y - back.y, q.x - back.x), s = view.ring ? 11 : 7;
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = thick; ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
    ctx.beginPath();
    pts.forEach((p, i) => { const e = i === pts.length - 1 ? { x: p.x - Math.cos(g) * s * 0.7, y: p.y - Math.sin(g) * s * 0.7 } : p; if (i) ctx.lineTo(e.x, e.y); else ctx.moveTo(e.x, e.y); });
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(q.x, q.y);
    for (const d of [2.6, -2.6]) ctx.lineTo(q.x + s * 1.35 * Math.cos(g + d), q.y + s * 1.35 * Math.sin(g + d));
    ctx.fill();
    return pts[Math.floor(pts.length / 2)];
  }

  function mark(ctx, p, ok) {
    ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, 2 * Math.PI);
    ctx.fillStyle = ok ? YES : NO; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath();
    if (ok) { ctx.moveTo(p.x - 5, p.y); ctx.lineTo(p.x - 1.2, p.y + 4); ctx.lineTo(p.x + 5, p.y - 4); }
    else { ctx.moveTo(p.x - 4, p.y - 4); ctx.lineTo(p.x + 4, p.y + 4); ctx.moveTo(p.x + 4, p.y - 4); ctx.lineTo(p.x - 4, p.y + 4); }
    ctx.stroke();
  }

  function drawSort(ctx) {
    const { narrow, trayBox: b, ring } = view, t = state.thing, n = places(), done = judged?.every(Boolean);
    ctx.fillStyle = '#d5e2cc'; ctx.fillRect(b.x, b.y, b.w, b.h);
    words(ctx, T('Cards', 'Kartu'), narrow ? 10 : b.x + b.w / 2, narrow ? b.y + 17 : view.tray[0].y - (view.card + view.label) / 2 - 16, narrow ? 13 : 15, SOFT, narrow ? 'left' : 'center', 700);
    // the name in the middle of the ring
    const name = tr(t.name), size = narrow ? 14 : 19;
    ctx.font = font(size, 800);
    const most = 2 * ring.rx - view.card - 14, parts = [''];
    for (const s of name.split(' ')) { const next = `${parts[parts.length - 1]} ${s}`.trim(); if (ctx.measureText(next).width > most && parts[parts.length - 1]) parts.push(s); else parts[parts.length - 1] = next; }
    parts.forEach((s, i) => words(ctx, s, ring.x, ring.y + size * 0.35 + (i - (parts.length - 1) / 2) * (size + 3), size, INK, 'center', 800, most));

    for (let k = 0; k < n; k++) {
      const p = arrow(ctx, k, judged ? (judged[k] ? YES : NO) : '#7d9677', narrow ? 3 : 4);
      if (judged && p) mark(ctx, p, judged[k]);
    }
    view.slots.forEach((s, k) => { if (!at(`r${k}`)) hole(ctx, s.x, s.y); });
    if (runner) {
      const a = -Math.PI / 2 + runner.a, x = ring.x + ring.rx * Math.cos(a), y = ring.y + ring.ry * Math.sin(a), g = ctx.createRadialGradient(x, y, 0, x, y, 17);
      g.addColorStop(0, '#fff6c9'); g.addColorStop(0.35, 'rgba(246,190,60,0.95)'); g.addColorStop(1, 'rgba(246,190,60,0)');
      ctx.fillStyle = g; ctx.fillRect(x - 17, y - 17, 34, 34);
    }
    for (const c of [...cards].sort((p, q) => (p === held?.card) - (q === held?.card))) {
      const near = runner && c.place[0] === 'r' ? Math.max(0, Math.cos(runner.a - (Number(c.place.slice(1)) * 2 * Math.PI) / n)) ** 12 : 0;
      card(ctx, c.of, c.index, c.x, c.y, { lift: held?.card === c ? 1 : near * 0.7, frame: done && c.place[0] === 'r' ? YES : '#b9c7b4', heavy: done && c.place[0] === 'r' ? 2.5 : 1.5 });
    }
  }

  function drawDays(ctx) {
    const { big, line, narrow } = view, t = state.thing, day = state.day, k = stageOn(t, day), s = t.stages[k], end = day >= t.end;
    // the large picture
    ctx.save();
    box(ctx, big.x, big.y, big.w, big.h, 12); ctx.clip();
    let there = picture(ctx, t, k, big.x, big.y, big.w, big.h);
    if (fade && fade.from !== k && there) { ctx.globalAlpha = 1 - fade.age / FADE; picture(ctx, t, fade.from, big.x, big.y, big.w, big.h); ctx.globalAlpha = 1; }
    const shade = ctx.createLinearGradient(0, big.y + big.h - 74, 0, big.y + big.h);
    shade.addColorStop(0, 'rgba(10,25,12,0)'); shade.addColorStop(1, 'rgba(10,25,12,0.78)');
    ctx.fillStyle = shade; ctx.fillRect(big.x, big.y + big.h - 74, big.w, 74);
    ctx.restore();
    words(ctx, tr(s.name), big.x + 14, big.y + big.h - 14, narrow ? 17 : 21, '#ffffff', 'left', 800, big.w - 28);
    if (there) { // the line that shows the real size
      const px = (s.bar / s.wide) * big.w, x = big.x + 14, y = big.y + 32, text = s.bar < 10 ? `${num(s.bar)} mm` : `${num(s.bar / 10)} cm`;
      ctx.fillStyle = 'rgba(10,25,12,0.62)'; box(ctx, x - 7, y - 24, Math.max(px, 40) + 14, 34, 6); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, px, 3); ctx.fillRect(x, y - 4, 2, 11); ctx.fillRect(x + px - 2, y - 4, 2, 11);
      words(ctx, text, x + Math.max(px, 40) / 2, y - 8, 13, '#ffffff', 'center', 700);
    } else words(ctx, strip(t.id).failed ? T('The picture did not load.', 'Gambar gagal dimuat.') : T('Loading the picture…', 'Memuat gambar…'), big.x + big.w / 2, big.y + big.h / 2, 15, INK);
    if (state.playing) {
      const rate = Math.max(1, Math.round(rateOf(k))), text = T(`1 second = about ${rate} ${rate === 1 ? 'day' : 'days'}`, `1 detik = sekitar ${rate} hari`);
      ctx.font = font(12.5, 700);
      const w = ctx.measureText(text).width + 16;
      ctx.fillStyle = 'rgba(10,25,12,0.62)'; box(ctx, big.x + big.w - w - 8, big.y + 8, w, 24, 6); ctx.fill();
      words(ctx, text, big.x + big.w - 8 - w / 2, big.y + 24.5, 12.5, '#ffffff', 'center', 700);
    }
    if (end) { // the next generation
      const r = big.h * 0.17, x = big.x + big.w - r - 12, y = big.y + big.h - r - 32;
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.clip(); picture(ctx, t, 0, x - r, y - r, 2 * r, 2 * r); ctx.restore();
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      words(ctx, t.id === 'bean' ? T('New seeds', 'Biji baru') : T('New eggs', 'Telur baru'), x, y + r + 18, 13.5, '#ffffff', 'center', 700);
    }
    // the stages so far
    for (let i = 0; i < t.stages.length; i++) {
      const lastOne = i === t.stages.length - 1, reached = lastOne ? end : i < k;
      if (!view.ring && lastOne && !end) continue; // in a row, the way back would only be a riddle
      arrow(ctx, i, reached ? t.stages[(i + 1) % t.stages.length].color : '#b9c9b3', narrow ? 3 : 4);
    }
    view.slots.forEach((p, i) => { if (i > k) hole(ctx, p.x, p.y, true); else card(ctx, t, i, p.x, p.y, { frame: i === k ? t.stages[i].color : '#b9c7b4', heavy: i === k ? 3.5 : 1.5 }); });
    if (view.ring) {
      words(ctx, T('Day', 'Hari ke-'), view.ring.x, view.ring.y - 22, 16, SOFT, 'center', 700);
      words(ctx, num(day), view.ring.x, view.ring.y + 22, 44, INK, 'center', 800);
    }
    // the days as a line, coloured up to today
    const X = (d) => line.x + (d / t.end) * line.w;
    ctx.fillStyle = '#c9d6c2'; box(ctx, line.x, line.y, line.w, 13, 6); ctx.fill();
    ctx.save(); box(ctx, line.x, line.y, line.w, 13, 6); ctx.clip();
    t.stages.forEach((q, i) => {
      if (day < q.day) return;
      const to = Math.min(day, t.stages[i + 1]?.day ?? t.end);
      ctx.fillStyle = q.color; ctx.fillRect(X(q.day), line.y, X(to) - X(q.day), 13);
      if (i) { ctx.fillStyle = '#ffffff'; ctx.fillRect(X(q.day) - 1, line.y, 2, 13); }
    });
    ctx.restore();
    const step = [5, 10, 20, 50, 100].find((d) => (d / t.end) * line.w >= (narrow ? 42 : 62));
    for (let d = 0; d <= t.end; d += step) {
      ctx.fillStyle = SOFT; ctx.fillRect(X(d) - 0.75, line.y + 13, 1.5, 4);
      words(ctx, num(d), Math.max(line.x + 4, Math.min(X(d), line.x + line.w - 9)), line.y + 28, 11.5, SOFT, 'center', 600);
    }
    // where we are now
    const x = X(day), text = T(`Day ${num(day)}`, `Hari ke-${num(day)}`);
    ctx.font = font(13, 800);
    const w = ctx.measureText(text).width + 14, L = Math.max(line.x - 6, Math.min(x - w / 2, line.x + line.w - w + 6));
    ctx.fillStyle = INK;
    box(ctx, L, line.y - 29, w, 20, 5); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 5, line.y - 9); ctx.lineTo(x + 5, line.y - 9); ctx.lineTo(x, line.y - 1); ctx.fill();
    words(ctx, text, L + w / 2, line.y - 14.5, 13, '#ffffff', 'center', 800);
  }

  function draw() {
    const ctx = cv.ctx;
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, cv.width, cv.height);
    if (state.mode === 'days') drawDays(ctx); else drawSort(ctx);
  }

  // ---- Moving the cards
  const half = () => ({ w: view.card / 2, h: (view.card + view.label) / 2 });
  let byKey = false;
  const keyed = (e) => {
    if (state.mode !== 'sort') return;
    byKey = e.key?.startsWith('Arrow');
    if (e.key === 'Enter' || e.key === ' ') {
      const c = cards.find((q) => `s:${q.id}` === e.target.dataset?.handleId);
      if (c) { e.preventDefault(); tap(c); }
    }
  };
  canvasWrap.addEventListener('keydown', keyed, true);
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (state.mode !== 'sort') return null;
      const { w, h } = half();
      return cards.find((c) => Math.abs(x - c.x) <= w && Math.abs(y - c.y) <= h)?.id ?? null;
    },
    onStart(id, x, y) { const c = cards.find((q) => q.id === id); held = { card: c, dx: c.x - x, dy: c.y - y, x0: x, y0: y, x, y, far: 0 }; dirty = true; },
    onDrag(id, x, y) {
      held.x = x; held.y = y; held.far = Math.max(held.far, Math.hypot(x - held.x0, y - held.y0));
      if (!byKey) { held.card.x = x + held.dx; held.card.y = y + held.dy; }
      dirty = true;
    },
    onEnd() {
      const { card: c, x, y, x0, y0, far } = held;
      held = null; dirty = true;
      const all = [...view.slots.map((s, k) => ({ p: `r${k}`, ...s })), ...view.tray.map((s, k) => ({ p: `t${k}`, ...s }))];
      if (byKey) { // the nearest place that way
        byKey = false;
        const len = Math.hypot(x - x0, y - y0) || 1, me = spot(c.place);
        let best = null;
        for (const s of all) {
          if (c.place[0] === 't' && s.p[0] === 't') continue; // beside the ring the cards need no order
          const ex = s.x - me.x, ey = s.y - me.y, d = Math.hypot(ex, ey), cos = d ? (ex * (x - x0) + ey * (y - y0)) / d / len : 0;
          if (cos > 0.3 && (!best || d / cos < best.d)) best = { p: s.p, d: d / cos };
        }
        if (best) put(c, best.p);
        return;
      }
      if (far < 7) { tap(c); return; }
      const reach = view.card * 0.85, near = all.map((s) => ({ p: s.p, d: Math.hypot(s.x - c.x, s.y - c.y) })).sort((p, q) => p.d - q.d)[0];
      const b = view.trayBox, onTray = c.x > b.x && c.y > b.y;
      if (near.d < reach) put(c, near.p);
      else if (onTray && c.place[0] === 'r' && free('t', cards.length)) put(c, free('t', cards.length));
      else tell();
    },
    handles: () => (state.mode === 'sort' && view.slots ? cards.filter((c) => c.x != null).map((c) => ({ id: c.id, x: c.x, y: c.y, label: `${plain(c)}, ${c.place[0] === 'r' ? T(`place ${Number(c.place.slice(1)) + 1} in the ring`, `tempat ${Number(c.place.slice(1)) + 1} di lingkaran`) : T('outside the ring', 'di luar lingkaran')}` })) : []),
    cursor: 'default', hoverCursor: 'grab', keyStep: 10,
  });

  // ---- Days
  const rateOf = (k) => { const t = state.thing; return ((t.stages[k + 1]?.day ?? t.end) - t.stages[k].day) / STAGE_TIME; };
  let clock = 0; // the day with its fraction while the film runs
  function setDay(d, quiet) {
    const t = state.thing, day = Math.max(0, Math.min(t.end, Math.round(d))), before = shownStage, now = stageOn(t, day);
    state.day = day;
    if (!quiet) clock = day;
    if (dayS.value !== day) dayS.value = day;
    if (now !== before) { fade = animator.reduceMotion ? null : { from: before, age: 0 }; shownStage = now; }
    dirty = true;
    tell();
  }
  function play(on) {
    state.playing = on;
    if (on && state.day >= state.thing.end) setDay(0);
    clock = state.day;
    status.setAttribute('aria-live', on ? 'off' : 'polite'); // not a new sentence for every day of the film
    playBtn.label = on ? { en: 'Pause', id: 'Jeda' } : { en: 'Play', id: 'Putar' };
    dirty = true;
  }

  // ---- Controls
  const tall = (b) => { b.el.style.minHeight = '40px'; return b; };
  const thingS = select({
    label: { en: 'Living thing', id: 'Makhluk hidup' }, key: 'cycle', value: state.thing.id,
    options: LIVING.map((t) => ({ value: t.id, label: t.name })),
    onChange: (v) => { state.thing = LIVING.find((t) => t.id === v); begin(); },
  });
  const modeS = select({
    label: { en: 'What to do', id: 'Kegiatan' }, key: 'mode', value: 'sort',
    options: [{ value: 'sort', label: { en: 'Sort the cards', id: 'Urutkan kartunya' } }, { value: 'days', label: { en: 'Follow the days', id: 'Ikuti harinya' } }],
    onChange: (v) => { state.mode = v; play(false); arrange(); tell(); },
  });
  const dayS = slider({ label: { en: 'Day', id: 'Hari ke-' }, key: 'day', min: 0, max: 368, step: 1, value: 0, format: (v) => v, onInput: (v) => { play(false); setDay(v); } });
  const dayInput = dayS.el.querySelector('input');
  const less = tall(button({ label: { en: '−1 day', id: '−1 hari' }, onClick: () => { play(false); setDay(state.day - 1); } }));
  const plus = tall(button({ label: { en: '+1 day', id: '+1 hari' }, onClick: () => { play(false); setDay(state.day + 1); } }));
  const playBtn = tall(button({ label: { en: 'Play', id: 'Putar' }, primary: true, onClick: () => play(!state.playing) }));
  const mixBtn = tall(button({ label: { en: 'Mix the cards again', id: 'Acak kartunya lagi' }, primary: true, onClick: () => deal() }));
  const dayRow = row(playBtn, less, plus), mixRow = row(mixBtn);
  ctrlPanel.append(thingS.el, modeS.el, mixRow, dayS.el, dayRow);
  function arrange() {
    const days = state.mode === 'days';
    mixRow.style.display = days ? 'none' : '';
    dayS.el.style.display = dayRow.style.display = days ? '' : 'none';
    dirty = true;
  }
  /** A new living thing: day 0 and freshly mixed cards. */
  function begin() {
    play(false);
    dayInput.max = state.thing.end;
    shownStage = 0; fade = null; said = '';
    deal(); // before setDay, which writes the texts: the arrows of the last ring must be gone by then
    setDay(0);
  }

  const lab = labPanel({
    title: { en: 'Lab: who is grown up first?', id: 'Lab: siapa yang dewasa lebih dulu?' },
    filename: 'life-cycles-lab.csv',
    sheetRows: 9,
    graph: false,
    predict: {
      en: 'A butterfly, a grasshopper and a frog lay their eggs on the same day. On that day a hen also begins to sit on her eggs. Whose young ones are grown up first? Whose are grown up last?',
      id: 'Kupu-kupu, belalang, dan katak bertelur pada hari yang sama. Pada hari itu juga induk ayam mulai mengerami telurnya. Anak siapa yang paling dulu dewasa? Anak siapa yang paling akhir dewasa?',
    },
    procedure: [
      { en: 'Choose “Follow the days” and the lime butterfly. Go to day 0 and press Record.', id: 'Pilih “Ikuti harinya” dan kupu-kupu jeruk. Buka hari ke-0 dan tekan Catat.' },
      { en: 'Go on day by day. Record on the first day of each new stage, until the adult is there.', id: 'Maju hari demi hari. Catat pada hari pertama setiap tahap baru, sampai tahap dewasa muncul.' },
      { en: 'Do the same with the rice grasshopper: day 0, then the first day of each new stage.', id: 'Lakukan hal yang sama dengan belalang padi: hari ke-0, lalu hari pertama setiap tahap baru.' },
      { en: 'Compare the two lists. Which stage does only one of them have?', id: 'Bandingkan kedua daftar itu. Tahap apa yang hanya dimiliki salah satunya?' },
      { en: 'Now the paddy frog and the village chicken. Pull the day slider and find the first day as an adult. Record only that day.', id: 'Sekarang katak sawah dan ayam kampung. Geser penggeser hari dan cari hari pertama tahap dewasa. Catat hari itu saja.' },
    ],
    columns: [
      { key: 'thing', label: { en: 'Name', id: 'Nama' } },
      { key: 'stage', label: { en: 'Stage', id: 'Tahap' } },
      { key: 'day', label: { en: 'Day', id: 'Hari ke-' } },
    ],
    conclude: {
      en: 'Put the four animals in order: which is adult first, and which last? Give the days. Which one has a pupa, and which insect has none?',
      id: 'Urutkan keempat hewan itu: mana yang paling dulu dewasa, dan mana yang paling akhir? Tuliskan harinya. Hewan mana yang punya tahap kepompong, dan serangga mana yang tidak?',
    },
    source: () => {
      if (state.mode !== 'days') throw new Error(T('Choose “Follow the days” first.', 'Pilih “Ikuti harinya” dulu.'));
      play(false);
      const { stages, short } = state.thing, k = stageOn(state.thing, state.day);
      return { thing: tr(short), stage: k === stages.length - 1 ? T('Adult', 'Dewasa') : tr(stages[k].name).split(' (')[0], day: state.day };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let seen = -1;
  const animator = loop((dt) => {
    if (cv.width < 20) return;
    if (cv.resizes !== seen) { seen = cv.resizes; dirty = true; for (const c of cards) c.x = null; }
    if (state.playing) {
      clock += dt * rateOf(stageOn(state.thing, clock));
      setDay(Math.floor(clock), true);
      if (clock >= state.thing.end) { setDay(state.thing.end); play(false); }
    }
    if (fade) { fade.age += dt; dirty = true; if (fade.age >= FADE) fade = null; }
    if (runner) { runner.a += dt * 1.5; dirty = true; if (runner.a > 6 * Math.PI) runner = null; } // three times round, then it rests
    view = layout();
    if (state.mode === 'sort') {
      for (const c of cards) {
        if (held?.card === c && !byKey) continue;
        const to = spot(c.place), near = c.x == null || animator.reduceMotion || Math.hypot(to.x - c.x, to.y - c.y) < 0.6, f = 1 - Math.exp(-dt * 13);
        if (c.x === to.x && c.y === to.y) continue;
        dirty = true;
        if (near) { c.x = to.x; c.y = to.y; } else { c.x += (to.x - c.x) * f; c.y += (to.y - c.y) * f; }
      }
    }
    if (!dirty) return;
    dirty = false;
    draw();
  });
  begin();
  arrange();
  animator.start();
  return () => {
    animator.stop(); drag.destroy();
    canvasWrap.removeEventListener('keydown', keyed, true);
    cv.destroy();
  };
}
