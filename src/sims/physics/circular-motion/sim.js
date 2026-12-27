import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  let mass = 1.0;       // kg
  let radius = 2.0;     // m
  let speed = 5.0;      // m/s
  let showVectors = true;
  let showTrail = true;

  // Dynamic motion state
  let angle = Math.PI * 0.25; // rad (counter-clockwise)
  let cut = false;
  let px = 0, py = 0;         // world coords in meters
  let vx = 0, vy = 0;         // world velocity m/s
  let cutPoint = null;        // { x, y, vx, vy }
  let trail = [];             // recent world positions [{ x, y, cut }]
  let paused = false;

  function syncPuckFromOrbit() {
    px = radius * Math.cos(angle);
    py = radius * Math.sin(angle);
    vx = -speed * Math.sin(angle);
    vy = speed * Math.cos(angle);
  }
  syncPuckFromOrbit();

  function physics() {
    const omega = speed / radius;
    const period = (2 * Math.PI * radius) / speed;
    const ac = cut ? 0 : (speed * speed) / radius;
    const Fc = cut ? 0 : mass * ac;
    return { omega, period, ac, Fc };
  }

  const mSlider = slider({
    label: { en: 'Mass m (kg)', id: 'Massa m (kg)' },
    key: 'mass',
    min: 0.5, max: 5.0, step: 0.5, value: mass,
    format: (v) => `${v.toFixed(1)} kg`,
    onInput: (v) => { mass = v; draw(); },
  });

  const rSlider = slider({
    label: { en: 'Radius r (m)', id: 'Jari-jari r (m)' },
    key: 'radius',
    min: 0.5, max: 4.0, step: 0.25, value: radius,
    format: (v) => `${v.toFixed(2)} m`,
    onInput: (v) => {
      radius = v;
      if (!cut) { syncPuckFromOrbit(); trail = []; }
      draw();
    },
  });

  const vSlider = slider({
    label: { en: 'Speed v (m/s)', id: 'Laju v (m/s)' },
    key: 'speed',
    min: 1.0, max: 12.0, step: 0.5, value: speed,
    format: (v) => `${v.toFixed(1)} m/s`,
    onInput: (v) => {
      speed = v;
      if (!cut) syncPuckFromOrbit();
      draw();
    },
  });

  const vecToggle = toggle({
    label: { en: 'Show velocity & centripetal vectors', id: 'Tampilkan vektor kecepatan & sentripetal' },
    key: 'vectors',
    value: showVectors,
    onChange: (v) => { showVectors = v; draw(); },
  });

  const trailToggle = toggle({
    label: { en: 'Show motion trail', id: 'Tampilkan jejak gerak' },
    key: 'trail',
    value: showTrail,
    onChange: (v) => { showTrail = v; if (!v) trail = []; draw(); },
  });

  function setCut(nextCut) {
    cut = nextCut;
    for (const field of [mSlider, rSlider, vSlider]) field.el.querySelector('input').disabled = cut;
    pauseBtn.el.disabled = false;
    if (cut) {
      syncPuckFromOrbit();
      cutPoint = { x: px, y: py, vx, vy };
      if (paused) { paused = false; pauseBtn.label = { en: 'Pause', id: 'Jeda' }; runner.start(); }
    } else {
      if (paused) pauseBtn.label = { en: 'Resume', id: 'Lanjutkan' };
      cutPoint = null;
      trail = [];
      syncPuckFromOrbit();
    }
    cutBtn.label = cut
      ? { en: 'Reattach string', id: 'Pasang tali lagi' }
      : { en: 'Cut string', id: 'Putus tali' };
    draw();
  }

  const cutBtn = button({
    label: { en: 'Cut string', id: 'Putus tali' },
    primary: true,
    onClick: () => setCut(!cut),
  });

  const pauseBtn = button({
    label: { en: 'Pause', id: 'Jeda' },
    onClick: () => {
      paused = !paused;
      pauseBtn.label = paused ? { en: 'Resume', id: 'Lanjutkan' } : { en: 'Pause', id: 'Jeda' };
      if (paused) runner.stop(); else runner.start();
      draw();
    },
  });

  const resetBtn = button({
    label: { en: 'Reset', id: 'Ulang' },
    onClick: () => {
      mass = 1.0; radius = 2.0; speed = 5.0; angle = Math.PI * 0.25;
      mSlider.value = mass; rSlider.value = radius; vSlider.value = speed;
      setCut(false);
    },
  });

  const lab = labPanel({
    title: { en: 'Centripetal Force Lab', id: 'Lab Gaya Sentripetal' },
    filename: 'circular-motion-data.csv',
    predict: {
      en: 'If you double the speed v while keeping mass m and radius r constant, how many times larger will the centripetal force Fc become? And which direction will the puck travel if you cut the string?',
      id: 'Jika kamu menggandakan laju v sementara massa m dan jari-jari r tetap, menjadi berapa kali lipatkah gaya sentripetal Fc? Ke arah mana benda akan bergerak jika tali diputus?',
    },
    procedure: [
      { en: 'Keep m = 1.0 kg and r = 2.0 m. Record Fc at v = 2, 4, 6, 8, and 10 m/s.', id: 'Pertahankan m = 1,0 kg dan r = 2,0 m. Catat Fc pada v = 2, 4, 6, 8, dan 10 m/s.' },
      { en: 'Compare 2 with 4 m/s, then 4 with 8 m/s. In each pair, divide the second force by the first.', id: 'Bandingkan 2 dengan 4 m/s, lalu 4 dengan 8 m/s. Untuk tiap pasangan, bagi gaya kedua dengan gaya pertama.' },
      { en: 'Now keep m = 1.0 kg and v = 6.0 m/s, and record Fc at r = 1.0, 2.0, 3.0, and 4.0 m (switch the x-axis to Radius r).', id: 'Sekarang pertahankan m = 1,0 kg dan v = 6,0 m/s, lalu catat Fc pada r = 1,0; 2,0; 3,0; dan 4,0 m (ubah sumbu-x ke Jari-jari r).' },
      { en: 'Pause and sketch your prediction. Cut the string, then compare the trail with your sketch. Reattach before changing the settings.', id: 'Jeda dan gambar prediksimu. Putus tali, lalu bandingkan jejak dengan gambarmu. Pasang tali lagi sebelum mengubah pengaturan.' },
    ],
    columns: [
      { key: 'm', label: { en: 'Mass m (kg)', id: 'Massa m (kg)' }, format: (v) => v.toFixed(1) },
      { key: 'r', label: { en: 'Radius r (m)', id: 'Jari-jari r (m)' }, format: (v) => v.toFixed(2) },
      { key: 'v', label: { en: 'Speed v (m/s)', id: 'Laju v (m/s)' }, format: (v) => v.toFixed(1) },
      { key: 'ac', label: { en: 'ac (m/s²)', id: 'ac (m/s²)' }, format: (v) => v.toFixed(2) },
      { key: 'Fc', label: { en: 'Fc (N)', id: 'Fc (N)' }, format: (v) => v.toFixed(2) },
    ],
    graph: { x: 'v', y: 'Fc' },
    conclude: {
      en: 'From your measurements, how does Fc depend on v and on r? Use Newton’s First Law to explain the path after cutting the string.',
      id: 'Dari datamu, bagaimana ketergantungan Fc terhadap v dan terhadap r? Gunakan Hukum I Newton untuk menjelaskan lintasan benda setelah tali diputus.',
    },
    source: () => {
      if (cut) throw new Error(T('Reattach the string before recording circular motion data.', 'Pasang tali lagi sebelum mencatat data gerak melingkar.'));
      const p = physics();
      return {
        m: mass,
        r: radius,
        v: speed,
        ac: Number(p.ac.toFixed(3)),
        Fc: Number(p.Fc.toFixed(3)),
      };
    },
  });

  ctrlPanel.append(
    mSlider.el,
    rSlider.el,
    vSlider.el,
    vecToggle.el,
    trailToggle.el,
    row(cutBtn, pauseBtn, resetBtn),
    lab.el,
  );

  // Coordinate helpers: world centered at canvas center, [-5.5, 5.5] meters visible
  const WORLD_SPAN = 5.4;
  function geom() {
    const W = cv.width || 560, H = cv.height || 420;
    const cx = W / 2, cy = H / 2;
    const scale = Math.min(W, H) / (2 * WORLD_SPAN);
    return { W, H, cx, cy, scale };
  }
  const w2s = (x, y, g) => ({ x: g.cx + x * g.scale, y: g.cy - y * g.scale });
  const s2w = (sx, sy, g) => ({ x: (sx - g.cx) / g.scale, y: (g.cy - sy) / g.scale });

  let draggingPuck = false;
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (cut) return null;
      const g = geom();
      const p = w2s(px, py, g);
      return Math.hypot(x - p.x, y - p.y) <= 22 ? 'puck' : null;
    },
    onStart() {
      draggingPuck = true;
      if (cut) setCut(false);
    },
    onDrag(_, x, y) {
      const g = geom();
      const w = s2w(x, y, g);
      const r = Math.max(0.5, Math.min(4.0, Math.round(Math.hypot(w.x, w.y) * 4) / 4));
      radius = r;
      angle = Math.atan2(w.y, w.x);
      rSlider.value = r;
      syncPuckFromOrbit();
      trail = [];
      draw();
    },
    onEnd() { draggingPuck = false; },
    handles: () => {
      if (cut) return [];
      const g = geom();
      const p = w2s(px, py, g);
      return [{
        id: 'puck',
        x: p.x,
        y: p.y,
        label: T(
          `Orbiting mass at radius ${num(radius, 2)} m. Use arrow keys to move radius or angle.`,
          `Benda mengorbit pada jari-jari ${num(radius, 2)} m. Gunakan tombol panah untuk mengubah jari-jari atau sudut.`
        ),
      }];
    },
    keyStep: 12,
  });

  function drawArrow(ctx, x1, y1, x2, y2, color, label) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 6) return;
    const ang = Math.atan2(dy, dx);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const head = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();

    if (label) {
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lx = x2 + Math.cos(ang) * 14;
      const ly = y2 + Math.sin(ang) * 14;
      ctx.fillText(label, lx, ly);
    }
  }

  function draw() {
    const { ctx } = cv;
    const g = geom();
    const { W, H, cx, cy, scale } = g;
    const p = physics();

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Subtle polar grid (1 m, 2 m, 3 m, 4 m rings)
    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    for (let rm = 1; rm <= 4; rm++) {
      ctx.beginPath();
      ctx.arc(cx, cy, rm * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(148,163,184,0.5)';
      ctx.font = '500 11px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${rm} m`, cx + rm * scale + 3, cy + 10);
    }
    // Crosshair axes
    ctx.beginPath();
    ctx.moveTo(cx - 4.5 * scale, cy); ctx.lineTo(cx + 4.5 * scale, cy);
    ctx.moveTo(cx, cy - 4.5 * scale); ctx.lineTo(cx, cy + 4.5 * scale);
    ctx.stroke();

    // Target circular orbit path
    ctx.strokeStyle = cut ? 'rgba(148,163,184,0.32)' : 'rgba(88,196,221,0.45)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, radius * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Motion trail
    if (showTrail && trail.length > 1) {
      for (let i = 1; i < trail.length; i++) {
        const a = w2s(trail[i - 1].x, trail[i - 1].y, g);
        const b = w2s(trail[i].x, trail[i].y, g);
        const alpha = (i / trail.length) * 0.8;
        ctx.strokeStyle = trail[i].cut ? `rgba(250,204,21,${alpha.toFixed(2)})` : `rgba(56,189,248,${alpha.toFixed(2)})`;
        ctx.lineWidth = trail[i].cut ? 2.5 : 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // If string was cut, draw the theoretical tangent guide line from cutPoint
    if (cut && cutPoint) {
      const c0 = w2s(cutPoint.x, cutPoint.y, g);
      const spLen = Math.hypot(cutPoint.vx, cutPoint.vy) || 1;
      const ux = cutPoint.vx / spLen, uy = cutPoint.vy / spLen;
      const c1 = w2s(cutPoint.x + ux * 6, cutPoint.y + uy * 6, g);
      ctx.strokeStyle = 'rgba(250,204,21,0.45)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(c0.x, c0.y);
      ctx.lineTo(c1.x, c1.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cut marker X
      ctx.fillStyle = '#fbbf24';
      ctx.font = '700 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(T('String cut here', 'Tali putus di sini'), c0.x, c0.y - 14);
    }

    const puck = w2s(px, py, g);

    // String (taut when attached; slack short stub when cut)
    if (!cut) {
      const stress = Math.min(1, p.Fc / 180);
      const rCol = Math.round(148 + stress * 100);
      const gCol = Math.round(196 - stress * 130);
      const bCol = Math.round(221 - stress * 140);
      ctx.strokeStyle = `rgb(${rCol},${gCol},${bCol})`;
      ctx.lineWidth = 2.4 + stress * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(puck.x, puck.y);
      ctx.stroke();

      // Radius label along string midpoint
      const mx = (cx + puck.x) / 2, my = (cy + puck.y) / 2;
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`r = ${num(radius, 2)} m`, mx, my - 10);
    } else {
      // Snapped stub at pivot
      ctx.strokeStyle = 'rgba(148,163,184,0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * 24, cy - Math.sin(angle) * 24);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Center pivot
    ctx.beginPath();
    ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Vectors from puck
    if (showVectors) {
      // Velocity vector (tangent, cyan)
      const vLen = Math.max(24, Math.min(92, speed * 7.5));
      const vMag = Math.hypot(vx, vy) || 1;
      const vux = vx / vMag, vuy = vy / vMag;
      const vxEnd = puck.x + vux * vLen;
      const vyEnd = puck.y - vuy * vLen;
      drawArrow(ctx, puck.x, puck.y, vxEnd, vyEnd, '#38bdf8', 'v');

      // Centripetal force/acceleration vector (inward, coral) — disappears when cut!
      if (!cut) {
        const fLen = Math.max(22, Math.min(radius * scale - 10, 18 + Math.sqrt(p.Fc) * 5.2));
        const rux = -Math.cos(angle), ruy = -Math.sin(angle);
        const fxEnd = puck.x + rux * fLen;
        const fyEnd = puck.y - ruy * fLen;
        drawArrow(ctx, puck.x, puck.y, fxEnd, fyEnd, '#fb7185', 'Fc, ac');

        // Right-angle 90° indicator between v and Fc
        const sq = 10;
        const s1x = puck.x + vux * sq, s1y = puck.y - vuy * sq;
        const s2x = puck.x + rux * sq, s2y = puck.y - ruy * sq;
        const s3x = s1x + rux * sq, s3y = s1y - ruy * sq;
        ctx.strokeStyle = 'rgba(226,232,240,0.65)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(s1x, s1y);
        ctx.lineTo(s3x, s3y);
        ctx.lineTo(s2x, s2y);
        ctx.stroke();
      }
    }

    // Orbiting puck (radius scales subtly with mass)
    const puckR = 10 + mass * 1.6;
    ctx.beginPath();
    ctx.arc(puck.x, puck.y, puckR, 0, Math.PI * 2);
    ctx.fillStyle = cut ? '#facc15' : '#0ea5e9';
    ctx.fill();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${num(mass, 1)}`, puck.x, puck.y + 0.5);

    // Top-left status pill on canvas
    const pill = cut
      ? T('STRING CUT — Straight tangent motion (Fc = 0)', 'TALI PUTUS — Gerak lurus searah garis singgung (Fc = 0)')
      : T('UNIFORM CIRCULAR MOTION — Drag puck to change r', 'GERAK MELINGKAR BERATURAN — Seret benda untuk ubah r');
    ctx.fillStyle = cut ? '#fde047' : '#94a3b8';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(pill, 12, 10, W - 24);

    // Readout underneath canvas
    cv.readout(10, 10, 320, 88);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText(
      cut
        ? `v = ${num(speed, 1)} m/s · (vₓ, vᵧ) = (${num(vx, 2)}; ${num(vy, 2)}) m/s`
        : `v = ${num(speed, 1)} m/s · ω = ${num(p.omega, 2)} rad/s · T = ${num(p.period, 2)} s`,
      14, 24
    );
    ctx.fillStyle = cut ? '#fde047' : '#fb7185';
    ctx.fillText(
      cut
        ? T('Fc = 0 N  ·  ac = 0 m/s²  (no inward force → constant velocity)', 'Fc = 0 N  ·  ac = 0 m/s²  (tanpa gaya ke pusat → kecepatan tetap)')
        : T(
            `ac = ${num(p.ac, 2)} m/s²  ·  Fc = ${num(p.Fc, 2)} N`,
            `ac = ${num(p.ac, 2)} m/s²  ·  Fc = ${num(p.Fc, 2)} N`
          ),
      14, 44
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(
      cut ? T('Compare the trail with your prediction.', 'Bandingkan jejak dengan prediksimu.')
        : T('Blue arrow: velocity. Red arrow: inward force. Arrows are schematic.', 'Panah biru menunjukkan kecepatan. Panah merah menunjukkan gaya ke pusat. Panah berupa skema.'),
      14, 64
    );

    cv.canvas.setAttribute('aria-label', cut ? T(
      'String cut. No inward force, 0 N. Constant velocity along the tangent at release.',
      'Tali putus. Gaya ke pusat 0 N. Kecepatan tetap searah garis singgung saat tali putus.'
    ) : T(
      `Uniform circular motion: mass ${num(mass, 1)} kg, radius ${num(radius, 2)} m, speed ${num(speed, 1)} m/s, centripetal force ${num(p.Fc, 2)} N.`,
      `Gerak melingkar beraturan: massa ${num(mass, 1)} kg, jari-jari ${num(radius, 2)} m, laju ${num(speed, 1)} m/s, gaya sentripetal ${num(p.Fc, 2)} N.`
    ));
  }

  const runner = loop((dt) => {
    if (draggingPuck) { draw(); return; }
    if (!cut) {
      const omega = speed / radius;
      angle = (angle + omega * dt) % (Math.PI * 2);
      syncPuckFromOrbit();
    } else {
      // Stop at the edge of the field of view. The puck keeps moving in the model.
      const limit = WORLD_SPAN - 0.65;
      const available = Math.sqrt(limit**2 - radius**2);
      const travelled = Math.hypot(px - cutPoint.x, py - cutPoint.y);
      const step = Math.min(dt, Math.max(0, available - travelled) / speed);
      px += vx * step;
      py += vy * step;
      if (step < dt) {
        paused = true;
        runner.stop();
        pauseBtn.el.disabled = true;
        pauseBtn.label = { en: 'End of view', id: 'Batas tampilan' };
      }
    }
    if (showTrail) {
      trail.push({ x: px, y: py, cut });
      if (trail.length > 90) trail.shift();
    }
    draw();
  });

  if (runner.reduceMotion) {
    paused = true;
    pauseBtn.label = { en: 'Play', id: 'Mulai' };
    draw();
  } else {
    runner.start();
  }

  const ro = new ResizeObserver(() => draw());
  ro.observe(canvasWrap);

  return () => {
    runner.stop();
    ro.disconnect();
    drag.destroy();
    cv.destroy();
  };
}
