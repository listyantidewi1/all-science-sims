import { t } from '../i18n/index.js';
import { getRoute, href } from './routes.js';

// Squares of 5 mm to draw a graph on, with thicker axes.
const line = (d, width, colour) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}"/>`;
const GRID = `<svg class="print-sheet__grid" viewBox="-1 -1 122 52" aria-hidden="true">${line(
  [...Array.from({ length: 24 }, (_, i) => `M${(i + 1) * 5} 0V50`), ...Array.from({ length: 10 }, (_, i) => `M0 ${i * 5}H120`)].join(''), 0.15, '#999')}${line('M0 0V50H120', 0.5, '#000')}</svg>`;

/**
 * printSheet — one page for paper or PDF: the student's results, or an empty worksheet for a class without enough devices.
 * It is built only while the print window is open. Name, class and date are lines to write on: nothing is asked or stored.
 */
export function printSheet({ from, lab, empty, predict, steps, columns, rows, graph, wantsGraph, conclude }) {
  const stage = from.closest('.sim-stage');
  const sheet = document.createElement('article');
  sheet.className = 'print-sheet';
  const add = (tag, className, text, parent = sheet) => {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text != null) e.textContent = text;
    parent.appendChild(e);
    return e;
  };
  const answer = (text, lines, parent = sheet) => {
    if (!empty && text && text.trim()) add('p', 'print-sheet__answer', text.trim(), parent);
    else for (let i = 0; i < lines; i++) add('div', 'print-sheet__line', null, parent);
  };
  let n = 0;
  const heading = (key, parent) => add('h2', '', `${++n}. ${t(key)}`, parent);

  add('h1', '', stage?.dataset.title || document.title);
  add('p', 'print-sheet__lab', [lab, `${location.host}${href(getRoute().parts)}`].filter(Boolean).join(' · '));
  const who = add('div', 'print-sheet__who');
  for (const key of ['sheet.name', 'sheet.class', 'sheet.date']) add('span', '', t(key), who);

  if (predict) { heading('lab.predict'); add('p', '', predict.question); answer(predict.answer, 2); }
  if (steps.length) {
    heading('lab.steps');
    const ol = add('ol');
    for (const s of steps) add('li', '', s, ol);
  }

  heading('lab.measure');
  const table = add('table');
  const head = add('tr', '', null, table.createTHead());
  for (const c of ['#', ...columns]) add('th', '', c, head);
  const body = table.createTBody();
  rows.forEach((r, i) => { const line = add('tr', '', null, body); for (const v of [i + 1, ...r]) add('td', '', v, line); });
  const canvas = stage?.querySelector('canvas');
  if (!empty) {
    const pair = add('div', 'print-sheet__pair'); // the graph, and the picture as it is now
    if (graph) pair.appendChild(graph);
    if (canvas?.width) {
      const img = add('img', '', null, pair);
      img.alt = '';
      img.src = opaque(canvas).toDataURL();
    }
    const numbers = canvas?.parentElement.querySelector('.sim-readout');
    if (numbers) add('p', 'print-sheet__numbers', [...numbers.querySelectorAll('p')].map((p) => p.innerText.trim()).filter(Boolean).join(' · '));
  }
  if (empty && wantsGraph) sheet.insertAdjacentHTML('beforeend', GRID);

  const end = add('section');
  heading('lab.conclude', end);
  add('p', '', conclude.question, end);
  answer(conclude.answer, 4, end);

  const root = document.documentElement;
  for (const old of document.querySelectorAll('.print-sheet')) old.remove(); // left behind where printing is blocked
  const done = () => { sheet.remove(); root.classList.remove('is-printing-sheet'); window.removeEventListener('afterprint', done); };
  document.body.appendChild(sheet);
  root.classList.add('is-printing-sheet');
  window.addEventListener('afterprint', done);
  const img = sheet.querySelector('img');
  (img ? img.decode().catch(() => {}) : Promise.resolve()).then(() => { try { window.print(); } catch { done(); } });
}

/** The picture on its own background: many sims draw light lines on a transparent canvas, which vanish on white paper. */
function opaque(canvas) {
  const copy = document.createElement('canvas');
  copy.width = canvas.width;
  copy.height = canvas.height;
  const ctx = copy.getContext('2d');
  ctx.fillStyle = background(canvas);
  ctx.fillRect(0, 0, copy.width, copy.height);
  ctx.drawImage(canvas, 0, 0);
  return copy;
}
function background(el) {
  for (let e = el; e; e = e.parentElement) {
    const colour = getComputedStyle(e).backgroundColor;
    if (colour && colour !== 'transparent' && !/, 0\)$/.test(colour)) return colour;
  }
  return '#fff';
}
