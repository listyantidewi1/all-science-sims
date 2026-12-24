import { createCanvas } from '../../../lib/canvas.js';
import { toggle, button, select, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { gallery, sheetOf, mm, LINE, BAR, DISC, GAP, ROW, GREY } from './figures.js';
import { drawRuler, drawStrip, keep, startOf, settle, joined, overTool } from './tools.js';
import { FIGURES, figureOf } from './texts.js';

// Nothing on this page moves or flashes by itself: the picture is drawn again only after the student has changed something.
const T = (en, id) => (getLocale() === 'id' ? id : en);
const VIEWS = [
  ['look', { en: 'Look and measure', id: 'Lihat dan ukur' }],
  ['set', { en: 'Set it yourself', id: 'Atur sendiri' }],
];
const STEPS = 240; // of the slider

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  const says = document.createElement('div');
  says.setAttribute('aria-live', 'polite');
  says.style.cssText = 'padding:var(--space-3) var(--space-4) 0;font-size:var(--type-sm);line-height:1.5';
  const more = document.createElement('details');
  more.className = 'fold';
  more.style.cssText = 'padding:var(--space-2) var(--space-4) var(--space-3);font-size:var(--type-sm);line-height:1.5';
  main.append(canvasWrap, says, more);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? 1 : 5 / 3) });
  cv.canvas.setAttribute('role', 'img');
  const state = { view: 'look', which: 'mullerLyer', extras: true, tool: false, places: {}, trial: null };
  const figure = () => figureOf(state.which);
  const pics = gallery(ask);

  // ---- One try: the student sets a part of the figure by eye. It starts too large or too small, by chance, and the
  // slider covers another range each time, so that its place gives nothing away.
  function newTrial() {
    const half = figure().half, lo = 1 - half * (1 + 0.3 * (2 * Math.random() - 1)), hi = lo + 2 * half;
    const start = 1 + (Math.random() < 0.5 ? -1 : 1) * half * (0.35 + 0.3 * Math.random());
    const at = Math.round(((start - lo) / (hi - lo)) * STEPS);
    const room = cv.width < 600 ? 5 : 16;
    state.trial = { lo, hi, at, moved: false, told: false, shift: (Math.random() < 0.5 ? -1 : 1) * room * (0.4 + 0.6 * Math.random()) };
    range.value = at;
    range.disabled = false;
    check.el.disabled = false;
  }
  const value = () => { const { lo, hi, at } = state.trial; return lo + ((hi - lo) * at) / STEPS; };
  const error = () => Math.round((value() - 1) * 100);

  // ---- Texts under the picture
  let told = '';
  function tell() {
    const f = figure(), parts = state.view === 'look' ? tellLook(f) : tellSet(f), key = JSON.stringify(parts);
    if (key !== told) {
      told = key;
      says.textContent = '';
      for (const [head, text] of parts) {
        const p = document.createElement('p');
        p.style.margin = '0 0 6px';
        if (head) { const b = document.createElement('strong'); b.textContent = head; p.append(b, ' '); }
        p.append(text);
        says.appendChild(p);
      }
    }
    const summary = T('Open this when you have measured: what is known, and what is not', 'Buka setelah kamu mengukur: apa yang sudah diketahui dan apa yang belum');
    if (more.dataset.of !== state.which) {
      more.dataset.of = state.which;
      more.open = false;
      more.textContent = '';
      const head = document.createElement('summary');
      head.textContent = summary;
      more.append(head);
      for (const [name, text] of [[T('Measured.', 'Hasil ukur.'), f.truth], [T('Known.', 'Sudah diketahui.'), f.known], [T('Not settled yet.', 'Belum pasti.'), f.open]]) {
        const p = document.createElement('p'), b = document.createElement('strong');
        p.style.margin = '6px 0 0';
        b.textContent = name;
        p.append(b, ' ', tr(text));
        more.append(p);
      }
    }
    more.hidden = state.view === 'set' && !state.trial.told;
    describe(parts);
    ask();
  }
  const HOW = {
    mullerLyer: { en: 'Put its 0 at the left end of a horizontal line and read the number at the right end.', id: 'Letakkan angka 0 di ujung kiri sebuah garis mendatar, lalu baca angka di ujung kanannya.' },
    ponzo: { en: 'Put its 0 at the left end of a bar and read the number at the right end.', id: 'Letakkan angka 0 di ujung kiri sebuah batang, lalu baca angka di ujung kanannya.' },
    cafeWall: { en: 'Lay its upper edge along a grey line. Does the line stay at the edge from end to end?', id: 'Tempelkan tepi atasnya pada sebuah garis abu-abu. Apakah garis itu tetap berada di tepi penggaris dari ujung ke ujung?' },
    ebbinghaus: { en: 'Lay its upper edge across the middle of an orange disc, with the 0 at the left edge of the disc.', id: 'Letakkan tepi atasnya melintang di tengah lingkaran jingga, dengan angka 0 di tepi kiri lingkaran.' },
    hering: { en: 'Lay its upper edge along one of the dark lines.', id: 'Tempelkan tepi atasnya pada salah satu garis gelap.' },
    checker: { en: 'It is cut from one sheet and has the same grey all over. Lay it over A, over B, and over both at once.', id: 'Kertas ini dipotong dari satu lembar, jadi abu-abunya sama di semua bagian. Letakkan di atas A, di atas B, dan di atas keduanya sekaligus.' },
  };
  function tellLook(f) {
    const parts = [['', state.extras ? tr(f.ask) : T('Now only the parts you compare are left. How do they look to you now?', 'Sekarang hanya bagian yang dibandingkan yang tersisa. Bagaimana tampaknya bagimu sekarang?')]];
    if (state.tool) {
      const strip = state.which === 'checker';
      parts.push([strip ? T('Drag the grey strip of paper.', 'Geser potongan kertas abu-abu.') : T('Drag the ruler.', 'Geser penggaris.'), tr(HOW[state.which])]);
      if (strip && isJoined()) parts.push(['', T('The strip lies on both tiles now. Look for its ends.', 'Kertas itu sekarang berada di kedua petak. Carilah ujung-ujungnya.')]);
    }
    return parts;
  }
  function tellSet(f) {
    if (!state.trial.told) {
      return [[tr((!state.extras && f.plain) || f.task), T('Use the slider and trust your eyes only. Then press "Record measurement" or "Check".', 'Pakai penggeser dan percayai matamu saja. Lalu tekan "Catat pengukuran" atau "Periksa".')]];
    }
    const v = value(), e = error(), most = Math.abs(e), one = (x) => Number(x.toFixed(1));
    const by = (few, many) => (e === 0 ? T('That is right to within half a percent.', 'Tepat, selisihnya kurang dari setengah persen.') : T(`That is ${most}% ${e < 0 ? few.en : many.en}.`, `Jadi, ${e < 0 ? few.id : many.id} ${most}%.`));
    const short = { en: 'too short', id: 'terlalu pendek' }, long = { en: 'too long', id: 'terlalu panjang' };
    const lines = {
      mullerLyer: () => [T(`Your line is ${mm(one(LINE * v))} long, the upper one ${mm(LINE)}.`, `Garismu ${mm(one(LINE * v))}, garis atas ${mm(LINE)}.`), by(short, long)],
      ponzo: () => [T(`Your bar is ${mm(one(BAR * v))} long, the lower one ${mm(BAR)}.`, `Batangmu ${mm(one(BAR * v))}, batang bawah ${mm(BAR)}.`), by(short, long)],
      ebbinghaus: () => [T(`Your disc is ${mm(one(DISC * v))} across, the other one ${mm(DISC)}.`, `Garis tengah lingkaranmu ${mm(one(DISC * v))}, yang satunya ${mm(DISC)}.`), by({ en: 'too small', id: 'terlalu kecil' }, { en: 'too large', id: 'terlalu besar' })],
      hering: () => [T(`The gap between your lines is ${mm(one(GAP * v))} in the middle and ${mm(GAP)} at the ends.`, `Jarak kedua garismu ${mm(one(GAP * v))} di tengah dan ${mm(GAP)} di ujung.`), by({ en: 'too narrow in the middle', id: 'di tengah terlalu rapat' }, { en: 'too wide in the middle', id: 'di tengah terlalu lebar' })],
      cafeWall: () => { const d = ((v - 1) * ROW) / 2; return [T(`Your top row is ${mm(one(ROW - d))} high on the left and ${mm(one(ROW + d))} on the right.`, `Tinggi baris atasmu ${mm(one(ROW - d))} di kiri dan ${mm(one(ROW + d))} di kanan.`), e === 0 ? by() : T(`The difference is ${most}% of the height of a row. In the table: ${e > 0 ? '+, higher on the right' : '−, lower on the right'}.`, `Selisihnya ${most}% dari tinggi satu baris. Di tabel: ${e > 0 ? '+, lebih tinggi di kanan' : '−, lebih rendah di kanan'}.`)]; },
      checker: () => [T(`Your tile B has the grey ${Math.round(GREY * v)}, tile A has ${GREY} (0 is black, 255 is white).`, `Abu-abu petak B buatanmu ${Math.round(GREY * v)}, petak A ${GREY} (0 hitam, 255 putih).`), by({ en: 'too dark', id: 'terlalu gelap' }, { en: 'too light', id: 'terlalu terang' })],
    };
    return [lines[state.which](), ['', T('Press "Next try" for a new start.', 'Tekan "Coba lagi" untuk memulai lagi.')]];
  }
  function describe(parts) {
    const f = figure(), what = state.extras ? T('with everything around it', 'dengan gambar tambahannya') : T('without the extras', 'tanpa gambar tambahan');
    const label = T(`The figure "${tr(f.name)}", ${what}. `, `Gambar "${tr(f.name)}", ${what}. `) + parts.map((p) => p.join(' ')).join(' ');
    cv.canvas.setAttribute('aria-label', label);
  }

  // ---- Controls
  const tabs = document.createElement('div');
  tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
  tabs.setAttribute('role', 'group');
  tabs.setAttribute('aria-label', T('What you want to do', 'Yang ingin kamu lakukan'));
  const tabButtons = VIEWS.map(([id, label]) => {
    const b = button({ label, onClick: () => show(id) });
    b.el.style.padding = '8px 11px';
    tabs.appendChild(b.el);
    return [id, b.el];
  });
  registerParam('view', { get: () => state.view, set: (v) => { if (VIEWS.some(([id]) => id === v)) show(v); }, initial: 'look' });

  const which = select({
    key: 'illusion', label: { en: 'Figure', id: 'Gambar' }, value: state.which,
    options: FIGURES.map((f) => ({ value: f.id, label: f.name })),
    onChange: (id) => { state.which = id; newTrial(); refresh(); },
  });
  const extrasT = toggle({ key: 'extras', label: { en: 'Show the extras around it', id: 'Tampilkan gambar tambahan' }, value: true, onChange: (on) => { state.extras = on; newTrial(); refresh(); } });
  const toolT = toggle({ key: 'show-ruler-proof-overlay', label: { en: 'Ruler', id: 'Penggaris' }, value: false, onChange: (on) => { state.tool = on; refresh(); } });

  const setter = document.createElement('div');
  setter.style.cssText = 'display:grid;gap:2px';
  const range = document.createElement('input');
  Object.assign(range, { type: 'range', min: 0, max: STEPS, step: 1 });
  range.style.cssText = 'width:100%;height:32px;margin:0;accent-color:var(--color-accent)';
  range.addEventListener('input', () => { state.trial.at = Number(range.value); state.trial.moved = true; tell(); });
  const ends = document.createElement('div');
  ends.style.cssText = 'display:flex;justify-content:space-between;gap:12px;font-size:var(--type-xs);color:var(--color-muted)';
  const left = document.createElement('span'), right = document.createElement('span');
  right.style.textAlign = 'right';
  ends.append(left, right);
  setter.append(range, ends);

  const check = button({ label: { en: 'Check', id: 'Periksa' }, onClick: () => { reveal(); } });
  const next = button({ label: { en: 'Next try', id: 'Coba lagi' }, onClick: () => { newTrial(); tell(); range.focus({ preventScroll: true }); } });
  const buttons = row(check, next);

  function reveal() {
    state.trial.told = true;
    range.disabled = true;
    check.el.disabled = true;
    tell();
  }

  const lab = labPanel({
    title: { en: 'How far off are your eyes?', id: 'Seberapa jauh matamu meleset?' },
    filename: 'optical-illusions.csv',
    predict: {
      en: 'You will make one line as long as another, by eye only. First three times with plain lines, then three times with small blue fins at their ends. By how many percent will you be off each time? Will the fins change your result, and in which direction?',
      id: 'Kamu akan membuat sebuah garis sama panjang dengan garis lain, hanya dengan melihat. Mula-mula tiga kali dengan garis polos, lalu tiga kali dengan sirip biru kecil di ujungnya. Berapa persen kamu akan meleset setiap kali? Apakah sirip mengubah hasilmu, dan ke arah mana?',
    },
    procedure: [
      { en: 'Press "Set it yourself" and choose Müller-Lyer. Switch the extras off: the fins disappear.', id: 'Tekan "Atur sendiri" dan pilih Müller-Lyer. Matikan gambar tambahan: siripnya hilang.' },
      { en: 'Set the lower line by eye. Record, read your result, and press "Next try". Do this three times.', id: 'Atur garis bawah hanya dengan melihat. Catat, baca hasilmu, lalu tekan "Coba lagi". Lakukan tiga kali.' },
      { en: 'Switch the extras on: the fins are back. Record three more tries.', id: 'Nyalakan gambar tambahan: siripnya kembali. Catat tiga percobaan lagi.' },
      { en: 'Choose another figure and record three tries with the extras.', id: 'Pilih gambar lain dan catat tiga percobaan dengan gambar tambahan.' },
    ],
    columns: [
      { key: 'fig', label: { en: 'Figure', id: 'Gambar' }, format: (id) => tr(figureOf(id)?.short) ?? id },
      { key: 'extras', label: { en: 'Extras', id: 'Tambahan' }, format: (on) => (on ? T('with', 'ada') : T('without', 'tanpa')) },
      { key: 'err', label: { en: 'Error %', id: 'Meleset %' }, format: (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}` },
    ],
    graph: false,
    sheetRows: 9,
    conclude: {
      en: 'Work out the average error without fins and with fins. (+ means too large, − means too small.) Were you only a little inexact, or did the fins push you in one direction? Use your numbers.',
      id: 'Hitung rata-rata kesalahan tanpa sirip dan dengan sirip. (+ berarti terlalu besar, − berarti terlalu kecil.) Apakah kamu hanya kurang teliti, atau sirip itu mendorongmu ke satu arah? Pakai angka-angkamu.',
    },
    source: () => {
      const t = state.trial;
      if (state.view !== 'set') throw new Error(T('Press "Set it yourself" first.', 'Tekan "Atur sendiri" dulu.'));
      if (t.saved) throw new Error(T('This try is in the table. Press "Next try".', 'Sudah tercatat. Tekan "Coba lagi".'));
      if (!t.moved) throw new Error(t.told ? T('You have seen the answer. Press "Next try".', 'Jawabannya sudah terlihat. Tekan "Coba lagi".') : T('Move the slider first.', 'Geser dulu penggesernya.'));
      t.saved = true;
      reveal();
      return { fig: state.which, extras: state.extras ? 1 : 0, err: error() };
    },
  });

  const credit = document.createElement('p');
  credit.style.cssText = 'margin:0;font-size:var(--type-xs);color:var(--color-muted);line-height:1.5';
  credit.textContent = T('Millimetres are measured on the drawing. On your screen it may be larger or smaller, and the ruler grows and shrinks with it. The railway and the board are computer pictures made for this page. Nothing here flashes. If stripes or rays feel unpleasant to you, choose another figure.',
    'Milimeter diukur pada gambar. Di layarmu gambarnya bisa lebih besar atau lebih kecil, dan penggarisnya ikut membesar atau mengecil. Rel dan papan catur adalah gambar komputer yang dibuat untuk halaman ini. Tidak ada yang berkedip di sini. Jika pola garis terasa tidak nyaman bagimu, pilih gambar lain.');

  const switches = row(extrasT, toolT);
  const chief = document.createElement('div');
  chief.append(tabs, which.el, setter, buttons, switches);
  ctrlPanel.append(credit, lab.el);
  const wideScreen = window.matchMedia('(min-width: 1024px)');
  function arrange() { // on a phone or tablet, what changes the picture stands right under it
    const beside = wideScreen.matches && !document.body.classList.contains('is-embed');
    chief.style.cssText = `display:grid;gap:var(--space-3)${beside ? '' : ';padding:var(--space-3) var(--space-4) 0'}`;
    if (beside) ctrlPanel.prepend(chief); else canvasWrap.after(chief);
  }

  function refresh() {
    const set = state.view === 'set', f = figure();
    setter.style.display = set ? 'grid' : 'none';
    buttons.style.display = set ? '' : 'none';
    toolT.el.style.display = set ? 'none' : '';
    toolT.el.querySelector('span').textContent = state.which === 'checker' ? T('Strip of paper', 'Potongan kertas') : T('Ruler', 'Penggaris');
    left.textContent = tr(f.ends[0]);
    right.textContent = tr(f.ends[1]);
    range.setAttribute('aria-label', `${tr((!state.extras && f.plain) || f.task)} ${T('Left:', 'Kiri:')} ${tr(f.ends[0])}, ${T('right:', 'kanan:')} ${tr(f.ends[1])}`);
    tell();
  }
  function show(view) {
    if (view === 'set' && state.view !== 'set') newTrial();
    state.view = view;
    for (const [id, el] of tabButtons) { el.setAttribute('aria-pressed', String(id === view)); el.classList.toggle('btn--primary', id === view); }
    refresh();
  }

  // ---- The ruler and the strip
  const sheet = () => sheetOf(cv.width, cv.height);
  function toolAt(s) {
    const key = `${state.which} ${s.small}`;
    state.places[key] ??= startOf(state.which, s);
    return state.places[key];
  }
  const isJoined = () => { const s = sheet(); return joined(toolAt(s), pics.spots(s)); };
  const inUse = () => state.view === 'look' && state.tool;
  let grab = [0, 0];
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) { const s = sheet(); return inUse() && overTool(state.which, s, [x / s.k, y / s.k], toolAt(s), pics.spots(s)) ? 'tool' : null; },
    onStart(id, x, y) { const s = sheet(), at = toolAt(s); grab = [at[0] - x / s.k, at[1] - y / s.k]; },
    onDrag(id, x, y) {
      const s = sheet();
      let at = keep(state.which, s, [x / s.k + grab[0], y / s.k + grab[1]]);
      if (state.which === 'checker' && !keyed) at = settle(at, pics.spots(s));
      state.places[`${state.which} ${s.small}`] = at;
      tell();
    },
    handles() {
      if (!inUse()) return [];
      const s = sheet(), [x, y] = toolAt(s), strip = state.which === 'checker';
      return [{ id: 'tool', x: Math.min(s.w - 8, Math.max(8, strip ? x : x + 50)) * s.k, y: (strip ? y : y + 7) * s.k, label: strip ? T('Strip of paper; move it with the arrow keys, faster with Shift', 'Potongan kertas; geser dengan tombol panah, lebih cepat dengan Shift') : T('Ruler; move it with the arrow keys, faster with Shift', 'Penggaris; geser dengan tombol panah, lebih cepat dengan Shift') }];
    },
    keyStep: 1,
  });
  // With the arrow keys the strip must be able to leave the place it slips into.
  let keyed = false;
  const down = (e) => { keyed = /^Arrow/.test(e.key); }, up = () => { keyed = false; };
  canvasWrap.addEventListener('keydown', down, true);
  canvasWrap.addEventListener('keyup', up, true);

  // ---- The picture: drawn once after every change
  let waiting = 0;
  function ask() { if (!waiting) waiting = requestAnimationFrame(draw); }
  function draw() {
    waiting = 0;
    const { ctx, width: W, height: H } = cv;
    if (W < 10) return;
    const s = sheet(), set = state.view === 'set';
    ctx.save();
    ctx.scale(s.k, s.k);
    pics.draw(ctx, s, state.which, { v: set ? value() : 1, extras: state.extras, told: set && state.trial.told, shift: set ? state.trial.shift : 0 });
    if (inUse()) {
      const p = pics.pen(ctx, s);
      if (state.which === 'checker') drawStrip(ctx, s, p, toolAt(s), pics.spots(s)); else drawRuler(ctx, s, p, toolAt(s));
    }
    ctx.restore();
  }
  const watcher = new ResizeObserver(ask);
  watcher.observe(canvasWrap);

  newTrial();
  arrange();
  wideScreen.addEventListener('change', arrange);
  show('look');
  return () => {
    cancelAnimationFrame(waiting);
    watcher.disconnect();
    wideScreen.removeEventListener('change', arrange);
    canvasWrap.removeEventListener('keydown', down, true);
    canvasWrap.removeEventListener('keyup', up, true);
    drag.destroy();
    cv.destroy();
  };
}
