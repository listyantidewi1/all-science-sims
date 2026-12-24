import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, slider, toggle, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { createWater, ground, PLACES, RIVER, TOTAL, CLOUDS, SETTLE, COUNTED } from './model.js';
// Rendered with Blender for this sim: the same land twice, wide and for a phone, and two clouds.
import wideUrl from './land-wide.webp';
import phoneUrl from './land-phone.webp';
import cloudsUrl from './clouds.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const START_SUN = 0.5;
const CLOUD = { w: 600, h: 281 };                       // one cloud in clouds.webp

const INFO = {
  sea: { color: '#1d6fb8', u: 0.13, v: 0.625, name: () => T('Sea', 'Laut'),
    text: () => T('The Sun warms the sea. A little of the water turns into vapour and goes up into the air. The sea does not boil. Water also evaporates when it is cool, only more slowly.', 'Matahari menghangatkan laut. Sedikit air berubah menjadi uap dan naik ke udara. Laut tidak mendidih. Air yang sejuk pun menguap, hanya lebih lambat.') },
  vapour: { color: '#a78bfa', u: 0.12, v: 0.39, name: () => T('Vapour', 'Uap air'),
    text: () => T('Water vapour is water as a gas. Nobody can see it. The dotted rings only show you where it is. High up the air is cold. There the vapour turns into tiny drops.', 'Uap air adalah air dalam wujud gas. Tidak ada yang bisa melihatnya. Lingkaran putus-putus hanya menunjukkan tempatnya. Di atas, udara dingin. Di sana uap berubah menjadi titik-titik air yang sangat kecil.') },
  cloud: { color: '#8a97a8', u: 0.53, v: -0.09, name: () => T('Clouds', 'Awan'),
    text: () => T('You can see a cloud, so it is not vapour. It is made of tiny drops of water. The air can carry them because they are so small. Many tiny drops join to make one raindrop, and that falls.', 'Awan bisa dilihat, jadi awan bukan uap. Awan terdiri dari titik-titik air. Titik itu begitu kecil sehingga udara bisa membawanya. Banyak titik air bergabung menjadi satu tetes hujan, lalu jatuh.') },
  rain: { color: '#38bdf8', name: () => T('Rain, falling', 'Hujan turun'),
    text: () => T('Rain falls from the clouds, on the sea and on the land. On cold mountains it can be snow.', 'Hujan jatuh dari awan, ke laut dan ke daratan. Di gunung yang dingin bisa turun salju.') },
  river: { color: '#0f9d94', u: 0.55, v: 0.53, narrow: { u: 0.5, v: 0.52 }, name: () => T('River', 'Sungai'),
    text: () => T('Part of the rain runs down the mountain into the river. The river takes it to the sea. A little evaporates on the way.', 'Sebagian air hujan mengalir turun dari gunung ke sungai. Sungai membawanya ke laut. Sedikit air menguap di perjalanan.') },
  ground: { color: '#9a6b3c', u: 0.7, v: 0.87, name: () => T('Ground water', 'Air tanah'),
    text: () => T('Part of the rain sinks into the ground. There the water fills the gaps between grains of sand and stone. (The grains are drawn much too large here.) It moves on very slowly, to the river and to the sea.', 'Sebagian air hujan meresap ke dalam tanah. Di sana air mengisi celah di antara butir pasir dan batu. (Di gambar ini butirnya jauh terlalu besar.) Air itu bergerak sangat lambat ke sungai dan ke laut.') },
  plants: { color: '#4d9a35', u: 0.84, v: 0.47, name: () => T('Plants', 'Tumbuhan'),
    text: () => T('Roots take water out of the ground. The leaves give it back to the air as vapour. This is called transpiration.', 'Akar mengambil air dari tanah. Daun melepaskannya ke udara sebagai uap. Ini disebut transpirasi.') },
};

export function mount(rootEl) {
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  let water = createWater();
  const state = { sun: START_SUN, vapour: true, names: true, running: true, info: null };
  let measure = null;          // while counting: { day, up, down }
  let result = null;           // the last count: { sun, up, down }
  let trip = null;             // the portion that is followed: { p, way: [places], from, done }
  let trips = { all: 0, land: 0 };
  let hint = null, dirty = true, clock = 0, since = 1;
  const seen = CLOUDS.map((_, k) => water.portions.filter((p) => p.at === 'cloud' && p.cloud === k).length); // size of each cloud on the picture, follows slowly
  const wet = [0, 0, 0];       // how strongly it rains under each cloud, 0..1

  const cv = createCanvas(picture, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  const pics = {};
  for (const [name, src] of Object.entries({ wide: wideUrl, phone: phoneUrl, clouds: cloudsUrl })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 600, h = W * (narrow ? 1.0216 : 0.613), head = narrow ? 74 : 104;
    return { W, narrow, h, head, H: Math.round(head + h), cw: W * (narrow ? 0.33 : 0.27) };
  }
  let view = layout(600);
  const X = (u) => u * view.W, Y = (v) => view.head + v * view.h;

  // ---- The picture
  const mix = (a, b, k) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * k)).join(',')})`;
  function plainLand(ctx) {
    const { W } = view, line = (from, to, f) => { for (let i = 0; i <= 40; i++) { const u = from + ((to - from) * i) / 40; ctx.lineTo(X(u), Y(f(u))); } };
    ctx.fillStyle = '#4a86b5'; ctx.fillRect(0, Y(0.488), X(0.4), Y(0.764) - Y(0.488));
    ctx.fillStyle = '#1b6d9c'; ctx.fillRect(0, Y(0.764), X(0.4), Y(1) - Y(0.764));
    ctx.fillStyle = '#5f9a3a'; ctx.beginPath(); ctx.moveTo(X(0.375), Y(0.77)); for (const [u, v] of [[0.37, 0.6], [0.45, 0.4], [0.62, 0.2], [0.75, 0.08], [0.88, 0.01], [1, 0.12]]) ctx.lineTo(X(u), Y(v)); ctx.lineTo(W, Y(0.6)); ctx.fill();
    ctx.fillStyle = '#b98a5e'; ctx.beginPath(); ctx.moveTo(0, Y(1)); line(0, 1, ground); ctx.lineTo(W, Y(1)); ctx.fill();
    ctx.fillStyle = '#4b84a8'; ctx.beginPath(); ctx.moveTo(X(0.36), Y(0.79)); ctx.lineTo(X(0.42), Y(0.766)); ctx.lineTo(W, Y(0.7)); ctx.lineTo(W, Y(0.97)); ctx.lineTo(X(0.08), Y(0.97)); ctx.fill();
    ctx.strokeStyle = '#3c8fc4'; ctx.lineWidth = 5; ctx.beginPath(); for (const [u, v] of RIVER) ctx.lineTo(X(u), Y(v)); ctx.stroke();
  }
  function write(ctx, text, x, y, px, { bold = false, color = '#1f2937', align = 'center' } = {}) {
    ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align; ctx.fillStyle = color; ctx.fillText(text, x, y);
  }
  let tags = [];               // where the names stand, for the finger
  function tag(ctx, key, count) {
    const it = INFO[key], at = (view.narrow && it.narrow) || it, px = view.narrow ? 11.5 : 13.5, text = `${it.name()}  ${count}`;
    ctx.font = `700 ${px}px ${FONT}`;
    const w = ctx.measureText(text).width + 24, h = px + 10, x = Math.min(view.W - w - 3, Math.max(3, X(at.u) - w / 2)), y = Math.max(3, Y(at.v) - h / 2), on = state.info === key;
    ctx.fillStyle = on ? '#fff3c4' : 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = on ? '#b45309' : 'rgba(31,41,55,0.45)'; ctx.lineWidth = on ? 2 : 1; ctx.stroke();
    ctx.fillStyle = it.color; ctx.beginPath(); ctx.arc(x + 10, y + h / 2, 4, 0, 7); ctx.fill();
    write(ctx, text, x + 18, y + h / 2 + px * 0.36, px, { bold: true, align: 'left' });
    tags.push({ key, x, y, w, h });
  }

  function draw(counts) {
    const ctx = cv.ctx, { W, H, h, head, narrow, cw } = view, sun = state.sun, dim = Math.max(0, 1 - sun / 0.5), pic = narrow ? pics.phone : pics.wide;
    ctx.clearRect(0, 0, W, H);
    const sky = ctx.createLinearGradient(0, 0, 0, Y(0.49)), k = Math.min(1, sun / 0.6);
    sky.addColorStop(0, mix([62, 74, 98], [74, 158, 224], k)); sky.addColorStop(1, mix([140, 150, 164], [214, 236, 247], k));
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

    // the Sun
    const sx = X(0.07) + 8, sy = narrow ? 44 : 58, r = narrow ? 17 : 26;
    if (sun > 0) {
      const R = r * (1.6 + 3.6 * sun), glow = ctx.createRadialGradient(sx, sy, r * 0.6, sx, sy, R);
      glow.addColorStop(0, `rgba(255,236,150,${0.35 + 0.6 * sun})`); glow.addColorStop(1, 'rgba(255,236,150,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(sx, sy, R, 0, 7); ctx.fill();
    }
    const disc = ctx.createRadialGradient(sx - r * 0.2, sy - r * 0.2, r * 0.1, sx, sy, r);
    disc.addColorStop(0, sun > 0 ? '#fffbe0' : '#9aa3b2'); disc.addColorStop(1, sun > 0 ? '#ffd23c' : '#7d8798');
    ctx.globalAlpha = 0.45 + 0.55 * Math.min(1, sun * 2); ctx.fillStyle = disc; ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill(); ctx.globalAlpha = 1;

    if (pic) ctx.drawImage(pic, 0, head, W, h); else plainLand(ctx);
    if (dim > 0) { ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = `rgba(14,22,46,${0.42 * dim})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }

    // rain, then the clouds in front of it
    CLOUDS.forEach((c, i) => {
      if (wet[i] < 0.02) return;
      const x0 = X(c.u) - cw * 0.34, x1 = X(c.u) + cw * 0.34, y0 = Y(c.v) + cw * 0.12, y1 = Y([0.62, 0.68, 0.45][i]), len = narrow ? 9 : 14;
      ctx.strokeStyle = `rgba(232,244,255,${0.62 * wet[i]})`; ctx.lineWidth = narrow ? 1.1 : 1.5; ctx.beginPath();
      for (let n = 0; n < 46; n++) { const a = (n * 0.7549) % 1, b = (n * 0.5698 + clock * 1.1) % 1, x = x0 + (x1 - x0) * a, y = y0 + (y1 - y0) * b; ctx.moveTo(x, y); ctx.lineTo(x - len * 0.12, Math.min(y1, y + len)); }
      ctx.stroke();
    });
    CLOUDS.forEach((c, i) => {
      const n = seen[i], solid = Math.min(1, Math.max(n * 1.3, wet[i] * 1.2)); if (solid < 0.04) return; // a cloud stays while its last rain falls
      const size = cw * Math.min(1.12, 0.5 + 0.17 * Math.sqrt(n) * 1.4), ch = (size * CLOUD.h) / CLOUD.w, x = X(c.u) - size / 2 + Math.sin(clock * 0.25 + i * 2) * 3, y = Y(c.v) - ch * 0.55;
      ctx.globalAlpha = solid;
      if (pics.clouds) {
        ctx.drawImage(pics.clouds, (i % 2) * CLOUD.w, 0, CLOUD.w, CLOUD.h, x, y, size, ch);
        const dark = Math.min(0.75, 0.55 * wet[i] + Math.max(0, n - 4) * 0.05); // a thick cloud lets less light through
        if (dark > 0.02) { ctx.globalAlpha = solid * dark; ctx.drawImage(pics.clouds, (i % 2) * CLOUD.w, CLOUD.h, CLOUD.w, CLOUD.h, x, y, size, ch); }
      } else { ctx.fillStyle = '#f1f5f9'; for (const [a, b, q] of [[0.3, 0.6, 0.18], [0.5, 0.45, 0.24], [0.7, 0.6, 0.19]]) { ctx.beginPath(); ctx.arc(x + size * a, y + ch * b, size * q, 0, 7); ctx.fill(); } }
      ctx.globalAlpha = 1;
    });

    // the portions of water
    const pr = narrow ? 2.7 : 3.6;
    for (const p of water.portions) {
      const [u, v] = water.place(p), mine = trip?.p === p;
      let x = X(u), y = Y(v);
      if (p.at === 'sea') y += Math.sin(clock * 1.4 + p.id) * 1.5;
      if (p.at === 'cloud') { x += Math.sin(clock * 0.5 + p.id * 2) * 2; y += Math.cos(clock * 0.4 + p.id) * 1.5; }
      if (mine) { const g = ctx.createRadialGradient(x, y, 2, x, y, narrow ? 17 : 22); g.addColorStop(0, 'rgba(255,220,40,1)'); g.addColorStop(0.55, 'rgba(255,200,20,0.75)'); g.addColorStop(1, 'rgba(255,200,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, narrow ? 17 : 22, 0, 7); ctx.fill(); }
      const big = mine ? 1.7 : 1;
      if (p.at === 'vapour') {                          // cannot be seen in reality: only a dotted ring
        if (!state.vapour && !mine) continue;
        ctx.setLineDash([2.4, 2]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(x, y, pr * big * 1.25, 0, 7); ctx.stroke();
        ctx.lineWidth = 1.5; ctx.strokeStyle = '#5b21b6'; ctx.stroke(); ctx.setLineDash([]);
        continue;
      }
      ctx.fillStyle = mine ? '#1d4ed8' : p.at === 'cloud' ? '#4f7fb5' : '#dff3ff'; ctx.strokeStyle = mine ? '#fff' : p.at === 'cloud' ? '#eaf3fb' : '#0b4f86'; ctx.lineWidth = mine ? 1.8 : 1.3;
      ctx.beginPath(); ctx.arc(x, y, pr * big, 0, 7); ctx.fill(); ctx.stroke();
    }

    tags = [];
    if (state.names) for (const key of PLACES) if (INFO[key].u != null && (key !== 'vapour' || state.vapour)) tag(ctx, key, counts[key]);
    const text = `${T('Day', 'Hari')} ${Math.floor(water.day) + 1}`, px = narrow ? 11.5 : 13.5;
    ctx.font = `700 ${px}px ${FONT}`; const w = ctx.measureText(text).width + 14;
    ctx.fillStyle = 'rgba(17,24,39,0.72)'; ctx.beginPath(); ctx.roundRect(W - w - 6, H - px - 16, w, px + 9, 6); ctx.fill();
    write(ctx, text, W - 13, H - 11.5, px, { bold: true, color: '#fff', align: 'right' });
  }

  // ---- What the page says
  const say = document.createElement('div');
  say.setAttribute('aria-live', 'polite'); say.style.cssText = 'font-weight:600;min-height:2.9em';
  const journey = document.createElement('div');
  journey.style.cssText = 'font-size:var(--type-sm)'; journey.hidden = true;
  const box = document.createElement('div'), title = document.createElement('div'), bar = document.createElement('div'), grid = document.createElement('div'), sum = document.createElement('div');
  box.style.cssText = 'display:grid;gap:8px'; title.style.cssText = 'font-size:var(--type-sm);font-weight:600';
  bar.style.cssText = 'display:flex;height:18px;border-radius:5px;overflow:hidden;border:1px solid var(--color-border)'; bar.setAttribute('aria-hidden', 'true');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(max(140px,22%),1fr));gap:6px';
  title.textContent = T(`Where are the ${TOTAL} portions of water now?`, `Di mana ${TOTAL} bagian air itu sekarang?`);
  const cells = {}, parts = {};
  for (const key of PLACES) {
    const b = document.createElement('button'); b.type = 'button';
    b.style.cssText = 'display:flex;align-items:center;gap:8px;min-height:40px;padding:4px 10px;border:1px solid var(--color-border);border-radius:var(--radius-1);background:var(--color-surface-2);color:inherit;font:inherit;font-size:var(--type-sm);text-align:left;cursor:pointer';
    b.innerHTML = `<span style="flex:none;width:11px;height:11px;border-radius:50%;background:${INFO[key].color}"></span><span style="flex:1">${INFO[key].name()}</span><b style="font-variant-numeric:tabular-nums"></b>`;
    b.addEventListener('click', () => ask(key)); grid.append(b); cells[key] = b;
    const part = document.createElement('div'); part.style.background = INFO[key].color; bar.append(part); parts[key] = part;
  }
  sum.style.cssText = 'display:flex;align-items:center;justify-content:space-between;min-height:40px;padding:4px 10px;font-size:var(--type-sm);font-weight:700';
  grid.append(sum); box.append(title, bar, grid);
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  note.textContent = T('Each ring or dot is one portion of water. A 0 means: less than one whole portion. The picture shows a small piece of coast, and time runs fast. On the real Earth about 97 of 100 parts of all water are in the sea, and most drops stay there for a very long time. The Sun strength is an average over day and night.',
    'Setiap titik atau lingkaran adalah satu bagian air. Angka 0 berarti kurang dari satu bagian. Gambar ini menunjukkan sepotong kecil pantai, dan waktunya berjalan cepat. Di Bumi yang sebenarnya, sekitar 97 dari 100 bagian air ada di laut, dan sebagian besar tetes tinggal di sana sangat lama. Kekuatan Matahari adalah rata-rata siang dan malam.');

  const placeName = (key) => ({ sea: T('sea', 'laut'), vapour: T('vapour', 'uap air'), cloud: T('cloud', 'awan'), rain: T('rain', 'hujan'), river: T('river', 'sungai'), ground: T('ground water', 'air tanah'), plants: T('plant', 'tumbuhan') })[key];
  const portions = (n) => `${n}\u00a0${n === 1 ? 'portion' : 'portions'}`;
  function sentence() {
    if (hint) return hint;
    if (measure) {
      const d = water.day - measure.from;
      return d < SETTLE ? T(`Not counting yet: the cycle gets used to this Sun. Day ${Math.floor(d) + 1} of ${SETTLE}.`, `Belum dihitung: siklus menyesuaikan diri dengan Matahari ini. Hari ${Math.floor(d) + 1} dari ${SETTLE}.`)
        : T(`Counting, day ${Math.min(COUNTED, Math.floor(d - SETTLE) + 1)} of ${COUNTED}. Up as vapour: ${water.up - measure.up}. Down as rain: ${water.down - measure.down}.`, `Menghitung, hari ${Math.min(COUNTED, Math.floor(d - SETTLE) + 1)} dari ${COUNTED}. Naik sebagai uap: ${water.up - measure.up}. Turun sebagai hujan: ${water.down - measure.down}.`);
    }
    if (state.info) return INFO[state.info].text();
    if (trip && !trip.done) return T(`Follow the yellow light. The drop is here now: ${placeName(trip.p.at)}.`, `Ikuti cahaya kuning. Tetes itu sekarang di sini: ${placeName(trip.p.at)}.`);
    if (trip) return trip.land ? T(`The drop is back in the sea after ${trip.days} days. It went over the land.`, `Tetes itu kembali ke laut setelah ${trip.days} hari. Tetes itu melewati daratan.`) : T(`The drop is back in the sea after ${trip.days} days. It never touched the land.`, `Tetes itu kembali ke laut setelah ${trip.days} hari. Tetes itu tidak pernah menyentuh daratan.`);
    if (result) return T(`Counted for ${COUNTED} days. Up as vapour: ${portions(result.up)}. Down as rain: ${portions(result.down)}.`, `Dihitung selama ${COUNTED} hari. Naik sebagai uap: ${result.up} bagian. Turun sebagai hujan: ${result.down} bagian.`);
    return state.running ? T('The water is on the move. Tap a name to learn more about it, or follow one drop.', 'Air terus bergerak. Ketuk sebuah nama untuk mengetahui lebih banyak, atau ikuti satu tetes.') : T('Everything stands still. Press “Go on”.', 'Semuanya berhenti. Tekan “Lanjutkan”.');
  }
  const last = {};
  const put = (key, el, text) => { if (last[key] !== text) { last[key] = text; el.textContent = text; } };
  function tell(counts) {
    let text = sentence(); if (state.info && !hint && !measure) text = `${INFO[state.info].name()}: ${text}`;
    const live = measure ? 'off' : 'polite'; if (say.getAttribute('aria-live') !== live) say.setAttribute('aria-live', live); // a counter that is read out every second is a torment
    put('say', say, text);
    for (const key of PLACES) {
      put(key, cells[key].lastChild, String(counts[key])); parts[key].style.width = `${counts[key]}%`;
      const on = state.info === key ? '2px solid var(--color-accent)' : 'none'; if (cells[key].style.outline !== on) cells[key].style.outline = on;
      cells[key].setAttribute('aria-pressed', String(state.info === key));
    }
    put('sum', sum, ''); if (!sum.childElementCount) sum.innerHTML = `<span>${T('Together', 'Jumlah')}</span><span></span>`;
    put('total', sum.lastChild, String(PLACES.reduce((a, key) => a + counts[key], 0)));
    journey.hidden = !trip;
    if (trip) put('journey', journey, `${T('Its way', 'Perjalanannya')}: ${trip.way.map(placeName).join(' → ')}${trips.all ? `. ${T(`Drops followed: ${trips.all}. Over the land: ${trips.land}. Straight back to the sea: ${trips.all - trips.land}`, `Tetes yang diikuti: ${trips.all}. Lewat daratan: ${trips.land}. Langsung kembali ke laut: ${trips.all - trips.land}`)}.` : ''}`);
    const label = T(`A coast with sea, river, forest and mountain, cut open at the front. The Sun is at ${num(state.sun * 100)} percent. ${PLACES.map((key) => `${INFO[key].name()}: ${counts[key]}`).join(', ')}.`, `Pantai dengan laut, sungai, hutan, dan gunung, dipotong di bagian depan. Matahari ${num(state.sun * 100)} persen. ${PLACES.map((key) => `${INFO[key].name()}: ${counts[key]}`).join(', ')}.`);
    if (last.label !== label && (Math.abs(clock - (last.clock ?? -9)) > 3 || last.sun !== state.sun || !state.running)) { last.label = label; last.clock = clock; last.sun = state.sun; cv.canvas.setAttribute('aria-label', label); }
  }
  const now = () => { dirty = true; since = 1; }; // say it at once, do not wait for the next round
  function ask(key) { hint = null; state.info = state.info === key ? null : key; now(); }
  cv.canvas.addEventListener('click', (e) => { const p = cv.at(e), t = tags.find((q) => p.x > q.x - 6 && p.x < q.x + q.w + 6 && Math.abs(p.y - q.y - q.h / 2) < Math.max(20, q.h / 2)); if (t) ask(t.key); else if (state.info) ask(state.info); });
  cv.canvas.addEventListener('pointermove', (e) => { const p = cv.at(e); cv.canvas.style.cursor = tags.some((q) => p.x > q.x && p.x < q.x + q.w && p.y > q.y && p.y < q.y + q.h) ? 'pointer' : ''; });

  // ---- Buttons
  const PAUSE = { en: 'Pause', id: 'Jeda' }, ON = { en: 'Go on', id: 'Lanjutkan' };
  function run(on) { state.running = on; runB.label = on ? PAUSE : ON; now(); }
  const runB = button({ label: PAUSE, primary: true, onClick: () => { hint = null; run(!state.running); } });
  const followB = button({ label: { en: 'Follow a drop', id: 'Ikuti satu tetes' }, onClick: follow });
  const countB = button({ label: { en: `Measure ${COUNTED} days`, id: `Ukur ${COUNTED} hari` }, onClick: count });
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => {
    water = createWater(); watch(); measure = result = trip = null; trips = { all: 0, land: 0 }; state.info = hint = null;
    state.sun = sunS.value = START_SUN; state.vapour = vapourT.value = true; state.names = namesT.value = true; run(!animator.reduceMotion);
  } });
  for (const b of [runB, followB, countB, againB]) b.el.style.minHeight = '44px';

  function watch() {
    water.onMove = (p) => {
      if (trip?.p !== p || trip.done) return;
      trip.way.push(p.at); dirty = true;
      if (p.at === 'river' || p.at === 'ground' || p.at === 'plants') trip.land = true;
      if (p.at === 'sea') { trip.done = true; trip.days = Math.max(1, Math.round(water.day - trip.from)); trips.all++; if (trip.land) trips.land++; water.followed = null; }
    };
  }
  watch();
  function follow() {
    state.info = null; now();
    if (measure) { hint = T('Wait until the counting is finished.', 'Tunggu sampai penghitungan selesai.'); return; }
    if (state.sun === 0) { hint = T('Without sunshine no water goes up. Give the Sun some strength first.', 'Tanpa sinar Matahari, tidak ada air yang naik. Naikkan dulu kekuatan Matahari.'); return; }
    const p = water.pick(); if (!p) return;
    hint = null; result = null; trip = { p, way: ['sea'], from: water.day, done: false, land: false, wait: 1.2 }; water.followed = p; run(true);
  }
  function count() {
    state.info = hint = null; trip = null; water.followed = null; result = null; measure = { from: water.day, up: 0, down: 0, on: false }; run(true);
    if (animator.reduceMotion) while (measure) advance(1 / 12);
  }
  function advance(days) {
    water.step(days, state.sun);
    if (!measure) return;
    const d = water.day - measure.from;
    if (!measure.on && d >= SETTLE) { measure.on = true; measure.up = water.up; measure.down = water.down; }
    if (d >= SETTLE + COUNTED - 1e-6) { result = { sun: state.sun, up: water.up - measure.up, down: water.down - measure.down }; measure = null; run(false); }
  }

  // ---- Controls
  const sunS = slider({ label: { en: 'Strength of the Sun', id: 'Kekuatan Matahari' }, key: 'solar-intensity', min: 0, max: 1, step: 0.05, value: START_SUN, format: (v) => `${num(v * 100)}%`,
    onInput: (v) => { if (Math.abs(v - state.sun) > 1e-9) { hint = measure ? T(`You changed the strength of the Sun, so the counting was stopped. Press “Measure ${COUNTED} days” again.`, `Kamu mengubah kekuatan Matahari, jadi penghitungan dihentikan. Tekan “Ukur ${COUNTED} hari” lagi.`) : null; if (measure || result) { measure = null; result = null; if (!animator.reduceMotion) run(true); } state.info = null; } state.sun = v; now(); } });
  const vapourT = toggle({ label: { en: 'Show the invisible vapour', id: 'Tampilkan uap yang tidak terlihat' }, key: 'vapour', value: true, onChange: (v) => { state.vapour = v; dirty = true; } });
  const namesT = toggle({ label: { en: 'Show the names', id: 'Tampilkan nama' }, key: 'names', value: true, onChange: (v) => { state.names = v; dirty = true; } });
  ctrlPanel.append(row(vapourT), row(namesT));
  ctrlPanel.prepend(sunS.el);           // on a phone it moves up under the picture, so that both can be seen together
  below.append(row(runB, followB, countB, againB), say, journey, box, note);

  const lab = labPanel({
    title: { en: 'Lab: the Sun and the rain', id: 'Lab: Matahari dan hujan' },
    filename: 'water-cycle-data.csv',
    sheetRows: 5,
    predict: {
      en: 'The Sun is at 50% now. What happens to the amount of rain if the Sun shines with 100%? And with 25%? Give a reason.',
      id: 'Sekarang kekuatan Matahari 50%. Apa yang terjadi pada jumlah hujan jika kekuatan Matahari 100%? Dan jika 25%? Berikan alasannya.',
    },
    procedure: [
      { en: `Press Start again. The Sun is at 50%. Press “Measure ${COUNTED} days” and wait until the counting is finished. Press Record.`, id: `Tekan Mulai lagi. Kekuatan Matahari 50%. Tekan “Ukur ${COUNTED} hari” dan tunggu sampai penghitungan selesai. Tekan tombol Catat.` },
      { en: 'Set the Sun to 100%. Measure and record.', id: 'Atur Matahari ke 100%. Ukur, lalu catat.' },
      { en: 'Set the Sun to 25%. Measure and record.', id: 'Atur Matahari ke 25%. Ukur, lalu catat.' },
      { en: 'Choose one more strength of the Sun. Look at the graph and guess the rain first. Then measure and record.', id: 'Pilih satu kekuatan Matahari lagi. Lihat grafiknya dan tebak dulu hujannya. Lalu ukur dan catat.' },
      { en: 'In every row, compare what went up with what came down. Then look at the last column.', id: 'Di setiap baris, bandingkan air yang naik dengan air yang turun. Lalu lihat kolom terakhir.' },
    ],
    columns: [
      { key: 'sun', label: { en: 'Sun %', id: 'Matahari %' } },
      { key: 'up', label: { en: 'Vapour up', id: 'Uap naik' } },
      { key: 'rain', label: { en: 'Rain down', id: 'Hujan' } },
      { key: 'total', label: { en: 'All', id: 'Semua' } },
    ],
    graph: { x: 'sun', y: 'rain' },
    conclude: {
      en: 'How does the strength of the Sun change the amount of rain? What do you notice about the water that goes up and the water that comes down? Use two rows of your table.',
      id: 'Bagaimana kekuatan Matahari mengubah jumlah hujan? Apa yang kamu perhatikan tentang air yang naik dan air yang turun? Gunakan dua baris dari tabelmu.',
    },
    source: () => {
      if (measure) throw new Error(T('Wait until the counting is finished.', 'Tunggu sampai penghitungan selesai.'));
      if (!result) throw new Error(T(`Press “Measure ${COUNTED} days” first.`, `Tekan “Ukur ${COUNTED} hari” dulu.`));
      const c = water.count();
      return { sun: Math.round(result.sun * 100), up: result.up, rain: result.down, total: PLACES.reduce((a, key) => a + c[key], 0) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  let size = -1, shown = water.count();
  const animator = loop((dt) => {
    if (cv.width < 20) return;
    dt = Math.min(dt, 0.05);
    if (cv.resizes !== size || cv.width !== view.W) { size = cv.resizes; view = layout(cv.width); dirty = true; if ((sunS.el.parentElement === below) !== view.narrow) (view.narrow ? below : ctrlPanel).prepend(sunS.el); }
    if (state.running) {
      if (trip?.wait > 0) { trip.wait -= dt; if (trip.wait <= 0 && trip.p.at === 'sea') water.rise(trip.p); }
      const speed = measure ? 5 : 1, n = Math.max(1, Math.ceil((dt * speed) / 0.1));
      for (let i = 0; i < n; i++) advance((dt * speed) / n);
      clock += dt; dirty = true;
    }
    since += dt;
    if (!dirty) return;
    dirty = false;
    const news = since > 0.2 || !state.running;
    if (news) shown = water.count();           // the names on the picture and the list below it always say the same
    CLOUDS.forEach((_, k) => {
      const n = water.portions.filter((p) => p.at === 'cloud' && p.cloud === k).length, r = water.portions.some((p) => p.at === 'rain' && p.cloud === k) ? 1 : 0, s = animator.reduceMotion ? 1 : Math.min(1, dt * 1.6);
      seen[k] += (n - seen[k]) * s; wet[k] += (r - wet[k]) * Math.min(1, s * 1.6);
    });
    draw(shown);
    if (news) { since = 0; tell(shown); }
  });
  if (animator.reduceMotion) run(false); // nothing moves until somebody presses "Go on"
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
