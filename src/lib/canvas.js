import { readout } from './readout.js';

/**
 * createCanvas — DPR-aware canvas with auto-resize.
 * Returns { canvas, ctx, width, height, resizes, at, readout, destroy }.
 * width/height are the units a sim draws in: CSS pixels, except on a phone (below); the buffer has the screen's pixels.
 * `resizes` goes up with every resize, which empties the canvas: a sim that does not draw every frame has to draw then.
 * `at(event)` gives the place of a pointer in the same units. `readout(x, y, w, h)` turns a box of numbers on the picture
 * into text under it (readout.js).
 *
 * Pass `aspect` (e.g. 16/9) to keep a ratio inside the parent. On a phone a wide picture would be 360 × 200 pixels, too
 * small for a drawing with labels: there it becomes nearly square, the sim draws on a sheet PHONE_SHEET units wide that is
 * shown a little smaller, and `readable()` looks after the letters. A sim that has its own layout for phones passes a
 * function (width) => ratio: it gets the real pixels, and is asked again when the phone is turned.
 */
const PHONE_SHEET = 460, PHONE_ASPECT = 0.95;

export function createCanvas(parent, { aspect = null } = {}) {
  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.display = 'block';
  parent.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const state = { canvas, ctx, width: 0, height: 0, resizes: 0, readout: readout(canvas, ctx), destroy: null };
  let size = '';

  const resize = () => {
    const cssW = parent.clientWidth || 600;
    const phone = typeof aspect === 'number' && cssW < PHONE_SHEET;
    const wide = phone && aspect > 1.2;
    const ratio = typeof aspect === 'function' ? aspect(cssW) : wide ? PHONE_ASPECT : aspect;
    const cssH = ratio ? Math.round(cssW / ratio) : (parent.clientHeight || Math.round(cssW * 0.6));
    const dpr = window.devicePixelRatio || 1;
    const now = `${cssW} ${cssH} ${dpr}`;
    if (now === size) return; // only the text under the picture changed
    size = now;
    canvas.unit = wide ? cssW / PHONE_SHEET : 1; // CSS pixels in one unit; handle.js needs it too
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = cssH + 'px';
    ctx.setTransform(dpr * canvas.unit, 0, 0, dpr * canvas.unit, 0, 0);
    state.width = cssW / canvas.unit;
    state.height = cssH / canvas.unit;
    if (phone) {
      readable(ctx);
      ctx.font = '10px sans-serif'; // what a canvas starts with: also the letters of a sim that sets no font must be large enough
    }
    state.resizes++;
  };
  state.at = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * state.width) / (r.width || 1), y: ((e.clientY - r.top) * state.height) / (r.height || 1) };
  };

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(parent);

  state.destroy = () => {
    ro.disconnect();
    state.readout.remove();
    canvas.remove();
  };
  return state;
}

const LEAST = 10; // CSS px: smaller letters cannot be read on a phone

/**
 * Sims set their letters for a wide picture. On a phone, letters are never drawn smaller than LEAST, and a text that sticks
 * out of the picture is moved back into it.
 */
function readable(ctx) {
  if (Object.hasOwnProperty.call(ctx, 'fillText')) return;
  const dpr = () => window.devicePixelRatio || 1, all = CanvasRenderingContext2D.prototype;
  const FONT = Object.getOwnPropertyDescriptor(all, 'font');
  Object.defineProperty(ctx, 'font', {
    configurable: true,
    get: () => FONT.get.call(ctx),
    set(font) {
      const m = ctx.getTransform(), least = LEAST / (Math.hypot(m.a, m.b) / dpr() || 1);
      FONT.set.call(ctx, String(font).replace(/(\d*\.?\d+)px/, (px, n) => (n < least ? `${least.toFixed(2)}px` : px)));
    },
  });
  for (const name of ['fillText', 'strokeText']) {
    const draw = all[name];
    ctx[name] = (text, x, y, max) => {
      const m = ctx.getTransform();
      if (m.b || m.c || m.a <= 0) return max === undefined ? draw.call(ctx, text, x, y) : draw.call(ctx, text, x, y, max);
      const t = ctx.measureText(text), W = (ctx.canvas.width - 4) / m.a, k = Math.min(1, W / (t.width || 1), (max ?? Infinity) / (t.width || 1));
      const left = (x - t.actualBoundingBoxLeft * k) * m.a + m.e, right = (x + t.actualBoundingBoxRight * k) * m.a + m.e;
      const top = (y - t.actualBoundingBoxAscent) * m.d + m.f, bottom = (y + t.actualBoundingBoxDescent) * m.d + m.f;
      return draw.call(ctx, text, x + inside(left, right, ctx.canvas.width) / m.a, y + inside(top, bottom, ctx.canvas.height) / m.d, ...(k < 1 ? [t.width * k] : []));
    };
  }
}
/** How far to move [from, to] so that it lies within 0 … size; nothing when it is almost outside, on its way out. */
function inside(from, to, size) {
  const edge = 2, visible = Math.min(to, size) - Math.max(from, 0);
  if (visible < (to - from) * 0.35) return 0;
  return from < edge ? edge - from : to > size - edge ? size - edge - to : 0;
}

/**
 * loop — requestAnimationFrame loop with delta-time, pause/resume, and reduced-motion respect.
 * step(dt, t) is called every frame with seconds since last frame and seconds since start.
 */
export function loop(step) {
  let raf = 0;
  let last = 0;
  let start = 0;
  let running = false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const frame = (ts) => {
    if (!running) return;
    if (!last) { last = ts; start = ts; }
    const dt = Math.min(0.05, (ts - last) / 1000);
    const t = (ts - start) / 1000;
    last = ts;
    step(dt, t);
    raf = requestAnimationFrame(frame);
  };

  return {
    start() {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
      last = 0;
    },
    isRunning() { return running; },
    reduceMotion: reduce,
  };
}
