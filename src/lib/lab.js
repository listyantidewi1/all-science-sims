import { get as storeGet, set as storeSet } from './store.js';
import { t, tr, localNumbers } from '../i18n/index.js';
import { scatter, plottable } from './scatter.js';
import { printSheet } from './sheet.js';

/**
 * labPanel — a "virtual lab" for any sim, in the order of a real experiment:
 * predict, follow the steps, measure (table and graph), conclude.
 *
 *   const lab = labPanel({
 *     title: { en: 'Pendulum lab', id: 'Lab bandul' },
 *     filename: 'pendulum-data.csv',  // also used as the storage key
 *     columns: [
 *       { key: 'L', label: { en: 'Length (m)', id: 'Panjang (m)' }, format: (v) => v.toFixed(2) },
 *       { key: 'T', label: { en: 'Period (s)', id: 'Periode (s)' }, format: (v) => v.toFixed(3) },
 *     ],
 *     predict: { en: 'If the string is twice as long, …?', id: '…' },
 *     procedure: [{ en: 'Set L = 0.5 m and record.', id: '…' }, …],
 *     graph: { x: 'L', y: 'T' },      // optional: the two columns to draw first; `false` for no graph
 *     conclude: { en: '…', id: '…' }, // optional: the question to answer from the results
 *     sheetRows: 12,                  // optional: how many rows the printed empty worksheet needs (7 without it)
 *     source: () => ({ L: params.L, T: state.measuredT }),
 *   });
 *   ctrlPanel.appendChild(lab.el);
 *
 * Every text may be a plain string or { en, id }. `source()` is called on Record and returns the row, or nothing when
 * there is nothing to measure yet. The sim page moves the panel below the picture and repeats the Record button beside
 * the controls (see pages/sim.js); it listens to `lab:said`, which bubbles from the panel.
 *
 * Rows, prediction, ticked steps and conclusion are saved in localStorage under `lab.<filename>`. Clear data wipes them
 * all, so the next student on a shared device starts fresh; Undo brings them back until the next change.
 */
export function labPanel(opts) {
  const storageKey = opts.filename ? `lab.${opts.filename}` : null;
  const saved = storageKey ? (storeGet(storageKey, null) || {}) : {};
  const steps = opts.procedure || [];
  const columns = opts.columns.map((c) => ({ ...c, label: tr(c.label) }));
  const text = (v) => (typeof v === 'string' ? v : '');

  const blank = () => ({ rows: [], predict: '', conclude: '', checks: new Array(steps.length).fill(false), axes: null });
  let state = {
    ...blank(),
    rows: Array.isArray(saved.rows) ? saved.rows : [],
    predict: text(saved.predict),
    conclude: text(saved.conclude),
    axes: saved.axes || null,
  };
  if (Array.isArray(saved.checks) && saved.checks.length === steps.length) state.checks = saved.checks.slice();
  const hadRestoredData = state.rows.length > 0 || !!state.predict || !!state.conclude || state.checks.some(Boolean);
  const save = () => { if (storageKey) storeSet(storageKey, state); };

  // Only numbers take the decimal comma: a text may be Python code, a list or an interval, where a point is a point.
  const cell = (col, v) => {
    if (v == null) return '–';
    let shown = v;
    // A row saved by an older version of the sim can hold a text where there is a number now.
    try { if (col.format) shown = col.format(v); } catch { /* shown as it was saved */ }
    return typeof v === 'number' ? localNumbers(shown, v) : String(shown);
  };

  const wrap = make('div', 'lab-panel');
  wrap.appendChild(make('h4', 'lab-panel__title', tr(opts.title) || t('lab.badge')));
  let part = 0;
  const section = (name, ...kids) => {
    const s = make('section', 'lab-part');
    s.append(make('h5', 'lab-part__title', `${++part}. ${name}`), ...kids);
    wrap.appendChild(s);
    return s;
  };

  // 1. Prediction
  const predictBox = answerBox('predict', t('lab.predictHint'));
  if (opts.predict) section(t('lab.predict'), make('p', 'lab-predict', tr(opts.predict)), predictBox).classList.add('lab-part--predict');

  // 2. Steps
  const ticks = [];
  if (steps.length) {
    const ol = make('ol', 'lab-procedure');
    steps.forEach((step, i) => {
      const li = document.createElement('li');
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.addEventListener('change', () => { state.checks[i] = box.checked; changed(); });
      label.append(box, make('span', '', tr(step)));
      li.appendChild(label);
      ol.appendChild(li);
      ticks.push({ li, box });
    });
    section(t('lab.steps'), ol).classList.add('lab-part--steps');
  }

  // 3. Measurements: button, table, graph
  const recordBtn = button(t('lab.record'), record, 'btn btn--primary lab-record');
  const table = make('table', 'lab-table');
  const head = document.createElement('tr');
  head.append(make('th', '', '#'), ...columns.map((c) => make('th', '', c.label)), make('th'));
  table.createTHead().appendChild(head);
  const body = table.createTBody();
  const tableWrap = make('div', 'lab-table-wrap');
  tableWrap.tabIndex = 0; // scrolls sideways on a phone: the keyboard must reach it
  tableWrap.setAttribute('role', 'region');
  tableWrap.setAttribute('aria-label', t('lab.table'));
  tableWrap.appendChild(table);
  const graph = make('div', 'lab-graph');
  section(t('lab.measure'), recordBtn, tableWrap, graph).classList.add('lab-part--measure');

  // 4. Conclusion, with the prediction beside it
  const recall = make('p', 'lab-recall');
  const concludeBox = answerBox('conclude', t('lab.concludeHint'));
  section(t('lab.conclude'), recall, make('p', 'lab-predict', tr(opts.conclude) || t('lab.concludePrompt')), concludeBox)
    .classList.add('lab-part--conclude');

  // Buttons
  const buttons = make('div', 'ctrl-row lab-buttons');
  buttons.append(
    button(t('lab.printResults'), () => print(false)),
    button(t('lab.printBlank'), () => print(true)),
    button('↓ CSV', exportCSV),
    button(t('lab.clear'), clear),
  );
  const hint = make('p', 'lab-saved-hint', storageKey ? t(hadRestoredData ? 'lab.restored' : 'lab.saved') : '');
  const live = make('p', 'visually-hidden');
  live.setAttribute('role', 'status');
  wrap.append(buttons, hint, live);
  render();

  function answerBox(field, placeholder) {
    const box = make('textarea', `lab-predict-input lab-answer--${field}`);
    box.rows = 2;
    box.placeholder = placeholder;
    box.setAttribute('aria-label', t(`lab.${field}`));
    box.addEventListener('input', () => { state[field] = box.value; changed({ boxes: false }); });
    return box;
  }

  function changed({ boxes = true } = {}) {
    save();
    if (storageKey) hint.textContent = t('lab.saved');
    render(boxes);
  }

  function render(boxes = true) {
    if (boxes) { predictBox.value = state.predict; concludeBox.value = state.conclude; }
    ticks.forEach(({ li, box }, i) => { box.checked = !!state.checks[i]; li.classList.toggle('done', box.checked); });
    recall.hidden = !opts.predict || !state.predict.trim();
    recall.textContent = t('lab.yourPrediction', { text: state.predict.trim() });
    renderRows();
    renderGraph();
  }

  function renderRows() {
    body.textContent = '';
    if (!state.rows.length) {
      const td = make('td', 'lab-empty', t('lab.empty'));
      td.colSpan = columns.length + 2;
      body.insertRow().appendChild(td);
      return;
    }
    state.rows.forEach((r, i) => {
      const line = body.insertRow();
      line.append(make('td', 'lab-num', i + 1), ...columns.map((c) => make('td', '', cell(c, r[c.key]))));
      const del = button('×', () => {
        state.rows.splice(i, 1);
        changed();
        say(t('lab.deleted', { n: i + 1 }));
        (body.querySelectorAll('.lab-del')[Math.min(i, state.rows.length - 1)] ?? recordBtn).focus();
      }, 'lab-del');
      del.title = t('lab.deleteRow', { n: i + 1 });
      del.setAttribute('aria-label', del.title);
      line.insertCell().appendChild(del);
    });
  }

  // The two columns drawn: the student's choice, else the sim's, else the first two that change from row to row. Where the
  // student has kept the sim's x the same in all rows, the first column that does change takes its place.
  function axes() {
    const usable = plottable(columns, state.rows);
    const ok = (a) => a && usable.some((c) => c.key === a.x) && usable.some((c) => c.key === a.y);
    if (ok(state.axes)) return { usable, ...state.axes };
    const changing = usable.filter((c) => new Set(state.rows.map((r) => r[c.key])).size > 1).map((c) => c.key);
    if (ok(opts.graph)) {
      const { x, y } = opts.graph;
      return { usable, x: changing.includes(x) ? x : changing.find((k) => k !== y) ?? x, y };
    }
    return changing.length > 1 ? { usable, x: changing[0], y: changing[1] } : null;
  }

  function renderGraph() {
    graph.textContent = '';
    if (opts.graph === false) return;
    const a = axes();
    if (!a) {
      const numbers = columns.filter((c) => state.rows.some((r) => Number.isFinite(r[c.key]))).length;
      if (numbers > 1) graph.appendChild(make('p', 'lab-graph__hint', t('lab.graphLater')));
      return;
    }
    const pickers = make('div', 'lab-graph__axes');
    for (const axis of ['y', 'x']) {
      const label = make('label', '', t(`lab.axis.${axis}`));
      const sel = document.createElement('select');
      for (const c of a.usable) sel.add(new Option(c.label, c.key, false, c.key === a[axis]));
      sel.addEventListener('change', () => { state.axes = { x: a.x, y: a.y, [axis]: sel.value }; changed(); graph.querySelectorAll('select')[axis === 'y' ? 0 : 1].focus(); });
      label.appendChild(sel);
      pickers.appendChild(label);
    }
    graph.append(plot(a), pickers);
  }
  // A function, not a const: the first render() runs above this line, and with saved rows it already draws the graph.
  function plot(a) {
    return scatter(state.rows, columns.find((c) => c.key === a.x), columns.find((c) => c.key === a.y));
  }

  // Screen readers hear it from here; the page shows it beside the second Record button.
  function say(text) {
    live.textContent = text;
    wrap.dispatchEvent(new CustomEvent('lab:said', { bubbles: true, detail: text }));
  }

  let flashing = 0;
  function refuse(msg) {
    recordBtn.textContent = `! ${msg.slice(0, 60)}`;
    recordBtn.classList.add('btn--error');
    clearTimeout(flashing);
    flashing = setTimeout(() => { recordBtn.textContent = t('lab.record'); recordBtn.classList.remove('btn--error'); }, 2400);
    say(msg);
  }

  function record() {
    if (!opts.source) return;
    let row;
    try {
      row = opts.source();
    } catch (err) {
      // `throw new Error('Run it first')` is a sim's way to refuse. Anything else (TypeError, …) is a mistake in the code.
      const refusal = err?.constructor === Error;
      if (!refusal) console.error('Lab source() threw:', err);
      refuse(refusal && err.message ? err.message : t('lab.nothing'));
      return;
    }
    if (!row) { refuse(t('lab.nothing')); return; }
    state.rows.push(row);
    changed();
    tableWrap.scrollTop = tableWrap.scrollHeight;
    say(t('lab.recorded', { n: state.rows.length, values: columns.map((c) => `${c.label} ${cell(c, row[c.key])}`).join(', ') }));
  }

  function clear() {
    const before = state;
    state = blank();
    changed();
    const undo = button(t('lab.undo'), () => { state = before; changed(); say(t('lab.restored')); recordBtn.focus(); }, 'lab-undo');
    say(t('lab.cleared'));
    hint.textContent = `${t('lab.cleared')} `;
    hint.appendChild(undo);
  }

  function print(empty) {
    const a = !empty && opts.graph !== false ? axes() : null;
    printSheet({
      from: wrap,
      lab: tr(opts.title),
      empty,
      predict: opts.predict && { question: tr(opts.predict), answer: state.predict },
      steps: steps.map(tr),
      columns: columns.map((c) => c.label),
      rows: empty ? Array.from({ length: opts.sheetRows || 7 }, () => columns.map(() => '')) : state.rows.map((r) => columns.map((c) => cell(c, r[c.key]))),
      graph: a && plot(a),
      wantsGraph: opts.graph !== false,
      conclude: { question: tr(opts.conclude) || t('lab.concludePrompt'), answer: state.conclude },
    });
  }

  function exportCSV() {
    if (!state.rows.length) { refuse(t('lab.nothing')); return; }
    const quote = (v) => (v == null ? '' : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
    const lines = [['#', ...columns.map((c) => c.label)], ...state.rows.map((r, i) => [i + 1, ...columns.map((c) => r[c.key])])];
    // The mark at the start tells spreadsheet programs that the file is UTF-8 (λ, °, ²).
    const url = URL.createObjectURL(new Blob([`\ufeff${lines.map((l) => l.map(quote).join(',')).join('\n')}`], { type: 'text/csv' }));
    const a = make('a');
    a.href = url;
    a.download = opts.filename || 'lab-data.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return {
    el: wrap,
    record,
    clear,
    getRows: () => state.rows.slice(),
    setRows(next) { state.rows = next.slice(); changed(); },
    hadRestoredData,
  };
}

function make(tag, className = '', content = null) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (content != null) el.textContent = content;
  return el;
}

function button(label, onClick, className = 'btn') {
  const b = make('button', className, label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}
