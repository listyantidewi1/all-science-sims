import { createCanvas } from '../../../lib/canvas.js';
import { slider, button, row, toggle } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';

import { num, tr } from '../../../i18n/index.js';

const L = (en, id) => ({ en, id });
const round = v => Math.round(v * 100) / 100;

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });

  const state = {
    points: seedPoints(),
    userSlope: 1,
    userIntercept: 0,
    showResiduals: true,
    showBestFit: true,
  };

  // World ranges
  const X_MIN = 0, X_MAX = 10, Y_MIN = 0, Y_MAX = 10;

  function seedPoints() {
    // Default scatter around y = 0.7x + 1.5
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const x = 1 + Math.random() * 8;
      const y = 0.7 * x + 1.5 + (Math.random() - 0.5) * 1.5;
      pts.push({ x: round(x), y: round(y) });
    }
    return pts;
  }

  function bestFit(pts) {
    if (pts.length < 2) return null;
    const n = pts.length;
    let sx = 0, sy = 0, sxy = 0, sxx = 0;
    for (const p of pts) { sx += p.x; sy += p.y; sxy += p.x * p.y; sxx += p.x * p.x; }
    const mx = sx / n, my = sy / n;
    const denom = sxx - n * mx * mx;
    if (Math.abs(denom) < 1e-9) return null;
    const m = (sxy - n * mx * my) / denom;
    const b = my - m * mx;
    return { m, b };
  }

  function ssr(pts, m, b) {
    let s = 0;
    for (const p of pts) {
      const e = p.y - (m * p.x + b);
      s += e * e;
    }
    return s;
  }

  function w2sX(x, W) { return ((x - X_MIN) / (X_MAX - X_MIN)) * (W - 80) + 60; }
  function w2sY(y, H) { return H - 40 - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (H - 60); }
  function s2wX(sx, W) { return X_MIN + (sx - 60) / (W - 80) * (X_MAX - X_MIN); }
  function s2wY(sy, H) { return Y_MIN + (H - 40 - sy) / (H - 60) * (Y_MAX - Y_MIN); }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    // axes
    ctx.strokeStyle = 'rgba(120,130,150,0.4)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = w2sX(i, W);
      ctx.beginPath();
      ctx.moveTo(x, w2sY(0, H));
      ctx.lineTo(x, w2sY(10, H));
      ctx.stroke();
      const y = w2sY(i, H);
      ctx.beginPath();
      ctx.moveTo(w2sX(0, W), y);
      ctx.lineTo(w2sX(10, W), y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(120,130,150,0.9)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w2sX(0, W), w2sY(0, H));
    ctx.lineTo(w2sX(10, W), w2sY(0, H));
    ctx.moveTo(w2sX(0, W), w2sY(0, H));
    ctx.lineTo(w2sX(0, W), w2sY(10, H));
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px system-ui';
    for (let i = 0; i <= 10; i+=2) {
      ctx.fillText(String(i), w2sX(i,W)-4, w2sY(0,H)+16);
      ctx.fillText(String(i), w2sX(0,W)-22, w2sY(i,H)+4);
    }
    ctx.fillText('x', W-16, H-15);
    ctx.fillText('y', 26, 18);
    ctx.save();
    ctx.beginPath();
    ctx.rect(w2sX(0,W),w2sY(10,H),W-80,H-60);
    ctx.clip();
    // residuals (user line)
    if (state.showResiduals) {
      ctx.strokeStyle = 'rgba(236,72,153,0.4)';
      ctx.lineWidth = 1;
      for (const p of state.points) {
        const yhat = state.userSlope * p.x + state.userIntercept;
        ctx.beginPath();
        ctx.moveTo(w2sX(p.x, W), w2sY(p.y, H));
        ctx.lineTo(w2sX(p.x, W), w2sY(yhat, H));
        ctx.stroke();
      }
    }

    // user line
    drawLine(ctx, state.userSlope, state.userIntercept, '#ec4899', W, H, 3);

    // best-fit line
    const bf = bestFit(state.points);
    if (state.showBestFit && bf) {
      drawLine(ctx, bf.m, bf.b, '#10b981', W, H, 2.5, [6, 4]);
    }

    ctx.restore();
    // points
    ctx.fillStyle = getComputedStyle(cv.canvas).getPropertyValue('--color-fg').trim() || '#e5e7eb';
    for (const p of state.points) {
      ctx.beginPath();
      ctx.arc(w2sX(p.x, W), w2sY(p.y, H), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    const equation = (m,b) => 'y = ' + num(m,2) + 'x ' + (b < 0 ? '− ' : '+ ') +
      num(Math.abs(b),2) + ' · SSR = ' + (state.points.length ? num(ssr(state.points,m,b),2) : '–');
    const lines = [tr(L('Your line','Garismu')) + ' · ' + equation(state.userSlope,state.userIntercept)];
    if (!bf) lines.push(tr(L('Use two different x values', 'Gunakan dua nilai x berbeda')));
    else if (state.showBestFit) lines.push(tr(L('Best fit','Garis terbaik')) + ' · ' + equation(bf.m,bf.b));
    cv.canvas.setAttribute('aria-label', lines.join('. '));
    cv.readout(0,0,W,56);
    ctx.fillStyle = '#fff';
    ctx.font = '14px system-ui';
    lines.forEach((text,i) => ctx.fillText(text,8,16+i*24));
    matchB.el.disabled = !bf || !state.showBestFit;
  }

  function drawLine(ctx, m, b, color, W, H, lw = 2, dash = []) {
    const x0 = X_MIN, x1 = X_MAX;
    const y0 = m * x0 + b;
    const y1 = m * x1 + b;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(w2sX(x0, W), w2sY(y0, H));
    ctx.lineTo(w2sX(x1, W), w2sY(y1, H));
    ctx.stroke();
    ctx.restore();
  }

  // Interactions: click to add, drag to move, right-click to remove
  let draggingIdx = -1;
  cv.canvas.style.cursor = 'crosshair';
  cv.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  function cursor(e) {
    const rect = cv.canvas.getBoundingClientRect();
    const sx = (e.clientX - rect.left) * cv.width / rect.width;
    const sy = (e.clientY - rect.top) * cv.height / rect.height;
    return { sx, sy, x: s2wX(sx, cv.width), y: s2wY(sy, cv.height) };
  }
  function findNearest(x, y, threshold = 0.5) {
    let best = -1, bestD = threshold;
    for (let i = 0; i < state.points.length; i++) {
      const d = Math.hypot(state.points[i].x - x, state.points[i].y - y);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }
  cv.canvas.style.touchAction = 'none'; // let touch drags reach the canvas instead of scrolling
  cv.canvas.addEventListener('pointerdown', (e) => {
    const c = cursor(e);
    if (c.x < X_MIN || c.x > X_MAX || c.y < Y_MIN || c.y > Y_MAX) return;
    if (!e.isPrimary) return;
    if (e.button === 2) {
      const idx = findNearest(c.x, c.y, 0.5);
      if (idx >= 0) { state.points.splice(idx, 1); refresh(); }
      return;
    }
    cv.canvas.setPointerCapture(e.pointerId);
    const idx = findNearest(c.x, c.y, 0.4);
    if (idx >= 0) {
      draggingIdx = idx;
      cv.canvas.style.cursor = 'grabbing';
    } else {
      state.points.push({ x: round(c.x), y: round(c.y) });
      draggingIdx = state.points.length - 1;
      cv.canvas.style.cursor = 'grabbing';
    }
  });
  cv.canvas.addEventListener('pointermove', (e) => {
    if (!e.isPrimary || draggingIdx < 0) return;
    const c = cursor(e);
    state.points[draggingIdx] = {
      x: round(Math.max(X_MIN, Math.min(X_MAX, c.x))),
      y: round(Math.max(Y_MIN, Math.min(Y_MAX, c.y))),
    };
  });
  cv.canvas.addEventListener('lostpointercapture', () => {
    refresh();
    cv.canvas.style.cursor = 'crosshair';
  });

  // A keyboard alternative to tapping and dragging. Each edit updates the same points.
  const editors = document.createElement('div');
  editors.style.cssText = 'display:grid;gap:6px';
  const message = document.createElement('p');
  message.setAttribute('role', 'status');
  function field(label, value = '') {
    const input = document.createElement('input');
    input.setAttribute('aria-label', label);
    input.inputMode = 'decimal';
    input.placeholder = label;
    input.style.cssText = 'min-width:0;width:5rem;min-height:42px;font:inherit';
    input.value = value;
    return input;
  }
  function coordinate(input) {
    const text = input.value.trim().replace(',', '.');
    const value = Number(text);
    if (/^(?:\d+\.?\d*|\.\d+)$/.test(text) && value >= 0 && value <= 10) {
      message.textContent = '';
      return round(value);
    }
    message.textContent = tr(L('Enter a coordinate from 0 to 10.', 'Masukkan koordinat dari 0 sampai 10.'));
    return null;
  }
  function pointRow(p,i) {
    const fields = ['x','y'].map(axis => {
      const input = field(axis + ' ' + (i+1),num(p[axis]));
      input.addEventListener('change', () => {
        p[axis] = coordinate(input) ?? p[axis];
        input.value = num(p[axis]);
      });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') input.blur(); });
      return input;
    });
    const remove = button({label: '×', onClick: () => {
      state.points.splice(i,1);
      refresh();
      (editors.children[i]?.querySelector('button') || newX).focus();
    }});
    remove.el.style.minWidth = remove.el.style.minHeight = '42px';
    remove.el.setAttribute('aria-label', tr(L('Remove point ', 'Hapus titik ')) + (i+1));
    return row(...fields,remove);
  }
  function refresh() {
    draggingIdx = -1;
    editors.replaceChildren(...state.points.map(pointRow));
    message.textContent = '';
  }
  const newX = field(tr(L('New x','x baru')));
  const newY = field(tr(L('New y','y baru')));
  const add = button({label:L('Add point','Tambah titik'),onClick: () => {
    const x = coordinate(newX);
    if (x == null) return newX.focus();
    const y = coordinate(newY);
    if (y == null) return newY.focus();
    state.points.push({x,y});
    refresh();
    newX.value = newY.value = '';
    newX.focus();
  }});
  const hint = document.createElement('p');
  hint.textContent = tr(L(
    'Tap to add or drag a point. You can also edit x and y below (0 to 10, two decimal places).',
    'Ketuk untuk menambah atau geser titik. Kamu juga bisa mengubah x dan y di bawah (0 sampai 10, dua angka desimal).'
  ));
  const list = document.createElement('details');
  const heading = document.createElement('summary');
  heading.textContent = tr(L('Edit points (x, y)', 'Ubah titik (x; y)'));
  heading.style.cssText = 'cursor:pointer;min-height:44px;line-height:44px';
  list.open = true;
  list.append(heading, editors);
  ctrlPanel.append(hint, row(newX,newY,add), message, list);
  refresh();

  // Controls
  const slopeS = slider({
    label: L('Your slope (m)', 'Kemiringanmu (m)'), min: -2, max: 3, step: 0.05, value: state.userSlope, format: (v) => v.toFixed(2),
    onInput: (v) => { state.userSlope = v; },
  });
  const intS = slider({
    label: L('Your intercept (b)', 'Titik potongmu (b)'), min: -3, max: 8, step: 0.05, value: state.userIntercept, format: (v) => v.toFixed(2),
    onInput: (v) => { state.userIntercept = v; },
  });
  const resT = toggle({ label: L('Show residuals','Tampilkan residu'), value: state.showResiduals, onChange: (v) => { state.showResiduals = v; } });
  const bfT = toggle({ label: L('Show best-fit line','Tampilkan garis terbaik'), value: state.showBestFit, onChange: (v) => { state.showBestFit = v; } });
  resT.el.style.minHeight = bfT.el.style.minHeight = '44px';
  const newB = button({ label: L('New random points','Titik acak baru'), onClick: () => { state.points = seedPoints(); refresh(); } });
  const clearB = button({ label: L('Clear','Kosongkan'), onClick: () => { state.points = []; refresh(); } });
  const matchB = button({ label: L('Approximate fit with sliders','Dekati garis terbaik dengan penggeser'), primary: true, onClick: () => {
    const bf = bestFit(state.points);
    if (bf) { slopeS.apply(bf.m); intS.apply(bf.b); }
  } });

  ctrlPanel.append(slopeS.el, intS.el, resT.el, bfT.el, row(newB, clearB, matchB));

  const lab = labPanel({
    title: L('Least squares','Kuadrat terkecil'),
    filename: 'linear-regression-points.csv',
    columns: [
      {key:'n',label:L('Points','Titik')},
      ...[
        ['mUser',L('Your slope','Kemiringanmu')], ['bUser',L('Your intercept','Titik potongmu')],
        ['ssrUser',L('Your SSR','SSR kamu')], ['mBest',L('Best slope','Kemiringan terbaik')],
        ['bBest',L('Best intercept','Titik potong terbaik')], ['ssrBest',L('Minimum SSR','SSR minimum')],
      ].map(([key,label]) => ({key,label,format:v=>v.toFixed(3)})),
    ],
    procedure: [
      L('Clear the points and hide the best-fit line. Enter (1, 2), (2, 3), (3, 5), (4, 6) and (5, 8).',
        'Kosongkan titik lalu sembunyikan garis terbaik. Masukkan (1; 2), (2; 3), (3; 5), (4; 6) dan (5; 8).'),
      L('Try three slopes with the same intercept. Record each sum of squared residuals (SSR).',
        'Coba tiga kemiringan dengan titik potong yang sama. Catat tiap jumlah kuadrat residu (SSR).'),
      L('Show the best-fit line and record again. The sliders can only approximate some fits.',
        'Tampilkan garis terbaik lalu catat lagi. Penggeser hanya bisa mendekati beberapa garis terbaik.'),
    ],
    predict: L('What slope would you choose for the five points below?', 'Berapa kemiringan yang kamu pilih untuk kelima titik di bawah?'),
    conclude: L('Compare two rows. How close did your SSR come to the minimum?', 'Bandingkan dua baris. Seberapa dekat SSR kamu dengan nilai minimum?'),
    source: () => {
      if (!state.points.length) return null;
      const bf = state.showBestFit && bestFit(state.points);
      return {
        n: state.points.length,
        mUser: state.userSlope,
        bUser: state.userIntercept,
        ssrUser: ssr(state.points, state.userSlope, state.userIntercept),
        mBest: bf ? bf.m : null,
        bBest: bf ? bf.b : null,
        ssrBest: bf ? ssr(state.points, bf.m, bf.b) : null,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  let raf = 0;
  const tick = () => { draw(); raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    cv.destroy();
  };
}
