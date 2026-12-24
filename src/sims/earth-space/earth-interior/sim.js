import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';

// Layer boundaries (depth in km, 6371 = center)
const LAYERS = [
  { name: 'Crust',         start: 0,    end: 35,    color: '#92400e', state: 'solid' },
  { name: 'Upper mantle',  start: 35,   end: 660,   color: '#dc2626', state: 'plastic' },
  { name: 'Lower mantle',  start: 660,  end: 2890,  color: '#fbbf24', state: 'plastic' },
  { name: 'Outer core',    start: 2890, end: 5150,  color: '#fde047', state: 'liquid Fe/Ni' },
  { name: 'Inner core',    start: 5150, end: 6371,  color: '#fef9c3', state: 'solid Fe/Ni' },
];

// Pressure and density follow PREM, the standard model of the Earth's inside (Dziewonski & Anderson, 1981); the
// temperature is an estimate: about 25 K per km through the crust, a jump at the core and about 5,500 K at the centre.
// Between two depths of a table the value runs along a straight line.
const TEMPERATURE_K = [[0, 288], [35, 1163], [660, 1900], [2700, 2700], [2890, 3900], [5150, 5200], [6371, 5500]];
const PRESSURE_GPA = [[0, 0], [35, 1], [220, 7.1], [400, 13.4], [660, 23.4], [1000, 38.6], [1500, 62.1], [2000, 87], [2500, 113.5],
  [2890, 135.8], [3500, 198.7], [4000, 246], [4500, 287.2], [5150, 329.1], [5700, 353.4], [6371, 364.1]];
const DENSITY = [[0, 2700], [35, 2900], [35, 3380], [220, 3400], [400, 3540], [400, 3720], [660, 3990], [660, 4380], [1500, 4860], [2890, 5570],
  [2890, 9900], [4000, 11320], [5150, 12170], [5150, 12760], [6371, 13090]];
function at(table, depth) {
  let i = table.length - 2;
  while (i > 0 && table[i][0] > depth) i--;
  const [[d0, v0], [d1, v1]] = [table[i], table[i + 1]];
  return v0 + ((v1 - v0) * (depth - d0)) / (d1 - d0);
}
const tempAt = (depth) => at(TEMPERATURE_K, depth);
const pressureGPa = (depth) => at(PRESSURE_GPA, depth);
const densityKgM3 = (depth) => at(DENSITY, depth);
function layerOf(depth) {
  for (const l of LAYERS) if (depth >= l.start && depth < l.end) return l;
  return LAYERS[LAYERS.length - 1];
}

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = { depth: 100 };
  let drag = false;

  function place() {
    const W = cv.width, H = cv.height, wide = W > H * 1.3;
    return { wide, cx: wide ? W * 0.31 : W / 2, cy: H / 2 + 4, earthR: Math.min(W, H) * 0.44 };
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Earth cross-section as concentric circles
    const { wide, cx, cy, earthR } = place();
    // From the crust to the inner core: each smaller disc lies on top of the bigger one.
    for (const l of LAYERS) {
      const rOuter = earthR * (1 - l.start / 6371);
      ctx.fillStyle = l.color;
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 0.5;
    for (const l of LAYERS) {
      const rOuter = earthR * (1 - l.start / 6371);
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Probe at radius corresponding to depth
    const probeR = earthR * (1 - params.depth / 6371);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy - earthR - 10);
    ctx.lineTo(cx, cy - probeR);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(cx, cy - probeR, 6, 0, Math.PI * 2);
    ctx.fill();

    // Numbers under the picture; the names of the layers beside the Earth, or under it on a phone.
    const layer = layerOf(params.depth), T = tempAt(params.depth);
    const line = (color, text, x, y, font = 'bold 14px ui-monospace, Menlo, Consolas, monospace') => {
      ctx.fillStyle = color;
      ctx.font = font;
      ctx.fillText(text, x, y);
    };
    cv.readout(0, 0, W, 400);
    line(layer.color, layer.name, 16, 20);
    line('#fff', `State: ${layer.state}`, 150, 20);
    line('#fff', `Depth: ${params.depth.toFixed(0)} km`, 16, 40);
    line('#ef4444', `Temp: ${T.toFixed(0)} K (${(T - 273).toFixed(0)} °C)`, 16, 60);
    line('#fbbf24', `Pressure: ${pressureGPa(params.depth).toFixed(1)} GPa`, 16, 80);
    line('#3b82f6', `Density: ${(densityKgM3(params.depth) / 1000).toFixed(1)} g/cm³`, 16, 100);
    if (wide) cv.readout(0, 0, 0, 0);
    LAYERS.forEach((l, i) => {
      const x = wide ? W * 0.62 : 16, y = wide ? H / 2 + (i - 2) * 30 : 130 + i * 20;
      ctx.fillStyle = l.color;
      ctx.fillRect(x, y - 10, 16, 12);
      line('#fff', `${l.name} (${l.start}–${l.end} km)`, x + 26, y, `${l === layer ? 'bold ' : ''}14px system-ui, -apple-system, Roboto, sans-serif`);
    });
  }

  // drag
  function localPos(e) {
    const rect = cv.canvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * cv.width / rect.width, y: (e.clientY - rect.top) * cv.height / rect.height };
  }
  cv.canvas.style.cursor = 'pointer';
  cv.canvas.style.touchAction = 'none'; // let touch drags reach the canvas instead of scrolling
  cv.canvas.addEventListener('pointerdown', () => { drag = true; });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = localPos(e);
    const { cx, cy, earthR } = place();
    const dx = p.x - cx, dy = p.y - cy;
    const r = Math.hypot(dx, dy);
    const depth = Math.max(0, Math.min(6371, 6371 * (1 - r / earthR)));
    params.depth = depth;
  });
  window.addEventListener('pointerup', () => { drag = false; });

  // controls
  const dS = slider({ label: 'Depth (km)', min: 0, max: 6371, step: 1, value: params.depth,
    onInput: (v) => { params.depth = v; } });
  const presetRow = document.createElement('div');
  presetRow.className = 'ctrl-row';
  for (const [name, d] of [['Surface', 0], ['Mantle', 1500], ['Outer core', 4000], ['Inner core', 5800]]) {
    const b = button({ label: name, onClick: () => { params.depth = d; dS.value = d; } });
    presetRow.appendChild(b.el);
  }
  ctrlPanel.append(dS.el, presetRow);

  const animator = loop(() => { dS.value = Math.round(params.depth); draw(); });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
