import { createCanvas } from '../../../lib/canvas.js';
import { raster } from '../../../lib/raster.js';
import { slider, button, row } from '../../../lib/controls.js';

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 1 });

  const params = {
    cx: -0.5,    // center
    cy: 0,
    zoom: 1,     // 1 = full set view
    maxIter: 100,
  };

  let dirty = true, drawn = -1;
  const cells = raster();

  // From dark blue through light blue and white to gold and back: a colour for every escape time, without hard steps.
  const STOPS = [[4, 12, 48], [22, 92, 178], [214, 240, 250], [250, 176, 40], [92, 28, 8], [4, 12, 48]];
  function colour(n) {
    const t = ((Math.sqrt(n) * 0.36) % 1) * (STOPS.length - 1), i = Math.floor(t), f = t - i;
    return STOPS[i].map((v, k) => v + (STOPS[i + 1][k] - v) * f);
  }

  function compute() {
    const W = Math.round(cv.width), H = Math.round(cv.height);
    const range = 3.0 / params.zoom;
    const xMin = params.cx - range / 2;
    const yMin = params.cy - range / 2;
    const dx = range / W;
    const dy = range / H;
    cells.paint(W, H, (px, py) => {
      const cx = xMin + px * dx, cy = yMin + py * dy;
      let zx = 0, zy = 0, iter = 0;
      while (iter < params.maxIter && zx * zx + zy * zy < 4) {
        const t = zx * zx - zy * zy + cx;
        zy = 2 * zx * zy + cy;
        zx = t;
        iter++;
      }
      if (iter === params.maxIter) return [0, 0, 0];
      // Two more steps, then the size of z tells how far between two whole numbers the escape lies.
      for (let k = 0; k < 2; k++) { const t = zx * zx - zy * zy + cx; zy = 2 * zx * zy + cy; zx = t; }
      return colour(Math.max(0, iter + 3 - Math.log2(Math.log2(zx * zx + zy * zy) / 2)));
    });
  }

  function render() {
    const ctx = cv.ctx;
    if (dirty) compute();
    cells.draw(ctx, 0, 0, cv.width, cv.height);

    cv.readout(8, 8, 320, 28);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(`zoom: ${params.zoom.toFixed(2)}×    center: (${params.cx.toFixed(4)}, ${params.cy.toFixed(4)})    iter: ${params.maxIter}`, 16, 28);

    dirty = false;
    drawn = cv.resizes;
  }

  function localPos(e) {
    const rect = cv.canvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * cv.width / rect.width, y: (e.clientY - rect.top) * cv.height / rect.height };
  }
  cv.canvas.style.cursor = 'crosshair';
  cv.canvas.addEventListener('click', (e) => {
    const p = localPos(e);
    const range = 3.0 / params.zoom;
    const x = (p.x / cv.width - 0.5) * range + params.cx;
    const y = (p.y / cv.height - 0.5) * range + params.cy;
    params.cx = x;
    params.cy = y;
    params.zoom *= 2;
    dirty = true;
  });

  // controls
  const itS = slider({ label: 'Max iterations', min: 20, max: 500, step: 10, value: params.maxIter,
    onInput: (v) => { params.maxIter = v; dirty = true; } });
  const resetB = button({ label: 'Reset view', primary: true, onClick: () => {
    params.cx = -0.5; params.cy = 0; params.zoom = 1;
    dirty = true;
  } });
  const zoomOutB = button({ label: 'Zoom out 2×', onClick: () => {
    params.zoom = Math.max(0.5, params.zoom / 2);
    dirty = true;
  } });
  ctrlPanel.append(itS.el, row(resetB, zoomOutB));

  let raf = 0;
  function tick() {
    if (drawn !== cv.resizes) dirty = true; // a new size empties the canvas
    if (dirty) render();
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  return () => { cancelAnimationFrame(raf); cv.destroy(); };
}
