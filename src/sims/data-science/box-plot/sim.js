import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { summary, parse, ticks, MIN_N, MAX_N } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const SHEET = new URL('./pupils.webp', import.meta.url).href;
// Where each pupil stands on the picture: left, width, height. The feet are on the bottom row. 0-4 wear the uniform of classes 7-9, 5-8 of classes 1-6.
const PUPILS = [[0, 101, 358], [105, 103, 358], [212, 100, 358], [316, 105, 361], [425, 100, 358], [529, 96, 313], [629, 95, 313], [728, 94, 312], [826, 96, 315]];
const BIG = [0, 1, 2, 3, 4], SMALL = [5, 6, 7, 8];
const BODY = [153, 166, 149, 157, 141, 160, 155, 171, 147, 152, 163, 145, 159, 150, 156]; // how tall the pupils are where their height is not the data

// Invented, with the heights and times that are usual at that age. The order is the one in which the pupils came in.
const DATA = [
  { id: 'heights-8', name: { en: 'Heights, class 8', id: 'Tinggi badan, kelas 8' }, short: { en: 'Class 8', id: 'Kelas 8' }, unit: { en: 'cm', id: 'cm' }, what: { en: 'the height in cm', id: 'tinggi badan dalam cm' }, tall: true, positive: true, axis: [130, 180], domain: [100, 200, 1], values: BODY },
  { id: 'travel', name: { en: 'Time to school', id: 'Waktu ke sekolah' }, short: { en: 'Time', id: 'Waktu' }, unit: { en: 'min', id: 'menit' }, what: { en: 'the time from home to school in minutes', id: 'waktu dari rumah ke sekolah dalam menit' }, axis: [0, 50], domain: [1, 90, 1], positive: true, values: [12, 30, 7, 18, 5, 24, 10, 40, 9, 20, 6, 35, 8, 15, 10] },
  { id: 'sprint', name: { en: '50 m run', id: 'Lari 50 m' }, short: { en: 'Run', id: 'Lari' }, unit: { en: 's', id: 'detik' }, what: { en: 'the time for a run of 50 m in seconds', id: 'waktu lari 50 m dalam detik' }, axis: [6, 13], domain: [6, 20, 0.1], digits: 1, positive: true, values: [8.9, 7.6, 9.5, 8.4, 12.4, 8.1, 9.0, 8.7, 7.9, 9.8, 8.5, 9.3] },
  { id: 'heights-5', name: { en: 'Heights, class 5', id: 'Tinggi badan, kelas 5' }, short: { en: 'Class 5', id: 'Kelas 5' }, unit: { en: 'cm', id: 'cm' }, what: { en: 'the height in cm', id: 'tinggi badan dalam cm' }, tall: true, positive: true, small: 999, axis: [110, 170], domain: [100, 200, 1], values: [137, 129, 143, 134, 148, 132, 139, 126, 145, 136, 158, 131, 141, 135, 140] },
  { id: 'club', name: { en: 'Heights, a sports club', id: 'Tinggi badan, klub olahraga' }, short: { en: 'Club', id: 'Klub' }, unit: { en: 'cm', id: 'cm' }, what: { en: 'the height in cm', id: 'tinggi badan dalam cm' }, tall: true, positive: true, small: 135, axis: [100, 180], domain: [100, 200, 1], values: [118, 162, 115, 168, 121, 156, 112, 165, 124, 160, 117, 172, 120, 158, 164] },
];
const OWN = { id: 'own', name: { en: 'Your own numbers', id: 'Angkamu sendiri' }, short: { en: 'Own', id: 'Sendiri' }, unit: { en: '', id: '' }, what: { en: 'one of your numbers', id: 'salah satu angkamu' } };
const PAPER = '#fbfaf6', INK = '#1e293b', SOFT = '#475569', LINE = '#334155', FENCE = '#b91c1c', PICK = '#be185d';
const PART = ['#60a5fa', '#34d399', '#fbbf24', '#c084fc'];
const FONT = 'system-ui, sans-serif';
const STEPS = 6, WIDE = 560;

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  main.append(canvasWrap, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => w / (w < WIDE ? 436 : 504) });
  cv.canvas.setAttribute('role', 'img');

  // part 0 = none; pick = number of the chosen pupil in the list of values, or -1
  const state = { set: DATA[0], values: [...DATA[0].values], step: 1, part: 0, pick: -1, k: 1.5, kept: null };
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const looks = []; // which picture each pupil has: neighbours in the ordered row look different
  const seen = []; // where each pupil stands on the picture now: slot number, not whole while walking
  let sheet = null, failed = false, gone = false, dirty = true, open = 1, geo = null, frozen = null;
  let S, order; // the summary, and the numbers of the pupils from left to right
  const pic = new Image();
  pic.onload = () => { if (!gone) { sheet = pic; dirty = true; } };
  pic.onerror = () => { if (!gone) { failed = true; dirty = true; } };
  pic.src = SHEET;

  const unit = () => tr(state.set.unit);
  const digits = () => state.set.digits ?? 0;
  const own = () => state.set.id === 'own';
  /** A number with as many places as it needs, at least those of the data. */
  const plain = (v) => { let d = digits(); while (d < 4 && Math.abs(v * 10 ** d - Math.round(v * 10 ** d)) > 1e-6) d++; return num(v, d).replace('-', '−'); };
  const full = (v) => (unit() ? `${plain(v)}\u00a0${unit()}` : plain(v));
  const pupils = (n) => T(`${n} ${n === 1 ? 'pupil' : 'pupils'}`, `${n} siswa`);
  const nth = (n) => T(`${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`, `ke-${n}`);
  const isChanged = () => !own() && state.values.join() !== state.set.values.join();
  const setName = () => tr(state.set.name) + (state.set.tall ? ' (cm)' : '') + (isChanged() ? T(', changed', ', diubah') : '');
  const domain = () => {
    if (state.set.domain) return state.set.domain;
    const lo = Math.min(...state.values), hi = Math.max(...state.values), d = hi - lo || Math.abs(hi) || 1, fine = state.values.every(Number.isInteger) ? 1 : 0.1;
    return [Math.floor(lo - d), Math.ceil(hi + d), fine];
  };

  // ---- controls ------------------------------------------------------------
  const dataS = select({ label: { en: 'Data', id: 'Data' }, key: 'data', options: [...DATA, OWN].map((d) => ({ value: d.id, label: d.name })), value: state.set.id,
    onChange: (v) => { const next = DATA.find((d) => d.id === v); load(next ?? OWN, next ? next.values : state.values); } });
  dataS.el.style.cssText = 'grid-template-columns:auto minmax(0,1fr)';
  dataS.el.children[1].remove();
  dataS.el.querySelector('select').style.gridColumn = 'auto';

  // Before `step` and `part`, because a link sets the controls in this order and the fences belong to step 6.
  const fenceS = slider({ label: { en: 'Distance of the fences (× IQR)', id: 'Jarak pagar (× IQR)' }, key: 'iqr-multiplier', min: 0.5, max: 3, step: 0.1, value: 1.5, format: (v) => num(v, 1),
    onInput: (v) => { state.k = Math.round(v * 10) / 10; state.step = 6; state.part = 0; refresh(); } });

  const backB = button({ label: { en: '◀ Back', id: '◀ Kembali' }, onClick: () => goTo(state.step - 1) });
  const nextB = button({ label: { en: 'Next step ▶', id: 'Langkah berikutnya ▶' }, primary: true, onClick: () => goTo(state.step + 1) });
  registerParam('step', { get: () => state.step, set: (v) => goTo(Number(v)), initial: 1 });
  const partBs = [1, 2, 3, 4].map((p) => {
    const b = button({ label: { en: `Part ${p}`, id: `Bagian ${p}` }, onClick: () => choosePart(state.part === p ? 0 : p) });
    b.el.style.borderBottom = `4px solid ${PART[p - 1]}`;
    return b;
  });
  registerParam('part', { get: () => state.part, set: (v) => choosePart(Number(v)), initial: 0 });
  const keepB = button({ label: { en: 'Keep this box plot to compare', id: 'Simpan diagram ini untuk dibandingkan' }, onClick: () => {
    state.kept = state.kept ? null : { name: setName(), unit: state.set.unit.en, values: [...state.values], set: state.set };
    if (state.kept && state.step < 5) state.step = 5;
    refresh();
  } });

  const say = document.createElement('p'), partSay = document.createElement('p'), facts = document.createElement('div');
  say.style.cssText = 'margin:0;line-height:1.5';
  say.setAttribute('aria-live', 'polite');
  partSay.style.cssText = 'margin:0;line-height:1.5';
  partSay.setAttribute('aria-live', 'polite');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px var(--space-4)';
  const how = document.createElement('details'), title = document.createElement('summary'), text = document.createElement('p');
  title.textContent = T('How the quartiles are found here', 'Cara menentukan kuartil di sini');
  title.style.cursor = 'pointer';
  text.style.margin = 'var(--space-2) 0 0';
  text.textContent = T(
    'The median cuts the ordered row into two halves. Q1 is the middle of the lower half and Q3 the middle of the upper half. With an odd number of values, the median itself belongs to neither half. This way is common in Indonesian schools. Some books use the place (n + 1) ÷ 4 in the row instead: with an odd number of values that gives the same, with an even number it can be a little different. Spreadsheets count in another way, so their quartiles can be a little different. For the heights of class 8 they give Q1 = 149.5 cm, not 149 cm.',
    'Median membagi data yang sudah urut menjadi dua bagian yang sama banyak. Q1 adalah nilai tengah bagian bawah dan Q3 nilai tengah bagian atas. Jika banyaknya data ganjil, median tidak ikut dalam kedua bagian itu. Cara ini lazim di sekolah di Indonesia. Ada juga buku yang memakai letak data ke-(n + 1) : 4; jika banyaknya data ganjil hasilnya sama, jika genap hasilnya bisa sedikit berbeda. Program lembar sebar menghitung dengan cara lain, sehingga kuartilnya bisa sedikit berbeda. Untuk tinggi badan kelas 8 hasilnya Q1 = 149,5 cm, bukan 149 cm.');
  how.append(title, text);
  const note = document.createElement('p');
  note.style.cssText = 'margin:0;color:var(--color-muted)';
  note.textContent = T('The data are invented, but the heights and times are usual for that age.', 'Datanya rekaan, tetapi tinggi badan dan waktunya wajar untuk usia itu.');
  const partRow = row(...partBs);
  partRow.style.cssText = 'display:grid;grid-template-columns:repeat(4,minmax(0,110px))';
  partBs.forEach((b) => { b.el.style.padding = '8px 2px 5px'; b.el.style.justifyContent = 'center'; });
  partRow.setAttribute('role', 'group');
  partRow.setAttribute('aria-label', T('Parts of the box plot', 'Bagian diagram kotak garis'));
  const stepRow = row(backB, nextB);
  below.append(dataS.el, stepRow, say, partRow, partSay, facts, row(keepB), how, note);

  // One pupil and its value: the same as dragging a dot, for the keyboard and for large steps.
  const tools = document.createElement('div');
  tools.style.cssText = 'display:grid;gap:var(--space-3)';
  const before = button({ label: '◀', onClick: () => choose(-1) }), after = button({ label: '▶', onClick: () => choose(1) });
  before.el.setAttribute('aria-label', T('The pupil on the left', 'Siswa di sebelah kiri'));
  after.el.setAttribute('aria-label', T('The pupil on the right', 'Siswa di sebelah kanan'));
  const who = document.createElement('span');
  const whoRow = row(before, who, after);
  whoRow.style.cssText = 'align-items:center;flex-wrap:nowrap;justify-content:space-between';
  who.style.textAlign = 'center';
  const valueS = slider({ label: { en: 'Value of this pupil', id: 'Nilai siswa ini' }, key: 'value', min: 100, max: 200, step: 1, value: 153, format: (v) => (state.pick < 0 ? '–' : full(state.set.digits ? v : Math.round(v * 1000) / 1000)), onInput: (v) => { if (state.pick < 0) state.pick = order[0]; setValue(state.pick, v); } });
  // A link carries the whole list (`numbers`), not the value of one pupil.
  Object.defineProperty(valueS, 'value', { get: () => 153, set: Object.getOwnPropertyDescriptor(valueS, 'value').set });
  valueS.apply = () => {};
  const field = document.createElement('div');
  field.style.cssText = 'display:grid;gap:4px';
  const fieldL = document.createElement('label'), input = document.createElement('input'), said = document.createElement('p');
  input.type = 'text';
  input.id = 'box-plot-numbers';
  input.autocomplete = 'off';
  input.style.cssText = 'width:100%;min-width:0;min-height:40px;padding:8px 10px;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface-2);color:var(--color-fg);font:inherit';
  fieldL.htmlFor = input.id;
  fieldL.textContent = T('Your own numbers', 'Angkamu sendiri');
  fieldL.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted)';
  said.style.cssText = 'margin:0;font-size:var(--type-sm);color:var(--color-muted)';
  said.setAttribute('role', 'status');
  const useB = button({ label: { en: 'Use these numbers', id: 'Pakai angka ini' }, onClick: useOwn });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') useOwn(); });
  field.append(fieldL, input, said, row(useB));
  const hint = () => { said.textContent = T(`${MIN_N} to ${MAX_N} numbers, with a space between them`, `${MIN_N} sampai ${MAX_N} angka, dipisahkan spasi`); };
  registerParam('numbers', {
    get: () => (own() || isChanged() ? state.values.join('_') : ''), initial: '',
    set: (v) => { const list = String(v).split('_').map(Number).filter(Number.isFinite); if (list.length >= MIN_N && list.length <= MAX_N) { state.values = list; state.pick = -1; refresh(true); } },
  });
  tools.append(whoRow, valueS.el, fenceS.el, field);

  const again = button({ label: { en: 'Start again', id: 'Ulangi dari awal' }, onClick: () => {
    Object.assign(state, { step: 1, part: 0, k: 1.5, kept: null });
    fenceS.value = 1.5;
    load(DATA[0], DATA[0].values);
  } });
  ctrlPanel.append(row(again));
  const beside = window.matchMedia('(min-width: 1024px)');
  // On a phone or tablet the fence slider stands close below the picture, and only in step 6, where there are fences to move.
  const seat = () => {
    if (beside.matches) { ctrlPanel.prepend(tools); field.before(fenceS.el); } else { keepB.el.parentElement.before(tools); stepRow.after(fenceS.el); }
    showFence();
  };
  const showFence = () => { fenceS.el.style.display = beside.matches || state.step === STEPS ? '' : 'none'; };
  seat();
  beside.addEventListener('change', seat);

  // The table keeps words ("Time", "0.4 s", with a decimal point as in every saved table). When the language is switched, saved rows are shown in the new one.
  const nameNow = (v) => { const word = String(v).replace('*', ''), d = [...DATA, OWN].find((e) => Object.values(e.short).includes(word)); return d ? tr(d.short) + (word === v ? '' : '*') : v; };
  const lengthNow = (v) => { const [n, u] = String(v).split(' '), d = u && DATA.find((e) => Object.values(e.unit).includes(u)); return Number.isFinite(+n) ? num(+n) + (d ? `\u00a0${d.id === 'sprint' ? 's' : tr(d.unit)}` : '') : v; };
  ctrlPanel.append(labPanel({
    title: { en: 'Lab: the four parts of a box plot', id: 'Lab: empat bagian diagram kotak garis' },
    filename: 'box-plot.csv',
    predict: {
      en: 'A box plot has four parts. Part 1 goes from the smallest value to the box, Parts 2 and 3 lie in the box, on the two sides of the median line, and Part 4 goes from the box to the largest value. In "Time to school" some parts are long and some are short. In which part do you expect the most pupils? Write down why.',
      id: 'Diagram kotak garis mempunyai empat bagian. Bagian 1 dari nilai terkecil sampai kotak, Bagian 2 dan 3 di dalam kotak, di kedua sisi garis median, dan Bagian 4 dari kotak sampai nilai terbesar. Pada "Waktu ke sekolah" ada bagian yang panjang dan ada yang pendek. Di bagian mana kamu memperkirakan siswanya paling banyak? Tulis alasanmu.',
    },
    procedure: [
      { en: 'Press Start again. Under Data choose "Time to school". Press Part 1, then Record. The table gets the length of the part on the number line and the number of pupils in it.', id: 'Tekan Ulangi dari awal. Pada menu Data pilih "Waktu ke sekolah". Tekan Bagian 1, lalu Catat. Tabel memuat panjang bagian itu pada garis bilangan dan banyak siswa di dalamnya.' },
      { en: 'Record Parts 2, 3 and 4 in the same way.', id: 'Catat Bagian 2, 3, dan 4 dengan cara yang sama.' },
      { en: 'Choose "Heights, class 8" and record its four parts.', id: 'Pilih "Tinggi badan, kelas 8" dan catat keempat bagiannya.' },
      { en: 'In both sets of data, find the longest and the shortest part. Compare their lengths and their pupils.', id: 'Pada kedua data itu, cari bagian terpanjang dan terpendek. Bandingkan panjangnya dan banyak siswanya.' },
    ],
    columns: [
      { key: 'data', label: { en: 'Data', id: 'Data' }, format: nameNow },
      { key: 'part', label: { en: 'Part', id: 'Bagian' } },
      { key: 'long', label: { en: 'Length', id: 'Panjang' }, format: lengthNow },
      { key: 'count', label: { en: 'Pupils', id: 'Siswa' } },
    ],
    graph: false,
    sheetRows: 8,
    conclude: {
      en: 'What does a long part tell you about the pupils in it, and what does it not tell you? Use numbers from your table.',
      id: 'Apa yang dapat kamu ketahui tentang siswa di suatu bagian dari panjang bagian itu, dan apa yang tidak? Pakai angka dari tabelmu.',
    },
    source: () => {
      if (!state.part) throw new Error(T('Press Part 1, 2, 3 or 4 first', 'Tekan Bagian 1, 2, 3, atau 4 dulu'));
      const p = S.parts[state.part - 1];
      return { data: tr(state.set.short) + (isChanged() ? '*' : ''), part: String(state.part), long: `${p.length} ${unit()}`.trim(), count: p.places.length };
    },
  }).el);

  // ---- what the controls do ---------------------------------------------------
  function goTo(n) {
    if (!Number.isFinite(n)) return;
    state.step = Math.min(STEPS, Math.max(1, Math.round(n)));
    if (state.step !== 5) state.part = 0;
    refresh();
  }
  function choosePart(p) {
    state.part = p >= 1 && p <= 4 ? Math.round(p) : 0;
    if (state.part) { state.step = 5; state.pick = -1; }
    refresh();
  }
  function load(set, values) {
    state.set = set;
    state.values = [...values];
    state.pick = -1;
    state.part = 0; // or a press on the same part would switch it off
    dataS.value = set.id;
    hint();
    refresh(true);
  }
  function choose(d) {
    const at = state.pick < 0 ? (d > 0 ? -1 : order.length) : order.indexOf(state.pick);
    state.pick = order[Math.min(order.length - 1, Math.max(0, at + d))];
    state.part = 0;
    refresh();
  }
  function setValue(i, v) {
    const [lo, hi, fine] = domain(), r = Math.round(Math.min(hi, Math.max(lo, v)) / fine) * fine;
    state.values[i] = Math.round(r * 1000) / 1000;
    refresh();
  }
  function useOwn() {
    const { numbers, bad } = parse(input.value, getLocale() === 'id');
    if (bad.length) { said.textContent = T(`This is not a number: ${bad[0].slice(0, 12)}`, `Ini bukan angka: ${bad[0].slice(0, 12)}`); return; }
    if (numbers.length < MIN_N || numbers.length > MAX_N) { said.textContent = T(`These are ${numbers.length} numbers. The sim needs ${MIN_N} to ${MAX_N}.`, `Ada ${numbers.length} angka. Simulasi ini memerlukan ${MIN_N} sampai ${MAX_N} angka.`); return; }
    load(OWN, numbers);
    said.textContent = T(`${numbers.length} numbers are in use.`, `${numbers.length} angka dipakai.`);
  }

  /** Everything that follows from the state: summary, order of the row, texts, buttons. `jump`: other pupils, who do not walk. */
  function refresh(jump = false) {
    S = summary(state.values, state.k);
    order = state.values.map((_, i) => i);
    if (state.step > 1) order.sort((a, b) => state.values[a] - state.values[b] || a - b);
    if (jump || seen.length !== order.length) { seen.length = 0; order.forEach((i, at) => { seen[i] = at; }); [...order].sort((a, b) => state.values[a] - state.values[b] || a - b).forEach((i, at) => { looks[i] = [1, 0, 2, 3, 4, 0, 3, 2, 1, 4, 0, 3, 4, 1, 2][at % 15]; }); }
    if (state.kept && state.kept.unit !== state.set.unit.en) state.kept = null;
    const [lo, hi, fine] = domain(), range = valueS.el.querySelector('input');
    range.min = lo; range.max = hi; range.step = fine;
    range.disabled = state.pick < 0;
    valueS.value = state.pick < 0 ? S.med.value : state.values[state.pick];
    const at = order.indexOf(state.pick);
    who.textContent = state.pick < 0 ? T('Choose a pupil', 'Pilih seorang siswa') : T(`Pupil ${at + 1} of ${order.length} in the row`, `Siswa ${at + 1} dari ${order.length} di barisan`);
    if (document.activeElement !== input) input.value = state.values.map((v) => (getLocale() === 'id' ? String(v).replace('.', ',') : v)).join(' ');
    backB.el.disabled = state.step === 1;
    nextB.el.disabled = state.step === STEPS;
    showFence();
    for (const b of [backB, nextB]) b.el.style.opacity = b.el.disabled ? '0.45' : '';
    partBs.forEach((b, i) => { b.el.setAttribute('aria-pressed', String(state.part === i + 1)); b.el.style.outline = state.part === i + 1 ? `2px solid ${PART[i]}` : ''; });
    keepB.label = state.kept ? { en: 'Remove the kept box plot', id: 'Hapus diagram yang disimpan' } : { en: 'Keep this box plot to compare', id: 'Simpan diagram ini untuk dibandingkan' };
    write();
    dirty = true;
  }

  function half(q) { // how a median or quartile is worked out
    return q.at.length === 1 ? full(q.value) : `(${plain(S.s[q.at[0]])} + ${plain(S.s[q.at[1]])}) ${T('÷', ':')} 2 = ${full(q.value)}`;
  }
  function caption() {
    const n = S.n, odd = n % 2 === 1;
    if (state.step === 1) return [T('as they came in', 'menurut urutan datang'), T(`${pupils(n)} stand in a row. Each card shows ${tr(state.set.what)}. Each dot on the number line is one pupil.`, `${pupils(n)} berdiri berjajar. Setiap kartu menunjukkan ${tr(state.set.what)}. Setiap titik pada garis bilangan adalah satu siswa.`)];
    if (state.step === 2) return [T('in order', 'diurutkan'), T(`Now they stand in order, from the smallest value to the largest: from ${full(S.min)} to ${full(S.max)}.`, `Sekarang mereka berdiri urut dari nilai terkecil sampai terbesar: dari ${full(S.min)} sampai ${full(S.max)}.`)];
    if (state.step === 3) return [T('the median', 'median'), odd
      ? T(`The median is the value in the middle. With ${n} pupils that is the ${nth(S.h + 1)}: ${S.h} pupils stand on each side. Median = ${full(S.med.value)}.`, `Median adalah nilai yang di tengah. Dengan ${n} siswa, itu nilai siswa ${nth(S.h + 1)}: ada ${S.h} siswa di setiap sisi. Median = ${full(S.med.value)}.`)
      : T(`The median is the value in the middle. With ${n} pupils nobody stands in the middle, so the median lies halfway between the ${nth(S.h)} and the ${nth(S.h + 1)} pupil: ${half(S.med)}.`, `Median adalah nilai yang di tengah. Dengan ${n} siswa tidak ada yang tepat di tengah, jadi median terletak di antara siswa ${nth(S.h)} dan ${nth(S.h + 1)}: ${half(S.med)}.`)];
    if (state.step === 4) return [T('the quartiles', 'kuartil'), T(`The median cuts the row into two halves of ${S.h} pupils. ${odd ? 'The median itself belongs to neither half. ' : ''}The quartiles are the middles of the halves: Q1 = ${half(S.q1)} and Q3 = ${half(S.q3)}.`, `Median membagi barisan menjadi dua bagian, masing-masing ${S.h} siswa. ${odd ? 'Median tidak ikut dalam kedua bagian itu. ' : ''}Kuartil adalah nilai tengah setiap bagian: Q1 = ${half(S.q1)} dan Q3 = ${half(S.q3)}.`)];
    if (state.step === 5) return [T('the box plot', 'diagram kotak garis'), T('Five values make the box plot: the smallest value, Q1, the median, Q3 and the largest value. The box goes from Q1 to Q3. The lines beside it are called whiskers. Press Part 1, 2, 3 or 4 to look at one part.', 'Lima nilai membentuk diagram kotak garis: nilai terkecil, Q1, median, Q3, dan nilai terbesar. Kotaknya dari Q1 sampai Q3. Garis di kedua sisinya disebut kumis. Tekan Bagian 1, 2, 3, atau 4 untuk melihat satu bagian.')];
    const below0 = state.set.positive && S.lo < 0;
    return [T('fences and outliers', 'pagar dan pencilan'), [
      T(`The interquartile range is the length of the box: IQR = ${plain(S.q3.value)} − ${plain(S.q1.value)} = ${full(S.iqr)}. The fences stand ${num(state.k)} × IQR away from the box, at ${full(S.lo)} and ${full(S.hi)}.`, `Jangkauan interkuartil adalah panjang kotak: IQR = ${plain(S.q3.value)} − ${plain(S.q1.value)} = ${full(S.iqr)}. Pagar berjarak ${num(state.k)} × IQR dari kotak, yaitu di ${full(S.lo)} dan ${full(S.hi)}.`),
      below0 ? state.set.tall ? T('No height is less than 0, so the lower fence is not drawn.', 'Tidak ada tinggi badan yang kurang dari 0, jadi pagar bawah tidak digambar.') : T('No time is shorter than 0, so the lower fence is not drawn.', 'Tidak ada waktu yang kurang dari 0, jadi pagar bawah tidak digambar.') : '',
      S.outliers.length
        ? T(`A value beyond a fence is called an outlier and gets a ring of its own. Here: ${S.outliers.map(full).join(', ')}. The whiskers end at the last values inside the fences, at ${full(S.whisker[0])} and ${full(S.whisker[1])}.`, `Nilai di luar pagar disebut pencilan dan digambar sebagai lingkaran sendiri. Di sini: ${S.outliers.map(full).join('; ')}. Kumis berakhir di nilai terakhir di dalam pagar, yaitu ${full(S.whisker[0])} dan ${full(S.whisker[1])}.`)
        : T('A value beyond a fence is called an outlier. Here there is none.', 'Nilai di luar pagar disebut pencilan. Di sini tidak ada.'),
    ].filter(Boolean).join(' ')];
  }
  const partNames = () => [T('from the smallest value to Q1', 'dari nilai terkecil sampai Q1'), T('from Q1 to the median', 'dari Q1 sampai median'), T('from the median to Q3', 'dari median sampai Q3'), T('from Q3 to the largest value', 'dari Q3 sampai nilai terbesar')];
  function write() {
    const [head, body] = caption(), b = document.createElement('strong');
    b.textContent = T(`Step ${state.step} of ${STEPS}, ${head}. `, `Langkah ${state.step} dari ${STEPS}, ${head}. `);
    say.replaceChildren(b, body);
    partSay.hidden = !state.part;
    let more = '';
    if (state.part) {
      const p = S.parts[state.part - 1], k = p.places.length;
      more = T(`Part ${state.part}, ${partNames()[state.part - 1]}: ${full(p.from)} to ${full(p.to)}. Length: ${full(p.length)}. Pupils in this part: ${k}. Whoever stands exactly on a quartile or on the median is not counted.`, `Bagian ${state.part}, ${partNames()[state.part - 1]}: ${full(p.from)} sampai ${full(p.to)}. Panjang: ${full(p.length)}. Banyak siswa di bagian ini: ${k}. Siswa yang tepat di kuartil atau di median tidak dihitung.`);
      partSay.textContent = more;
    }
    const list = [];
    if (state.step >= 2) list.push([T('Smallest', 'Terkecil'), full(S.min)]);
    if (state.step >= 4) list.push(['Q1', full(S.q1.value)]);
    if (state.step >= 3) list.push(['Median', full(S.med.value)]);
    if (state.step >= 4) list.push(['Q3', full(S.q3.value)]);
    if (state.step >= 2) list.push([T('Largest', 'Terbesar'), full(S.max)]);
    if (state.step >= 4) list.push(['IQR', full(S.iqr)]);
    if (state.step >= 2) list.push([T('Mean', 'Rata-rata'), `${num(S.mean, digits() + 1).replace('-', '−')}${unit() ? `\u00a0${unit()}` : ''}`]);
    facts.replaceChildren(...list.map(([a, v]) => { const s = document.createElement('span'), t = document.createElement('strong'); t.textContent = v; s.append(`${a}: `, t); return s; }));
    if (state.kept) {
      const k = summary(state.kept.values), line = document.createElement('span');
      line.style.cssText = 'flex-basis:100%;color:var(--color-muted)';
      line.textContent = `${T('Kept', 'Disimpan')}, ${state.kept.name}: ${T('smallest', 'terkecil')} ${plain(k.min)}; Q1 ${plain(k.q1.value)}; median ${plain(k.med.value)}; Q3 ${plain(k.q3.value)}; ${T('largest', 'terbesar')} ${plain(k.max)}; IQR ${plain(k.iqr)}`;
      facts.append(line);
    }
    cv.canvas.setAttribute('aria-label', `${T('A row of pupils in front of a wall, and below it a number line with a dot for each of them.', 'Barisan siswa di depan dinding, dan di bawahnya garis bilangan dengan satu titik untuk setiap siswa.')} ${setName()}. ${T('Values from left to right', 'Nilai dari kiri ke kanan')}: ${order.map((i) => plain(state.values[i])).join('; ')}. ${body} ${more}`);
  }

  // ---- the picture ---------------------------------------------------------------
  /** Which part of the box plot the pupil at this place of the ordered row stands in; 0 = on a quartile or the median. */
  const partOf = (at) => S.parts.findIndex((p) => p.places.includes(at)) + 1;

  function layout() {
    const w = cv.width, h = cv.height, phone = w < WIDE, sceneH = phone ? 196 : 252;
    const left = state.set.tall ? (phone ? 28 : 34) : 10, right = phone ? 7 : 12, n = order.length, slot = Math.min(phone ? 64 : 90, (w - left - right) / n), x0 = left + (w - left - right - slot * n) / 2;
    const feet = sceneH - 58, tallest = Math.max(175, ...(state.set.tall ? state.values : BODY)), scale = (feet - 26) / tallest;
    // the number line: from the usual range of the data, longer when a value or a fence lies outside
    let lo = Infinity, hi = -Infinity;
    if (state.set.axis) [lo, hi] = state.set.axis;
    lo = Math.min(lo, S.min); hi = Math.max(hi, S.max);
    if (state.step === 6) { hi = Math.max(hi, S.hi); if (!(state.set.positive && S.lo < 0)) lo = Math.min(lo, S.lo); }
    if (state.kept) { const k = summary(state.kept.values, state.k); lo = Math.min(lo, state.kept.set.axis?.[0] ?? k.min, k.min); hi = Math.max(hi, state.kept.set.axis?.[1] ?? k.max, k.max); }
    if (frozen) [lo, hi] = frozen;
    else {
      if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
      if (!state.set.axis) { const d = (hi - lo) * 0.06; lo -= d; hi += d; }
    }
    const a = 26, b = w - 30, X = (v) => a + ((v - lo) / (hi - lo)) * (b - a), V = (x) => lo + ((x - a) / (b - a)) * (hi - lo);
    const roomy = state.kept ? 0 : 1;
    const axis = sceneH + 20 + (phone ? 50 : 56) + roomy * 14, over = axis + 40, box = over + 12, boxH = (phone ? 30 : 34) + roomy * 10, names = box + boxH + 15, kept = names + 28;
    // dots that would cover each other stand on top of each other
    const r = phone ? 4.6 : 5.6, dots = [], sorted = state.values.map((_, i) => i).sort((p, q) => state.values[p] - state.values[q] || p - q);
    for (const i of sorted) {
      const x = X(state.values[i]);
      let level = 0;
      while (dots.some((d) => d.level === level && Math.abs(d.x - x) < r * 1.9)) level++;
      dots.push({ i, x, level });
    }
    const top = Math.max(...dots.map((d) => d.level)), rise = Math.min(r * 2.05, (axis - sceneH - 24 - r) / Math.max(1, top));
    dots.forEach((d) => { d.y = axis - r - 3 - d.level * rise; });
    return { w, h, phone, sceneH, left, slot, x0, feet, scale, lo, hi, X, V, axis, over, box, boxH, names, kept, r, dots, sorted };
  }

  function draw() {
    if (cv.width < 100) return; // the page is still being laid out
    const ctx = cv.ctx, g = geo = layout();
    ctx.clearRect(0, 0, g.w, g.h);
    scene(ctx, g);
    chart(ctx, g);
  }

  const put = (ctx, text, x, y, { size = 12, bold = false, color = INK, align = 'center' } = {}) => {
    ctx.font = `${bold ? 700 : 500} ${size}px ${FONT}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    const w = ctx.measureText(text).width, at = align === 'center' ? Math.min(g0().w - 6 - w / 2, Math.max(6 + w / 2, x)) : x;
    ctx.fillText(text, at, y);
    return w;
  };
  const g0 = () => geo;
  const round = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); };

  function scene(ctx, g) {
    const { w, sceneH, feet, scale } = g, paint = feet - 134 * scale;
    let c = ctx.createLinearGradient(0, 0, 0, feet);
    c.addColorStop(0, '#dbe9e2'); c.addColorStop(1, '#cfe1d9');
    ctx.fillStyle = c; ctx.fillRect(0, 0, w, feet);
    c = ctx.createLinearGradient(0, paint, 0, feet);
    c.addColorStop(0, '#8dbcab'); c.addColorStop(1, '#79aa99');
    ctx.fillStyle = c; ctx.fillRect(0, paint, w, feet - paint);
    ctx.fillStyle = '#5f9383'; ctx.fillRect(0, paint - 1.5, w, 3);
    ctx.fillStyle = '#ece4d6'; ctx.fillRect(0, feet - 12, w, 6);
    c = ctx.createLinearGradient(0, feet - 6, 0, sceneH);
    c.addColorStop(0, '#c9b79c'); c.addColorStop(1, '#e2d4bd');
    ctx.fillStyle = c; ctx.fillRect(0, feet - 6, w, sceneH - feet + 6);
    if (state.set.tall) {
      ctx.strokeStyle = 'rgba(30,60,50,.38)'; ctx.lineWidth = 1;
      for (let v = 100; v * scale < feet - 22; v += 20) {
        const y = Math.round(feet - v * scale) + 0.5;
        ctx.beginPath(); ctx.moveTo(g.left - 1, y); ctx.lineTo(w, y); ctx.stroke();
        put(ctx, num(v), g.left - 4, y + 4, { size: 10.5, color: '#1f3b32', align: 'right' });
      }
    }
    put(ctx, setName(), 8, 16, { size: g.phone ? 12.5 : 14, bold: true, align: 'left' });
    // the pupils
    const at = (i) => g.x0 + (seen[i] + 0.5) * g.slot;
    const line = order.map((i) => i).sort((a, b) => seen[a] - seen[b]);
    for (const i of line) {
      const place = order.indexOf(i), small = state.set.tall ? state.values[i] < (state.set.small ?? 0) : false, set = small ? SMALL : BIG;
      const [sx, sw, sh] = PUPILS[set[looks[i] % set.length]], tall = (state.set.tall ? state.values[i] : BODY[i % BODY.length]) * scale;
      const wide = Math.min(tall * (sw / sh), g.slot * 2.2), x = at(i), step = Math.abs(seen[i] - place) > 0.02 ? Math.abs(Math.sin(seen[i] * 7)) * 3 : 0;
      ctx.globalAlpha = state.part && partOf(place) !== state.part ? 0.28 : 1;
      ctx.fillStyle = 'rgba(40,30,15,.28)';
      ctx.beginPath(); ctx.ellipse(x, feet - 0.5, wide * 0.42, 3.4, 0, 0, Math.PI * 2); ctx.fill();
      if (sheet) { ctx.imageSmoothingQuality = 'high'; ctx.drawImage(sheet, sx, sheet.naturalHeight - sh, sw, sh, x - wide / 2, feet - tall - step, wide, tall); }
      else { ctx.fillStyle = '#33508f'; round(ctx, x - wide * 0.3, feet - tall * 0.84, wide * 0.6, tall * 0.84, 6); ctx.fill(); ctx.beginPath(); ctx.arc(x, feet - tall * 0.91, tall * 0.09, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
      if (i === state.pick) { ctx.fillStyle = PICK; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; const y = Math.max(24, feet - tall - 5); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y - 10); ctx.lineTo(x + 7, y - 10); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    }
    // the cards, in one row or by turns in two
    const size = g.phone ? 10 : 12.5;
    ctx.font = `700 ${size}px ${FONT}`;
    const cards = line.map((i) => plain(state.values[i])), widest = Math.max(...cards.map((s) => ctx.measureText(s).width)) + (g.phone ? 3 : 6), rows = widest <= g.slot ? 1 : widest <= g.slot * 2 ? 2 : 0;
    const marks = state.step < 3 ? [] : state.step < 4 ? [S.med] : [S.q1, S.med, S.q3], cardH = rows === 2 ? 13 : 17, cardY = feet + 6;
    line.forEach((i, k) => {
      const place = order.indexOf(i);
      if (Math.abs(seen[i] - place) > 0.3) return; // still walking
      const marked = marks.some((m) => m.at.includes(place));
      const pair = !rows && marked ? marks.find((m) => m.at.includes(place)).at : null; // no room for all the cards: only the middle values
      if (!rows && i !== state.pick && !(pair && pair[0] === place)) return;
      if (pair && pair[1]) { const words = `${cards[k]} | ${plain(S.s[pair[1]])}`, x = at(i) + g.slot / 2; ctx.font = `700 ${size}px ${FONT}`; const cw = ctx.measureText(words).width + 8; ctx.fillStyle = INK; round(ctx, x - cw / 2, cardY, cw, cardH, 3); ctx.fill(); put(ctx, words, x, cardY + cardH / 2 + size * 0.36, { size, bold: true, color: '#fff' }); return; }
      const cw = Math.max(widest, Math.min(g.slot * 0.72, 46)), x = at(i), y = cardY + (rows === 2 && k % 2 ? 14 : 0);
      ctx.globalAlpha = state.part && partOf(place) !== state.part ? 0.45 : 1;
      ctx.fillStyle = marked ? '#1e293b' : '#fff'; ctx.strokeStyle = i === state.pick ? PICK : 'rgba(60,45,20,.45)'; ctx.lineWidth = i === state.pick ? 2.2 : 1;
      round(ctx, x - cw / 2 + 0.5, y, cw - 1, cardH, 3); ctx.fill(); ctx.stroke();
      put(ctx, cards[k], x, y + cardH / 2 + size * 0.36, { size, bold: true, color: marked ? '#fff' : INK });
      ctx.globalAlpha = 1;
    });
    // below the cards: the halves, the names of the middle values, the four parts
    const band = feet + (rows === 2 ? 34 : 27), name = feet + 51;
    const span = (from, to, color, label) => {
      const a = g.x0 + from * g.slot + 1.5, b = g.x0 + to * g.slot - 1.5;
      ctx.fillStyle = color; round(ctx, a, band, b - a, 5, 2.5); ctx.fill();
      if (label) put(ctx, label, (a + b) / 2, name, { size: 12 });
    };
    if (state.step === 3) { span(0, S.h, '#64748b', pupils(S.h)); span(S.n - S.h, S.n, '#64748b', pupils(S.h)); }
    if (state.step === 4) { span(0, S.h, '#64748b'); span(S.n - S.h, S.n, '#64748b'); }
    if (state.step >= 5) S.parts.forEach((p, k) => { ctx.globalAlpha = state.part && state.part !== k + 1 ? 0.3 : 1; span(p.places[0], p.places[p.places.length - 1] + 1, PART[k]); ctx.globalAlpha = 1; });
    marks.forEach((m) => put(ctx, m === S.med ? 'Median' : m === S.q1 ? 'Q1' : 'Q3', g.x0 + ((m.at[0] + m.at[m.at.length - 1]) / 2 + 0.5) * g.slot, name, { size: 12.5, bold: true }));
    if (failed) put(ctx, T('The picture of the pupils did not load.', 'Gambar siswa gagal dimuat.'), w - 8, 16, { size: 11, align: 'right' });
  }

  function chart(ctx, g) {
    const { X } = g;
    ctx.fillStyle = PAPER; ctx.fillRect(0, g.sceneH, g.w, g.h - g.sceneH);
    ctx.fillStyle = '#b9ab90'; ctx.fillRect(0, g.sceneH - 1, g.w, 2);
    const scale = ticks(g.lo, g.hi, g.phone ? 5 : 8), end = g.box + g.boxH + 4;
    ctx.strokeStyle = '#e3ded1'; ctx.lineWidth = 1;
    const upright = (x) => { ctx.beginPath(); ctx.moveTo(x, g.sceneH + 20); ctx.lineTo(x, g.axis); if (state.step >= 5) { ctx.moveTo(x, g.axis + 22); ctx.lineTo(x, end); } ctx.stroke(); }; // with a gap for the numbers of the number line
    for (const v of scale.list) upright(X(v));
    const chosen = state.part ? S.parts[state.part - 1] : null;
    if (chosen) { ctx.fillStyle = PART[state.part - 1]; ctx.globalAlpha = 0.24; ctx.fillRect(X(chosen.from), g.sceneH + 20, X(chosen.to) - X(chosen.from), end - g.sceneH - 20); ctx.globalAlpha = 1; }
    // the number line
    ctx.strokeStyle = LINE; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(12, g.axis); ctx.lineTo(g.w - 12, g.axis); ctx.stroke();
    scale.list.forEach((v, i) => {
      ctx.beginPath(); ctx.moveTo(X(v), g.axis - 3); ctx.lineTo(X(v), g.axis + 5); ctx.stroke();
      put(ctx, i === scale.list.length - 1 && unit() ? `${num(v)} ${unit()}`.replace('-', '−') : num(v).replace('-', '−'), X(v), g.axis + 17, { size: 11.5, color: SOFT });
    });
    // the dots
    g.dots.forEach(({ i, x, y }) => {
      const place = g.sorted.indexOf(i), p = partOf(place), out = state.step === 6 && (state.values[i] < S.lo || state.values[i] > S.hi);
      ctx.globalAlpha = state.part && p !== state.part ? 0.35 : 1;
      ctx.fillStyle = out ? '#fff' : state.step >= 5 && p ? PART[p - 1] : state.step >= 3 && S.med.at.length === 1 && S.med.at[0] === place ? INK : state.step >= 4 && !p ? INK : '#94a3b8';
      ctx.strokeStyle = out ? FENCE : 'rgba(30,41,59,.75)'; ctx.lineWidth = out ? 2.4 : 1;
      ctx.beginPath(); ctx.arc(x, y, g.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.globalAlpha = 1;
      if (i === state.pick) { ctx.strokeStyle = PICK; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, g.r + 3.2, 0, Math.PI * 2); ctx.stroke(); }
    });
    // before there is a box: where the median and the quartiles lie
    if (state.step === 3 || state.step === 4) {
      const list = state.step === 3 ? [['Median', S.med]] : [['Q1', S.q1], ['Median', S.med], ['Q3', S.q3]];
      for (const [, q] of list) { ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(X(q.value), g.axis + 24); ctx.lineTo(X(q.value), g.over + 6); ctx.stroke(); }
      apart(ctx, list.map(([n, q]) => ({ text: `${n} = ${plain(q.value)}`, x: X(q.value) })), g.over + 19);
    }
    if (state.step < 3 && !state.kept) put(ctx, T('The box plot will grow here, step by step.', 'Diagram kotak garis akan muncul di sini, langkah demi langkah.'), g.w / 2, g.box + g.boxH / 2 + 4, { size: g.phone ? 11 : 13, color: SOFT });
    if (state.step >= 5) {
      boxPlot(ctx, g, S, g.box, g.boxH, true);
      const y = g.box + g.boxH;
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
      const top = [{ text: plain(S.min), x: X(S.min) }, { text: `Median = ${plain(S.med.value)}`, x: X(S.med.value), bold: true }, { text: plain(S.max), x: X(S.max) }];
      if (state.step === 6) for (const v of S.whisker) if (v !== S.min && v !== S.max && v !== S.q1.value && v !== S.q3.value) top.push({ text: plain(v), x: X(v) }); // a whisker that ends before an outlier
      const low = [{ text: `Q1 = ${plain(S.q1.value)}`, x: X(S.q1.value), bold: true }, { text: `Q3 = ${plain(S.q3.value)}`, x: X(S.q3.value), bold: true }];
      const words = apart(ctx, top, g.names);
      for (const q of low) if (!words.some((t) => Math.abs(t.at - q.x) < t.w / 2)) { ctx.beginPath(); ctx.moveTo(q.x, y + 2); ctx.lineTo(q.x, g.names + 4); ctx.stroke(); } // not through a word
      apart(ctx, low, g.names + 15);
    }
    if (state.step === 5) S.parts.forEach((p, k) => {
      const a = X(p.from), b = X(p.to);
      if (state.part === k + 1) measure(ctx, a, b, g.over, full(p.length), INK);
      else if (b - a > 15 && !state.part) { ctx.fillStyle = PART[k]; ctx.beginPath(); ctx.arc((a + b) / 2, g.over, 7.5, 0, 7); ctx.fill(); put(ctx, String(k + 1), (a + b) / 2, g.over + 4, { size: 11, bold: true }); }
    });
    if (state.step === 6) {
      const labels = [];
      for (const [v, from] of [[S.lo, S.q1.value], [S.hi, S.q3.value]]) {
        if (state.set.positive && v < 0) { measure(ctx, 2, X(from), g.over, '', FENCE, true); continue; }
        ctx.strokeStyle = FENCE; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
        upright(X(v)); ctx.setLineDash([]);
        measure(ctx, Math.min(X(v), X(from)), Math.max(X(v), X(from)), g.over, `${num(state.k)} × IQR`, FENCE);
        labels.push({ text: `${T('fence', 'pagar')} ${plain(v)}`, x: X(v), color: FENCE, bold: true });
      }
      measure(ctx, X(S.q1.value), X(S.q3.value), g.over, 'IQR', INK);
      apart(ctx, labels, g.sceneH + 15);
    }
    if (state.kept) {
      const k = summary(state.kept.values, state.k);
      put(ctx, `${T('Kept', 'Disimpan')}: ${state.kept.name}`, 12, g.kept + 8, { size: 11.5, color: SOFT, align: 'left' });
      boxPlot(ctx, g, k, g.kept + 14, g.phone ? 16 : 18, false);
    }
  }

  /** An arrow with two heads and its length in words; the words only where they fit. */
  function measure(ctx, a, b, y, text, color, openEnd = false) {
    if (b - a < 3) return;
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(a, y + 7); ctx.lineTo(b, y + 7); ctx.stroke();
    const head = Math.min(5, (b - a) / 2.5);
    for (const [x, d] of openEnd ? [[b, -1]] : [[a, 1], [b, -1]]) { ctx.beginPath(); ctx.moveTo(x, y + 7); ctx.lineTo(x + d * head, y + 7 - head * 0.75); ctx.lineTo(x + d * head, y + 7 + head * 0.75); ctx.fill(); }
    if (!text) return;
    ctx.font = `700 11px ${FONT}`;
    if (ctx.measureText(text).width < b - a - 6 || color === INK) put(ctx, text, (a + b) / 2, y + 2, { size: 11, bold: true, color });
  }

  /** Words on one line at given places, moved aside where they would touch. */
  function apart(ctx, list, y) {
    const items = list.filter(Boolean).map((t) => { ctx.font = `${t.bold === false ? 500 : 700} 11.5px ${FONT}`; return { ...t, w: ctx.measureText(t.text).width + 8 }; }).sort((a, b) => a.x - b.x);
    for (const t of items) t.at = Math.min(cv.width - 4 - t.w / 2, Math.max(4 + t.w / 2, t.x));
    for (let n = 0; n < 30; n++) for (let i = 1; i < items.length; i++) {
      const a = items[i - 1], b = items[i], over = a.at + a.w / 2 - (b.at - b.w / 2);
      if (over <= 0) continue;
      const move = Math.min(over / 2, a.at - a.w / 2 - 4);
      a.at -= Math.max(0, move); b.at = Math.min(cv.width - 4 - b.w / 2, b.at + over - Math.max(0, move));
    }
    for (const t of items) put(ctx, t.text, t.at, y, { size: 11.5, bold: t.bold !== false, color: t.color ?? INK });
    return items;
  }

  function boxPlot(ctx, g, s, y, h, main) {
    const { X } = g, k = main ? open : 1, m = X(s.med.value), from = (v) => m + (X(v) - m) * k, mid = y + h / 2;
    const ends = state.step === 6 ? s.whisker : [s.min, s.max], a = from(s.q1.value), b = from(s.q3.value), ink = main ? LINE : '#94a3b8';
    const colors = main ? PART : ['#94a3b8', '#e2e8f0', '#e2e8f0', '#94a3b8'];
    [[from(ends[0]), a, 0], [b, from(ends[1]), 3]].forEach(([p, q, c]) => {
      ctx.strokeStyle = ink; ctx.lineWidth = main ? 6 : 1.6; ctx.beginPath(); ctx.moveTo(p, mid); ctx.lineTo(q, mid); ctx.stroke();
      if (main) { ctx.strokeStyle = colors[c]; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(p, mid); ctx.lineTo(q, mid); ctx.stroke(); }
      const tip = c ? q : p;
      ctx.strokeStyle = ink; ctx.lineWidth = main ? 2.2 : 1.6; ctx.beginPath(); ctx.moveTo(tip, y + h * 0.24); ctx.lineTo(tip, y + h * 0.76); ctx.stroke();
    });
    ctx.fillStyle = colors[1]; ctx.fillRect(a, y, m - a, h);
    ctx.fillStyle = colors[2]; ctx.fillRect(m, y, b - m, h);
    ctx.strokeStyle = ink; ctx.lineWidth = main ? 2 : 1.6; ctx.strokeRect(a, y, b - a, h);
    ctx.strokeStyle = main ? INK : '#64748b'; ctx.lineWidth = main ? 4 : 2.6; ctx.beginPath(); ctx.moveTo(m, y); ctx.lineTo(m, y + h); ctx.stroke();
    if (state.step === 6) for (const v of s.outliers) { ctx.strokeStyle = main ? FENCE : '#94a3b8'; ctx.fillStyle = '#fff'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(X(v), mid, main ? 5.5 : 4, 0, 7); ctx.fill(); ctx.stroke(); }
  }

  // ---- pointer ---------------------------------------------------------------------
  const nearest = (x, y, far) => { let best = null, d = far; for (const p of geo?.dots ?? []) { const q = Math.hypot(p.x - x, p.y - y); if (q < d) { d = q; best = p; } } return best; };
  let grip = 0;
  const drag = dragHandle(cv.canvas, {
    sideways: true, cursor: 'default', hoverCursor: 'grab',
    hitTest: (x, y) => nearest(x, y, 14)?.i ?? null,
    onStart: (i, x) => { frozen = [geo.lo, geo.hi]; grip = geo.X(state.values[i]) - x; state.pick = i; state.part = 0; refresh(); },
    onDrag: (i, x) => setValue(i, Math.min(geo.hi, Math.max(geo.lo, geo.V(x + grip)))),
    onEnd: () => { frozen = null; dirty = true; },
    handles: () => { const p = geo?.dots.find((d) => d.i === state.pick); return p ? [{ id: p.i, x: p.x, y: p.y, label: T('Value of the chosen pupil', 'Nilai siswa yang dipilih') }] : []; },
    keyStep: 8,
  });
  const click = (e) => { // a tap on a pupil chooses that pupil
    const p = cv.at(e);
    if (!geo || p.y > geo.sceneH || p.y < 20) return;
    const at = Math.floor((p.x - geo.x0) / geo.slot);
    if (at < 0 || at >= order.length) return;
    state.pick = state.pick === order[at] ? -1 : order[at];
    state.part = 0;
    refresh();
  };
  cv.canvas.addEventListener('click', click);

  hint();
  refresh(true);
  let shown = '', was = state.step;
  const animator = loop((dt) => {
    order.forEach((i, at) => { // walk to the new place in the row
      const d = at - seen[i];
      if (!d) return;
      const go = still ? Math.abs(d) : Math.max(4, Math.abs(d) * 3.2) * dt;
      seen[i] = Math.abs(d) <= go ? at : seen[i] + Math.sign(d) * go;
      dirty = true;
    });
    if (was < 5 && state.step >= 5) open = still ? 1 : 0;
    was = state.step;
    if (open < 1) { open = Math.min(1, open + dt * 1.8); dirty = true; }
    if (dirty || String(cv.resizes) !== shown) { shown = String(cv.resizes); dirty = false; draw(); }
  });
  animator.start();
  return () => { gone = true; beside.removeEventListener('change', seat); cv.canvas.removeEventListener('click', click); animator.stop(); drag.destroy(); cv.destroy(); };
}
