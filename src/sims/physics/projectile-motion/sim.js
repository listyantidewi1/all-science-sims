import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row, toggle } from '../../../lib/controls.js';
import { cssVar } from '../../../lib/color.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const fmt = (v, d = 1) => num(Number(v.toFixed(d)), d).replace('-', '−');

  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });
  cv.canvas.setAttribute('role', 'img');

  const WORLD_W = 200;
  let scale = 1;
  let originX = 40;
  let originY = 0;

  const params = {
    angle: 45,
    speed: 35,
    gravity: 9.8,
    drag: 0,
    showVectors: true,
  };

  let proj = null;
  let lastShots = [];
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const recomputeScale = () => {
    scale = (cv.width - 60) / WORLD_W;
    originX = 40;
    originY = cv.height - 30;
  };
  recomputeScale();

  function launch() {
    if (proj) lastShots.push(proj.trail);
    if (lastShots.length > 4) lastShots.shift();
    const a = (params.angle * Math.PI) / 180;
    proj = {
      x: 0, y: 0,
      vx: params.speed * Math.cos(a),
      vy: params.speed * Math.sin(a),
      trail: [{ x: 0, y: 0 }],
      flying: true,
      tFlight: 0,
      range: 0,
      peak: 0,
    };
    if (paused) {
      paused = false;
      pauseB.label = { en: 'Pause', id: 'Jeda' };
    }
    updateAria();
  }

  function reset() {
    proj = null;
    lastShots = [];
    updateAria();
  }

  function step(dt) {
    if (paused || !proj || !proj.flying) return;
    proj.vx += -params.drag * proj.vx * dt;
    proj.vy += (-params.gravity - params.drag * proj.vy) * dt;
    proj.x += proj.vx * dt;
    proj.y += proj.vy * dt;
    proj.tFlight += dt;
    if (proj.y > proj.peak) proj.peak = proj.y;
    if (proj.y <= 0 && proj.tFlight > 0.05) {
      proj.y = 0;
      proj.flying = false;
      proj.range = proj.x;
      updateAria();
    }
    proj.trail.push({ x: proj.x, y: proj.y });
    if (proj.trail.length > 2000) proj.trail.shift();
  }

  const w2sX = (x) => originX + x * scale;
  const w2sY = (y) => originY - y * scale;

  function updateAria() {
    const status = proj
      ? T(
        `Range ${fmt(proj.range || proj.x, 1)} m, peak ${fmt(proj.peak, 1)} m, flight time ${fmt(proj.tFlight, 2)} s.`,
        `Jangkauan ${fmt(proj.range || proj.x, 1)} m, tinggi puncak ${fmt(proj.peak, 1)} m, waktu terbang ${fmt(proj.tFlight, 2)} s.`
      )
      : T('Ready to launch.', 'Siap diluncurkan.');
    cv.canvas.setAttribute('aria-label', T(
      `Projectile launcher set to ${fmt(params.angle, 0)} degrees and ${fmt(params.speed, 0)} m/s. ${status}`,
      `Peluncur proyektil pada sudut ${fmt(params.angle, 0)} derajat dan kelajuan ${fmt(params.speed, 0)} m/s. ${status}`
    ));
  }

  function draw() {
    recomputeScale();
    const ctx = cv.ctx;
    ctx.clearRect(0, 0, cv.width, cv.height);

    const grd = ctx.createLinearGradient(0, 0, 0, cv.height);
    grd.addColorStop(0, 'rgba(59,130,246,0.10)');
    grd.addColorStop(1, 'rgba(59,130,246,0.00)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, cv.width, cv.height);

    ctx.strokeStyle = 'rgba(120,130,150,0.18)';
    ctx.lineWidth = 1;
    for (let m = 0; m <= WORLD_W; m += 20) {
      const x = w2sX(m);
      ctx.beginPath(); ctx.moveTo(x, 10); ctx.lineTo(x, originY); ctx.stroke();
      if (cv.width < 460 && m % 40 !== 0) continue;
      ctx.fillStyle = 'rgba(120,130,150,0.8)';
      ctx.font = `11px ${FONT}`;
      ctx.fillText(`${m} m`, x + 2, originY - 4);
    }

    ctx.strokeStyle = cssVar('--color-fg', '#0b1220');
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, originY); ctx.lineTo(cv.width, originY); ctx.stroke();

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(120,130,150,0.4)';
    for (const trail of lastShots) drawTrail(ctx, trail);

    if (proj) {
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = cssVar('--subj-physics', '#3b82f6');
      drawTrail(ctx, proj.trail);

      const px = w2sX(proj.x);
      const py = w2sY(proj.y);
      ctx.fillStyle = cssVar('--subj-physics', '#3b82f6');
      ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();

      if (params.showVectors && proj.flying) {
        drawArrow(ctx, px, py, px + proj.vx * 1.5, py, '#ef4444');
        drawArrow(ctx, px, py, px, py - proj.vy * 1.5, '#10b981');
      }
    }

    // Launcher barrel and aim knob.
    const a = (params.angle * Math.PI) / 180;
    const tipX = originX + Math.cos(a) * 40;
    const tipY = originY - Math.sin(a) * 40;
    ctx.strokeStyle = cssVar('--color-fg', '#0b1220');
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(originX, originY); ctx.lineTo(tipX, tipY); ctx.stroke();
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath(); ctx.arc(tipX, tipY, 5.5, 0, Math.PI * 2); ctx.fill();

    // Readout below picture via cv.readout.
    cv.readout(8, 8, 520, 44);
    ctx.font = `700 13px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillStyle = '#e2e8f0';
    if (proj) {
      const dist = proj.range || proj.x;
      ctx.fillText(
        `${T('Range', 'Jangkauan')}: ${fmt(dist, 1)} m   ${T('Peak', 'Puncak')}: ${fmt(proj.peak, 1)} m   t = ${fmt(proj.tFlight, 2)} s`,
        14, 24
      );
      if (params.showVectors) {
        ctx.fillStyle = '#f87171';
        ctx.fillText(`vx = ${fmt(proj.vx, 1)} m/s`, 14, 42);
        ctx.fillStyle = '#34d399';
        ctx.fillText(`vy = ${fmt(proj.vy, 1)} m/s`, 180, 42);
      }
    } else {
      ctx.fillText(T('Press Launch (or aim by dragging the barrel).', 'Tekan Luncurkan (atau arahkan dengan menyeret laras).'), 14, 24);
    }
  }

  function drawTrail(ctx, trail) {
    if (trail.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(w2sX(trail[0].x), w2sY(trail[0].y));
    for (let i = 1; i < trail.length; i++) ctx.lineTo(w2sX(trail[i].x), w2sY(trail[i].y));
    ctx.stroke();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color) {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const sz = 6;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - sz * Math.cos(ang - 0.4), y2 - sz * Math.sin(ang - 0.4));
    ctx.lineTo(x2 - sz * Math.cos(ang + 0.4), y2 - sz * Math.sin(ang + 0.4));
    ctx.closePath();
    ctx.fill();
  }

  const angleS = slider({
    label: { en: 'Angle (°)', id: 'Sudut (°)' }, key: 'angle', min: 0, max: 90, step: 1, value: params.angle,
    onInput: (v) => { params.angle = v; updateAria(); },
  });
  const speedS = slider({
    label: { en: 'Speed (m/s)', id: 'Kelajuan (m/s)' }, key: 'speed-m-s', min: 5, max: 60, step: 1, value: params.speed,
    onInput: (v) => { params.speed = v; updateAria(); },
  });
  const gravS = slider({
    label: { en: 'Gravity (m/s²)', id: 'Gravitasi (m/s²)' }, key: 'gravity-m-s2', min: 1, max: 25, step: 0.1, value: params.gravity, format: (v) => v.toFixed(1),
    onInput: (v) => { params.gravity = v; },
  });
  const dragS = slider({
    label: { en: 'Air drag (1/s)', id: 'Hambatan udara (1/s)' }, key: 'air-drag', min: 0, max: 0.5, step: 0.01, value: params.drag, format: (v) => v.toFixed(2),
    onInput: (v) => { params.drag = v; },
  });
  const vecT = toggle({ label: { en: 'Show velocity vectors', id: 'Tampilkan vektor kecepatan' }, key: 'show-velocity-vectors', value: params.showVectors, onChange: (v) => { params.showVectors = v; } });
  const launchB = button({ label: { en: 'Launch', id: 'Luncurkan' }, primary: true, onClick: launch });
  const pauseB = button({
    label: paused ? { en: 'Resume', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' },
    onClick: () => {
      paused = !paused;
      pauseB.label = paused ? { en: 'Resume', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' };
    },
  });
  const resetB = button({ label: { en: 'Reset', id: 'Atur ulang' }, onClick: reset });

  ctrlPanel.append(angleS.el, speedS.el, gravS.el, dragS.el, vecT.el, row(launchB, pauseB, resetB));

  const lab = labPanel({
    title: { en: 'Projectile lab: range vs launch angle', id: 'Lab gerak parabola: jangkauan vs sudut' },
    filename: 'projectile-lab.csv',
    predict: {
      en: 'With no air drag, v₀ = 35 m/s and g = 9.8 m/s², which launch angle between 15° and 75° do you expect to give the greatest range? Will any two different angles land at the same distance?',
      id: 'Tanpa hambatan udara, v₀ = 35 m/s, dan g = 9,8 m/s², sudut peluncuran mana antara 15° dan 75° yang kamu perkirakan memberi jangkauan terjauh? Adakah dua sudut berbeda yang mendarat di jarak yang sama?',
    },
    procedure: [
      { en: 'Set Air drag = 0, Speed = 35 m/s, Gravity = 9.8 m/s². Launch at 15°, 30°, 45°, 60° and 75°; after each lands, press Record.', id: 'Atur Hambatan udara = 0, Kelajuan = 35 m/s, Gravitasi = 9,8 m/s². Luncurkan pada 15°, 30°, 45°, 60°, dan 75°; setelah mendarat, tekan Catat.' },
      { en: 'Compare the measured range R with the formula v₀² sin(2θ) / g.', id: 'Bandingkan jangkauan terukur R dengan rumus v₀² sin(2θ) / g.' },
      { en: 'Set Air drag = 0.10 and launch at 30°, 40° and 45°, recording each landing.', id: 'Atur Hambatan udara = 0,10 lalu luncurkan pada 30°, 40°, dan 45°, catat tiap pendaratan.' },
    ],
    columns: [
      { key: 'angle', label: { en: 'Angle (°)', id: 'Sudut (°)' }, format: (v) => v.toFixed(0) },
      { key: 'speed', label: { en: 'v₀ (m/s)', id: 'v₀ (m/s)' }, format: (v) => v.toFixed(1) },
      { key: 'g', label: { en: 'g (m/s²)', id: 'g (m/s²)' }, format: (v) => v.toFixed(1) },
      { key: 'drag', label: { en: 'Drag (1/s)', id: 'Hambatan (1/s)' }, format: (v) => v.toFixed(2) },
      { key: 'range_meas', label: { en: 'R measured (m)', id: 'R terukur (m)' }, format: (v) => (v == null ? '–' : v.toFixed(1)) },
      { key: 'range_th', label: { en: 'v₀²sin(2θ)/g (m)', id: 'v₀²sin(2θ)/g (m)' }, format: (v) => v.toFixed(1) },
      { key: 'tFlight', label: { en: 't (s)', id: 't (s)' }, format: (v) => (v == null ? '–' : v.toFixed(2)) },
      { key: 'peak', label: { en: 'Peak (m)', id: 'Puncak (m)' }, format: (v) => (v == null ? '–' : v.toFixed(1)) },
    ],
    conclude: {
      en: 'Which angle gave the largest range with and without drag, and which pairs of angles gave matching ranges? Support your claim with values from your table.',
      id: 'Sudut mana yang memberi jangkauan terjauh dengan dan tanpa hambatan, serta pasangan sudut mana yang memberi jangkauan sama? Dukung jawabanmu dengan angka dari tabelmu.',
    },
    source: () => {
      const a = (params.angle * Math.PI) / 180;
      const range_th = (params.speed * params.speed * Math.sin(2 * a)) / params.gravity;
      return {
        angle: params.angle,
        speed: params.speed,
        g: params.gravity,
        drag: params.drag,
        range_meas: proj && !proj.flying ? proj.range : null,
        range_th,
        tFlight: proj && !proj.flying ? proj.tFlight : null,
        peak: proj ? proj.peak : null,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  function aimAt(sx, sy) {
    const dx = sx - originX;
    const dy = originY - sy;
    if (dx <= 0 && dy <= 0) return;
    const ang = (Math.atan2(Math.max(0, dy), Math.max(0.01, dx)) * 180) / Math.PI;
    angleS.apply(Math.round(Math.max(0, Math.min(90, ang))));
  }

  const drag = dragHandle(cv.canvas, {
    cursor: 'crosshair',
    hoverCursor: 'grab',
    hitTest: (sx, sy) => {
      const a = (params.angle * Math.PI) / 180;
      const tipX = originX + Math.cos(a) * 40;
      const tipY = originY - Math.sin(a) * 40;
      if (Math.hypot(sx - tipX, sy - tipY) < 28) return 'aim';
      return null;
    },
    onStart: (_id, sx, sy) => aimAt(sx, sy),
    onDrag: (_id, sx, sy) => aimAt(sx, sy),
    handles: () => {
      const a = (params.angle * Math.PI) / 180;
      return [{
        id: 'aim',
        x: originX + Math.cos(a) * 40,
        y: originY - Math.sin(a) * 40,
        label: T('Launcher aim handle (use arrow keys)', 'Tuas arah peluncur (pakai tombol panah)'),
      }];
    },
    keyStep: 6,
  });

  updateAria();
  const animator = loop((dt) => {
    step(dt);
    draw();
  });
  animator.start();
  draw();

  return () => {
    animator.stop();
    drag.destroy();
    cv.destroy();
  };
}
