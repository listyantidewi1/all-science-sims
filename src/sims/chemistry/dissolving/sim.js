import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, select, slider, toggle } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { createGlass, THINGS, WATER } from './glass.js';
import { createLens } from './lens.js';
import { aspect, clockText, createPicture, NAMES, SHELF } from './picture.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const POUR = 1.2, TOUCH = 0.45; // s: how long a portion takes to fall in, and when it meets the water
const grams = (v) => `${num(v, v % 1 && v < 10 ? 1 : 0)}\u00a0g`;
const round = (v) => (v < 10 ? Math.round(v * 10) / 10 : Math.round(v));
/** The name in the middle of a sentence. */
const small = (id) => tr({
  cube: { en: 'sugar', id: 'gula' }, sugar: { en: 'sugar', id: 'gula' }, powder: { en: 'sugar', id: 'gula' }, salt: { en: 'salt', id: 'garam' },
  sand: { en: 'sand', id: 'pasir' }, flour: { en: 'flour', id: 'tepung' }, oil: { en: 'oil', id: 'minyak' },
}[id]);

export function mount(rootEl) {
  const main = document.createElement('div'); // the picture with its text below; the controls come beside or under it
  const canvasWrap = document.createElement('div');
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:6px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm);line-height:1.45';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'font-weight:600;min-height:2.9em;max-width:62em';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--text-dim, inherit);font-size:var(--type-xs, 12px);opacity:.85';
  status.append(facts, message, note);
  main.append(canvasWrap, status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect });
  cv.canvas.setAttribute('role', 'img');

  const glass = createGlass();
  const particles = createLens();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // pour: a portion on its way into the glass. spoon: 0 outside, 1 in the glass. rest: how the cubes lie.
  const state = { t: 0, amount: 5, pour: null, spoon: 0, angle: 0.8, rest: 0, lens: false, paused: reduced, particles };
  let dirty = true, said = '', refused = '', seenResizes = -1;
  const picture = createPicture(cv, () => { dirty = true; });

  // ---- What the student does
  function freshWater() {
    state.pour = null;
    refused = '';
    glass.fresh();
    picture.refresh();
    picture.settle(glass);
    particles.fresh(THINGS[glass.id].family);
    changed();
  }
  function choose(id) {
    if (id === glass.id) return;
    glass.id = id;
    thingS.value = id;
    if (id === 'cube' && state.amount > 25) state.amount = 25;
    amountS.value = state.amount;
    freshWater(); // another thing needs clean water, or the test is not fair
  }
  function setAmount(v) {
    refused = '';
    state.amount = v;
    if (glass.id === 'cube' && v > 25) {
      state.amount = 25;
      amountS.value = 25;
      refused = T('At most 5 cubes fit side by side under the water.', 'Paling banyak 5 kubus muat berjajar di bawah air.');
    }
    changed();
  }
  function add() {
    if (state.pour) { land(); state.pour = null; }
    refused = '';
    const room = Math.floor(glass.room());
    if (glass.id === 'cube' && glass.left > 0) refused = T('First let these cubes dissolve, or take fresh water.', 'Tunggu dulu sampai kubus ini larut, atau ambil air baru.');
    else if (room <= 0) refused = tr(LIMIT[glass.id]);
    if (refused) { changed(); return; }
    const portion = Math.min(state.amount, room);
    if (portion < state.amount) refused = `${T(`Only ${grams(portion)} went in.`, `Hanya ${grams(portion)} yang masuk.`)} ${tr(LIMIT[glass.id])}`;
    state.pour = { id: glass.id, grams: portion, t: 0, in: false };
    picture.pour(glass.id, portion);
    if (state.paused && reduced) finish(); // a device that asks for no motion sees the result at once
    else if (state.paused) setPaused(false);
    changed();
  }
  /** The portion meets the water: now it counts, and the clock starts. */
  function land() {
    if (!state.pour || state.pour.in) return;
    state.pour.in = true;
    glass.add(state.pour.grams);
    particles.drop();
    changed();
  }
  function finish() {
    land();
    state.pour = null;
    for (let i = 0; i < 40000 && glass.busy; i++) glass.step(0.05 * glass.pace());
    state.spoon = glass.stir ? 1 : 0;
    picture.settle(glass);
    for (let i = 0; i < 90; i++) lensStep(0.05);
    changed();
  }
  function setPaused(on) {
    state.paused = on;
    pauseB.label = on ? { en: 'Go on', id: 'Lanjutkan' } : { en: 'Pause', id: 'Jeda' };
    changed();
  }

  const LIMIT = {
    cube: { en: 'For more sugar, take granulated sugar and fresh water.', id: 'Kalau mau lebih banyak gula, pakai gula pasir dan air baru.' },
    sugar: { en: 'The glass is nearly full now: 300\u00a0g of sugar is the most.', id: 'Gelasnya hampir penuh: paling banyak 300\u00a0g gula.' },
    powder: { en: 'The glass is nearly full now: 300\u00a0g of sugar is the most.', id: 'Gelasnya hampir penuh: paling banyak 300\u00a0g gula.' },
    salt: { en: 'That is enough: 100\u00a0g of salt is the most here.', id: 'Sudah cukup: di sini paling banyak 100\u00a0g garam.' },
    sand: { en: 'That is enough: 100\u00a0g of sand is the most here.', id: 'Sudah cukup: di sini paling banyak 100\u00a0g pasir.' },
    flour: { en: 'That is enough: with much more flour you would get dough.', id: 'Sudah cukup: kalau tepungnya jauh lebih banyak, jadinya adonan.' },
    oil: { en: 'That is enough: 50\u00a0g of oil is the most here.', id: 'Sudah cukup: di sini paling banyak 50\u00a0g minyak.' },
  };

  // ---- Texts under the picture
  function story() {
    const s = small(glass.id), S = s[0].toUpperCase() + s.slice(1), left = grams(round(glass.added) - round(glass.dissolved)), time = clockText(glass.clock);
    if (state.pour && !state.pour.in) return T('In it goes. Watch the glass, the clock and the scale.', 'Bahannya masuk ke air. Amati gelas, jam, dan timbangannya.');
    switch (glass.state) {
      case 'fresh': return T('Fresh water in the glass. Choose something from the shelf and press Add.', 'Gelas ini berisi air baru. Pilih bahan di rak, lalu tekan Masukkan.');
      case 'dissolving': return T(`Watch the ${s}: what happens to it? And what does the scale show?`, `Amati ${s}nya: apa yang terjadi? Dan apa yang ditunjukkan timbangan?`);
      case 'mixing': return T(`Watch the ${s} for three minutes on the clock.`, `Amati ${s}nya selama tiga menit menurut jam itu.`);
      case 'done': return glass.fair
        ? T(`After ${time} on the clock you cannot see the ${s} any more. What does the scale show now?`, `Setelah ${time} menurut jam, ${s}nya tidak terlihat lagi. Apa yang ditunjukkan timbangan sekarang?`)
        : T(`You cannot see the ${s} any more. What does the scale show now?`, `${S}nya tidak terlihat lagi. Apa yang ditunjukkan timbangan sekarang?`);
      case 'full': return T(`Nothing more dissolves, however long you wait: ${left} of ${s} stays at the bottom. This water is full. We call that saturated.`, `Tidak ada lagi yang larut, berapa lama pun kamu menunggu: ${left} ${s} tinggal di dasar. Air ini sudah penuh. Itu disebut jenuh.`);
      case 'growing': return T(`The water is colder now and holds less: ${s} comes back as crystals. In a real glass this takes hours or days.`, `Airnya sekarang lebih dingin dan menampung lebih sedikit: ${s} muncul lagi sebagai kristal. Di gelas sungguhan ini perlu berjam-jam atau berhari-hari.`);
      default: return {
        sand: T('Three minutes are over. The sand is all still there.', 'Tiga menit sudah lewat. Semua pasirnya masih ada.'),
        flour: glass.stir ? T('Three minutes are over. The water is white and cloudy. Stop stirring and see what the flour does.', 'Tiga menit sudah lewat. Airnya putih dan keruh. Berhentilah mengaduk dan lihat apa yang terjadi pada tepungnya.') : glass.afloat > 0.25 ? T('The water is cloudy, and flour sinks to the bottom.', 'Airnya keruh, dan tepungnya turun ke dasar.') : T('Most of the flour lies at the bottom now. The water is still a little cloudy.', 'Sebagian besar tepung sekarang ada di dasar. Airnya masih agak keruh.'),
        oil: glass.stir ? T('Three minutes are over. The oil is in drops. Stop stirring and see what they do.', 'Tiga menit sudah lewat. Minyaknya menjadi tetes-tetes. Berhentilah mengaduk dan lihat apa yang terjadi.') : glass.afloat > 0.25 ? T('The drops of oil rise.', 'Tetes-tetes minyaknya naik.') : T('The oil lies on the water.', 'Minyaknya ada di atas air.'),
      }[glass.id] ?? '';
    }
  }
  function hint() {
    const lines = [];
    if (state.lens) lines.push(T('In the round lens: a model. The particles are drawn far too large, and their numbers and speeds are not true.', 'Di dalam lensa bulat: sebuah model. Partikelnya digambar jauh terlalu besar, dan jumlah serta kecepatannya tidak sebenarnya.'));
    if (state.lens && glass.id === 'salt') lines.push(T('Salt really has two kinds of particles; the model shows only one.', 'Garam sebenarnya punya dua jenis partikel; model ini hanya menunjukkan satu jenis.'));
    if (glass.id === 'flour' && glass.T >= 65) lines.push(T('Real flour swells in hot water and makes it thick, like porridge. The sim leaves that out.', 'Tepung sungguhan mengembang di air panas dan membuatnya kental, seperti bubur. Simulasi ini tidak menunjukkannya.'));
    lines.push(T('The scale shows the water and what is in it, without the glass. The clock runs faster than a real one. At home you will get other times: they depend on the sugar and on how you stir. The water keeps its temperature here, and none of it dries up.', 'Timbangan menunjukkan air dan isinya, tanpa gelas. Jam di sini berjalan lebih cepat daripada jam sungguhan. Di rumah waktunya akan berbeda: itu bergantung pada gulanya dan cara kamu mengaduk. Suhu air di sini tetap sama, dan airnya tidak berkurang.'));
    return lines.join(' ');
  }
  function amounts() {
    const list = [[T('Water', 'Air'), grams(WATER)], [T('Put in', 'Dimasukkan'), grams(glass.added)]];
    if (glass.added) { // both with the same number of decimals, so that they add up to what was put in
      const d = round(glass.dissolved), rest = Math.max(0, Math.round((glass.added - d) * 10) / 10), show = (v) => `${num(v, d % 1 ? 1 : 0)}\u00a0g`;
      list.push([T('dissolved', 'larut'), show(d)], [T('not dissolved', glass.soluble && glass.busy ? 'belum larut' : 'tidak larut'), show(rest)]);
    }
    return list;
  }
  let shownFacts = '';
  function writeFacts() {
    const list = amounts(), key = list.join('|');
    if (key === shownFacts) return;
    shownFacts = key;
    facts.textContent = '';
    for (const [name, value] of list) { const s = document.createElement('span'), b = document.createElement('strong'); b.textContent = value; s.append(`${name}: `, b); facts.appendChild(s); }
  }
  function changed() {
    dirty = true;
    const text = [refused, story()].filter(Boolean).join(' ');
    if (text !== said) { said = text; message.textContent = text; }
    const h = hint();
    if (note.textContent !== h) note.textContent = h;
    writeFacts();
    const what = glass.added ? T(`${grams(glass.added)} of ${small(glass.id)} in it`, `berisi ${grams(glass.added)} ${small(glass.id)}`) : T('nothing in it yet', 'belum ada isinya');
    const label = T(`A glass with ${grams(WATER)} of water at ${num(glass.T)} °C on a kitchen scale, ${what}${glass.stir ? ', stirred with a spoon' : ''}. The scale shows ${grams(WATER + glass.added)}. ${text}`,
      `Gelas dengan ${grams(WATER)} air bersuhu ${num(glass.T)} °C di atas timbangan dapur, ${what}${glass.stir ? ', diaduk dengan sendok' : ''}. Timbangan menunjukkan ${grams(WATER + glass.added)}. ${text}`);
    if (cv.canvas.getAttribute('aria-label') !== label) cv.canvas.setAttribute('aria-label', label);
  }

  // ---- Controls
  const thingS = select({ label: { en: 'Put into the water', id: 'Masukkan ke air' }, key: 'what', value: glass.id, options: SHELF.map((id) => ({ value: id, label: NAMES[id] })), onChange: choose });
  const amountS = slider({
    label: { en: 'How much at a time', id: 'Banyaknya sekali masuk' }, key: 'amount', min: 5, max: 50, step: 5, value: 5, onInput: setAmount,
    format: (v) => (glass.id === 'cube' ? T(`${v}\u00a0g (${v / 5} cube${v > 5 ? 's' : ''})`, `${v}\u00a0g (${v / 5} kubus)`) : `${v}\u00a0g`),
  });
  const tempS = slider({ label: { en: 'Water temperature', id: 'Suhu air' }, key: 'temp', min: 10, max: 90, step: 5, value: 20, format: (v) => `${v}\u00a0°C`, onInput: (v) => { refused = ''; glass.setT(v); if (state.paused && reduced && glass.busy) finish(); changed(); } });
  const stirS = toggle({ label: { en: 'Stir with the spoon', id: 'Aduk dengan sendok' }, key: 'stir', value: false, onChange: (on) => { refused = ''; glass.setStir(on); if (state.paused && reduced) for (let i = 0; i < 400; i++) glass.step(1); /* what floats comes to rest */ if (state.paused) { state.spoon = on ? 1 : 0; picture.settle(glass); } changed(); } });
  const lensS = toggle({ label: { en: 'Particle lens (model)', id: 'Lensa partikel (model)' }, key: 'particles', value: false, onChange: (on) => { state.lens = on; changed(); } });
  const addB = button({ label: { en: 'Add', id: 'Masukkan' }, primary: true, onClick: add });
  const freshB = button({ label: { en: 'Fresh water', id: 'Air baru' }, onClick: freshWater });
  const pauseB = button({ label: state.paused ? { en: 'Go on', id: 'Lanjutkan' } : { en: 'Pause', id: 'Jeda' }, onClick: () => setPaused(!state.paused) });
  for (const b of [addB, freshB, pauseB]) b.el.style.minHeight = '44px';
  Object.assign(addB.el.style, { minWidth: '6.5em', justifyContent: 'center' });
  const buttons = row(addB, freshB, pauseB);
  ctrlPanel.append(thingS.el, amountS.el, tempS.el, stirS.el, buttons, lensS.el);
  /**
   * In one column (phone, tablet) the buttons and what changes the water come right under the picture, so that the glass
   * stays on the screen; then the message, and the notes at the end.
   */
  let stacked = null;
  function arrange() {
    const one = window.innerWidth < 1024 || document.body.classList.contains('is-embed');
    if (one === stacked) return;
    stacked = one;
    status.style.padding = one ? '0' : 'var(--space-3) var(--space-4)';
    if (one) ctrlPanel.prepend(buttons, stirS.el, tempS.el, status, amountS.el, thingS.el, lensS.el, note);
    else {
      ctrlPanel.prepend(thingS.el, amountS.el, tempS.el, stirS.el, buttons, lensS.el);
      status.append(note);
      main.append(status);
    }
  }

  const SHORT = {
    cube: { en: 'cube', id: 'kubus' }, sugar: { en: 'grains', id: 'butiran' }, powder: { en: 'powder', id: 'halus' }, salt: { en: 'salt', id: 'garam' },
    sand: { en: 'sand', id: 'pasir' }, flour: { en: 'flour', id: 'tepung' }, oil: { en: 'oil', id: 'minyak' },
  };
  /** Rows that an older version of this sim saved: English words, seconds as text. */
  const OLD = { Sugar: { en: 'sugar', id: 'gula' }, Salt: SHORT.salt, Sand: SHORT.sand, Flour: SHORT.flour, Oil: SHORT.oil, never: { en: 'never', id: 'tidak' }, 'water full': { en: 'full', id: 'penuh' }, 'still dissolving': { en: '–', id: '–' } };
  const saved = (v) => (OLD[v] ? tr(OLD[v]) : v);
  const YES = { yes: { en: 'yes', id: 'ya' }, no: { en: 'no', id: 'tidak' }, partly: { en: 'part', id: 'kadang' } };
  const lab = labPanel({
    title: { en: 'Lab: how fast, and how much?', id: 'Lab: seberapa cepat, dan seberapa banyak?' },
    filename: 'dissolving-data.csv',
    columns: [ // short names and values: five columns have to fit on a phone
      { key: 'substance', label: { en: 'Put in', id: 'Bahan' }, format: (v) => (SHORT[v] ? tr(SHORT[v]) : saved(v)) },
      { key: 'temp', label: { en: '°C', id: '°C' } },
      { key: 'stirred', label: { en: 'Stir', id: 'Aduk' }, format: (v) => (YES[v] ? tr(YES[v]) : v) },
      { key: 'time', label: { en: 'Time', id: 'Waktu' }, format: (v) => (Number.isFinite(Number(v)) ? clockText(Number(v)) : saved(v)) },
      { key: 'dissolved', label: { en: 'Dissolved', id: 'Larut' }, format: (v) => (typeof v === 'number' ? grams(v) : v) },
    ],
    graph: false, // several kinds of tests in one table: a graph of them would be a cloud
    sheetRows: 7,
    predict: {
      en: 'You can change three things: the size of the sugar pieces, the stirring, and the warmth of the water. Which of them make sugar dissolve faster? Which of them let the water hold more sugar in the end?',
      id: 'Kamu bisa mengubah tiga hal: ukuran potongan gula, pengadukan, dan suhu air. Mana yang membuat gula lebih cepat larut? Mana yang membuat air akhirnya bisa menampung lebih banyak gula?',
    },
    procedure: [
      { en: 'Sugar cube, 5\u00a0g, 20\u00a0°C, no stirring. Press Add. When the clock stops, record.', id: 'Gula kubus, 5\u00a0g, 20\u00a0°C, tidak diaduk. Tekan Masukkan. Saat jam berhenti, catat.' },
      { en: 'Change only the size: test granulated sugar, then powdered sugar. Record both.', id: 'Ubah ukurannya saja: uji gula pasir, lalu gula halus. Catat keduanya.' },
      { en: 'Back to the sugar cube. Change only the stirring. Record.', id: 'Kembali ke gula kubus. Ubah pengadukannya saja. Catat.' },
      { en: 'Stop stirring and take fresh water. Change only the temperature, to 80\u00a0°C. Record.', id: 'Berhenti mengaduk dan ambil air baru. Ubah suhunya saja, menjadi 80\u00a0°C. Catat.' },
      { en: 'Now how much: granulated sugar, 50\u00a0g at a time, 20\u00a0°C, stirred. Add until some stays at the bottom. When the clock stops, record.', id: 'Sekarang seberapa banyak: gula pasir, 50\u00a0g sekali masuk, 20\u00a0°C, diaduk. Tambahkan sampai ada yang tertinggal di dasar. Saat jam berhenti, catat.' },
      { en: 'Fresh water, 60\u00a0°C. Do step 5 again and record.', id: 'Air baru, 60\u00a0°C. Ulangi langkah 5 dan catat.' },
    ],
    conclude: {
      en: 'What makes sugar dissolve faster? What lets the water hold more sugar? Give the numbers that show it.',
      id: 'Apa yang membuat gula lebih cepat larut? Apa yang membuat air bisa menampung lebih banyak gula? Tulis angka yang menunjukkannya.',
    },
    source: () => {
      if (glass.state === 'fresh' || (state.pour && !state.pour.in)) throw new Error(T('Put something into the water first.', 'Masukkan dulu sesuatu ke air.'));
      if (glass.busy) throw new Error(T('Not finished yet: wait until the clock stops.', 'Belum selesai: tunggu sampai jam berhenti.'));
      return { substance: glass.id, temp: glass.T, stirred: glass.stirred, time: glass.fair && glass.soluble ? Math.round(glass.clock) : null, dissolved: round(glass.dissolved), added: glass.added };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- A tap on the shelf chooses. A finger that wipes over it scrolls the page.
  let from = null;
  const down = (e) => { from = { ...cv.at(e), id: e.pointerId }; };
  const up = (e) => {
    if (!from || from.id !== e.pointerId) return;
    const p = cv.at(e), a = picture.hit(from.x, from.y), still = Math.hypot(p.x - from.x, p.y - from.y) < 10;
    from = null;
    if (still && a && a === picture.hit(p.x, p.y)) choose(a);
  };
  const over = (e) => { const p = cv.at(e); cv.canvas.style.cursor = picture.hit(p.x, p.y) ? 'pointer' : 'default'; };
  const cancel = () => { from = null; };
  cv.canvas.addEventListener('pointerdown', down);
  cv.canvas.addEventListener('pointermove', over);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', cancel);

  // ---- Time
  function lensStep(dt) {
    const c = glass.dissolved / (glass.id === 'salt' ? 36 : 202);
    particles.step(dt, { share: glass.added ? glass.left / glass.added : 0, thick: glass.soluble ? c : 0, speed: 0.75 + (glass.T - 10) / 90 });
  }
  function advance(dt) {
    state.t += dt;
    let moves = false;
    if (state.pour) {
      state.pour.t += dt;
      if (state.pour.t >= TOUCH) land();
      if (state.pour.t >= POUR + (state.pour.id === 'cube' ? 0.1 * (state.pour.grams / 5 - 1) - 0.35 : 0)) { state.pour = null; state.rest = 0; }
      moves = true;
    }
    const before = glass.state, cloudy = glass.afloat > 0.25;
    if (glass.added) glass.step(dt * (glass.busy ? glass.pace() : 20));
    if (glass.state !== before || (glass.state === 'never' && glass.afloat > 0.25 !== cloudy)) changed();
    if (glass.stir) state.angle += dt * 5.2;
    const goal = glass.stir ? 1 : 0;
    if (state.spoon !== goal) { state.spoon = Math.abs(goal - state.spoon) < 0.03 ? goal : state.spoon + Math.sign(goal - state.spoon) * dt * 2.6; moves = true; }
    moves = picture.step(dt, glass, state) || moves;
    if (state.lens) { lensStep(dt); moves = true; }
    writeFacts();
    return moves || glass.T >= 50 || (glass.added && ['flour', 'oil'].includes(glass.id) && (glass.stir || glass.afloat > (glass.id === 'flour' ? 0.125 : 0.01)));
  }
  const animator = loop((dt) => {
    if (!state.paused && advance(dt)) dirty = true;
    if (seenResizes !== cv.resizes) { seenResizes = cv.resizes; arrange(); dirty = true; }
    if (!dirty) return;
    dirty = false;
    if (cv.width > 10 && cv.height > 10) picture.draw(cv.ctx, glass, state);
  });
  particles.fresh('sugar');
  arrange();
  changed();
  animator.start();
  return () => {
    animator.stop();
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', cancel);
    cv.destroy();
  };
}
