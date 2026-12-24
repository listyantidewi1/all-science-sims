import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, toggle } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { raster } from '../../../lib/raster.js';
import { getLocale, num } from '../../../i18n/index.js';
import { TEACH, NEW, COUNTED, SETS, answer, nearest, rgb } from './model.js';
import { PLACES, SHEET } from './pictures.js';
// Rendered with Blender for this sim.
import sheetPic from './fruits.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#1f2937', SOFT = '#5b6474';
const NAMES = ['apple', 'mango'];
const nameOf = (k) => ({ apple: T('apple', 'apel'), mango: T('mango', 'mangga'), tomato: T('tomato', 'tomat'), cucumber: T('cucumber', 'timun') })[k];
const an = (k) => T(`${k === 'apple' ? 'an' : 'a'} ${k}`, nameOf(k));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const cm = (v) => `${num(v, 1)}\u00a0cm`;
const css = ([r, g, b]) => `rgb(${r},${g},${b})`;
// The part of the chart that is drawn: length in cm to the right, colour number upwards. A square is 1 cm wide and 1 step high.
const X0 = 4.5, X1 = 16.5, Y0 = -0.5, Y1 = 10.5;
const ZONE = { apple: [205, 226, 255], mango: [255, 233, 196] };
const FINE = 24; // cells of the map in one square
const GROW = 0.8, GROW_FAST = 0.42, HOLD = 0.3; // seconds: the circle around a new fruit

const STYLE = `
.tm-say{padding:var(--space-3) var(--space-4) 0;font-size:var(--type-sm);font-weight:600;line-height:1.45;min-height:calc(2 * 1.45em + var(--space-3));box-sizing:border-box}
@media (max-width:599px){.tm-say{min-height:calc(3 * 1.45em + var(--space-2));padding-top:var(--space-2)}}
.tm-facts{display:flex;flex-wrap:wrap;gap:2px var(--space-5);padding:var(--space-2) var(--space-4) 0;font-size:var(--type-sm);font-variant-numeric:tabular-nums}
.tm-note{padding:var(--space-2) var(--space-4) var(--space-3);font-size:var(--type-xs);color:var(--color-muted);line-height:1.5}
.tm-bench{display:grid;gap:10px;container-type:inline-size}
.tm-main .tm-bench{padding:var(--space-2) var(--space-4) var(--space-3)}
.tm-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.tm-tabs .btn,.tm-names .btn,.tm-tests .btn{justify-content:center;min-height:40px;padding:6px 8px}
.tm-tabs .btn[aria-pressed=true],.tm-sets .btn[aria-pressed=true],.tm-names .btn[aria-pressed=true]{background:color-mix(in srgb,var(--accent,var(--color-accent)) 16%,var(--color-surface));border-color:var(--accent,var(--color-accent));box-shadow:inset 0 0 0 1px var(--accent,var(--color-accent));font-weight:700}
.tm-tray{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.tm-tile{position:relative;display:grid;grid-template-rows:var(--tall,36px) 15px;justify-items:center;padding:2px 2px 3px;margin:0;min-width:0;border:1px solid #d6cfc0;border-radius:8px;background:#f7f3ea;color:#1f2937;font:600 11px/15px var(--font-sans);cursor:pointer;overflow:hidden}
.tm-tile:hover{background:#fffdf7}
.tm-tile[aria-pressed=true]{border-color:#1d4ed8;box-shadow:0 0 0 2px #1d4ed8}
.tm-tile:focus-visible{outline:3px solid #60a5fa;outline-offset:1px}
.tm-pic{align-self:end;background-repeat:no-repeat}
.tm-cap{white-space:nowrap;display:flex;align-items:center;gap:3px}
.tm-cap svg,.tm-names svg{width:15px;height:15px;flex:none}
.tm-mark{position:absolute;top:2px;right:2px;width:16px;height:16px;border-radius:50%;background:#fff;border:1.5px solid;font:800 10.5px/13px var(--font-sans);text-align:center;box-sizing:border-box}
.tm-good{color:#166534}.tm-bad{color:#b91c1c}
.tm-names{display:grid;grid-template-columns:1fr 1fr auto;gap:6px}
.tm-tests{display:grid;gap:6px}
.tm-sets{display:grid;grid-template-columns:auto repeat(4,minmax(0,1fr));gap:6px;align-items:center;font-size:var(--type-sm)}
.tm-sets .btn{justify-content:center;min-height:38px;padding:4px}
.tm-bench .btn[disabled]{opacity:.45;cursor:default}
.tm-bench [hidden]{display:none}
@container (min-width:320px){.tm-tests{grid-template-columns:1fr 1fr}.tm-tests .btn{padding:6px 4px}}
@container (min-width:500px){.tm-tray{grid-template-columns:repeat(8,minmax(0,1fr))}.tm-tray--new{grid-template-columns:repeat(6,minmax(0,1fr))}}
`;
const ICON = {
  apple: '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 6V2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="11" cy="13" r="7" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  mango: '<svg viewBox="0 0 22 22" aria-hidden="true"><ellipse cx="11" cy="11" rx="9.5" ry="5.4" transform="rotate(-28 11 11)" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
};
const make = (tag, className, parent) => { const e = document.createElement(tag); if (className) e.className = className; parent?.appendChild(e); return e; };

export function mount(rootEl) {
  const main = make('div', 'tm-main', rootEl), ctrlPanel = make('div', 'sim-controls', rootEl);
  make('style', '', main).textContent = STYLE;
  const canvasWrap = make('div', '', main);
  const say = make('div', 'tm-say', main);
  say.setAttribute('aria-live', 'polite');
  const facts = make('div', 'tm-facts', main), note = make('div', 'tm-note', main);
  const bench = make('div', 'tm-bench');

  const state = {
    mode: 'teach',
    names: new Array(TEACH.length).fill(null), // the name that the student gave each fruit on the tray
    picked: 0,                                 // the fruit from the tray that is being measured
    set: '',                                   // the ready-made set, as long as nobody changed it
    answers: new Array(NEW.length).fill(null), // what the machine answered for each new fruit
    probe: null,                               // { i, t }: the new fruit on the chart, with a circle that grows until t = 1
    run: null,                                 // { wait } while all new fruits are tested one after the other
    regions: false,
  };
  let dirty = true, zones = null, view = null;
  const cells = raster();
  const examples = () => TEACH.filter((f) => state.names[f.i]).map((f) => ({ cm: f.cm, colour: f.colour, i: f.i, name: state.names[f.i] }));
  const count = (name) => state.names.filter((n) => (name ? n === name : n)).length;
  const right = (i) => state.answers[i]?.name === NEW[i].kind;
  const tested = () => state.answers.slice(0, COUNTED).filter(Boolean).length;
  const score = () => state.answers.slice(0, COUNTED).filter((a, i) => a && right(i)).length;
  const shown = () => (state.mode === 'teach' ? (state.picked == null ? null : TEACH[state.picked]) : state.probe ? NEW[state.probe.i] : null);

  const cv = createCanvas(canvasWrap, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  let pics = null;
  const img = new Image();
  img.onload = () => { pics = img; dirty = true; dressTiles(); };
  img.src = sheetPic; // until it is there, and if it fails, plain round shapes in the right colour are drawn

  // ---- The rules of the page
  /** Every change of the examples makes the old answers worthless. */
  function forget() {
    state.answers.fill(null);
    state.probe = state.run = null;
    zones = null;
    dirty = true;
  }
  const kinds = (n) => T(`${n} ${n === 1 ? 'example' : 'examples'}`, `${n} contoh`);
  const none = () => T('The machine has no examples yet, so it cannot answer. Teach it first: press 1 Teach.', 'Mesin belum punya contoh, jadi belum bisa menjawab. Ajari dulu: tekan 1 Ajari.');
  function pick(i) {
    state.picked = i;
    const f = TEACH[i], name = state.names[i];
    tell(name
      ? T(`This fruit is an example with the name ${name}. You can change the name or take it out.`, `Buah ini sudah menjadi contoh dengan nama ${nameOf(name)}. Kamu bisa mengganti namanya atau mengeluarkannya.`)
      : T(`This fruit is ${cm(f.cm)} long and has colour number\u00a0${f.colour}. Which name do you give it?`, `Panjang buah ini ${cm(f.cm)} dan nomor warnanya\u00a0${f.colour}. Nama apa yang kamu berikan?`));
  }
  function give(name) {
    if (state.picked == null) return;
    const f = TEACH[state.picked], was = state.names[f.i];
    if (was === name) return;
    state.names[f.i] = name;
    state.set = '';
    forget();
    const n = count();
    const has = n ? T(`The machine now has ${kinds(n)}.`, `Sekarang mesin punya ${kinds(n)}.`) : T('The machine has no examples now.', 'Sekarang mesin tidak punya contoh.');
    if (!name) {
      if (document.activeElement === outBtn) old.tiles[f.i].el.focus(); // the button is switched off now
      tell(`${T('Taken out.', 'Sudah dikeluarkan.')} ${has}`);
    } else if (name === f.kind) tell(`${T(`Stored: ${cm(f.cm)}, colour number\u00a0${f.colour}, name ${name}.`, `Tersimpan: ${cm(f.cm)}, nomor warna\u00a0${f.colour}, nama ${nameOf(name)}.`)} ${has}`);
    else tell(`${T(`You gave ${an(f.kind)} the name ${name}. The machine stores what you say. It cannot check it.`, `Kamu memberi nama ${nameOf(name)} pada ${nameOf(f.kind)}. Mesin menyimpan apa pun yang kamu berikan. Mesin tidak bisa memeriksanya.`)} ${has}`);
  }
  function load(key) {
    state.names.fill(null);
    for (const i of SETS[key]) state.names[i] = TEACH[i].kind;
    state.set = key;
    state.picked = null;
    forget();
    const n = SETS[key].length;
    tell(state.mode === 'teach'
      ? T(`Set ${key}: ${n} examples with their names. Look at them on the chart. Then press 2 Test.`, `Set ${key}: ${n} contoh beserta namanya. Amati di diagram. Lalu tekan 2 Uji.`)
      : T(`The machine has set ${key}: ${n} examples. Now test the new fruits.`, `Mesin punya set ${key}: ${n} contoh. Sekarang uji buah barunya.`));
  }
  function restart() {
    state.names.fill(null);
    state.set = '';
    forget();
    state.mode = 'teach';
    state.regions = regions.value = false;
    pick(0);
  }
  function open(mode) {
    if (state.run) finish();
    state.mode = mode;
    state.probe = null;
    if (mode === 'teach') { if (state.picked == null) tell(T('Tap a fruit on the tray to measure it. Then give it a name.', 'Ketuk buah di baki untuk mengukurnya. Lalu beri nama.')); else pick(state.picked); return; }
    if (!count()) tell(none());
    else if (tested() === COUNTED) summary();
    else tell(T('These fruits are new: none of them is an example. Tap one, or test all 10.', 'Buah-buah ini baru: tidak ada yang menjadi contoh. Ketuk salah satu, atau uji semuanya.'));
  }
  function test(i) {
    state.run = null;
    if (!count()) { state.probe = null; tell(none()); return; }
    state.probe = { i, t: still ? 1 : 0 };
    if (still) reveal(); else tell(T(`${thing(i)}. Which example is the nearest?`, `${thing(i)}. Contoh mana yang terdekat?`));
  }
  const thing = (i) => (i < COUNTED ? T(`New fruit ${i + 1}`, `Buah baru ${i + 1}`) : cap(nameOf(NEW[i].kind)));
  function reveal() {
    const { i } = state.probe, a = answer(examples(), NEW[i]);
    state.answers[i] = a;
    if (state.run) { dirty = true; paint(); return; }
    const same = nearest(examples(), NEW[i]), [p, q] = same.map((e) => e.name), it = T(a.name, nameOf(a.name));
    if (i >= COUNTED) {
      tell(T(`This is ${an(NEW[i].kind)}. The nearest example has the name ${it}, so the machine answers: ${it}. No example has the right name.`,
        `Ini ${nameOf(NEW[i].kind)}. Contoh terdekat bernama ${it}, jadi jawaban mesin: ${it}. Tidak ada contoh dengan nama yang benar.`));
      return;
    }
    let where = T(`The nearest example has the name ${it} (${cm(a.example.cm)}, colour number\u00a0${a.example.colour}), so the machine answers: ${it}.`,
      `Contoh terdekat bernama ${it} (${cm(a.example.cm)}, nomor warna\u00a0${a.example.colour}), jadi jawaban mesin: ${it}.`);
    if (same.length > 1) {
      where = p === q
        ? T(`Two examples are equally near. Both have the name ${it}, so the machine answers: ${it}.`, `Dua contoh sama dekatnya. Keduanya bernama ${it}, jadi jawaban mesin: ${it}.`)
        : T(`Two examples are equally near: ${p} and ${q}. This machine takes the first one on the tray: ${it}.`, `Dua contoh sama dekatnya: ${nameOf(p)} dan ${nameOf(q)}. Mesin ini mengambil yang pertama di baki: ${it}.`);
    }
    tell(`${T(`New fruit ${i + 1} is ${an(NEW[i].kind)}.`, `Buah baru ${i + 1} adalah ${nameOf(NEW[i].kind)}.`)} ${where} ${right(i) ? T('Right.', 'Benar.') : T('Wrong.', 'Salah.')}`);
  }
  function testAll() {
    if (state.run) { finish(); summary(); return; }
    if (!count()) { tell(none()); return; }
    state.answers.fill(null, 0, COUNTED);
    if (still) { finish(); summary(); return; }
    state.run = { wait: 0 };
    state.probe = { i: 0, t: 0 };
    tell(T('The machine is looking for the nearest example of each new fruit.', 'Mesin sedang mencari contoh terdekat untuk setiap buah baru.'));
  }
  function finish() {
    const ex = examples();
    for (let i = 0; i < COUNTED; i++) state.answers[i] = answer(ex, NEW[i]);
    state.run = state.probe = null;
  }
  function summary() {
    const r = score();
    tell(`${r < COUNTED ? T(`The machine gave ${r} of the 10 new fruits the right name.`, `Mesin memberi nama yang benar pada ${r} dari 10 buah baru.`) : T('The machine gave all 10 new fruits the right name.', 'Mesin memberi nama yang benar pada semua buah baru, 10 dari 10.')} ${r < COUNTED ? T('Tap a fruit marked ✗ to see its nearest example.', 'Ketuk buah bertanda ✗ untuk melihat contoh terdekatnya.') : T('Tap a fruit to see its nearest example.', 'Ketuk sebuah buah untuk melihat contoh terdekatnya.')}`);
  }
  function testOwn() {
    if (state.run) finish();
    state.probe = null;
    const ex = examples();
    if (!ex.length) { tell(none()); return; }
    const r = ex.filter((e) => answer(ex, e).name === TEACH[e.i].kind).length;
    tell(T(`Test with the machine's own ${kinds(ex.length)}: ${r} of ${ex.length} right. The distance to the nearest example was 0 ${ex.length > 1 ? 'each time' : ''}`.trim() + '.',
      `Uji dengan ${kinds(ex.length)} milik mesin sendiri: ${r} dari ${ex.length} benar. Jarak ke contoh terdekat ${ex.length > 1 ? 'selalu ' : ''}0.`));
  }

  // ---- The bench: tray, names and tests. It stands beside the picture, on a phone directly under it.
  const tabs = make('div', 'tm-tabs', bench);
  const btn = (label, onClick, parent, primary) => { const b = button({ label, onClick, primary }).el; parent.appendChild(b); return b; };
  const tabT = btn({ en: '1 Teach', id: '1 Ajari' }, () => open('teach'), tabs), tabN = btn({ en: '2 Test', id: '2 Uji' }, () => open('test'), tabs);
  function tray(list, className, onPick) {
    const box = make('div', `tm-tray ${className}`, bench);
    box.setAttribute('role', 'toolbar'); // one stop for the Tab key; the arrow keys go from fruit to fruit
    const tiles = list.map((f, i) => {
      const el = make('button', 'tm-tile', box), pic = make('span', 'tm-pic', el), text = make('span', 'tm-cap', el);
      el.type = 'button';
      el.tabIndex = i ? -1 : 0;
      el.addEventListener('click', () => onPick(f.i));
      el.addEventListener('focus', () => tiles.forEach((t) => { t.el.tabIndex = t.el === el ? 0 : -1; }));
      el.addEventListener('keydown', (e) => {
        const cols = tiles.filter((t) => t.el.offsetTop === tiles[0].el.offsetTop).length;
        const to = { ArrowLeft: i - 1, ArrowRight: i + 1, ArrowUp: i - cols, ArrowDown: i + cols, Home: 0, End: tiles.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        tiles[to]?.el.focus();
      });
      return { el, pic, text, f };
    });
    return { box, tiles };
  }
  const sets = make('div', 'tm-sets', bench);
  make('span', '', sets).textContent = T('Ready-made set', 'Set siap pakai');
  const setBtn = Object.fromEntries(Object.keys(SETS).map((k) => { const b = btn(k, () => load(k), sets); b.setAttribute('aria-label', `Set ${k}`); return [k, b]; }));
  registerParam('set', { get: () => state.set, set: (v) => { if (Object.hasOwn(SETS, v)) load(v); }, initial: '' });
  const names = make('div', 'tm-names', bench);
  const nameBtn = Object.fromEntries(NAMES.map((k) => { const b = btn(cap(nameOf(k)), () => give(k), names); b.insertAdjacentHTML('afterbegin', ICON[k]); return [k, b]; }));
  const outBtn = btn({ en: 'Take out', id: 'Keluarkan' }, () => give(null), names);
  const tests = make('div', 'tm-tests', bench);
  const allBtn = btn('', testAll, tests, true), ownBtn = btn({ en: 'Test its own examples', id: 'Uji contohnya sendiri' }, testOwn, tests);
  // The trays come after the buttons, so that on a phone the buttons stand directly under the picture.
  const old = tray(TEACH, '', pick), fresh = tray(NEW, 'tm-tray--new', test);
  old.box.setAttribute('aria-label', T('Fruits to teach with. The arrow keys go from fruit to fruit.', 'Buah untuk mengajari mesin. Tombol panah berpindah dari buah ke buah.'));
  fresh.box.setAttribute('aria-label', T('New fruits for the test. The arrow keys go from fruit to fruit.', 'Buah baru untuk ujian. Tombol panah berpindah dari buah ke buah.'));
  const regions = toggle({ label: { en: 'Show the answer for every place on the chart', id: 'Tampilkan jawaban untuk setiap tempat di diagram' }, key: 'regions', value: false,
    onChange: (v) => { state.regions = v; dirty = true; if (v && !count()) tell(T('There is nothing to show yet: the machine has no examples.', 'Belum ada yang bisa ditampilkan: mesin belum punya contoh.')); } });
  bench.appendChild(regions.el);
  ctrlPanel.appendChild(btn({ en: 'Start again', id: 'Mulai lagi' }, restart, make('div', 'ctrl-row')).parentElement);
  // A tap on a sign in the chart does the same as a tap on its fruit in the tray.
  const under = (e) => {
    const p = cv.at(e), list = state.mode === 'teach' ? TEACH.filter((f) => state.names[f.i]) : NEW.filter((f) => state.answers[f.i]);
    let best = null, far = 20;
    for (const f of list) { const d = Math.hypot(px(f.cm) - p.x, py(f.colour) - p.y); if (d < far) { far = d; best = f; } }
    return best;
  };
  cv.canvas.addEventListener('click', (e) => { const f = view && !state.run && under(e); if (f) (state.mode === 'teach' ? pick : test)(f.i); });
  cv.canvas.addEventListener('pointermove', (e) => { cv.canvas.style.cursor = view && !state.run && under(e) ? 'pointer' : ''; });
  const wide = window.matchMedia('(min-width: 1024px)');
  const put = () => { if (wide.matches) ctrlPanel.prepend(bench); else say.after(bench); };
  put();
  wide.addEventListener('change', put);

  const sprite = (f) => PLACES[f.pic];
  function dressTiles() {
    for (const { box, tiles } of [old, fresh]) {
      const w = tiles[0].el.clientWidth - 4;
      if (!(w > 20)) continue; // not on the screen now
      const k = Math.min(w / 15.9, 5.4), tall = Math.ceil(8.4 * k);
      box.style.setProperty('--tall', `${tall}px`);
      for (const { pic, f } of tiles) {
        const p = sprite(f), s = k / SHEET.px;
        pic.style.cssText = pics
          ? `width:${(p.w * s).toFixed(1)}px;height:${(p.h * s).toFixed(1)}px;background-image:url(${sheetPic});background-size:${(SHEET.w * s).toFixed(1)}px ${(SHEET.h * s).toFixed(1)}px;background-position:${(-p.x * s).toFixed(1)}px ${(-p.y * s).toFixed(1)}px`
          : `width:${(f.cm * k).toFixed(1)}px;height:${((p.h * k) / SHEET.px).toFixed(1)}px;border-radius:50%;background:${css(rgb(f.colour))}`;
      }
    }
  }
  const sizes = new ResizeObserver(dressTiles);
  sizes.observe(old.box);
  sizes.observe(fresh.box);

  /** Put the state into the buttons and the lines under the picture. */
  function paint() {
    const teach = state.mode === 'teach', f = teach && shown(), n = count();
    tabT.setAttribute('aria-pressed', teach);
    tabN.setAttribute('aria-pressed', !teach);
    old.box.hidden = names.hidden = !teach;
    fresh.box.hidden = tests.hidden = teach;
    for (const { el, text, f: g } of old.tiles) {
      const name = state.names[g.i], html = name ? `${ICON[name]}${nameOf(name)}` : '';
      if (text.innerHTML !== html) text.innerHTML = html;
      el.setAttribute('aria-pressed', state.picked === g.i);
      el.setAttribute('aria-label', `${cap(nameOf(g.kind))}, ${cm(g.cm)}, ${T('colour number', 'nomor warna')} ${g.colour}. ${name ? T(`Example with the name ${name}`, `Contoh dengan nama ${nameOf(name)}`) : T('Not an example yet', 'Belum menjadi contoh')}`);
    }
    for (const { el, text, f: g } of fresh.tiles) {
      const a = state.answers[g.i], ok = a && right(g.i), first = g.i < COUNTED ? `${g.i + 1}` : a ? '' : nameOf(g.kind);
      text.innerHTML = a ? `${first} <span class="${ok ? 'tm-good' : 'tm-bad'}">${nameOf(a.name)} <b class="tm-mark">${ok ? '✓' : '✗'}</b></span>` : first;
      el.setAttribute('aria-pressed', state.probe?.i === g.i);
      el.setAttribute('aria-label', `${g.i < COUNTED ? `${T('New fruit', 'Buah baru')} ${g.i + 1}: ` : ''}${nameOf(g.kind)}, ${cm(g.cm)}, ${T('colour number', 'nomor warna')} ${g.colour}${a ? `. ${T(`The machine answered ${a.name}: ${ok ? 'right' : 'wrong'}`, `Jawaban mesin ${nameOf(a.name)}: ${ok ? 'benar' : 'salah'}`)}` : ''}`);
    }
    for (const k of NAMES) { nameBtn[k].disabled = !f; nameBtn[k].setAttribute('aria-pressed', Boolean(f) && state.names[f.i] === k); }
    outBtn.disabled = !f || !state.names[f.i];
    allBtn.textContent = state.run ? T('Skip to the result', 'Langsung ke hasil') : T('Test all 10 new fruits', 'Uji 10 buah baru');
    for (const k of Object.keys(SETS)) setBtn[k].setAttribute('aria-pressed', state.set === k);
    const line = `<span>${T('Examples', 'Contoh')}: <b>${n}</b>${n ? ` (${NAMES.map((k) => `${nameOf(k)}\u00a0${count(k)}`).join(', ')})` : ''}</span><span>${T('New fruits tested', 'Buah baru yang diuji')}: <b>${tested()} ${T('of', 'dari')} ${COUNTED}</b></span><span>${T('Right', 'Benar')}: <b>${tested() ? score() : '–'}</b></span>`;
    if (facts.innerHTML !== line) facts.innerHTML = line;
  }
  function tell(text) {
    say.textContent = text;
    paint();
    dressTiles();
    dirty = true;
    const f = shown();
    cv.canvas.setAttribute('aria-label', T(
      `A measuring machine${f ? ` with ${an(f.kind)} on its ruler` : ''}, and a chart: length in cm to the right, colour number upwards. The chart shows ${kinds(count())}. ${text}`,
      `Mesin pengukur${f ? ` dengan ${nameOf(f.kind)} di atas penggarisnya` : ''}, dan sebuah diagram: panjang dalam cm ke kanan, nomor warna ke atas. Diagram menunjukkan ${kinds(count())}. ${text}`));
  }
  note.textContent = T(
    'The machine gets two numbers for each fruit, no picture. Length is the longest distance across the fruit. Colour number 0 is green, 5 is yellow, 10 is red. On the chart 1 cm counts as much as 1 step of colour: the makers of the machine decide that. The fruits are made up for this sim; their sizes are like those of real apples and mangoes.',
    'Mesin hanya menerima dua angka untuk setiap buah, bukan gambar. Panjang adalah jarak terjauh dari ujung ke ujung buah. Nomor warna 0 berarti hijau, 5 kuning, 10 merah. Di diagram, 1 cm dihitung sama dengan 1 langkah warna: pembuat mesin yang menentukannya. Buah-buah ini dibuat untuk simulasi; ukurannya seperti apel dan mangga sungguhan.');

  // ---- Where everything is
  function layout(W) {
    const phone = W < 600, L = phone ? 45 : 54, R = phone ? 9 : 16, head = phone ? 24 : 34, foot = phone ? 37 : 44;
    const u = phone ? Math.min((W - L - R) / 12, 30) : Math.min((W * 0.585 - L - R) / 12, 36); // one square of the chart
    const desk = phone ? { x: 8, y: 8, w: W - 16, h: 128 } : { x: 14, y: 14, w: W - 12 * u - L - R - 22 };
    const top = phone ? desk.y + desk.h + 6 : 4;
    const chart = { x: phone ? L + (W - L - R - 12 * u) / 2 : W - R - 12 * u, y: top + head, u, w: 12 * u, h: 11 * u };
    const H = Math.round(phone ? chart.y + chart.h + foot : Math.max(chart.y + chart.h + foot, 412));
    if (!phone) { desk.h = H - 28; chart.y += (H - (chart.y + chart.h + foot)) / 2; }
    return { W, H, phone, desk, chart, head };
  }
  const px = (v) => view.chart.x + (v - X0) * view.chart.u;
  const py = (v) => view.chart.y + (Y1 - v) * view.chart.u;

  // ---- Drawing
  function write(ctx, text, x, y, size, color, align = 'left', weight = 600) {
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
  }
  function drawFruit(ctx, f, x, base, s) { // x: the left edge of the fruit
    const p = sprite(f), k = s / SHEET.px, w = f.cm * s;
    const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shade.addColorStop(0, 'rgba(30,20,10,0.50)'); shade.addColorStop(0.55, 'rgba(30,20,10,0.28)'); shade.addColorStop(1, 'rgba(30,20,10,0)');
    ctx.save();
    ctx.translate(x + w * 0.52, base - 0.35 * s); ctx.scale(w * 0.56, 0.85 * s);
    ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill();
    ctx.restore();
    if (pics) ctx.drawImage(pics, p.x, p.y, p.w, p.h, x - p.left * k, base - p.h * k, p.w * k, p.h * k);
    else { ctx.fillStyle = css(rgb(f.colour)); ctx.beginPath(); ctx.ellipse(x + w / 2, base - (p.h * k) / 2, w / 2, (p.h * k) / 2, 0, 0, 7); ctx.fill(); }
  }

  /** The lines on the display of the machine. */
  function display() {
    const f = shown(), n = count();
    if (!f) {
      return state.mode === 'teach'
        ? [[T('Examples', 'Contoh'), n], ...NAMES.map((k) => [T(`with the name ${k}`, `bernama ${nameOf(k)}`), count(k)])]
        : [[T('Examples', 'Contoh'), n], [T('Tested', 'Diuji'), `${tested()} ${T('of', 'dari')} ${COUNTED}`], [T('Right', 'Benar'), tested() ? score() : '–']];
    }
    const lines = [[T('Length', 'Panjang'), cm(f.cm)], [T('Colour number', 'Nomor warna'), f.colour]];
    if (state.mode === 'teach') return [...lines, [T('Name', 'Nama'), state.names[f.i] ? nameOf(state.names[f.i]) : '?']];
    const a = state.probe.t < 1 ? null : state.answers[f.i];
    return [...lines, [T('Nearest', 'Terdekat'), a ? T(`${num(a.distance, 1)} squares`, `${num(a.distance, 1)} kotak`) : '…'], [T('Answer', 'Jawaban'), a ? nameOf(a.name) : '…']];
  }

  function drawDesk(ctx) {
    const { phone, desk: d } = view, f = shown();
    const body = ctx.createLinearGradient(0, d.y, 0, d.y + d.h);
    body.addColorStop(0, '#fbfbf9'); body.addColorStop(0.55, '#e9ebeb'); body.addColorStop(1, '#cfd4d6');
    ctx.save();
    ctx.shadowColor = 'rgba(40,40,60,0.35)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
    ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(d.x, d.y, d.w, d.h, 14); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(d.x + 1.5, d.y + 1.5, d.w - 3, d.h - 3, 12.5); ctx.stroke();

    // the place for the fruit, with the ruler in front of it
    const lcdW = phone ? Math.min(136, d.w * 0.39) : d.w - 24, bay = { x: d.x + (phone ? 7 : 12), y: d.y + (phone ? 7 : 12), w: phone ? d.w - lcdW - 20 : d.w - 24 };
    const s = (bay.w - 16) / (phone ? 18.6 : 18), ruler = phone ? 23 : 28;
    bay.h = phone ? d.h - 14 : Math.min(9.6 * s + ruler + 6, d.h - 196);
    const back = ctx.createLinearGradient(0, bay.y, 0, bay.y + bay.h);
    back.addColorStop(0, '#dfe6ea'); back.addColorStop(0.62, '#f3f5f4'); back.addColorStop(0.66, '#e6e1d6'); back.addColorStop(1, '#f4f1ea');
    ctx.fillStyle = back; ctx.beginPath(); ctx.roundRect(bay.x, bay.y, bay.w, bay.h, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(60,70,80,0.35)'; ctx.lineWidth = 1; ctx.stroke();
    const zero = bay.x + 8, ry = bay.y + bay.h - ruler - 3, base = ry - 5;
    // ruler
    const plastic = ctx.createLinearGradient(0, ry, 0, ry + ruler);
    plastic.addColorStop(0, '#ffe58a'); plastic.addColorStop(1, '#f2c84b');
    ctx.fillStyle = plastic; ctx.beginPath(); ctx.roundRect(zero - 5, ry, bay.w - 6, ruler, 3); ctx.fill();
    if (f) { ctx.fillStyle = 'rgba(29,78,216,0.28)'; ctx.fillRect(zero, ry, f.cm * s, ruler * 0.36); }
    ctx.strokeStyle = '#4a3b0a'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i <= 32; i++) { const x = zero + (i / 2) * s; ctx.moveTo(x, ry); ctx.lineTo(x, ry + ruler * (i % 2 ? 0.2 : 0.36)); }
    ctx.stroke();
    const step = s < 15 ? 2 : 1, small = phone ? 10 : 11;
    for (let i = 0; i <= 16; i += step) write(ctx, String(i), zero + i * s, ry + ruler - 4, small, '#3b2f08', 'center', 600);
    write(ctx, 'cm', zero + 16 * s + small * 0.85, ry + ruler - 4, small, '#3b2f08', 'left', 600);
    if (f) {
      drawFruit(ctx, f, zero, base, s);
      ctx.setLineDash([3, 3]); ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 1.4;
      const high = base - Math.min(2.6 * s, 30);
      ctx.beginPath(); for (const x of [zero, zero + f.cm * s]) { ctx.moveTo(x, high); ctx.lineTo(x, ry + ruler * 0.36); } ctx.stroke();
      ctx.setLineDash([]);
    } else {
      const text = state.mode === 'teach' ? T('Tap a fruit on the tray', 'Ketuk buah di baki') : T('Tap a new fruit', 'Ketuk buah baru');
      write(ctx, text, bay.x + bay.w / 2, bay.y + (bay.h - ruler) / 2 + 5, phone ? 12 : 14, SOFT, 'center', 600);
    }

    let lcd = { x: d.x + d.w - lcdW - 7, y: d.y + 7, w: lcdW, h: d.h - 14 };
    if (!phone) { // the colour card
      const cy = bay.y + bay.h + 40, cw = bay.w / 11, h = 24;
      write(ctx, T('Colour number', 'Nomor warna'), bay.x, cy - 21, 12, SOFT);
      for (let c = 0; c <= 10; c++) {
        const x = bay.x + c * cw;
        ctx.fillStyle = css(rgb(c)); ctx.fillRect(x, cy, cw + 0.5, h);
        write(ctx, String(c), x + cw / 2, cy + h + 14, 11, INK, 'center', f?.colour === c ? 800 : 500);
      }
      if (f) {
        const x = bay.x + f.colour * cw;
        ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 3; ctx.strokeRect(x + 0.5, cy - 1.5, cw - 1, h + 3);
        ctx.fillStyle = '#1d4ed8'; ctx.beginPath(); ctx.moveTo(x + cw / 2 - 6, cy - 13); ctx.lineTo(x + cw / 2 + 6, cy - 13); ctx.lineTo(x + cw / 2, cy - 3); ctx.fill();
      }
      const y = cy + h + 26;
      lcd = { x: bay.x, y, w: bay.w, h: d.y + d.h - y - 12 };
    }
    // the display
    ctx.fillStyle = '#10241c'; ctx.beginPath(); ctx.roundRect(lcd.x, lcd.y, lcd.w, lcd.h, 7); ctx.fill();
    ctx.strokeStyle = '#7d8587'; ctx.lineWidth = 2; ctx.stroke();
    const rows = display(), gap = Math.min(lcd.h / (rows.length + 0.35), phone ? 25 : 30), y0 = lcd.y + (lcd.h - gap * rows.length) / 2;
    rows.forEach(([label, value], i) => {
      const y = y0 + (i + 0.5) * gap + 4.5;
      let size = phone ? 12 : Math.min(16, gap * 0.62);
      const room = lcd.w - (phone ? 20 : 30);
      ctx.font = `700 ${size}px ${FONT}`;
      const need = ctx.measureText(`${label}${value}`).width;
      if (need > room) size = Math.max(10, (size * room) / need);
      write(ctx, label, lcd.x + (phone ? 7 : 12), y, size, '#8fc3a8', 'left', 500);
      write(ctx, String(value), lcd.x + lcd.w - (phone ? 7 : 12), y, size, '#d6ffe6', 'right', 700);
    });
  }

  /** The sign of an example: round for the name apple, long for the name mango, in the real colour of the fruit. */
  function sign(ctx, name, x, y, r, fill, line = 1.8) {
    ctx.fillStyle = fill; ctx.strokeStyle = INK; ctx.lineWidth = line;
    ctx.beginPath();
    if (name === 'apple') { ctx.moveTo(x, y - r); ctx.lineTo(x, y - r * 1.45); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); } else ctx.ellipse(x, y, r * 1.45, r * 0.82, -0.49, 0, 7);
    ctx.fill(); ctx.stroke();
  }
  function question(ctx, x, y, r, f) {
    ctx.fillStyle = f ? css(rgb(f.colour)) : '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x - r, y - r, 2 * r, 2 * r, 3); ctx.fill(); ctx.stroke();
    ctx.textBaseline = 'middle';
    write(ctx, '?', x, y + 0.5, r * 1.7, f && (f.colour < 2 || f.colour > 7) ? '#fff' : INK, 'center', 800);
    ctx.textBaseline = 'alphabetic';
  }
  function tick(ctx, x, y, r, ok) {
    ctx.fillStyle = '#fff'; ctx.strokeStyle = ok ? '#15803d' : '#b91c1c'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath();
    const q = r * 0.48;
    if (ok) { ctx.moveTo(x - q, y + q * 0.1); ctx.lineTo(x - q * 0.2, y + q * 0.8); ctx.lineTo(x + q * 1.1, y - q * 0.8); } else { ctx.moveTo(x - q, y - q); ctx.lineTo(x + q, y + q); ctx.moveTo(x + q, y - q); ctx.lineTo(x - q, y + q); }
    ctx.stroke(); ctx.lineCap = 'butt';
  }

  function drawChart(ctx) {
    const { phone, chart: c, head } = view, ex = examples(), r = phone ? 7 : 8.5, small = phone ? 10.5 : 12, f = shown();
    ctx.save();
    ctx.shadowColor = 'rgba(40,40,60,0.25)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#fffefb'; ctx.fillRect(c.x, c.y, c.w, c.h);
    ctx.restore();
    const map = state.regions && ex.length > 0;
    if (map) {
      if (!zones) zones = paintZones(ex);
      cells.draw(ctx, c.x, c.y, c.w, c.h);
    }
    // squares and scales
    ctx.strokeStyle = 'rgba(70,90,120,0.20)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let v = 5; v <= 16; v++) { ctx.moveTo(px(v), c.y); ctx.lineTo(px(v), c.y + c.h); }
    for (let v = 0; v <= 10; v++) { ctx.moveTo(c.x, py(v)); ctx.lineTo(c.x + c.w, py(v)); }
    ctx.stroke();
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5; ctx.strokeRect(c.x, c.y, c.w, c.h);
    for (let v = 5; v <= 16; v++) write(ctx, String(v), px(v), c.y + c.h + 14, small, INK, 'center', 500);
    write(ctx, T('Length (cm)', 'Panjang (cm)'), c.x + c.w / 2, c.y + c.h + (phone ? 29 : 33), small + 1, INK, 'center', 700);
    const sw = phone ? 9 : 12;
    for (let v = 0; v <= 10; v++) {
      ctx.fillStyle = css(rgb(v)); ctx.fillRect(c.x - sw - 2, py(v + 0.5), sw, c.u + 0.5);
      write(ctx, String(v), c.x - sw - 6, py(v) + small * 0.36, small, INK, 'right', f?.colour === v ? 800 : 500);
    }
    ctx.save();
    ctx.translate(c.x - sw - (phone ? 25 : 30), c.y + c.h / 2); ctx.rotate(-Math.PI / 2);
    write(ctx, T('Colour number', 'Nomor warna'), 0, 0, small + 1, INK, 'center', 700);
    ctx.restore();

    // the key above the chart
    const ky = c.y - head * 0.4, key = [[(x) => sign(ctx, 'apple', x, ky, phone ? 5 : 6, '#fff', 1.5), nameOf('apple')], [(x) => sign(ctx, 'mango', x, ky, phone ? 5 : 6, '#fff', 1.5), nameOf('mango')],
      ...(f ? [[(x) => question(ctx, x, ky, phone ? 6 : 7), state.mode === 'teach' ? T('this fruit', 'buah ini') : f.i < COUNTED ? T('new fruit', 'buah baru') : nameOf(f.kind)]] : [])];
    let kx = c.x;
    key.forEach(([draw, text]) => {
      draw(kx + 9);
      write(ctx, text, kx + 22, ky + small * 0.36, small, INK, 'left', 600);
      kx += 22 + ctx.measureText(text).width + (phone ? 12 : 18);
    });
    const done = T('tested', 'diuji'), tr0 = phone ? 5.5 : 7;
    if (state.mode === 'test' && state.answers.some((a, i) => a && state.probe?.i !== i) && kx + 5 * tr0 + ctx.measureText(done).width < c.x + c.w + 4) {
      tick(ctx, kx + tr0, ky, tr0, true); tick(ctx, kx + 3 * tr0 + 2, ky, tr0, false);
      write(ctx, done, kx + 4 * tr0 + 6, ky + small * 0.36, small, INK, 'left', 600);
    }

    ctx.save();
    ctx.beginPath(); ctx.rect(c.x, c.y, c.w, c.h); ctx.clip();
    const busy = ex.map((e) => [px(e.cm), py(e.colour)]);
    // the circle grows until it meets the first example
    const probe = state.mode === 'test' && state.probe, a = probe && answer(ex, NEW[probe.i]), near = a ? nearest(ex, NEW[probe.i]) : [];
    if (a) {
      const x = px(f.cm), y = py(f.colour), t = probe.t;
      ctx.fillStyle = 'rgba(29,78,216,0.09)'; ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.01, a.distance * t * c.u), 0, 7); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      if (t === 1) { ctx.lineWidth = 3; ctx.beginPath(); for (const e of near) { ctx.moveTo(x, y); ctx.lineTo(px(e.cm), py(e.colour)); } ctx.stroke(); }
    }
    if (state.mode === 'test') {
      NEW.forEach((g, i) => {
        if (!state.answers[i] || state.probe?.i === i) return;
        busy.push([px(g.cm), py(g.colour)]);
        tick(ctx, px(g.cm), py(g.colour), phone ? 6 : 7.5, right(i));
      });
    }
    for (const e of ex) {
      const x = px(e.cm), y = py(e.colour), hit = (a && probe.t === 1 && near.includes(e)) || (state.mode === 'teach' && state.picked === e.i);
      if (hit) { ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r * 1.45 + 3.5, 0, 7); ctx.stroke(); }
      sign(ctx, e.name, x, y, r, css(rgb(e.colour)), hit ? 2.4 : 1.6);
    }
    if (f && state.mode === 'teach') { // from the two numbers to the place on the chart
      ctx.setLineDash([3, 3]); ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(px(f.cm), c.y + c.h); ctx.lineTo(px(f.cm), py(f.colour) + r + 5); ctx.moveTo(c.x, py(f.colour)); ctx.lineTo(px(f.cm) - r - 7, py(f.colour)); ctx.stroke();
      ctx.setLineDash([]);
    }
    if (f && (state.mode === 'test' || !state.names[f.i])) { busy.push([px(f.cm), py(f.colour)]); question(ctx, px(f.cm), py(f.colour), r, f); }
    if (map) zoneNames(ctx, ex, busy, small + 1);
    if (!ex.length) { // on its own piece of paper, so that no line runs through the words
      const text = T('The machine has no examples yet.', 'Mesin belum punya contoh.'), x = c.x + c.w / 2, y = py(f?.colour > 5 ? 2.5 : 7.5);
      ctx.font = `600 ${small + 1}px ${FONT}`;
      const w = ctx.measureText(text).width + 16;
      ctx.fillStyle = '#fffefb'; ctx.fillRect(x - w / 2, y - 11, w, 22);
      write(ctx, text, x, y + 4, small + 1, SOFT, 'center', 600);
    }
    ctx.restore();
  }

  function paintZones(ex) {
    const k = FINE, cols = 12 * k, rows = 11 * k;
    const at = (col, row) => (col < 0 || row < 0 || col >= cols || row >= rows ? null : answer(ex, { cm: X0 + (col + 0.5) / k, colour: Y1 - (row + 0.5) / k }).name);
    const grid = Array.from({ length: rows }, (_, row) => Array.from({ length: cols }, (__, col) => at(col, row)));
    cells.paint(cols, rows, (col, row) => (grid[row][col] !== (grid[row][col + 1] ?? grid[row][col]) || grid[row][col] !== (grid[row + 1]?.[col] ?? grid[row][col]) ? [51, 65, 85] : ZONE[grid[row][col]]));
    return grid;
  }
  /** Write the answer into each part of the map, at the place that is farthest from all signs. */
  function zoneNames(ctx, ex, busy, size) {
    const { chart: c } = view;
    ctx.font = `800 ${size}px ${FONT}`;
    for (const name of NAMES) {
      const text = `${T('answer', 'jawaban')}: ${nameOf(name)}`, w = ctx.measureText(text).width / 2 + 5, h = size * 0.75;
      let best = null, far = size + 6;
      for (let y = c.y + h + 3; y < c.y + c.h - h - 3; y += 6) for (let x = c.x + w + 3; x < c.x + c.w - w - 3; x += 8) {
        let free = 60;
        for (const [bx, by] of busy) free = Math.min(free, Math.hypot(Math.max(0, Math.abs(bx - x) - w), by - y));
        if (free <= far) continue;
        const inside = [-1, -0.5, 0, 0.5, 1].every((i) => [-1, 1].every((j) => zones[Math.floor(((y + j * h - c.y) / c.u) * FINE)]?.[Math.floor(((x + i * w - c.x) / c.u) * FINE)] === name));
        if (inside) { best = [x, y]; far = free; }
      }
      if (best) write(ctx, text, best[0], best[1] + size * 0.36, size, '#1e293b', 'center', 800);
    }
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    view = layout(W);
    const wall = ctx.createLinearGradient(0, 0, 0, H);
    wall.addColorStop(0, '#eef2f4'); wall.addColorStop(1, '#dfe5e8');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
    drawDesk(ctx);
    drawChart(ctx);
    ctx.textAlign = 'left';
  }

  // ---- Lab
  const lab = labPanel({
    title: { en: 'Which examples help the machine?', id: 'Contoh mana yang membantu mesin?' },
    filename: 'teachable-classifier-data.csv',
    predict: {
      en: 'Sets A and C hold only red apples and green mangoes: 4 examples in A, 8 in C. Set B holds 4 examples in other colours too. Which will help the machine more: more examples, or more colours? Why?',
      id: 'Set A dan C hanya berisi apel merah dan mangga hijau: 4 contoh di A, 8 contoh di C. Set B berisi 4 contoh dengan warna yang lebih beragam. Mana yang lebih membantu mesin: contoh yang lebih banyak atau warna yang lebih beragam? Mengapa?',
    },
    procedure: [
      { en: 'Press set A and look at its examples on the chart. Press 2 Test, then Test all 10 new fruits. Record.', id: 'Tekan set A dan amati contohnya di diagram. Tekan 2 Uji, lalu Uji 10 buah baru. Catat.' },
      { en: 'Press set B. Test all 10 new fruits. Record.', id: 'Tekan set B. Tekan Uji 10 buah baru. Catat.' },
      { en: 'Do the same with set C, then with set D.', id: 'Lakukan hal yang sama dengan set C, lalu set D.' },
      { en: 'Look at the numbers of the wrong fruits for A and C. Find these fruits on the tray. What do they have in common?', id: 'Lihat nomor buah yang salah pada A dan C. Cari buah itu di baki. Apa kesamaannya?' },
      { en: 'Press Start again. Teach a set of your own with at most 6 examples. Press 2 Test, test all 10 new fruits and record.', id: 'Tekan Mulai lagi. Ajari mesin dengan setmu sendiri, paling banyak 6 contoh. Tekan 2 Uji, lalu Uji 10 buah baru. Catat.' },
    ],
    columns: [
      { key: 'set', label: { en: 'Set', id: 'Set' }, format: (v) => (v === 'own' ? T('own', 'sendiri') : String(v)) },
      { key: 'n', label: { en: 'Examples', id: 'Contoh' } },
      { key: 'right', label: { en: 'Right', id: 'Benar' } },
      { key: 'wrong', label: { en: 'Wrong fruits', id: 'Buah salah' }, format: (v) => v || '–' },
    ],
    graph: false,
    sheetRows: 5,
    conclude: {
      en: 'What helped the machine more: more examples of the same kind, or examples in more colours? Use at least three results. Why did the fruits in step 4 get the wrong name?',
      id: 'Mana yang lebih membantu mesin: lebih banyak contoh yang mirip, atau contoh dengan warna yang lebih beragam? Gunakan paling sedikit tiga hasil. Mengapa buah pada langkah 4 mendapat nama yang salah?',
    },
    source: () => {
      if (!count()) throw new Error(T('Give the machine examples first', 'Beri mesin contoh dulu'));
      if (state.run || tested() < COUNTED) throw new Error(T('Test all 10 new fruits first', 'Uji dulu semua 10 buah baru'));
      return { set: state.set || 'own', n: count(), right: score(), wrong: NEW.slice(0, COUNTED).filter((_, i) => !right(i)).map((g) => g.i + 1).join(' ') };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Time
  let drawnFor = -1;
  const animator = loop((dt) => {
    const p = state.probe;
    if (p && p.t < 1) {
      p.t = Math.min(1, p.t + dt / (state.run ? GROW_FAST : GROW));
      dirty = true;
      if (p.t === 1) reveal();
    } else if (p && state.run) {
      state.run.wait += dt;
      if (state.run.wait > HOLD) {
        state.run.wait = 0;
        if (p.i + 1 < COUNTED) { state.probe = { i: p.i + 1, t: 0 }; dirty = true; paint(); } else { finish(); summary(); }
      }
    }
    if (dirty || cv.resizes !== drawnFor) { dirty = false; drawnFor = cv.resizes; draw(); }
  });
  const still = animator.reduceMotion;
  pick(0);
  animator.start();
  return () => { animator.stop(); sizes.disconnect(); wide.removeEventListener('change', put); cv.destroy(); };
}
