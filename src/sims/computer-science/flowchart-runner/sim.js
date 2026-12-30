import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { codePanel } from '../../../lib/codepanel.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { drawing, L, T, fmt, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';
import { getLocale, tr } from '../../../i18n/index.js';
import { CHARTS, LIMIT, run } from './model.js';

const CSS = `
.fcr [hidden], .fcr-note[hidden], .ctrl[hidden] { display: none !important; }
.fcr { container: fcr / inline-size; padding: 12px; }
.fcr-in { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
@container fcr (min-width: 640px) { .fcr-in { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); align-items: start; } }
.fcr-pic { border-radius: 10px; overflow: hidden; background: #0b1220; }
.fcr-side { display: grid; gap: 10px; min-width: 0; }
.fcr-now { margin: 0; font-size: 15px; line-height: 1.45; }
.fcr-ask { display: grid; gap: 8px; padding: 10px 12px; border: 1px solid var(--accent, var(--color-accent)); border-radius: 10px; }
.fcr-ask p { margin: 0; line-height: 1.45; }
.fcr-ask form { display: flex; flex-wrap: wrap; gap: 8px; }
.fcr-num { box-sizing: border-box; min-height: 40px; padding: 5px 9px; font: 16px var(--font-mono, monospace); border: 1px solid var(--color-border);
  border-radius: 8px; background: var(--color-surface); color: var(--color-fg); }
.fcr-ask .fcr-num { width: 110px; }
.fcr-vars { display: flex; flex-wrap: wrap; gap: 6px; }
.fcr-vars span { display: grid; min-width: 58px; padding: 4px 8px; text-align: center; border: 1px solid var(--color-border); border-radius: 8px;
  font: 12px var(--font-mono, monospace); color: var(--color-muted); }
.fcr-vars b { font-size: 17px; color: var(--color-fg); }
.fcr-vars .new { border-color: #10b981; box-shadow: inset 0 0 0 1px #10b981; }
.fcr-out { margin: 0; overflow-wrap: anywhere; font: 15px/1.5 var(--font-mono, monospace); }
.fcr h3 { margin: 0; font-size: 14px; }
.fcr-trace { max-height: 230px; overflow: auto; border: 1px solid var(--color-border); border-radius: 8px; }
.fcr-trace table { width: 100%; border-collapse: collapse; font: 13px var(--font-mono, monospace); }
.fcr-trace th, .fcr-trace td { padding: 4px 8px; text-align: left; white-space: nowrap; }
.fcr-trace th { position: sticky; top: 0; background: var(--color-surface-2); color: var(--color-muted); }
.fcr-trace tbody tr:last-child { background: color-mix(in srgb, #fbbf24 15%, transparent); }
.fcr-inputs { display: flex; flex-wrap: wrap; gap: 10px; }
.fcr-inputs label { display: grid; gap: 3px; font-size: 13px; }
.fcr-inputs .fcr-num { width: 96px; }
.fcr-note { margin: 0; font-size: 14px; line-height: 1.5; }
`;
const FILL = { start: ['#14352a', mint], end: ['#14352a', mint], io: ['#0e3a4a', blue], process: ['#1e293b', '#a9bad0'], decision: ['#3b2f6b', '#b9a5ff'] };

export function mount(root) {
  const lang = getLocale() === 'id' ? 'id' : 'en';
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  root.append(make('style', '', CSS));
  const main = make('div', 'fcr'), inner = make('div', 'fcr-in'), pic = make('div', 'fcr-pic'), side = make('div', 'fcr-side');
  main.append(inner); inner.append(pic, side);
  const controls = make('div', 'sim-controls');
  root.append(main, controls);

  const state = { chart: 'max3', mode: 'computer', done: 0, running: false, speed: 2, acc: 0, right: 0, asked: 0, missed: false };
  let inputs = {}, result, dirty = true, seen = -1;
  const chart = () => CHARTS[state.chart];
  const next = () => result.steps[state.done]?.block ?? null; // the block that is carried out next
  const last = () => result.steps[state.done - 1];
  const ended = () => state.done === result.steps.length;
  const outputs = () => result.steps.slice(0, state.done).flatMap((s) => s.out).map((o) => (typeof o === 'object' ? tr(o) : o));
  const number = (v) => (v === undefined ? '?' : fmt(v, 0));

  const cv = createCanvas(pic);
  cv.canvas.setAttribute('role', 'img');

  // ---- beside the chart ----
  const code = codePanel({ value: '', language: 'pseudo', editable: false, title: T('Pseudocode', 'Pseudokode'), minLines: 6, maxLines: 20, ariaLabel: T('Pseudocode', 'Pseudokode') });
  const now = make('p', 'fcr-now'); now.setAttribute('role', 'status');
  const ask = make('div', 'fcr-ask');
  const vars = make('div', 'fcr-vars'), out = make('p', 'fcr-out');
  const stepB = button({ label: L('Step', 'Langkah'), primary: true, onClick: () => { pause(); if (ended()) restart(); else forward(); } });
  const runB = button({ label: L('Run', 'Jalankan'), onClick: () => { if (state.running) return pause(); if (ended()) restart(); state.running = true; state.acc = 0; runB.label = L('Pause', 'Jeda'); } });
  const endB = button({ label: L('To the end', 'Sampai akhir'), onClick: () => { pause(); state.done = result.steps.length; show(); } });
  const backB = button({ label: L('Back to the start', 'Kembali ke awal'), onClick: () => restart() });
  const traceBox = make('div', 'fcr-trace');
  traceBox.tabIndex = 0; traceBox.setAttribute('role', 'region'); traceBox.setAttribute('aria-label', T('Trace table', 'Tabel penelusuran'));
  side.append(now, ask, row(stepB, runB, endB, backB), make('h3', '', T('Variables', 'Variabel')), vars, make('h3', '', T('Output', 'Keluaran')), out, code.el);
  const traceWrap = make('div'); traceWrap.style.cssText = 'display:grid;gap:6px;margin-top:12px';
  traceWrap.append(make('h3', '', T('Trace table', 'Tabel penelusuran')), traceBox);
  main.append(traceWrap);

  function pause() { state.running = false; runB.label = L('Run', 'Jalankan'); }
  function restart() {
    pause();
    result = run(state.chart, inputs);
    Object.assign(state, { done: 0, right: 0, asked: 0, missed: false });
    show();
  }
  function forward() { if (!ended()) state.done++; show(); }

  // "You are the computer": a question before each decision and before each block that changes one variable.
  function question() {
    ask.textContent = '';
    const block = next(), step = result.steps[state.done], asks = state.mode === 'you' && block && (block.type === 'decision' || block.gives);
    ask.hidden = !asks;
    if (!asks) return false;
    const answer = (good) => {
      if (good) {
        state.asked++; if (!state.missed) state.right++;
        state.missed = false;
        forward();
        (ask.hidden ? stepB.el : ask.querySelector('input, button')).focus({ preventScroll: true });
      } else {
        state.missed = true;
        reply.textContent = T('Not yet. Look at the values of the variables now, and read the block once more.', 'Belum tepat. Lihat nilai variabelnya sekarang, lalu baca bloknya sekali lagi.');
      }
    };
    const form = make('form'), reply = make('p');
    reply.setAttribute('role', 'status');
    form.addEventListener('submit', (e) => e.preventDefault());
    if (block.type === 'decision') {
      ask.append(make('p', '', T(`The question is “${tr(block.text)}” Which way do you go?`, `Pertanyaannya “${tr(block.text)}” Ke mana kamu pergi?`)), form);
      for (const [way, word] of [['yes', L('Yes', 'Ya')], ['no', L('No', 'Tidak')]]) form.append(button({ label: word, onClick: () => answer(step.branch === way) }).el);
    } else {
      const field = make('input', 'fcr-num'), text = T(`Carry out “${tr(block.text)}”. What is ${block.gives} now?`, `Jalankan “${tr(block.text)}”. Berapa ${block.gives} sekarang?`);
      field.type = 'text'; field.inputMode = 'numeric'; field.autocomplete = 'off'; field.setAttribute('aria-label', text);
      form.append(field, button({ label: L('Check', 'Periksa'), onClick: () => { if (field.value.trim()) answer(Number(field.value.replace('−', '-')) === step.vars[block.gives]); } }).el);
      form.addEventListener('submit', () => form.querySelector('button').click());
      form.querySelector('button').type = 'button';
      ask.append(make('p', '', text), form);
    }
    ask.append(reply);
    return true;
  }

  function show() {
    const asks = question(), you = state.mode === 'you', steps = result.steps, done = last();
    stepB.el.hidden = asks; runB.el.hidden = endB.el.hidden = you;
    stepB.label = ended() ? L('Again', 'Ulangi') : L('Step', 'Langkah');
    runB.el.disabled = endB.el.disabled = false;
    endB.el.disabled = ended();
    if (ended()) pause();
    now.textContent = !ended()
      ? T(`Blocks carried out: ${state.done}. Next: ${tr(next().text)}`, `Blok yang dijalankan: ${state.done}. Berikutnya: ${tr(next().text)}`)
      : result.stopped
        ? T(`Stopped after ${LIMIT} blocks without reaching End.`, `Dihentikan setelah ${LIMIT} blok tanpa mencapai Selesai.`)
        : T(`Finished. Blocks carried out: ${steps.length}.`, `Selesai. Blok yang dijalankan: ${steps.length}.`)
          + (you ? T(` Right the first time: ${state.right} of ${state.asked}.`, ` Benar pada percobaan pertama: ${state.right} dari ${state.asked}.`) : '');
    const values = done?.vars ?? {}, old = steps[state.done - 2]?.vars ?? {};
    vars.replaceChildren(...chart().vars.map((k) => {
      const box = make('span', done && values[k] !== old[k] ? 'new' : '', k);
      box.append(make('b', '', number(values[k])));
      return box;
    }));
    out.textContent = outputs().join(' ') || '–';
    code.setActiveLine((next() ?? done.block).line + 1);
    const table = make('table'), head = table.createTHead().insertRow(), body = table.createTBody();
    head.append(...['#', T('Block', 'Blok'), ...chart().vars, T('Output', 'Keluaran')].map((h) => make('th', '', h)));
    for (let i = Math.max(0, state.done - 60); i < state.done; i++) {
      const s = steps[i], way = s.branch ? ` → ${s.branch === 'yes' ? T('yes', 'ya') : T('no', 'tidak')}` : '';
      body.insertRow().append(...[i + 1, tr(s.block.text) + way, ...chart().vars.map((k) => (s.vars[k] === undefined ? '' : number(s.vars[k]))), s.out.map((o) => (typeof o === 'object' ? tr(o) : o)).join(' ')].map((c) => make('td', '', c)));
    }
    traceBox.replaceChildren(table);
    traceBox.scrollTop = traceBox.scrollHeight;
    dirty = true;
  }

  // ---- the chart ----
  function draw() {
    const { ctx, width: w, height: h } = cv, d = drawing(ctx, w, h), c = chart();
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, w, h);
    const cw = w / (c.cols + 0.1), ch = h / (c.rows + 0.1), size = Math.max(11.5, Math.min(15, cw * 0.2));
    const box = (n) => ({ x: n.c * cw, y: n.r * ch,
      w: (n.w ?? { decision: 2.3, start: 1.4, end: 1.4 }[n.type] ?? 2) * cw, h: { decision: 0.94, start: 0.56, end: 0.56 }[n.type] * ch || 0.62 * ch });
    const node = (id) => c.nodes.find((n) => n.id === id);
    const at = (b, s) => (s === 'top' ? [b.x, b.y - b.h / 2] : s === 'left' ? [b.x - b.w / 2, b.y] : s === 'right' ? [b.x + b.w / 2, b.y] : [b.x, b.y + b.h / 2]);
    const from = last(), go = next() ?? from.block, labels = [];
    for (const e of c.edges) {
      const points = [at(box(node(e.from)), e.out), ...(e.pts ?? []).map(([a, b]) => [a * cw, b * ch]), at(box(node(e.to)), e.in ?? 'top')];
      const hot = from && from.block.id === e.from && from.next === e.to, color = hot ? gold : '#7488a3';
      d.line(points.slice(0, -1).concat([points.at(-1)]), color, hot ? 3 : 1.6);
      d.arrow(...points.at(-2), ...points.at(-1), color, hot ? 3 : 1.6);
      if (e.label) {
        const [[x, y], [u, v]] = points, flat = Math.abs(u - x) > Math.abs(v - y), word = e.label === 'yes' ? T('yes', 'ya') : T('no', 'tidak');
        labels.push([word, flat ? x + Math.sign(u - x) * 4 : x + 6, flat ? y - size * 0.75 : y + size * 0.7, e.label === 'yes' ? mint : rose, flat && u < x ? 'right' : 'left', size]);
      }
    }
    for (const n of c.nodes) {
      const b = box(n), [fill, edge] = FILL[n.type], on = n === go, l = b.x - b.w / 2, r = b.x + b.w / 2, t = b.y - b.h / 2, u = b.y + b.h / 2;
      ctx.beginPath();
      if (n.type === 'decision') [[b.x, t], [r, b.y], [b.x, u], [l, b.y]].forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q)));
      else if (n.type === 'io') { const k = b.w * 0.09; [[l + k, t], [r, t], [r - k, u], [l, u]].forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); }
      else ctx.roundRect(l, t, b.w, b.h, n.type === 'process' ? 2 : b.h / 2);
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = on ? gold : edge; ctx.lineWidth = on ? 4 : 1.6; ctx.stroke();
      const text = tr(n.text), room = b.w * (n.type === 'decision' ? 0.74 : n.type === 'io' ? 0.8 : 0.92);
      ctx.font = `600 ${size}px system-ui, sans-serif`;
      d.label(text, b.x, b.y + 0.5, ink, 'center', Math.max(10, size * Math.min(1, room / ctx.measureText(text).width)));
    }
    labels.forEach((l) => d.label(...l));
    cv.canvas.setAttribute('aria-label', T(`Flowchart ${tr(c.name)}. The marked block is ${tr(go.text)}`, `Diagram alir ${tr(c.name)}. Blok yang ditandai adalah ${tr(go.text)}`));
  }

  // ---- controls ----
  const note = make('p', 'fcr-note'), fields = make('div', 'fcr-inputs');
  function setInput(key, value) {
    const def = chart().inputs.find((i) => i.k === key);
    if (!def || !Number.isFinite(value)) return;
    inputs[key] = Math.max(0, Math.min(def.max, Math.round(value)));
    restart();
  }
  function setChart(key) {
    state.chart = key;
    inputs = Object.fromEntries(chart().inputs.map((i) => [i.k, i.v]));
    fields.replaceChildren(...chart().inputs.map((i) => {
      const lab = make('label', '', T(`${i.k} (0 to ${i.max})`, `${i.k} (0 sampai ${fmt(i.max, 0)})`)), field = make('input', 'fcr-num');
      field.type = 'number'; field.min = 0; field.max = i.max; field.step = 1; field.value = i.v; field.dataset.key = i.k;
      field.addEventListener('input', () => { if (field.value !== '') setInput(i.k, Number(field.value)); });
      field.addEventListener('change', () => { field.value = inputs[i.k]; });
      lab.append(field);
      return lab;
    }));
    code.value = chart().pseudo[lang].join('\n');
    note.textContent = tr(chart().note) ?? '';
    note.hidden = !chart().note;
    pic.style.height = `${Math.round(chart().rows * 54)}px`;
    restart();
  }
  const chartS = select({
    label: L('Flowchart', 'Diagram alir'), key: 'alg', value: state.chart, onChange: setChart,
    options: Object.entries(CHARTS).map(([value, c]) => ({ value, label: c.name })),
  });
  const modeS = select({
    label: L('Who carries out the blocks?', 'Siapa yang menjalankan blok?'), key: 'mode', value: state.mode,
    options: [{ value: 'computer', label: L('The computer', 'Komputer') }, { value: 'you', label: L('You are the computer', 'Kamu menjadi komputer') }],
    onChange: (v) => { state.mode = v; speedS.el.hidden = v === 'you'; restart(); },
  });
  const speedS = slider({ label: L('Speed when it runs', 'Kecepatan saat berjalan'), key: 'speed', min: 0.5, max: 10, step: 0.5, value: state.speed, format: (v) => T(`${v} blocks/s`, `${v} blok/s`), onInput: (v) => { state.speed = v; } });
  controls.append(chartS.el, fields, note, modeS.el, speedS.el);
  for (const k of ['a', 'b', 'c', 'n']) {
    registerParam(k, { get: () => inputs[k], set: (v) => { setInput(k, Number(v)); const f = fields.querySelector(`[data-key="${k}"]`); if (f) f.value = inputs[k]; }, initial: undefined });
  }

  const lab = labPanel({
    title: L('Carry out an algorithm', 'Menjalankan algoritma'),
    filename: 'flowchart-runner.csv',
    predict: L('Two charts: “Sum of 1 to n” and “GCD by subtraction”. If you double the input, does the number of blocks double? Write down what you expect, and why.',
      'Dua diagram: “Jumlah 1 sampai n” dan “FPB dengan pengurangan”. Jika masukannya kamu gandakan, apakah jumlah bloknya ikut ganda? Tulis perkiraanmu dan alasannya.'),
    procedure: [
      L('Choose Sum of 1 to n and “You are the computer”. Carry out n = 3 yourself and record it.', 'Pilih Jumlah 1 sampai n dan “Kamu menjadi komputer”. Jalankan sendiri n = 3, lalu catat.'),
      L('Let the computer do n = 0, 5, 10, 20 and 40 with “To the end”. Record each. How many blocks does one more in n cost?', 'Biarkan komputer mengerjakan n = 0, 5, 10, 20 dan 40 dengan “Sampai akhir”. Catat semuanya. Berapa blok tambahan untuk setiap n bertambah satu?'),
      L('GCD by subtraction: record 48 and 18, 96 and 36, and 30 and 1. What decides the number of blocks?', 'FPB dengan pengurangan: catat 48 dan 18, 96 dan 36, serta 30 dan 1. Apa yang menentukan jumlah bloknya?'),
      L('Largest of three, with a mistake: look for three inputs with a wrong output and record them.', 'Terbesar dari tiga, dengan kesalahan: cari tiga masukan yang keluarannya salah dan catat.'),
      L('Chart X has no name. Record at least five inputs, also some with two and three digits.', 'Diagram X tidak punya nama. Catat paling sedikit lima masukan, juga yang dua dan tiga angka.'),
    ],
    columns: [
      { key: 'chart', label: L('Flowchart', 'Diagram alir') },
      { key: 'first', label: L('n or a', 'n atau a') }, { key: 'b', label: 'b' }, { key: 'c', label: 'c' },
      { key: 'output', label: L('Output', 'Keluaran') }, { key: 'blocks', label: L('Blocks', 'Blok') },
      { key: 'right', label: L('Right the first time', 'Benar pertama kali') },
    ],
    graph: { x: 'first', y: 'blocks' },
    source: () => (!ended() ? null : {
      chart: tr(chart().name), first: inputs[chart().inputs[0].k], b: inputs.b ?? '–', c: inputs.c ?? '–',
      output: outputs().join(' ') || '–', blocks: result.stopped ? `> ${LIMIT}` : result.steps.length,
      right: state.mode === 'you' ? `${state.right}/${state.asked}` : '–',
    }),
    conclude: L('Give a rule for the number of blocks of the sum. Say what Chart X calculates, and which rows show it. When does the chart with the mistake go wrong, and which block would you change?',
      'Tulis aturan untuk jumlah blok pada diagram jumlah. Sebutkan apa yang dihitung Diagram X, dan baris mana yang menunjukkannya. Kapan diagram dengan kesalahan itu keliru, dan blok mana yang akan kamu ubah?'),
  });
  controls.append(lab.el);
  setChart(state.chart);

  const clock = loop((dt) => {
    if (state.running) {
      state.acc += dt * state.speed;
      let moved = false;
      while (state.acc >= 1 && !ended()) { state.acc -= 1; state.done++; moved = true; }
      if (moved) show();
    }
    if (dirty || seen !== cv.resizes) { draw(); dirty = false; seen = cv.resizes; }
  });
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
