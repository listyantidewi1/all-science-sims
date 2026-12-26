import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { cssVar } from '../../../lib/color.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    L: 1.5,        // m
    g: 9.8,        // m/s²
    theta0: 30,    // deg
    damping: 0.0,  // 1/s
  };

  let state = { theta: 0, omega: 0, t: 0, lastZero: 0, period: 0 };
  let trail = [];
  let paused = false;

  function reset() {
    state.theta = (params.theta0 * Math.PI) / 180;
    state.omega = 0;
    state.t = 0;
    state.lastZero = 0;
    state.period = 0;
    trail = [];
  }
  reset();

  function step(dt) {
    if (paused) return;
    // Use a small fixed substep for stability with large angles.
    const sub = 4;
    const h = dt / sub;
    for (let s = 0; s < sub; s++) {
      const a = -(params.g / params.L) * Math.sin(state.theta) - params.damping * state.omega;
      state.omega += a * h;
      state.theta += state.omega * h;
    }
    state.t += dt;
    // Detect a zero crossing of theta (positive → negative) to estimate period.
    if (Math.sign(state.theta) !== Math.sign(state.theta - state.omega * dt) && state.theta > -0.5 && state.theta < 0.5) {
      if (state.lastZero) state.period = (state.t - state.lastZero) * 2;
      state.lastZero = state.t;
    }
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    // Px per metre: the longest string (4 m) fits, also when it swings sideways or, from a high start, above the pivot.
    const high = params.theta0 > 90, pivotY = high ? H / 2 : 60;
    const scale = Math.min(high ? H / 2 - 24 : H - 100, W / 2 - 24) / 4;
    const bobX = cx + Math.sin(state.theta) * params.L * scale;
    const bobY = pivotY + Math.cos(state.theta) * params.L * scale;

    // arc from rest
    ctx.strokeStyle = 'rgba(120,130,150,0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, pivotY, params.L * scale, Math.PI / 2 - 1.4, Math.PI / 2 + 1.4);
    ctx.stroke();

    // string
    ctx.strokeStyle = cssVar('--color-fg', '#0b1220');
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, pivotY);
    ctx.lineTo(bobX, bobY);
    ctx.stroke();

    // pivot
    ctx.fillStyle = cssVar('--color-fg', '#0b1220');
    ctx.beginPath();
    ctx.arc(cx, pivotY, 4, 0, Math.PI * 2);
    ctx.fill();

    // trail
    if (!paused) {
      trail.push({ x: bobX, y: bobY });
      if (trail.length > 80) trail.shift();
    }
    ctx.strokeStyle = cssVar('--subj-physics', '#3b82f6');
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.4;
    ctx.beginPath();
    for (let i = 0; i < trail.length; i++) {
      const p = trail[i];
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;

    // bob
    ctx.fillStyle = cssVar('--subj-physics', '#3b82f6');
    ctx.beginPath();
    ctx.arc(bobX, bobY, 14, 0, Math.PI * 2);
    ctx.fill();

    // readout
    const Tsmall = 2 * Math.PI * Math.sqrt(params.L / params.g);
    ctx.fillStyle = 'rgba(120,130,150,0.95)';
    ctx.font = '13px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(`${T('Small-angle T', 'T sudut kecil')} = 2π√(L/g) = ${num(Tsmall, 3)} s`, 12, 18);
    ctx.fillText(`${T('Measured T', 'T terukur')} = ${state.period ? num(state.period, 3) : '—'} s`, 12, 36);
    ctx.fillText(`θ = ${num((state.theta * 180) / Math.PI, 1)}°    ω = ${num(state.omega, 2)} rad/s`, 12, H - 12);
    cv.canvas.setAttribute('aria-label', `${T('Simple pendulum', 'Bandul sederhana')}: L = ${num(params.L, 2)} m, g = ${num(params.g, 1)} m/s², T = ${num(Tsmall, 3)} s`);
  }

  // controls (exact English label strings preserve existing deep links like ?length-l-m=2)
  const lengthS = slider({
    label: { en: 'Length L (m)', id: 'Panjang tali L (m)' }, min: 0.3, max: 4, step: 0.05, value: params.L, format: (v) => v.toFixed(2),
    onInput: (v) => { params.L = v; reset(); },
  });
  const gravS = slider({
    label: { en: 'Gravity g (m/s²)', id: 'Gravitasi g (m/s²)' }, min: 1, max: 25, step: 0.1, value: params.g, format: (v) => v.toFixed(1),
    onInput: (v) => { params.g = v; reset(); },
  });
  const angS = slider({
    label: { en: 'Initial angle (°)', id: 'Sudut awal (°)' }, min: 1, max: 170, step: 1, value: params.theta0,
    onInput: (v) => { params.theta0 = v; reset(); },
  });
  const dampS = slider({
    label: { en: 'Damping', id: 'Redaman' }, min: 0, max: 1, step: 0.01, value: params.damping, format: (v) => v.toFixed(2),
    onInput: (v) => { params.damping = v; },
  });
  const pauseB = button({
    label: { en: 'Pause', id: 'Jeda' },
    primary: true,
    onClick: () => {
      paused = !paused;
      pauseB.label = paused ? { en: 'Play', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' };
    },
  });
  const resetB = button({ label: { en: 'Reset', id: 'Ulangi' }, onClick: reset });

  ctrlPanel.append(lengthS.el, gravS.el, angS.el, dampS.el, row(pauseB, resetB));

  // Lab — investigate T vs L (and verify T = 2π√(L/g)).
  const lab = labPanel({
    title: { en: 'Pendulum lab — period vs length', id: 'Lab bandul — periode vs panjang tali' },
    filename: 'pendulum-lab.csv',
    columns: [
      { key: 'L',         label: { en: 'L (m)', id: 'L (m)' },            format: (v) => num(v, 2) },
      { key: 'theta0',    label: { en: 'θ₀ (°)', id: 'θ₀ (°)' },          format: (v) => num(v, 0) },
      { key: 'g',         label: { en: 'g (m/s²)', id: 'g (m/s²)' },      format: (v) => num(v, 1) },
      { key: 'T_meas',    label: { en: 'T meas (s)', id: 'T terukur (s)' }, format: (v) => (v == null ? '–' : num(v, 3)) },
      { key: 'T_theory',  label: { en: 'T = 2π√(L/g)', id: 'T = 2π√(L/g)' }, format: (v) => num(v, 3) },
    ],
    procedure: [
      { en: 'Set L = 0.5 m. Wait until "Measured T" stabilizes; click Record.', id: 'Atur L = 0,5 m. Tunggu hingga "T terukur" stabil lalu tekan Catat.' },
      { en: 'Set L = 1.0 m. Record again.', id: 'Atur L = 1,0 m lalu tekan Catat lagi.' },
      { en: 'Set L = 1.5 m, then 2.0 m, then 3.0 m. Record each.', id: 'Atur L = 1,5 m, lalu 2,0 m, lalu 3,0 m. Catat masing-masing.' },
      { en: 'Now keep L fixed and vary θ₀ from 5° to 90°. Does T change much?', id: 'Sekarang jaga L tetap dan ubah θ₀ dari 5° ke 90°. Apakah T banyak berubah?' },
      { en: 'Compare T vs L and T² vs L. Which one forms a straight line?', id: 'Bandingkan T vs L dan T² vs L. Manakah yang membentuk garis lurus?' },
    ],
    predict: {
      en: 'Do you expect T to grow linearly with L, with √L, or with L²? Write your prediction first.',
      id: 'Apakah kamu memperkirakan T bertambah lurus terhadap L, terhadap √L, atau terhadap L²? Tulis prediksimu dulu.',
    },
    conclude: {
      en: 'Use two rows from your table (e.g. L = 0.5 m and L = 2.0 m) to explain how much L must change to double period T.',
      id: 'Gunakan dua baris dari tabelmu (misalnya L = 0,5 m dan L = 2,0 m) untuk menjelaskan berapa kali L harus diubah agar periode T menjadi dua kali lipat.',
    },
    graph: { x: 'L', y: 'T_theory' },
    source: () => ({
      L: params.L,
      theta0: params.theta0,
      g: params.g,
      T_meas: state.period || null,
      T_theory: 2 * Math.PI * Math.sqrt(params.L / params.g),
    }),
  });
  ctrlPanel.appendChild(lab.el);

  // Drag the bob to set position. While dragging, freeze velocity at zero.
  let dragging = false;
  cv.canvas.style.cursor = 'grab';
  cv.canvas.style.touchAction = 'none'; // let touch drags reach the canvas instead of scrolling
  cv.canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    cv.canvas.style.cursor = 'grabbing';
    handleDrag(e);
  });
  window.addEventListener('pointermove', (e) => { if (dragging) handleDrag(e); });
  window.addEventListener('pointerup', () => {
    if (dragging) {
      dragging = false;
      cv.canvas.style.cursor = 'grab';
      // Snapshot current angle as new theta0 and zero out velocity to release cleanly
      params.theta0 = Math.max(1, Math.min(170, Math.abs(state.theta * 180 / Math.PI)));
      angS.value = Math.round(params.theta0);
      state.omega = 0;
    }
  });
  function handleDrag(e) {
    const rect = cv.canvas.getBoundingClientRect();
    const sx = (e.clientX - rect.left) * cv.width / rect.width;
    const sy = (e.clientY - rect.top) * cv.height / rect.height;
    const cx = cv.width / 2;
    const pivotY = 60;
    // angle from pivot, measured from straight down
    const dx = sx - cx;
    const dy = sy - pivotY;
    const ang = Math.atan2(dx, dy); // from -π to π, 0 = straight down
    const clamped = Math.max(-Math.PI * 0.95, Math.min(Math.PI * 0.95, ang));
    state.theta = clamped;
    state.omega = 0;
    state.t = 0;
  }

  const animator = loop((dt) => { step(dt); draw(); });
  animator.start();

  return () => { animator.stop(); cv.destroy(); };
}
