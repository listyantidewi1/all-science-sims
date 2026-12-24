/**
 * readout — the numbers that belong to a picture, as text under it.
 *
 * A box with numbers on the canvas hides what is drawn there, and on a phone its letters are tiny. So a sim calls
 * `cv.readout(x, y, w, h)` where it would have filled that box, and goes on as before: what it writes in the box right
 * after that becomes lines of text under the picture, in the same colours. Small rectangles, lines and dots in the box
 * (the key of a chart) become coloured marks. The box ends with the first thing that is drawn outside it, or when the
 * drawing function is done. `cv.readout()` without a box takes the lines away.
 */
const PATH = ['moveTo', 'lineTo', 'arc', 'arcTo', 'ellipse', 'rect', 'roundRect', 'closePath', 'quadraticCurveTo', 'bezierCurveTo'];
const REST = ['strokeText', 'strokeRect', 'clearRect', 'drawImage', 'putImageData', 'clip'];
const BACK = [11, 18, 32]; // the colour of the panel, as in layout.css

export function readout(canvas, ctx) {
  let panel = null, boxes = [], box = null, path = [], before = null, waiting = false, shown = '';

  /** A place in the units that the box was given in; null when the text or line is turned. */
  function place(x, y) {
    const m = ctx.getTransform(), o = box.m;
    return m.b || m.c ? null : { x: (m.a * x + m.e - o.e) / o.a, y: (m.d * y + m.f - o.f) / o.d };
  }
  function within(x, y, w = 0, h = 0) {
    const p = place(x, y), q = place(x + w, y + h);
    return p && Math.min(p.x, q.x) >= box.x - 4 && Math.max(p.x, q.x) <= box.x + box.w && Math.min(p.y, q.y) >= box.y - 2 && Math.max(p.y, q.y) <= box.y + box.h + 10 ? p : null;
  }
  const mark = (p, color) => box.items.push({ x: p.x, y: p.y, color, text: null });

  const inBox = {
    fillText(text, x, y) {
      const p = within(x, y);
      if (!p) return false;
      if (String(text).trim()) box.items.push({ x: p.x, y: p.y, color: ctx.fillStyle, text: String(text).trim(), bold: /\b(bold|[6-9]00)\b/.test(ctx.font) });
      return true;
    },
    fillRect(x, y, w, h) {
      const p = Math.abs(w) <= 40 && Math.abs(h) <= 24 && within(x, y, w, h);
      if (p) mark({ x: p.x, y: p.y + h }, ctx.fillStyle);
      return Boolean(p);
    },
    beginPath() { path = [['beginPath', []]]; return true; },
    fill: (...a) => !a.some((v) => typeof v === 'object') && shape(ctx.fillStyle),
    stroke: (...a) => !a.length && shape(ctx.strokeStyle),
  };
  for (const name of PATH) inBox[name] = (...a) => { path.push([name, a]); return true; };
  for (const name of REST) inBox[name] = () => false;

  /** A path that lies in the box is a mark of a key. */
  function shape(color) {
    const points = path.filter(([, a]) => a.length >= 2).map(([name, a]) => (within(a[0], a[1], ...(name === 'rect' || name === 'roundRect' ? [a[2], a[3]] : []))));
    if (!points.length || points.includes(null)) return false;
    mark({ x: Math.min(...points.map((p) => p.x)), y: Math.max(...points.map((p) => p.y)) + 4 }, color);
    return true;
  }

  function open(x, y, w, h) {
    box = { x, y, w, h, m: ctx.getTransform(), items: [] };
    boxes.push(box);
    path = [];
    before = {};
    for (const name of Object.keys(inBox)) {
      before[name] = Object.getOwnPropertyDescriptor(ctx, name);
      ctx[name] = (...args) => {
        if (inBox[name](...args)) return undefined;
        const drawn = path;
        close();
        for (const [step, a] of drawn) ctx[step](...a);
        return ctx[name](...args);
      };
    }
  }
  function close() {
    if (!box) return;
    for (const [name, old] of Object.entries(before)) { delete ctx[name]; if (old) Object.defineProperty(ctx, name, old); }
    box = null;
  }

  function show() {
    waiting = false;
    close();
    const all = boxes.map((b) => rows(b.items)).filter((r) => r.length), now = JSON.stringify(all);
    boxes = [];
    if (now === shown) return;
    if (!panel) {
      if (!all.length || !canvas.isConnected) return;
      panel = document.createElement('div');
      panel.className = 'sim-readout';
      canvas.after(panel);
    }
    shown = now;
    fit(panel, all, 'div', (part, r) => fit(part, r, 'p', (line, items) => fit(line, items, 'span', (el, item) => {
      const css = item.text === null ? `background:${item.color}` : `color:${legible(item.color)}`;
      if (el.style.cssText !== css) el.style.cssText = css;
      if (el.className !== (item.text === null ? 'is-mark' : item.bold ? 'is-bold' : '')) el.className = item.text === null ? 'is-mark' : item.bold ? 'is-bold' : '';
      if (el.textContent !== (item.text ?? '')) el.textContent = item.text ?? '';
    })));
    // A line that comes and goes must not make the page jump.
    const lines = Math.max(0, ...all.map((r) => r.length));
    if (lines > (panel.lines || 0)) { panel.lines = lines; panel.style.setProperty('--lines', lines); }
  }

  const start = (x, y, w, h) => {
    close();
    if (!waiting) { waiting = true; queueMicrotask(show); }
    if (w) open(x, y, w, h);
  };
  start.remove = () => { close(); panel?.remove(); };
  return start;
}

/** What was written at about the same height is one line, from left to right. */
function rows(items) {
  const lines = [];
  for (const item of [...items].sort((a, b) => a.y - b.y)) {
    const line = lines.at(-1);
    if (line && item.y - line.y < 8) line.items.push(item); else lines.push({ y: item.y, items: [item] });
  }
  return lines.map((l) => l.items.sort((a, b) => a.x - b.x).map(({ color, text, bold }) => ({ color, text, bold })));
}

/** Gives `parent` one child per entry of `list`, keeps the ones that are there, and fills them. */
function fit(parent, list, tag, fill) {
  while (parent.childNodes.length > list.length) parent.lastChild.remove();
  while (parent.childNodes.length < list.length) parent.appendChild(document.createElement(tag));
  list.forEach((entry, i) => fill(parent.childNodes[i], entry));
}

const known = new Map();
/** The same colour, made lighter until it can be read on the panel. */
function legible(color) {
  if (known.has(color)) return known.get(color);
  let c = /^#[\da-f]{6}$/i.test(color) ? [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)) : null;
  if (!c) {
    const n = (String(color).match(/[\d.]+/g) || [255, 255, 255]).map(Number), a = n[3] ?? 1;
    c = n.slice(0, 3).map((v, i) => v * a + BACK[i] * (1 - a));
  }
  const light = (rgb) => { const [r, g, b] = rgb.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05; };
  while (light(c) / light(BACK) < 6) c = c.map((v) => v + (255 - v) * 0.12 + 0.5);
  const out = `rgb(${c.map((v) => Math.min(255, Math.round(v))).join(' ')})`;
  known.set(color, out);
  return out;
}
