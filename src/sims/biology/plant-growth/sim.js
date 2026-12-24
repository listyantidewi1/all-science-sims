import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, slider, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { DAYS, LIGHTS, WATERS, ML, bean, height, stemLine } from './model.js';
import { drawGlass, loadPictures, reach, ruler } from './draw.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

const LIGHT_NAMES = { dark: { en: 'Dark', id: 'Gelap' }, shade: { en: 'Shade', id: 'Teduh' }, sun: { en: 'Sun', id: 'Terang' } };
const WATER_NAMES = { none: { en: 'None', id: 'Tanpa air' }, little: { en: 'A little', id: 'Sedikit' }, enough: { en: 'Enough', id: 'Cukup' }, much: { en: 'Too much', id: 'Terlalu banyak' } };
const PLACES = { dark: { en: 'in a closed cupboard (open only for the picture)', id: 'di lemari tertutup (dibuka hanya untuk gambar)' }, shade: { en: 'at the back of the room', id: 'jauh dari jendela' }, sun: { en: 'by a sunny window', id: 'di dekat jendela yang cerah' } };
const TESTS = { light: { en: 'Light', id: 'Cahaya' }, water: { en: 'Water', id: 'Air' }, warmth: { en: 'Warmth', id: 'Suhu' } };
const STAGES = {
  planted: { en: 'A dry seed in moist soil', id: 'Biji kering di tanah lembap' },
  dry: { en: 'The seed is dry and hard. Nothing changes.', id: 'Biji kering dan keras. Tidak ada perubahan.' },
  swollen: { en: 'The seed is swollen with water', id: 'Biji menggembung karena menyerap air' },
  root: { en: 'A root grows down', id: 'Akar tumbuh ke bawah' },
  hook: { en: 'The bent stem comes out of the soil', id: 'Batang yang melengkung keluar dari tanah' },
  pair: { en: 'The first two leaves are open', id: 'Dua daun pertama terbuka' },
  threes: { en: 'New leaves, each in three parts', id: 'Daun baru, tiap daun terdiri atas tiga helai' },
  flowers: { en: 'The bean plant has flowers', id: 'Tanaman kacang berbunga' },
  pods: { en: 'Pods with new seeds are growing', id: 'Polong berisi biji baru sedang tumbuh' },
  pale: { en: 'Pale thin stem, tiny yellow leaves', id: 'Batang pucat dan kurus, daun kecil dan kuning' },
  yellowing: { en: 'The leaves turn yellow', id: 'Daun menguning' },
  wilting: { en: 'The plant hangs limp', id: 'Tanaman layu dan lemas' },
  dead: { en: 'The plant is dead', id: 'Tanaman mati' },
  rotten: { en: 'The seed has rotted', id: 'Biji membusuk' },
};
const POTS = ['a', 'b'];

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  main.appendChild(canvasWrap);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 560 ? 0.82 : 1.45) });
  cv.canvas.setAttribute('role', 'img');

  // `differs`: what the test changes, one value for each pot. `same`: what both pots get.
  const state = {
    test: 'light', day: 0, shown: 0, playing: false,
    differs: { light: { a: 'sun', b: 'dark' }, water: { a: 'enough', b: 'none' }, warmth: { a: 25, b: 15 } },
    same: { light: 'sun', water: 'enough', warmth: 25 },
  };
  const gets = (pot, what) => (what === state.test ? state.differs[what][pot] : state.same[what]);
  const care = (pot) => ({ light: gets(pot, 'light'), water: gets(pot, 'water'), warmth: gets(pot, 'warmth') });
  const name = (pot) => T(`Pot ${pot.toUpperCase()}`, `Pot ${pot.toUpperCase()}`);
  const sayValue = (what, v) => (what === 'warmth' ? `${num(v)} °C` : tr((what === 'light' ? LIGHT_NAMES : WATER_NAMES)[v]));
  const cm = (p) => Math.round(height(p));

  // ---- The cards under the picture
  const cards = document.createElement('div');
  cards.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);padding:var(--space-3) var(--space-4) 0;font-size:var(--type-sm);line-height:1.45';
  const card = Object.fromEntries(POTS.map((pot) => {
    const el = document.createElement('div');
    el.style.cssText = 'min-width:0;border-top:3px solid var(--accent, var(--color-accent));padding-top:6px';
    cards.appendChild(el);
    return [pot, el];
  }));
  const notes = document.createElement('p');
  notes.style.cssText = 'margin:0;padding:var(--space-2) var(--space-4) var(--space-3);color:var(--color-muted);font-size:var(--type-xs);line-height:1.45';
  const link = document.createElement('a');
  link.href = 'https://extension.oregonstate.edu/catalog/soil-temperature-conditions-vegetable-seed-germination';
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'J. F. Harrington, University of California';
  notes.append(T('The height is measured from the soil to the top of the stem. A leaf in three parts counts as one leaf. ', 'Tinggi diukur dari tanah sampai ujung atas batang. Daun dengan tiga helai dihitung satu daun. '),
    T('The day on which the shoot comes up was measured at each temperature by ', 'Hari munculnya tunas pada tiap suhu adalah hasil pengukuran '), link,
    T('. The growth after that is a simple model.', '. Pertumbuhan sesudahnya adalah model sederhana.'));
  const same = document.createElement('p');
  same.style.cssText = 'margin:0;padding:var(--space-2) var(--space-4) 0;font-size:var(--type-sm)';
  main.append(cards, same, notes);

  const pics = loadPictures(() => { dirty = true; });
  let dirty = true, zoom = 0, drawnAt = -1, told = '';

  // ---- The picture
  function draw(jump) {
    const { ctx, width: W, height: H } = cv, plants = POTS.map((pot) => bean(care(pot), state.shown)), half = W / 2;
    // Both pots are always shown at the same scale; the picture moves back as the plants grow.
    // Each plant, leaves and all, has to fit below its name and between the edge and the numbers of the ruler.
    const small = half < 260, middle = half * 0.42, over = small ? 34 : 40;
    const target = Math.min(half / (small ? 19.6 : 18.5), ...plants.map((p) => {
      const tall = Math.max(9, height(p) + (p.threes.length > 5 ? 7 : p.threes.length ? 6 : p.pieces.length && !p.dark ? 4 : 2)), far = reach(p);
      const s = Math.min((H - over) / (11.6 + tall), (middle - 2) / far.left), { wide, gap } = ruler(s, half);
      return Math.min(s, (half - gap - wide * 0.72 - middle) / far.right);
    }));
    zoom = jump || !zoom ? target : zoom + (target - zoom) * 0.12;
    if (Math.abs(target - zoom) < 0.01) zoom = target;
    ctx.fillStyle = '#e8edf2';
    ctx.fillRect(0, 0, W, H);
    POTS.forEach((pot, i) => {
      const p = plants[i], box = { x0: i * half, y0: 0, w: half, h: H }, o = { s: zoom, cx: i * half + middle, ground: H - 11.6 * zoom, leaves: [] };
      drawGlass(ctx, p, pics, box, o);
      words(ctx, pot, p, box, o);
    });
    ctx.fillStyle = '#fff';
    ctx.fillRect(half - 1.5, 0, 3, H);
    return zoom !== target;
  }

  const chip = (ctx, text, x, y, size, align = 'left', most = Infinity) => {
    const long = () => { ctx.font = `700 ${size}px system-ui, sans-serif`; return ctx.measureText(text).width + size; };
    while (size > 10 && long() > most) size -= 0.5;
    const w = long(), left = align === 'left' ? x : x - w;
    ctx.fillStyle = 'rgba(11,18,32,0.82)';
    ctx.beginPath();
    ctx.roundRect(left, y, w, size * 1.7, size * 0.45);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, left + size / 2, y + size * 0.9);
    ctx.textBaseline = 'alphabetic';
  };

  const labelUp = { a: true, b: true };
  function words(ctx, pot, p, box, o) {
    const size = box.w < 260 ? 13 : 16, x = box.x0 + 8;
    chip(ctx, `${name(pot)}: ${sayValue(state.test, gets(pot, state.test))}`, x, 8, size, 'left', o.rulerX - x - 3);
    const foot = o.ground + 9.4 * o.s;
    if (box.w < 260) thermometer(ctx, p.warmth, box.x0 + 5, foot - 66, 64); else thermometer(ctx, p.warmth, x + 3, foot - 88, 86);
    const h = height(p);
    if (h > 0.4) {
      const y = o.ground - h * o.s, top = stemLine(p).points.reduce((a, q) => (q.y > a.y ? q : a));
      ctx.setLineDash([5, 4]);
      for (const [lw, c] of [[3.5, 'rgba(255,255,255,0.85)'], [1.6, '#b91c1c']]) {
        ctx.lineWidth = lw;
        ctx.strokeStyle = c;
        ctx.beginPath();
        ctx.moveTo(o.cx + top.x * o.s, y);
        ctx.lineTo(o.rulerX + 2, y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      // The number stands above or below its line: where it covers less of the leaves.
      const say = `${num(cm(p))} cm`, letters = box.w < 260 ? 12 : size, tall = letters * 1.7;
      ctx.font = `700 ${letters}px system-ui, sans-serif`;
      const left = o.rulerX - 3 - ctx.measureText(say).width - letters;
      const covers = (from) => o.leaves.reduce((n, [a, b]) => n + (a > left && a < o.rulerX - 3 && b > from && b < from + tall), 0);
      const above = y - tall - 4, under = y + 4, [up, down] = [covers(above), covers(under)];
      if (labelUp[pot] ? down + 4 < up * 0.6 : up <= down) labelUp[pot] = !labelUp[pot]; // the 4 keeps it from jumping to and fro
      if (under + tall > o.ground - 1) labelUp[pot] = true;
      chip(ctx, say, o.rulerX - 3, labelUp[pot] ? above : under, letters, 'right');
    }
  }

  function thermometer(ctx, degrees, x, y, long) {
    const r = 7, top = y + r, end = y + long - r * 2, at = end - ((degrees - 0) / 45) * (end - top);
    const tube = (w, c, y0) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + r, y0); ctx.lineTo(x + r, end); ctx.stroke(); };
    const bulb = (rad, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + r, end + 4, rad, 0, Math.PI * 2); ctx.fill(); };
    tube(12, 'rgba(11,18,32,0.55)', top); bulb(9.5, 'rgba(11,18,32,0.55)');
    tube(9, '#f8fafc', top); bulb(8, '#f8fafc');
    tube(4, '#dc2626', at); bulb(6, '#dc2626');
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath(); ctx.arc(x + r - 2, end + 2, 1.6, 0, Math.PI * 2); ctx.fill();
    if (long > 70) chip(ctx, `${num(degrees)} °C`, x + 2 * r + 5, end - 6, 11); else chip(ctx, `${num(degrees)} °C`, x - 4, y - 19, 10); // beside the glass there is no room for the number
  }

  // ---- What the page says
  const inWords = (what, v) => (what === 'light' ? `${tr(LIGHT_NAMES[v]).toLowerCase()}, ${tr(PLACES[v])}`
    : what === 'water' ? `${tr(WATER_NAMES[v]).toLowerCase()} (${num(ML[v])} mL ${T('a day', 'per hari')})` : `${num(v)}\u00a0°C`);
  function tell() {
    const others = Object.keys(TESTS).filter((k) => k !== state.test).map((k) => `${tr(TESTS[k]).toLowerCase()}: ${inWords(k, state.same[k])}`).join('; ');
    const words = POTS.map((pot) => {
      const p = bean(care(pot), state.day);
      return { pot, height: `${num(cm(p))}\u00a0cm`, leaves: `${T('green leaves', 'daun hijau')}:\u00a0${num(p.leaves)}`, stage: tr(STAGES[p.stage]), care: `${tr(TESTS[state.test])}: ${inWords(state.test, gets(pot, state.test))}` };
    });
    const now = JSON.stringify([words, others, state.day, state.playing]);
    if (now === told) return;
    told = now;
    const day = T(`day ${num(state.day)}`, `hari ke-${num(state.day)}`);
    for (const w of words) {
      card[w.pot].innerHTML = `<b>${name(w.pot)}, ${day}</b><br><b>${w.height}</b>, ${w.leaves}<br>${w.stage}${w.stage.endsWith('.') ? '' : '.'}<br><span style="color:var(--color-muted);font-size:var(--type-xs)">${w.care}</span>`;
    }
    same.innerHTML = `<b>${T('Same for both', 'Sama untuk keduanya')}</b>: ${others}.`;
    if (!state.playing) {
      cv.canvas.setAttribute('aria-label', `${T('Two beans in glasses of soil', 'Dua biji kacang di dalam gelas berisi tanah')}, ${day}. ${words.map((w) => `${name(w.pot)} (${w.care}): ${w.height}, ${w.leaves}. ${w.stage.replace(/\.$/, '')}.`).join(' ')}`);
    }
  }

  // ---- Controls
  const css = (el, text) => { el.style.cssText = text; return el; };
  function heading(text) {
    const h = css(document.createElement('div'), 'font-weight:700;font-size:var(--type-sm)');
    h.textContent = text;
    return h;
  }
  /** A row of large buttons of which one is chosen. */
  function choice({ label, key, options, value, onChange }) {
    const el = css(document.createElement('div'), 'display:grid;gap:4px');
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', tr(label));
    const lab = css(document.createElement('span'), 'font-size:var(--type-sm);color:var(--color-muted)');
    lab.textContent = tr(label);
    const line = css(document.createElement('div'), 'display:flex;flex-wrap:wrap;gap:6px');
    const btns = Object.entries(options).map(([v, text]) => {
      const b = css(button({ label: text, onClick: () => api.apply(v) }).el, 'min-height:44px;flex:1 1 auto;justify-content:center;padding:6px 8px');
      line.appendChild(b);
      return [v, b];
    });
    let now = value;
    const show = () => btns.forEach(([v, b]) => { b.classList.toggle('btn--primary', v === now); b.setAttribute('aria-pressed', v === now); });
    const api = {
      el,
      get value() { return now; },
      apply(v) { if (!(v in options)) return; now = v; show(); onChange(v); },
    };
    show();
    el.append(lab, line);
    registerParam(key, { get: () => now, set: api.apply, initial: value });
    return api;
  }

  // New care means new seeds: a plant that has grown one way cannot suddenly have grown another way.
  function plantAgain() {
    pause();
    state.day = state.shown = 0;
    dayS.value = 0;
    dirty = true;
  }
  const names = { light: Object.fromEntries(LIGHTS.map((k) => [k, LIGHT_NAMES[k]])), water: Object.fromEntries(WATERS.map((k) => [k, WATER_NAMES[k]])) };
  const control = (what, where, label) => {
    const key = where === 'same' ? what : `${what}-${where}`, value = where === 'same' ? state.same[what] : state.differs[what][where];
    const onChange = (v) => {
      const box = where === 'same' ? state.same : state.differs[what], at = where === 'same' ? what : where;
      if (box[at] === v) return;
      box[at] = v;
      plantAgain();
    };
    return what === 'warmth'
      ? slider({ label, key, min: 10, max: 40, step: 5, value, format: (v) => `${v} °C`, onInput: onChange })
      : choice({ label, key, options: names[what], value, onChange });
  };

  const testC = choice({ label: { en: 'What do you want to test?', id: 'Apa yang ingin kamu uji?' }, key: 'test', options: TESTS, value: state.test, onChange: (v) => { state.test = v; plantAgain(); arrange(); } });
  const groupA = css(document.createElement('div'), 'display:grid;gap:var(--space-2)');
  const groupTest = css(document.createElement('div'), 'display:grid;gap:var(--space-2);padding-top:var(--space-3);border-top:1px solid var(--color-border)');
  const groupSame = css(document.createElement('div'), 'display:grid;gap:var(--space-2);padding-top:var(--space-3);border-top:1px solid var(--color-border)');
  groupA.appendChild(heading(T('Only this is different', 'Hanya ini yang berbeda')));
  groupSame.appendChild(heading(T('The same for both pots', 'Sama untuk kedua pot')));
  const parts = [];
  for (const what of Object.keys(TESTS)) {
    for (const pot of POTS) {
      const c = control(what, pot, { en: `Pot ${pot.toUpperCase()}`, id: `Pot ${pot.toUpperCase()}` });
      groupA.appendChild(c.el);
      parts.push({ el: c.el, show: () => state.test === what });
    }
    const c = control(what, 'same', TESTS[what]);
    groupSame.appendChild(c.el);
    parts.push({ el: c.el, show: () => state.test !== what });
  }

  const big = (b) => { b.el.style.cssText = 'min-height:44px;flex:1 1 auto;justify-content:center;padding:6px 8px'; return b; };
  const PLAY = { en: 'Play', id: 'Putar' }, PAUSE = { en: 'Pause', id: 'Jeda' };
  const nextB = big(button({ label: { en: 'Next day', id: 'Hari berikutnya' }, primary: true, onClick: () => { pause(); goTo(state.day + 1); } }));
  const playB = big(button({ label: PLAY, onClick: () => { if (state.playing) pause(); else play(); } }));
  const againB = big(button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: plantAgain }));
  const dayS = slider({ label: { en: 'Day', id: 'Hari ke-' }, key: 'day', min: 0, max: DAYS, step: 1, value: 0, format: (v) => String(v), onInput: (v) => { pause(); state.shown = v; goTo(v); } });

  function goTo(day) {
    state.day = Math.min(DAYS, Math.max(0, day));
    dayS.value = state.day;
    if (animator.reduceMotion) state.shown = state.day;
    dirty = true;
  }
  function play() {
    if (state.day >= DAYS) { state.day = state.shown = 0; }
    state.playing = true;
    playB.label = PAUSE;
    dirty = true;
  }
  function pause() {
    if (!state.playing) return;
    state.playing = false;
    playB.label = PLAY;
    state.shown = state.day;
    dirty = true;
  }

  const green = (v) => `${v} ${T('green', 'hijau')}`;
  const labText = {
    title: { en: 'Bean diary', id: 'Buku harian kacang' },
    filename: 'plant-growth-lab.csv',
    predict: {
      en: 'Two beans get the same water and the same warmth. Bean A stands in the sun, bean B in a dark cupboard. How tall will each one be on day 14? What will its leaves look like?',
      id: 'Dua biji kacang mendapat air dan suhu yang sama. Kacang A di tempat terang, kacang B di lemari gelap. Berapa tinggi masing-masing pada hari ke-14? Seperti apa daunnya?',
    },
    procedure: [
      { en: 'Test light. Give pot A sun and pot B dark. Leave water on “Enough” and warmth on 25 °C.', id: 'Uji cahaya. Pot A di tempat terang, pot B di tempat gelap. Biarkan air pada “Cukup” dan suhu pada 25 °C.' },
      { en: 'Go to day 7 and press Record. Do the same on days 14, 21 and 28.', id: 'Buka hari ke-7 lalu tekan Catat. Lakukan hal yang sama pada hari ke-14, 21, dan 28.' },
      { en: 'Each time, count the green leaves and look at the stem too, not only at the ruler.', id: 'Setiap kali, hitung juga daun hijaunya dan amati batangnya, bukan hanya penggarisnya.' },
      { en: 'Compare the two pots row by row: first the heights, then the green leaves.', id: 'Bandingkan kedua pot baris demi baris: mula-mula tingginya, lalu jumlah daun hijaunya.' },
    ],
    columns: [
      { key: 'day', label: { en: 'Day', id: 'Hari' } },
      { key: 'getsA', label: { en: 'Pot A', id: 'Pot A' } },
      { key: 'heightA', label: { en: 'A height (cm)', id: 'Tinggi A (cm)' } },
      { key: 'getsB', label: { en: 'Pot B', id: 'Pot B' } },
      { key: 'heightB', label: { en: 'B height (cm)', id: 'Tinggi B (cm)' } },
      { key: 'leavesA', label: { en: 'A leaves', id: 'Daun A' }, format: green },
      { key: 'leavesB', label: { en: 'B leaves', id: 'Daun B' }, format: green },
    ],
    graph: { x: 'day', y: 'heightB' },
    conclude: {
      en: 'Is the taller plant always the healthier plant? Use the heights and the green leaves in your table to show it.',
      id: 'Apakah tanaman yang lebih tinggi selalu lebih sehat? Tunjukkan dengan tinggi dan jumlah daun hijau di tabelmu.',
    },
    source: () => {
      const out = { day: state.day };
      for (const pot of POTS) {
        const p = bean(care(pot), state.day), P = pot.toUpperCase(), v = gets(pot, state.test);
        out[`gets${P}`] = state.test === 'warmth' ? v : sayValue(state.test, v);
        out[`height${P}`] = cm(p);
        out[`leaves${P}`] = p.leaves;
      }
      return out;
    },
  };
  labText.columns[1].format = labText.columns[3].format = (v) => (typeof v === 'number' ? `${v} °C` : v);

  function arrange() {
    for (const part of parts) part.el.style.display = part.show() ? 'grid' : 'none';
    labText.graph = state.test === 'warmth' ? { x: 'getsA', y: 'heightA' } : { x: 'day', y: 'heightB' };
  }

  const animator = loop((dt) => {
    if (state.playing) {
      state.shown = Math.min(DAYS, state.shown + dt / 0.45);
      const day = Math.floor(state.shown + 1e-9);
      if (day !== state.day) { state.day = day; dayS.value = day; }
      if (day >= DAYS) pause();
      dirty = true;
    } else if (state.shown !== state.day) {
      const step = dt / 0.35, gap = state.day - state.shown;
      state.shown = Math.abs(gap) <= step ? state.day : state.shown + Math.sign(gap) * Math.max(step, Math.abs(gap) * dt * 4);
      if (Math.abs(state.day - state.shown) < 1e-9) state.shown = state.day;
      dirty = true;
    }
    if (dirty || cv.resizes !== drawnAt) {
      drawnAt = cv.resizes;
      dirty = draw(animator.reduceMotion || first);
      first = false;
    }
    tell();
  });
  let first = true;
  const lab = labPanel(labText);
  groupTest.append(testC.el, groupA);
  const days = row(nextB, playB, againB);
  days.style.gap = '6px';
  ctrlPanel.append(days, dayS.el, groupTest, groupSame, lab.el);
  arrange();
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
