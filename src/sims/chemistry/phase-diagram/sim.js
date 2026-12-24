import { createCanvas, loop } from '../../../lib/canvas.js';
import { button } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { getLocale } from '../../../i18n/index.js';

// Phase diagram for water (P in atm, T in °C, log pressure axis).
// Triple point: 0.01 °C, 0.006 atm. Critical point: 374 °C, 218 atm.
// Boundary curves (Clausius–Clapeyron form log10 P = A − B/T_K):
//   vaporization (liquid-gas): two segments fitted exactly through the triple
//     point, the normal boiling point (100 °C, 1 atm) and the critical point;
//     within ~5 % of steam-table values (0.030 atm at 25 °C, 0.29 atm at 70 °C).
//   sublimation (solid-gas): ΔH_sub ≈ 51 kJ/mol, pinned at the triple point.
//   melting (solid-liquid): dT/dP ≈ −0.0074 °C/atm — leans to LOWER T at
//     higher P (ice is less dense than water), so ~−7 °C at 1000 atm.

const T_MIN = -50, T_MAX = 450;
const LOG_P_MIN = -3, LOG_P_MAX = 3;  // 10^x atm: 0.001 to 1000

const TRIPLE = { T: 0.01, P: 0.006 };
const CRITICAL = { T: 374, P: 218 };
const T0 = 273.15;
const NBP = 100; // normal boiling point, °C, at 1 atm
// vaporization segment 1: triple → normal boiling point
const B1 = Math.log10(1 / TRIPLE.P) / (1 / (TRIPLE.T + T0) - 1 / (NBP + T0));
const A1 = B1 / (NBP + T0);
// vaporization segment 2: normal boiling point → critical point
const B2 = Math.log10(CRITICAL.P) / (1 / (NBP + T0) - 1 / (CRITICAL.T + T0));
const A2 = B2 / (NBP + T0);
// sublimation: B = ΔH_sub / (R ln 10)
const B3 = 51000 / (Math.LN10 * 8.314);
const A3 = Math.log10(TRIPLE.P) + B3 / (TRIPLE.T + T0);
const MELT_SLOPE = -0.0074; // °C per atm

/** Liquid–vapour equilibrium pressure (atm) at Tc °C. */
function vapPressure(Tc) {
  const Tk = Tc + T0;
  return Tc <= NBP ? Math.pow(10, A1 - B1 / Tk) : Math.pow(10, A2 - B2 / Tk);
}
/** Solid–vapour equilibrium pressure (atm) at Tc °C. */
function subPressure(Tc) {
  return Math.pow(10, A3 - B3 / (Tc + T0));
}
/** Melting temperature (°C) at pressure P (atm). */
function meltT(P) {
  return TRIPLE.T + MELT_SLOPE * (P - TRIPLE.P);
}

function phase(T, P) {
  // P in atm, T in °C
  if (T >= CRITICAL.T) return P >= CRITICAL.P ? 'supercritical' : 'gas';
  if (P <= TRIPLE.P) {
    // below the triple-point pressure there is no liquid: solid or gas only
    if (T < TRIPLE.T) return P > subPressure(T) ? 'solid' : 'gas';
    return P > vapPressure(T) ? 'liquid' : 'gas';
  }
  // above the triple-point pressure: left of the melting line is solid
  if (T < meltT(P)) return 'solid';
  return P > vapPressure(T) ? 'liquid' : 'gas';
}

/** On a line of the diagram two phases exist together, at the triple point all three. */
function phases(T, P) {
  const near = (line) => Math.abs(Math.log10(P / line)) < 0.015; // about the width of the line
  if (Math.abs(T - TRIPLE.T) < 0.5 && near(TRIPLE.P)) return ['solid', 'liquid', 'gas'];
  if (T < TRIPLE.T && P < TRIPLE.P * 1.02 && near(subPressure(T))) return ['solid', 'gas'];
  if (T >= TRIPLE.T && T < CRITICAL.T && near(vapPressure(T))) return ['liquid', 'gas'];
  if (P > TRIPLE.P && Math.abs(T - meltT(P)) < 0.5) return ['solid', 'liquid'];
  return [phase(T, P)];
}

const COLORS = {
  solid: '#3b82f6',
  liquid: '#10b981',
  gas: '#fbbf24',
  supercritical: '#a855f7',
};
const NAMES = {
  solid: ['SOLID', 'PADAT'],
  liquid: ['LIQUID', 'CAIR'],
  gas: ['GAS', 'GAS'],
  supercritical: ['SUPERCRITICAL', 'SUPERKRITIS'],
};
const TAU = Math.PI * 2, RADIUS = 4.5; // radius of a particle: the same molecules in every phase

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  // Upright phone: the sample stands below the diagram. A phone on its side is low: there the picture gets the height of the screen.
  const PHONE_H = 456;
  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? w / PHONE_H : Math.max(16 / 9, w / Math.max(290, window.innerHeight - 66))) });
  const T_ = (en, id) => (getLocale() === 'id' ? id : en);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const comma = (t) => T_(t, t.replace('.', ',')).replace('-', '−');
  const atm = (P) => comma(P >= 99.5 ? P.toFixed(0) : P >= 0.995 ? P.toFixed(1) : P.toPrecision(2));

  const deg = (T) => comma(T.toFixed(T === TRIPLE.T ? 2 : 1));

  const params = {
    T: 25,        // °C
    P: 1,         // atm
  };

  // ---------- places ----------
  const small = () => cv.width < 600;
  /** The frame of the diagram, and the box with the particles. */
  function frame() {
    const W = cv.width, H = cv.height;
    return small() ? { x: 46, y: 14, w: W - 62, h: H - 172 } : { x: 60, y: 30, w: W * 0.65 - 90, h: H - 80 };
  }
  function sample() {
    const W = cv.width, H = cv.height;
    if (small()) return { x: 156, y: H - 112, w: W - 168, h: 104 };
    const x = W * 0.65 + 10, w = Math.min(230, W - x - 20);
    return { x, y: 128, w, h: Math.min(150, H - 158) };
  }
  const x2 = (T, f) => f.x + ((T - T_MIN) / (T_MAX - T_MIN)) * f.w;
  const y2 = (P, f) => f.y + f.h - ((Math.log10(P) - LOG_P_MIN) / (LOG_P_MAX - LOG_P_MIN)) * f.h;
  const s2T = (sx, f) => T_MIN + ((sx - f.x) / f.w) * (T_MAX - T_MIN);
  const s2P = (sy, f) => Math.pow(10, LOG_P_MIN + (1 - (sy - f.y) / f.h) * (LOG_P_MAX - LOG_P_MIN));

  // ---------- particles ----------
  let dots = [], shown = '';
  /** Fills the box; phases that exist together stand side by side in it. */
  function fill(list, b) {
    dots = [];
    const zoneW = b.w / list.length;
    list.forEach((ph, k) => {
      const x = b.x + k * zoneW + 4, w = zoneW - 8, step = 18;
      const cols = Math.max(1, Math.floor(w / step)), rows = Math.min(5, Math.floor((b.h * 0.8) / step)); // 0.8: room above a liquid
      const top = ph === 'liquid' ? b.y + b.h - 4 - rows * step : b.y + 4; // a liquid lies at the bottom, a gas fills its container
      const walls = [x + RADIUS, x + w - RADIUS, top + RADIUS, b.y + b.h - 4 - RADIUS];
      const n = ph === 'gas' ? Math.max(3, Math.round(18 / list.length)) : cols * rows;
      const speed = { solid: 0, liquid: 26, gas: 80, supercritical: 60 }[ph];
      for (let i = 0; i < n; i++) {
        const a = i * 2.4, lattice = { x: x + w / 2 + ((i % cols) - (cols - 1) / 2) * step, y: b.y + b.h - 4 - step / 2 - Math.floor(i / cols) * step };
        const free = ph === 'gas' ? { x: walls[0] + ((i * 0.618) % 1) * (walls[1] - walls[0]), y: walls[2] + ((i * 0.377 + 0.1) % 1) * (walls[3] - walls[2]) } : lattice;
        dots.push({ ph, zone: k, ...free, hx: free.x, hy: free.y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, a, walls });
      }
    });
    if (animator.reduceMotion) for (let i = 0; i < 120; i++) move(1 / 60, i / 60); // no motion later, but no lattice in a liquid either
  }
  function move(dt, t) {
    for (const d of dots) {
      if (d.ph === 'solid') { d.x = d.hx + 1.3 * Math.sin(t * 17 + d.a * 5); d.y = d.hy + 1.3 * Math.sin(t * 19 + d.a * 9); continue; }
      d.x += d.vx * dt; d.y += d.vy * dt;
      const [l, r, tp, bt] = d.walls;
      if (d.x < l) { d.x = l; d.vx = Math.abs(d.vx); } else if (d.x > r) { d.x = r; d.vx = -Math.abs(d.vx); }
      if (d.y < tp) { d.y = tp; d.vy = Math.abs(d.vy); } else if (d.y > bt) { d.y = bt; d.vy = -Math.abs(d.vy); }
    }
    // equal balls that hit each other exchange their speed along the line between them
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j];
      if (a.zone !== b.zone || a.ph === 'solid') continue;
      const dx = b.x - a.x, dy = b.y - a.y, q = Math.hypot(dx, dy) || 0.01;
      if (q >= RADIUS * 2) continue;
      const nx = dx / q, ny = dy / q, push = RADIUS - q / 2, v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
      if (v > 0) { a.vx -= v * nx; a.vy -= v * ny; b.vx += v * nx; b.vy += v * ny; }
    }
  }

  // ---------- drawing ----------
  const font = (px, bold) => `${bold ? 'bold ' : ''}${px}px system-ui, -apple-system, Roboto, sans-serif`;

  function drawDiagram(ctx, f) {
    const right = f.x + f.w, bottom = f.y + f.h, top = f.y;
    const range = (a, b, step) => { const out = []; for (let v = a; v < b; v += step) out.push(v); out.push(b); return out; };
    const at = (T, P) => [x2(T, f), y2(P, f)];
    const sub = range(-40, TRIPLE.T, 1).map((T) => at(T, subPressure(T)));
    const vap = range(TRIPLE.T, CRITICAL.T, 2).map((T) => at(T, vapPressure(T)));
    const melt = range(Math.log10(TRIPLE.P), LOG_P_MAX, 0.05).map((lp) => at(meltT(10 ** lp), 10 ** lp));
    const path = (points) => { ctx.beginPath(); points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    const area = (ph, points) => { ctx.fillStyle = `${COLORS[ph]}48`; path(points); ctx.fill(); };
    const [xc, yc] = at(CRITICAL.T, CRITICAL.P);

    ctx.save();
    ctx.beginPath(); ctx.rect(f.x, f.y, f.w, f.h); ctx.clip();
    area('solid', [[f.x, top], ...[...melt].reverse(), ...[...sub].reverse(), [f.x, bottom + 200]]);
    area('liquid', [...[...melt].reverse(), ...vap, [xc, top]]);
    area('gas', [...sub, ...vap, [right, yc], [right, bottom + 200]]);
    area('supercritical', [[xc, top], [right, top], [right, yc], [xc, yc]]);
    ctx.strokeStyle = 'rgba(148,163,184,0.18)'; ctx.lineWidth = 1;
    for (let lp = LOG_P_MIN; lp <= LOG_P_MAX; lp++) { const y = y2(10 ** lp, f); path([[f.x, y], [right, y]]); ctx.stroke(); }
    for (let T = T_MIN; T <= T_MAX; T += 100) { const x = x2(T, f); path([[x, top], [x, bottom]]); ctx.stroke(); }
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.lineJoin = 'round';
    for (const curve of [sub, vap, melt]) { path(curve); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(148,163,184,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(f.x, f.y, f.w, f.h);

    // axes
    ctx.fillStyle = '#94a3b8'; ctx.font = font(11); ctx.textAlign = 'right';
    for (let lp = LOG_P_MIN; lp <= LOG_P_MAX; lp++) ctx.fillText(`10${['⁻³', '⁻²', '⁻¹', '⁰', '¹', '²', '³'][lp + 3]}`, f.x - 5, y2(10 ** lp, f) + 4);
    ctx.textAlign = 'center';
    for (let T = T_MIN; T <= T_MAX; T += 100) ctx.fillText(`${String(T).replace('-', '−')}°`, x2(T, f), bottom + 15);
    ctx.fillStyle = '#cbd5e1'; ctx.font = font(12, true);
    ctx.fillText('T (°C)', f.x + f.w / 2, bottom + 31);
    ctx.save(); ctx.translate(small() ? 12 : 18, f.y + f.h / 2); ctx.rotate(-Math.PI / 2);
    ctx.fillText('P (atm, log)', 0, 0);
    ctx.restore();

    // triple and critical points
    const [xt, yt] = at(TRIPLE.T, TRIPLE.P);
    ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(xt, yt, 5, 0, TAU); ctx.fill();
    ctx.fillStyle = '#c084fc'; ctx.beginPath(); ctx.arc(xc, yc, 5, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = font(11);
    ctx.textAlign = 'left'; ctx.fillText(T_('triple point', 'titik tripel'), xt + 12, yt + 14);
    ctx.textAlign = 'right'; ctx.fillText(T_('critical point', 'titik kritis'), xc - 12, yc - 8);

    // current marker
    const mx = x2(params.T, f), my = y2(params.P, f);
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(mx, my, 9, 0, TAU); ctx.stroke();
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(mx, my, 4, 0, TAU); ctx.fill();
  }

  /** The names of the phases: on a phone below each other, otherwise side by side above the particles. */
  function drawNames(ctx, list, b) {
    const n = list.length;
    list.forEach((ph, i) => {
      const [x, y, w, h] = small() ? [12, b.y + i * 35, 132, 31] : [b.x + (i * (b.w + 6)) / n, 30, (b.w + 6) / n - 6, 40];
      ctx.fillStyle = COLORS[ph]; ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fill();
      ctx.fillStyle = ph === 'gas' || ph === 'liquid' ? '#0b1220' : '#fff'; ctx.textAlign = 'center';
      ctx.font = font(small() ? 14 : n > 1 ? 13 : 18, true);
      ctx.fillText(T_(...NAMES[ph]), x + w / 2, y + h / 2 + (small() || n > 1 ? 5 : 6));
    });
  }

  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height;
    if (W < 10 || H < 10) return;
    const f = frame(), b = sample(), list = phases(params.T, params.P), now = `${list} ${W} ${H} ${getLocale()}`;
    if (now !== shown) { fill(list, b); shown = now; }
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, W, H);
    drawDiagram(ctx, f);
    drawNames(ctx, list, b);

    // the sample
    ctx.fillStyle = 'rgba(148,163,184,0.08)'; ctx.strokeStyle = 'rgba(148,163,184,0.4)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 6); ctx.fill(); ctx.stroke();
    ctx.setLineDash([3, 4]);
    for (let i = 1; i < list.length; i++) { const x = b.x + (i * b.w) / list.length; ctx.beginPath(); ctx.moveTo(x, b.y + 4); ctx.lineTo(x, b.y + b.h - 4); ctx.stroke(); }
    ctx.setLineDash([]);
    for (const d of dots) { ctx.fillStyle = COLORS[d.ph]; ctx.beginPath(); ctx.arc(d.x, d.y, RADIUS, 0, TAU); ctx.fill(); }

    const words = [
      [`T = ${deg(params.T)} °C`, '#e2e8f0', true],
      [`P = ${atm(params.P)} atm`, '#e2e8f0', true],
      [list.length === 3 ? T_('the lines meet: three phases together', 'garis bertemu: tiga fasa bersama') : list.length === 2 ? T_('on a line: two phases together', 'tepat di garis: dua fasa bersama') : list[0] === 'supercritical' ? T_('from the critical point on: one phase', 'mulai titik kritis: satu fasa')
          : T_('not on a line: one phase', 'tidak di garis: satu fasa'), '#fbbf24'],
      [T_('Drag the red dot or tap the diagram', 'Geser titik merah atau ketuk diagram'), '#94a3b8'],
    ];
    ctx.textAlign = 'left';
    if (small()) {
      cv.readout(0, H + 20, 500, 200);
      words.forEach(([text, color, bold], i) => { ctx.fillStyle = color; ctx.font = font(12, bold); ctx.fillText(text, 4, H + 40 + i * 20); });
      return;
    }
    cv.readout();
    words.forEach(([text, color, bold], i) => {
      ctx.fillStyle = color; ctx.font = font(i === 3 ? 11 : i === 2 ? 12 : 13, bold);
      ctx.fillText(text, i === 3 ? 12 : b.x, [90, 108, b.y + b.h + 17, H - 8][i]);
    });
  }

  // ---------- drag ----------
  const setFrom = (x, y) => {
    const f = frame();
    params.T = clamp(s2T(x, f), T_MIN, T_MAX);
    params.P = clamp(s2P(y, f), 10 ** LOG_P_MIN, 10 ** LOG_P_MAX);
  };
  const onDiagram = (x, y) => { const f = frame(); return x >= f.x - 4 && x <= f.x + f.w + 4 && y >= f.y - 4 && y <= f.y + f.h + 4; };
  // A mouse can press anywhere on the diagram. A finger takes the red dot, or taps; beside the dot it scrolls the page.
  let finger = false;
  const seen = (e) => { finger = e.pointerType === 'touch'; };
  const tap = (e) => { const p = cv.at(e); if (onDiagram(p.x, p.y)) setFrom(p.x, p.y); };
  cv.canvas.addEventListener('pointerdown', seen, true);
  cv.canvas.addEventListener('click', tap);
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const f = frame(), near = Math.hypot(x - x2(params.T, f), y - y2(params.P, f)) < 22;
      return near || (!finger && onDiagram(x, y)) ? 'state' : null;
    },
    onDrag: (id, x, y) => setFrom(x, y),
    handles: () => { const f = frame(); return [{ id: 'state', x: x2(params.T, f), y: y2(params.P, f), label: `${T_('Red dot', 'Titik merah')}: ${deg(params.T)} °C, ${atm(params.P)} atm` }]; },
    cursor: 'default', hoverCursor: 'pointer',
  });

  // controls (presets)
  const presetRow = document.createElement('div');
  presetRow.className = 'ctrl-row';
  for (const [name, T, P] of [
    ['Room', 25, 1], ['Boiling at sea', 100, 1], ['Mt Everest', 70, 0.3],
    ['Triple', 0.01, 0.006], ['Critical', 374, 218], ['Mariana trench', 4, 1100],
  ]) {
    const b = button({ label: name, onClick: () => { params.T = T; params.P = P; } });
    presetRow.appendChild(b.el);
  }
  ctrlPanel.append(presetRow);

  const animator = loop((dt, t) => { if (!animator.reduceMotion) move(dt, t); draw(); });
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.canvas.removeEventListener('pointerdown', seen, true); cv.canvas.removeEventListener('click', tap); cv.destroy(); };
}
