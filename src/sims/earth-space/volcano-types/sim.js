import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, select, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { PLACES, placeOf, heightAt, measure } from './places.js';
import { relief, GRIP, POSTS } from './relief.js';
import { volcanoModel, eruptionOf } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const metres = (v) => `${num(Math.round(v))}\u00a0m`;
const VIEWS = [
  ['real', { en: 'Real volcanoes', id: 'Gunung nyata' }],
  ['sizes', { en: 'All six, one scale', id: 'Enam gunung, satu skala' }],
  ['model', { en: 'Magma and eruption', id: 'Magma dan letusan' }],
];
const STICKY = [{ en: 'runny', id: 'encer' }, { en: 'rather runny', id: 'agak encer' }, { en: 'sticky', id: 'kental' }, { en: 'very sticky', id: 'sangat kental' }];
const GAS = [{ en: 'little', id: 'sedikit' }, { en: 'some', id: 'sedang' }, { en: 'much', id: 'banyak' }, { en: 'very much', id: 'sangat banyak' }];
const word = (list, v) => tr(list[Math.min(3, Math.floor(v * 4))]);

// What the text under the model says while it erupts: the eruption, the reason, and what many of them build.
const SAYS = {
  flow: {
    head: { en: 'Lava flows out quietly.', id: 'Lava mengalir keluar dengan tenang.' },
    text: {
      en: 'The bubbles slip out of the runny magma, and little gas is left to push. The thin lava runs far before it sets. Flow after flow builds a wide, low mountain: a shield volcano, such as Mauna Loa.',
      id: 'Gelembung mudah lepas dari magma yang encer, sehingga sedikit gas yang mendorong. Lava yang tipis mengalir jauh sebelum membeku. Aliran demi aliran membentuk gunung yang lebar dan rendah: gunung api perisai, seperti Mauna Loa.',
    },
  },
  fountain: {
    head: { en: 'A fountain of glowing lava.', id: 'Air mancur lava pijar.' },
    text: {
      en: 'So much gas rushes out of the runny magma that it throws drops of lava into the air. They cool to loose stones, called cinders, and fall around the opening. They build a cinder cone, such as Paricutín.',
      id: 'Gas yang keluar dari magma encer begitu banyak sehingga melemparkan percikan lava ke udara. Percikan itu mendingin menjadi batu lepas yang disebut sinder, lalu jatuh di sekitar lubang. Terbentuklah kerucut sinder, seperti Paricutín.',
    },
  },
  dome: {
    head: { en: 'Stiff lava is squeezed out slowly.', id: 'Lava kental terdorong keluar perlahan.' },
    text: {
      en: 'The magma is sticky, but there is little gas in it to blow it apart. It piles up on the opening like toothpaste. This lump is called a lava dome.',
      id: 'Magmanya kental, tetapi gas di dalamnya terlalu sedikit untuk meledakkannya. Lava menumpuk di atas lubang seperti pasta gigi. Gumpalan ini disebut kubah lava.',
    },
  },
  cloud: {
    head: { en: 'The dome breaks, and glowing clouds race down.', id: 'Kubah runtuh, dan awan panas meluncur turun.' },
    text: {
      en: 'Sticky lava piles up, and gas is caught in it. Parts of the lump break off and burst into hot ash and gas that run down the side. Layers of ash and lava build a stratovolcano, such as Merapi.',
      id: 'Lava kental menumpuk dan gas terjebak di dalamnya. Bagian gumpalan itu runtuh dan pecah menjadi abu dan gas panas yang meluncur menuruni lereng. Lapisan abu dan lava membentuk gunung api strato, seperti Merapi.',
    },
  },
  ash: {
    head: { en: 'It explodes: a tall column of ash.', id: 'Meledak: kolom abu yang tinggi.' },
    text: {
      en: 'The bubbles cannot get out of the sticky magma. They grow, and their pressure tears the magma into fine ash. Ash and lava in turn build a stratovolcano, such as Merapi.',
      id: 'Gelembung tidak bisa keluar dari magma yang kental. Gelembung itu membesar, dan tekanannya merobek magma menjadi abu halus. Abu dan lava yang bergantian membentuk gunung api strato, seperti Merapi.',
    },
  },
};

export function mount(rootEl) {
  const main = document.createElement('div'); // the picture with its text below; the controls come beside or under it
  const canvasWrap = document.createElement('div');
  const says = document.createElement('div');
  says.setAttribute('aria-live', 'polite');
  says.style.cssText = 'padding:var(--space-3) var(--space-4);font-size:var(--type-sm);line-height:1.5';
  main.append(canvasWrap, says);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => w / (w < 600 ? w * 0.94 : w * 0.575 + 84) });
  cv.canvas.setAttribute('role', 'img');

  const state = {
    view: 'real', place: 'merapi', posts: Object.fromEntries(PLACES.map((p) => [p.id, p.start.slice()])),
    v: 0.2, g: 0.3, erupting: false, paused: false, refusal: '',
  };
  const place = () => placeOf(state.place);
  const posts = () => state.posts[state.place];
  let dirty = true;
  const pic = relief(() => { dirty = true; });
  const model = volcanoModel();

  // ---- The text under the picture
  let told = '';
  function tell() {
    dirty = true;
    const parts = state.view === 'real' ? tellReal() : state.view === 'sizes' ? tellSizes() : tellModel();
    const key = JSON.stringify(parts);
    if (key === told) return;
    told = key;
    says.textContent = '';
    for (const [head, text] of parts) {
      const p = document.createElement('p');
      p.style.margin = '0 0 6px';
      if (head) { const b = document.createElement('strong'); b.textContent = head; p.append(b, ' '); }
      p.append(text);
      says.appendChild(p);
    }
    describe();
  }
  function tellReal() {
    const p = place(), [a, b] = posts(), m = measure(p, a, b);
    const numbers = [
      `${T('From A to B:', 'Dari A ke B:')}`,
      `${T('rise', 'beda tinggi')} ${metres(m.up)}, ${T('distance', 'jarak mendatar')} ${metres(m.along)}, ${T('slope', 'kemiringan')} ${num(Math.round(m.slope))}°. ` +
      T(`A is ${metres(heightAt(p, a))} and B ${metres(heightAt(p, b))} above the sea.`, `A berada ${metres(heightAt(p, a))} dan B ${metres(heightAt(p, b))} di atas laut.`),
    ];
    return [numbers, [`${tr(p.type)}.`, tr(p.about)]];
  }
  const tellSizes = () => [[T('The same six volcanoes, all at one scale.', 'Enam gunung yang sama, semuanya dengan satu skala.'), T('The small ones are there too: look closely beside their names.', 'Gunung yang kecil juga ada: lihat baik-baik di samping namanya.')]];
  function tellModel() {
    const st = model.st;
    if (state.refusal) return [[st.fall > 0 ? T('Nothing left to empty.', 'Tidak ada lagi yang bisa dikosongkan.') : T('The chamber stays full.', 'Dapur magma tetap penuh.'), state.refusal]];
    if (st.falling) return [[T('The magma chamber empties, and the ground above it sinks.', 'Dapur magma makin kosong, dan tanah di atasnya ambles.'), T('Nothing holds up the roof of the chamber any more.', 'Tidak ada lagi yang menopang atap dapur magma.')]];
    if (st.fall >= 1 && !state.erupting && st.young > 0.15) return [[T('The young cone is quiet.', 'Kerucut muda sedang tenang.'), T('It stands in the caldera of the old mountain.', 'Kerucut ini berdiri di dalam kaldera gunung yang lama.')]];
    if (st.fall >= 1 && !state.erupting) return [[T('A caldera: a wide hole where the top of the mountain was.', 'Kaldera: cekungan lebar bekas puncak gunung.'), T('Rain slowly fills it. Tambora got such a hole in 1815, and Lake Toba lies in a far larger one.', 'Air hujan perlahan mengisinya. Tambora mendapat cekungan seperti ini pada 1815, dan Danau Toba berada di cekungan yang jauh lebih besar.')]];
    if (st.fall >= 1) return [[T('New magma rises: a young cone grows in the caldera.', 'Magma baru naik: kerucut muda tumbuh di dalam kaldera.'), T('Anak Krakatau grew like this in the caldera of Krakatau.', 'Anak Krakatau tumbuh seperti ini di kaldera Krakatau.')]];
    if (!state.erupting) return st.grown > 0.02
      ? [[T('The volcano is quiet.', 'Gunung ini sedang tenang.'), T('Change the magma and let it erupt again. Another kind of eruption builds a new mountain from flat land.', 'Ubah magmanya dan biarkan meletus lagi. Jenis letusan yang lain membentuk gunung baru dari tanah datar.')]]
      : [[T('Magma waits under flat land.', 'Magma menunggu di bawah tanah datar.'), T('Set the two sliders, say what will happen, and then switch on "Erupting".', 'Atur kedua penggeser, tebak apa yang akan terjadi, lalu nyalakan "Meletus".')]];
    const s = SAYS[eruptionOf(state.v, state.g)];
    return [[tr(s.head), tr(s.text)]];
  }

  function describe() {
    const p = place(), text = [...says.children].map((el) => el.textContent).join(' ');
    cv.canvas.setAttribute('aria-label', state.view === 'real'
      ? T(`${p.name}, ${tr(p.where)}, seen from above and, below that, from the side with two posts, A and B. ${p.lake ? '' : `The dashed line halfway up is ${metres((p.low + p.top) / 2)} above the sea. `}${text}`,
        `${p.name}, ${tr(p.where)}, dilihat dari atas dan, di bawahnya, dari samping dengan dua patok, A dan B. ${p.lake ? '' : `Garis putus-putus di separuh tinggi berada ${metres((p.low + p.top) / 2)} di atas laut. `}${text}`)
      : state.view === 'sizes'
        ? T(`Side views of the six volcanoes at one scale: ${PLACES.map((q) => q.name).join(', ')}. Mauna Loa is about 93 km wide, Toba 57 km, Tambora 48 km, Merapi 19 km, and the cones Paricutín and Anak Krakatau only about 2 km.`,
          `Tampak samping enam gunung api dengan satu skala: ${PLACES.map((q) => q.name).join(', ')}. Lebar Mauna Loa sekitar 93 km, Toba 57 km, Tambora 48 km, Merapi 19 km, sedangkan kerucut Paricutín dan Anak Krakatau hanya sekitar 2 km.`)
        : T(`A model volcano, cut open: magma chamber, pipe and mountain, and a close view of the bubbles in the pipe. ${text}`, `Model gunung api yang dibelah: dapur magma, pipa, dan gunungnya, serta gambar dekat gelembung di dalam pipa. ${text}`));
  }

  // ---- Controls
  const tabs = document.createElement('div');
  tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
  tabs.setAttribute('role', 'group');
  tabs.setAttribute('aria-label', T('What the picture shows', 'Isi gambar'));
  const tabButtons = VIEWS.map(([id, label]) => {
    const b = button({ label, onClick: () => show(id) });
    b.el.style.padding = '8px 11px';
    tabs.appendChild(b.el);
    return [id, b.el];
  });
  registerParam('view', { get: () => state.view, set: (v) => { if (VIEWS.some(([id]) => id === v)) show(v); }, initial: 'real' });

  const placeS = select({
    key: 'volcano', label: { en: 'Volcano', id: 'Gunung api' }, value: state.place,
    options: PLACES.map((p) => ({ value: p.id, label: `${p.name}, ${tr(p.where)}` })),
    onChange: (id) => { state.place = id; if (state.view !== 'real') show('real'); tell(); },
  });
  const tip = document.createElement('p');
  tip.style.cssText = 'margin:0;font-size:var(--type-sm);color:var(--color-muted);line-height:1.5';
  tip.textContent = T('Drag the round grips A and B, or press Tab and use the arrow keys. The numbers are under the picture.', 'Geser pegangan bulat A dan B, atau tekan Tab lalu tombol panah. Angkanya ada di bawah gambar.');

  const forModel = () => { if (state.view !== 'model') show('model'); };
  const vS = slider({ key: 'magma-viscosity', label: { en: 'How sticky is the magma?', id: 'Seberapa kental magmanya?' }, min: 0, max: 1, step: 0.01, value: state.v, format: (v) => `${word(STICKY, v)} (${Math.round(v * 100)})`, onInput: (v) => { state.v = v; forModel(); changed(); } });
  const gS = slider({ key: 'gas-content', label: { en: 'Gas in the magma', id: 'Gas di dalam magma' }, min: 0, max: 1, step: 0.01, value: state.g, format: (v) => `${word(GAS, v)} (${Math.round(v * 100)})`, onInput: (v) => { state.g = v; forModel(); changed(); } });
  const eT = toggle({ key: 'erupting', label: { en: 'Erupting', id: 'Meletus' }, value: false, onChange: (on) => { state.erupting = on; forModel(); changed(); } });
  const mT = toggle({ key: 'pause', label: { en: 'Pause', id: 'Jeda' }, value: false, onChange: (on) => { state.paused = on; changed(); } });
  const empty = button({
    label: { en: 'Empty the magma chamber', id: 'Kosongkan dapur magma' },
    onClick: () => {
      if (model.canFall(state.v, state.g)) { state.refusal = ''; model.collapse(); if (state.paused) ahead(); }
      else state.refusal = model.st.fall > 0
        ? T('The chamber is empty. Press "Start again" for a new volcano.', 'Dapur magmanya sudah kosong. Tekan "Mulai lagi" untuk gunung yang baru.')
        : T('Only a huge explosion empties it so fast that the ground sinks. Which magma explodes with a tall column of ash? Let that mountain grow large, and press this button while it erupts.', 'Hanya ledakan besar yang mengosongkannya begitu cepat sehingga tanah ambles. Magma seperti apa yang meledak dengan kolom abu yang tinggi? Biarkan gunungnya tumbuh besar, lalu tekan tombol ini saat gunungnya meletus.');
      tell();
    },
  });
  const again = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { model.reset(); state.erupting = false; eT.value = false; state.refusal = ''; tell(); } });
  const buttons = row(empty, again);

  const credit = document.createElement('p');
  credit.style.cssText = 'margin:0;font-size:var(--type-xs);color:var(--color-muted);line-height:1.5';
  const link = (href, text) => { const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = text; return a; };
  credit.append(
    T('The pictures are made from measured heights (', 'Gambar dibuat dari ketinggian hasil pengukuran ('), link('https://registry.opendata.aws/terrain-tiles/', 'Terrain Tiles'),
    T(': SRTM and 3DEP, courtesy of the U.S. Geological Survey; Mexico: INEGI, Continental relief, 2016) and Landsat satellite pictures of 1999 to 2001 (', ': SRTM dan 3DEP, seizin U.S. Geological Survey; Meksiko: INEGI, Continental relief, 2016) dan citra satelit Landsat tahun 1999 sampai 2001 ('),
    link('https://www.earthdata.nasa.gov/engage/open-data-services-software/earthdata-developer-portal/gibs-api', 'NASA GIBS, Landsat WELD'),
    T('). Heights are not exaggerated. The sea and the lake were given one even colour, and the two small cones a fine grain; the colours of Paricutín were corrected.', '). Ketinggian tidak dilebih-lebihkan. Laut dan danau diberi satu warna rata, dan kedua kerucut kecil diberi butiran halus; warna Paricutín dikoreksi.'),
  );

  const note = document.createElement('p');
  note.style.cssText = credit.style.cssText;
  note.textContent = T('This is a model. Sizes are not to scale: a real magma chamber lies several kilometres deep. Seconds here stand for thousands of years. Every kind of eruption builds its own mountain here, from flat land. In a real volcano the magma can change, and one mountain can have several kinds of eruption.',
    'Ini sebuah model. Ukurannya tidak sesuai skala: dapur magma yang nyata berada beberapa kilometer di bawah tanah. Beberapa detik di sini mewakili ribuan tahun. Di sini setiap jenis letusan membentuk gunungnya sendiri dari tanah datar. Pada gunung api yang nyata, magmanya bisa berubah, dan satu gunung bisa mengalami beberapa jenis letusan.');

  const lab = labPanel({
    title: { en: 'How steep is a volcano?', id: 'Seberapa curam gunung api?' },
    filename: 'volcano-slopes.csv',
    predict: {
      en: 'Mauna Loa in Hawaii is the highest and widest of the volcanoes here. Merapi is smaller, and Paricutín is a small cone in Mexico. Put the three in order: whose upper side is the gentlest, and whose is the steepest? Guess the slope of each in degrees (flat ground 0°, a wall 90°).',
      id: 'Mauna Loa di Hawaii adalah gunung tertinggi dan terlebar di sini. Merapi lebih kecil, dan Paricutín adalah kerucut kecil di Meksiko. Urutkan ketiganya: lereng atas mana yang paling landai, dan mana yang paling curam? Tebak kemiringan masing-masing dalam derajat (tanah datar 0°, dinding tegak 90°).',
    },
    procedure: [
      { en: 'Press "Real volcanoes" and choose Merapi. Put post B on the highest point. Put post A on the left side, where the dashed line "halfway up" meets the mountain. Record.', id: 'Tekan "Gunung nyata" dan pilih Merapi. Letakkan patok B di titik tertinggi. Letakkan patok A di lereng kiri, di tempat garis putus-putus "separuh tinggi" bertemu gunung. Catat.' },
      { en: 'Do the same with Mauna Loa.', id: 'Lakukan hal yang sama pada Mauna Loa.' },
      { en: 'Do the same with Paricutín. Its top has a crater: put B on the left rim.', id: 'Lakukan hal yang sama pada Paricutín. Di puncaknya ada kawah: letakkan B di bibir kiri kawah.' },
      { en: 'Go back to Merapi and measure the lower half: A at the left end of the picture, B on the dashed line on the left side. Record.', id: 'Kembali ke Merapi dan ukur separuh bagian bawah: A di ujung kiri gambar, B di garis putus-putus di lereng kiri. Catat.' },
      { en: 'Measure the upper half of Tambora or Anak Krakatau. Both have a hole in the top: put B on its left rim.', id: 'Ukur separuh bagian atas Tambora atau Anak Krakatau. Di puncak keduanya ada cekungan: letakkan B di bibir kirinya.' },
    ],
    columns: [
      { key: 'place', label: { en: 'Volcano', id: 'Gunung' }, format: (id) => (id === 'anak' ? 'Anak Krak.' : placeOf(id)?.name ?? id) },
      { key: 'slope', label: { en: 'Slope', id: 'Sudut' }, format: (v) => `${v}°` },
      { key: 'up', label: { en: 'Rise m', id: 'Naik m' }, format: (v) => num(v) },
      { key: 'along', label: { en: 'Dist. m', id: 'Jarak m' }, format: (v) => num(v) },
    ],
    graph: false,
    sheetRows: 6,
    conclude: {
      en: 'Is the largest volcano also the steepest? Compare the upper sides with numbers from your table. Then explain the difference with what the text says about the material of each volcano.',
      id: 'Apakah gunung terbesar juga yang paling curam? Bandingkan lereng atasnya dengan angka dari tabelmu. Lalu jelaskan perbedaannya dengan keterangan tentang bahan setiap gunung.',
    },
    source: () => {
      if (state.view !== 'real') throw new Error(T('Press "Real volcanoes" first.', 'Tekan "Gunung nyata" dulu.'));
      const p = place(), [a, b] = posts(), m = measure(p, a, b);
      if (m.along < (p.to - p.from) * 0.015) throw new Error(T('Move A and B apart first.', 'Jauhkan dulu A dan B.'));
      return { place: p.id, slope: Math.round(m.slope), up: m.up, along: m.along };
    },
  });

  const pauseRow = row(eT, mT);
  // On a phone or tablet, what changes the picture stands right under the picture; on a wide screen it is the top of the controls.
  const chief = document.createElement('div');
  chief.append(tabs, placeS.el, vS.el, gS.el, pauseRow, buttons);
  ctrlPanel.append(tip, credit, note, lab.el);
  const wideScreen = window.matchMedia('(min-width: 1024px)');
  function arrange() {
    const beside = wideScreen.matches && !document.body.classList.contains('is-embed');
    chief.style.cssText = `display:grid;gap:var(--space-3)${beside ? '' : ';padding:var(--space-3) var(--space-4) 0'}`;
    if (beside) ctrlPanel.prepend(chief); else canvasWrap.after(chief);
  }
  arrange();
  wideScreen.addEventListener('change', arrange);

  function show(view) {
    state.view = view;
    state.refusal = '';
    for (const [id, el] of tabButtons) { el.setAttribute('aria-pressed', String(id === view)); el.classList.toggle('btn--primary', id === view); }
    for (const el of [placeS.el, tip]) el.hidden = view !== 'real';
    for (const el of [vS.el, gS.el, pauseRow, buttons]) el.hidden = view !== 'model';
    placeS.el.style.display = view === 'real' ? '' : 'none';
    for (const el of [vS.el, gS.el, pauseRow, buttons]) el.style.display = view === 'model' ? '' : 'none';
    credit.style.display = view === 'model' ? 'none' : '';
    note.style.display = view === 'model' ? '' : 'none';
    tell();
  }
  function changed() {
    state.refusal = '';
    if (state.paused) ahead();
    tell();
  }
  /** While the motion is paused, a change shows its result at once. */
  function ahead() { for (let i = 0; i < 200; i++) { model.step(0.05, state); finish(); } }
  function finish() { if (model.st.fall >= 1 && state.erupting && !model.st.done) { model.st.done = true; state.erupting = false; eT.value = false; } }

  // ---- Posts
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (state.view !== 'real') return null;
      const v = pic.strip(place(), cv.width, cv.height), [a, b] = posts().map((s) => pic.gripAt(v, s)), da = Math.hypot(x - a.x, y - a.y), db = Math.hypot(x - b.x, y - b.y);
      return Math.min(da, db) > GRIP + 8 ? null : da < db ? 0 : 1;
    },
    onDrag(i, x) {
      const p = place(), v = pic.strip(p, cv.width, cv.height);
      posts()[i] = Math.max(p.from, Math.min(p.to, v.s(x)));
      tell();
    },
    handles() {
      if (state.view !== 'real') return [];
      const p = place(), v = pic.strip(p, cv.width, cv.height);
      return posts().map((s, i) => ({ id: i, ...pic.gripAt(v, s), label: T(`Post ${POSTS[i].letter}, ${metres(heightAt(p, s))} above the sea; arrow keys left and right`, `Patok ${POSTS[i].letter}, ${metres(heightAt(p, s))} di atas laut; tombol panah kiri dan kanan`) }));
    },
    keyStep: 2,
  });

  // ---- Every frame
  let drawnSize = 0;
  const animator = loop((dt) => {
    if (cv.resizes !== drawnSize) { drawnSize = cv.resizes; dirty = true; }
    if (state.view === 'model') {
      if (!state.paused) { model.step(dt, state); finish(); if (state.refusal && model.canFall(state.v, state.g)) state.refusal = ''; dirty = true; tell(); }
    }
    if (!dirty) return;
    dirty = false;
    const { ctx, width: W, height: H } = cv;
    if (W < 10) return;
    ctx.clearRect(0, 0, W, H);
    if (state.view === 'real') pic.drawPlace(ctx, W, H, place(), posts());
    else if (state.view === 'sizes') pic.drawAll(ctx, W, H);
    else model.draw(ctx, W, H, state);
  });
  if (animator.reduceMotion) { state.paused = true; mT.value = true; }
  show('real');
  animator.start();
  return () => { animator.stop(); wideScreen.removeEventListener('change', arrange); drag.destroy(); cv.destroy(); };
}
