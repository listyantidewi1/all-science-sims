import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, slider, toggle, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const G = 9.81;
const L_ARM = 0.34;     // elbow to hand (m)
const L_CM = 0.15;      // elbow to forearm center of mass (m)
const M_ARM = 1.6;      // forearm + hand mass (kg)
const D_BICEPS = 0.045; // biceps insertion distance from elbow (m)
const S_ORIGIN = { x: 0.02, y: 0.28 }; // biceps shoulder anchor relative to elbow (m)

const JOINT_INFO = {
  arm: {
    label: { en: 'Arm lever: Biceps & Triceps (Hinge)', id: 'Pengungkit lengan: Bisep & Trisep (Engsel)' },
  },
  hinge: {
    label: { en: 'Hinge joint (Elbow / Knee)', id: 'Sendi engsel (Siku / Lutut)' },
    axes: { en: '1 axis (flexion & extension)', id: '1 arah (menekuk & meluruskan)' },
    examples: { en: 'Elbow, knee, finger knuckles', id: 'Siku, lutut, ruas jari' },
    desc: { en: 'Cylindrical bone end fits into a trough like a door hinge.', id: 'Ujung tulang silinder masuk ke lekukan seperti engsel pintu.' },
  },
  ball: {
    label: { en: 'Ball-and-socket joint (Shoulder / Hip)', id: 'Sendi peluru (Bahu / Pinggul)' },
    axes: { en: 'All directions (3 axes + rotation)', id: 'Segala arah (3 sumbu + putaran)' },
    examples: { en: 'Shoulder (scapula–humerus), hip (pelvis–femur)', id: 'Bahu (belikat–lengan atas), pinggul (panggul–paha)' },
    desc: { en: 'Round ball head sits in a deep cup-shaped socket.', id: 'Kepala tulang berbentuk bola masuk ke mangkuk sendi.' },
  },
  pivot: {
    label: { en: 'Pivot joint (Neck / Forearm)', id: 'Sendi putar (Leher / Lengan bawah)' },
    axes: { en: 'Rotation around one central axis', id: 'Gerak memutar pada satu poros' },
    examples: { en: 'Neck (atlas–axis vertebrae), radius turning over ulna', id: 'Leher (tulang atlas–aksial), radius berputar pada ulna' },
    desc: { en: 'A ring of bone rotates around a peg-like pivot bone.', id: 'Cincin tulang berputar mengelilingi poros tulang lain.' },
  },
  saddle: {
    label: { en: 'Saddle joint (Thumb base)', id: 'Sendi pelana (Pangkal ibu jari)' },
    axes: { en: '2 directions (back-forth & side-to-side)', id: '2 arah (maju-mundur & kiri-kanan)' },
    examples: { en: 'Base of the thumb (trapezium–first metacarpal)', id: 'Pangkal ibu jari tangan' },
    desc: { en: 'Two saddle-shaped bones interlock so the thumb can oppose the fingers.', id: 'Dua permukaan tulang berbentuk pelana saling mengait agar ibu jari bisa menggenggam.' },
  },
};

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  let mode = 'arm';
  let elbowDeg = 90;      // 35 (flexed) to 170 (extended)
  let loadKg = 2.0;       // 0 to 10 kg
  let showForces = true;
  let animating = false;
  let animDir = -1;       // -1 flexing, +1 extending
  let animPhase = 0;

  // Cached screen coords of hand for dragHandle
  let handPos = { x: 350, y: 240 };
  let elbowPos = { x: 180, y: 240 };

  function biomechanics() {
    const rad = (elbowDeg * Math.PI) / 180;
    const sinT = Math.sin(rad);
    const cosT = Math.cos(rad);
    const loadWeight = loadKg * G;
    const armWeight = M_ARM * G;
    const torque = (loadWeight * L_ARM + armWeight * L_CM) * sinT;

    // Exact biceps insertion & moment arm
    const px = D_BICEPS * sinT;
    const py = D_BICEPS * cosT;
    const tx = S_ORIGIN.x - px;
    const ty = S_ORIGIN.y - py;
    const tLen = Math.hypot(tx, ty) || 1;
    const rPerp = Math.max(0.01, Math.abs(px * (ty / tLen) - py * (tx / tLen)));
    const bicepsForce = torque / rPerp;

    // Contraction fraction (0 when straight 170°, 1 when fully flexed 35°)
    const flexFrac = Math.max(0, Math.min(1, (170 - elbowDeg) / (170 - 35)));
    const tricepsFrac = 1 - flexFrac;
    const mechAdv = rPerp / L_ARM;
    return { rad, sinT, cosT, loadWeight, torque, rPerp, bicepsForce, flexFrac, tricepsFrac, mechAdv };
  }

  const modeSel = select({
    label: { en: 'View mode', id: 'Mode tampilan' },
    key: 'mode',
    value: mode,
    options: Object.entries(JOINT_INFO).map(([k, v]) => ({ value: k, label: v.label })),
    onChange: (val) => { mode = val; draw(); },
  });

  const angleSlider = slider({
    label: { en: 'Elbow angle θ (°)', id: 'Sudut siku θ (°)' },
    key: 'angle',
    min: 35, max: 170, step: 1, value: elbowDeg,
    format: (v) => `${Math.round(v)}°`,
    onInput: (v) => { elbowDeg = v; draw(); },
  });

  const loadSlider = slider({
    label: { en: 'Hand load (kg)', id: 'Beban di tangan (kg)' },
    key: 'load',
    min: 0, max: 10, step: 0.5, value: loadKg,
    format: (v) => `${v.toFixed(1)} kg`,
    onInput: (v) => { loadKg = v; draw(); },
  });

  const forceToggle = toggle({
    label: { en: 'Show muscle & load force arrows', id: 'Tampilkan panah gaya otot & beban' },
    key: 'forces',
    value: showForces,
    onChange: (v) => { showForces = v; draw(); },
  });

  const animBtn = button({
    label: { en: 'Animate flex / extend', id: 'Gerakkan tekuk / lurus' },
    primary: true,
    onClick: () => {
      animating = !animating;
      animBtn.label = animating
        ? { en: 'Pause', id: 'Jeda' }
        : { en: 'Animate flex / extend', id: 'Gerakkan tekuk / lurus' };
      if (animating) runner.start(); else runner.stop();
      draw();
    },
  });

  const resetBtn = button({
    label: { en: 'Reset (90°)', id: 'Ulang (90°)' },
    onClick: () => {
      animating = false;
      animBtn.label = { en: 'Animate flex / extend', id: 'Gerakkan tekuk / lurus' };
      runner.stop();
      mode = 'arm'; modeSel.value = 'arm';
      elbowDeg = 90; angleSlider.value = 90;
      loadKg = 2.0; loadSlider.value = 2.0;
      draw();
    },
  });

  const lab = labPanel({
    title: { en: 'Arm Lever & Muscle Force Lab', id: 'Lab Pengungkit Lengan & Gaya Otot' },
    filename: 'joints-muscles-data.csv',
    predict: {
      en: 'To hold a 2 kg dumbbell (≈ 20 N) horizontally at 90°, do you think your biceps muscle pulls with about 20 N, less than 20 N, or much MORE than 20 N? Explain your guess.',
      id: 'Untuk menahan barbel 2 kg (≈ 20 N) secara mendatar pada sudut 90°, menurutmu otot bisep menarik dengan gaya sekitar 20 N, kurang dari 20 N, atau jauh LEBIH BESAR dari 20 N? Jelaskan dugaanmu.',
    },
    procedure: [
      { en: 'Keep elbow angle at 90° (horizontal) and record biceps force at loads 0, 2, 4, 6, and 8 kg.', id: 'Pertahankan sudut siku di 90° (mendatar) lalu catat gaya bisep pada beban 0, 2, 4, 6, dan 8 kg.' },
      { en: 'Compare Biceps force (N) with Load weight (N) — calculate roughly how many times larger the muscle force is.', id: 'Bandingkan Gaya bisep (N) dengan Berat beban (N) — hitung kira-kira berapa kali lebih besar gaya ototnya.' },
      { en: 'Now keep load at 4 kg and record at elbow angles 40°, 90°, and 150° to see where torque is greatest.', id: 'Sekarang jaga beban di 4 kg lalu catat pada sudut siku 40°, 90°, dan 150° untuk melihat kapan torsi paling besar.' },
      { en: 'Switch View mode through Hinge, Ball-and-socket, Pivot, and Saddle to compare their movement directions.', id: 'Ubah Mode tampilan ke Engsel, Peluru, Putar, dan Pelana untuk membandingkan arah geraknya.' },
    ],
    columns: [
      { key: 'angle', label: { en: 'Angle (°)', id: 'Sudut (°)' }, format: (v) => String(Math.round(v)) },
      { key: 'loadKg', label: { en: 'Load (kg)', id: 'Beban (kg)' }, format: (v) => v.toFixed(1) },
      { key: 'loadN', label: { en: 'Load weight (N)', id: 'Berat beban (N)' }, format: (v) => v.toFixed(1) },
      { key: 'bicepsN', label: { en: 'Biceps force (N)', id: 'Gaya bisep (N)' }, format: (v) => v.toFixed(1) },
      { key: 'state', label: { en: 'Muscle state', id: 'Keadaan otot' } },
    ],
    graph: { x: 'loadN', y: 'bicepsN' },
    conclude: {
      en: 'Why must the biceps pull with roughly 7–10 times the dumbbell weight? What advantage does attaching the tendon so close to the elbow give our hand?',
      id: 'Mengapa otot bisep harus menarik sekitar 7–10 kali berat beban? Keuntungan apa yang didapat tangan kita karena tendon bisep menempel sangat dekat dengan siku?',
    },
    source: () => {
      const b = biomechanics();
      const state = elbowDeg < 75
        ? T('Biceps contracted / Triceps relaxed', 'Bisep kontraksi / Trisep relaksasi')
        : elbowDeg > 135
          ? T('Biceps relaxed / Triceps contracted', 'Bisep relaksasi / Trisep kontraksi')
          : T('Holding mid-angle', 'Menahan sudut tengah');
      return {
        angle: Math.round(elbowDeg),
        loadKg: Number(loadKg.toFixed(1)),
        loadN: Number(b.loadWeight.toFixed(1)),
        bicepsN: Number(b.bicepsForce.toFixed(1)),
        state,
      };
    },
  });

  ctrlPanel.append(
    modeSel.el,
    angleSlider.el,
    loadSlider.el,
    forceToggle.el,
    row(animBtn, resetBtn),
    lab.el,
  );

  // Drag the hand on the canvas to flex/extend the arm
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (mode !== 'arm') return null;
      return Math.hypot(x - handPos.x, y - handPos.y) <= 28 ? 'hand' : null;
    },
    onDrag(_, x, y) {
      const dx = x - elbowPos.x;
      const dy = elbowPos.y - y; // y-up
      // Angle from straight-up (0, +1) toward right (+1, 0) and down (0, -1)
      let deg = (Math.atan2(dx, dy) * 180) / Math.PI;
      if (deg < 0) deg = 35;
      elbowDeg = Math.max(35, Math.min(170, Math.round(deg)));
      angleSlider.value = elbowDeg;
      draw();
    },
    handles: () => (mode === 'arm' ? [{
      id: 'hand',
      x: handPos.x,
      y: handPos.y,
      label: T(
        `Hand position, elbow angle ${Math.round(elbowDeg)}°. Use arrow keys to flex or extend.`,
        `Posisi tangan, sudut siku ${Math.round(elbowDeg)}°. Gunakan tombol panah untuk menekuk atau meluruskan.`
      ),
    }] : []),
    keyStep: 14,
  });

  function drawBone(ctx, x1, y1, x2, y2, width) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);

    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(0, -width / 2, len, width, width * 0.45);
    ctx.fill();
    ctx.stroke();

    // Knobby epiphyses at bone ends
    for (const ex of [4, len - 4]) {
      ctx.beginPath();
      ctx.arc(ex, -width * 0.38, width * 0.48, 0, Math.PI * 2);
      ctx.arc(ex, width * 0.38, width * 0.48, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Text with a dark outline stays readable where it has to cross a bone or a muscle.
  function outlined(ctx, text, x, y) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#0b1220';
    ctx.strokeText(text, x, y);
    ctx.restore();
    ctx.fillText(text, x, y);
  }

  function drawMuscle(ctx, x1, y1, x2, y2, bulge, activeFrac, label, sideSign) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    // Outward side of the arm: right of the humerus for the biceps (+1), left for the triceps (-1).
    const nx = (dy / len) * sideSign;
    const ny = (-dx / len) * sideSign;

    // White tendons at ends
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + dx * 0.14, y1 + dy * 0.14);
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - dx * 0.14, y2 - dy * 0.14);
    ctx.stroke();

    // Muscle belly (brighter & thicker when contracted)
    const sx = x1 + dx * 0.12, sy = y1 + dy * 0.12;
    const ex = x2 - dx * 0.12, ey = y2 - dy * 0.12;
    const wOut = 10 + bulge * 14;
    const wIn = 7 + bulge * 6;
    const r = Math.round(180 + activeFrac * 68);
    const g = Math.round(70 + (1 - activeFrac) * 45);
    const b = Math.round(85 + (1 - activeFrac) * 40);

    ctx.fillStyle = `rgba(${r},${g},${b},0.88)`;
    ctx.strokeStyle = activeFrac > 0.55 ? '#fda4af' : '#94a3b8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(mx + nx * wOut, my + ny * wOut, ex, ey);
    ctx.quadraticCurveTo(mx - nx * wIn, my - ny * wIn, sx, sy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Muscle fiber striations
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    for (const f of [-0.25, 0, 0.3]) {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(mx + nx * (wOut * f + 2), my + ny * (wOut * f + 2), ex, ey);
      ctx.stroke();
    }

    // Label
    const lines = label.split(/ (?=\()/);
    ctx.fillStyle = activeFrac > 0.55 ? '#fda4af' : '#cbd5e1';
    ctx.font = '700 11.5px system-ui, sans-serif';
    ctx.textAlign = sideSign > 0 ? 'left' : 'right';
    ctx.textBaseline = 'middle';
    const reach = wOut / 2 + 8;
    const edge = Math.max(...lines.map((s) => ctx.measureText(s).width)) + 6;
    const lx = sideSign > 0 ? mx + nx * reach : Math.max(edge, mx + nx * reach);
    // The biceps label sits higher, where a bent forearm leaves room for it.
    const ly = my + ny * reach - (sideSign > 0 ? Math.abs(dy) * 0.16 : 0);
    lines.forEach((s, i) => outlined(ctx, s, lx, ly + (i - (lines.length - 1) / 2) * 14));
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, text) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 6) return;
    const ang = Math.atan2(dy, dx);
    ctx.strokeStyle = color; ctx.fillStyle = color;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 9 * Math.cos(ang - 0.4), y2 - 9 * Math.sin(ang - 0.4));
    ctx.lineTo(x2 - 9 * Math.cos(ang + 0.4), y2 - 9 * Math.sin(ang + 0.4));
    ctx.closePath();
    ctx.fill();
    if (text) {
      ctx.font = '700 11.5px system-ui, sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      outlined(ctx, text, x2 + 6, y2);
    }
  }

  function drawArmScene(ctx, W, H, b) {
    // The stretched arm (0.28 m + 0.34 m) hangs straight down: keep 90 px under the hand for the weight and its arrow.
    const pxPerM = Math.min((W * 0.62) / 0.48, (H * 0.82 - 90) / 0.62);
    const shX = W * 0.34;
    const shY = H * 0.18;
    const elX = shX;
    const elY = shY + 0.28 * pxPerM;
    elbowPos = { x: elX, y: elY };

    const ux = Math.sin(b.rad);
    const uy = -Math.cos(b.rad); // canvas y-down! At 180°, uy = +1 (down); at 90°, ux=1, uy=0 (right); at 35°, ux=0.57, uy=-0.82 (up-right)
    const handX = elX + ux * L_ARM * pxPerM;
    const handY = elY + uy * L_ARM * pxPerM;
    handPos = { x: handX, y: handY };

    // Soft arm silhouette contour
    ctx.strokeStyle = 'rgba(148,163,184,0.16)';
    ctx.lineWidth = 56;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(shX, shY);
    ctx.lineTo(elX, elY);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    // Shoulder scapula anchor
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(shX, shY, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Biceps & Triceps anchor points
    const bicOrigX = shX + 10, bicOrigY = shY + 6;
    const bicInsX = elX + ux * (D_BICEPS * 1.4) * pxPerM;
    const bicInsY = elY + uy * (D_BICEPS * 1.4) * pxPerM;

    const triOrigX = shX - 11, triOrigY = shY + 12;
    const olecX = elX - ux * 14;
    const olecY = elY - uy * 14;

    // Draw Triceps (back of humerus)
    drawMuscle(
      ctx, triOrigX, triOrigY, olecX, olecY,
      b.tricepsFrac, b.tricepsFrac,
      b.tricepsFrac > 0.55 ? T('Triceps (contracted)', 'Trisep (kontraksi)') : T('Triceps (relaxed)', 'Trisep (relaksasi)'),
      -1
    );

    // Draw Humerus (upper arm) and Radius/Ulna (forearm)
    drawBone(ctx, shX, shY, elX, elY, 13);
    // Slight parallel double-bone look for Radius (upper) and Ulna (lower)
    const pnx = -uy * 4.5, pny = ux * 4.5;
    drawBone(ctx, elX + pnx, elY + pny, handX + pnx * 0.7, handY + pny * 0.7, 7.5);
    drawBone(ctx, elX - pnx, elY - pny, handX - pnx * 0.7, handY - pny * 0.7, 7.5);

    // Elbow hinge joint cartilage highlight
    ctx.beginPath();
    ctx.arc(elX, elY, 11, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56,189,248,0.28)';
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw Biceps (front of humerus)
    drawMuscle(
      ctx, bicOrigX, bicOrigY, bicInsX, bicInsY,
      b.flexFrac, b.flexFrac,
      b.flexFrac > 0.45 ? T('Biceps (contracted)', 'Bisep (kontraksi)') : T('Biceps (relaxed)', 'Bisep (relaksasi)'),
      1
    );

    // Angle arc at elbow
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    const foreAng = Math.atan2(uy, ux);
    ctx.beginPath();
    ctx.arc(elX, elY, 26, -Math.PI / 2, foreAng, false);
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${Math.round(elbowDeg)}°`, elX + 30, elY - (elbowDeg > 130 ? 26 : 12));

    // Hand & Dumbbell Load
    ctx.beginPath();
    ctx.arc(handX, handY, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#f59e0b';
    ctx.fill();
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (loadKg > 0) {
      const dr = 11 + loadKg * 0.9;
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(handX, handY, dr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 11px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${num(loadKg, 1)} kg`, handX + dr + 6, handY);
    }

    // Force vectors
    if (showForces) {
      // Upward biceps pull at insertion
      const fLen = Math.max(22, Math.min(82, 18 + b.bicepsForce * 0.14));
      const tdx = bicOrigX - bicInsX, tdy = bicOrigY - bicInsY;
      const tL = Math.hypot(tdx, tdy) || 1;
      drawArrow(ctx, bicInsX, bicInsY, bicInsX + (tdx / tL) * fLen, bicInsY + (tdy / tL) * fLen, '#fb7185', `Fb = ${num(b.bicepsForce, 0)} N`);

      // Downward load force at hand
      if (loadKg > 0) {
        const wLen = Math.max(20, Math.min(72, 16 + b.loadWeight * 0.55));
        drawArrow(ctx, handX, handY + 14, handX, handY + 14 + wLen, '#38bdf8', `W = ${num(b.loadWeight, 1)} N`);
      }
    }

    // Bone labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    const humerus = T('Humerus', 'Tulang lengan atas (Humerus)');
    ctx.fillText(humerus, Math.max(ctx.measureText(humerus).width / 2 + 6, shX - 30), shY - 36);
    outlined(ctx, T('Drag hand ↑↓', 'Seret tangan ↑↓'), handX, handY - 26);
    ctx.textAlign = 'right';
    ctx.fillText(T('Elbow', 'Siku'), elX - 22, elY + 2);
    ctx.fillText(T('(Fulcrum)', '(Titik tumpu)'), elX - 22, elY + 16);

    // Top-right Class 3 lever callout
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(T('Class 3 Lever: Fulcrum — Effort — Load', 'Pengungkit Gol. III: Tumpu — Kuasa — Beban'), W - 14, 10);
  }

  function drawJointShowcase(ctx, W, H) {
    const info = JOINT_INFO[mode];
    const cx = W * 0.5, cy = H * 0.46;
    const sweep = Math.sin(animPhase * 2.2) * 0.45 + ((elbowDeg - 102) / 68) * 0.6;

    // Header
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(T(info.label.en, info.label.id), cx, 14);

    // Joint diagram card
    ctx.fillStyle = '#111b30';
    ctx.strokeStyle = 'rgba(148,163,184,0.25)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(24, 46, W - 48, H - 118, 12);
    ctx.fill();
    ctx.stroke();

    if (mode === 'hinge') {
      // Fixed upper bone + swinging lower bone around cylinder
      drawBone(ctx, cx, cy - 86, cx, cy, 18);
      ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56,189,248,0.32)'; ctx.fill();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.stroke();
      const ang = Math.PI / 2 - sweep * 0.9;
      drawBone(ctx, cx, cy, cx + Math.cos(ang) * 95, cy + Math.sin(ang) * 95, 16);
      // Motion arc
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, 62, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.setLineDash([]);
    } else if (mode === 'ball') {
      // Cup socket + ball head moving in 3D cone
      ctx.strokeStyle = '#94a3b8'; ctx.fillStyle = '#cbd5e1'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - 26, cy, 34, -1.1, 1.1); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 10, cy, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0'; ctx.fill(); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4; ctx.stroke();
      const ang = sweep * 0.9;
      drawBone(ctx, cx - 10, cy, cx - 10 + Math.cos(ang) * 105, cy + Math.sin(ang) * 75, 16);
      // Multi-directional arrows
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.ellipse(cx + 80, cy, 28, 62, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    } else if (mode === 'pivot') {
      // Vertical peg (axis) + rotating horizontal ring (atlas)
      drawBone(ctx, cx, cy + 78, cx, cy - 52, 18);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.ellipse(cx, cy - 10, 48, 16, 0, 0, Math.PI * 2); ctx.stroke();
      const px = cx + Math.cos(sweep * 2.2) * 48;
      const py = cy - 10 + Math.sin(sweep * 2.2) * 16;
      ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#fbbf24'; ctx.fill();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.ellipse(cx, cy - 10, 68, 26, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    } else if (mode === 'saddle') {
      // Interlocking concave-convex saddles
      ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 56, cy + 36);
      ctx.quadraticCurveTo(cx, cy - 8, cx + 56, cy + 36);
      ctx.lineTo(cx + 42, cy + 68);
      ctx.lineTo(cx - 42, cy + 68);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy + 4);
      ctx.rotate(sweep * 0.55);
      drawBone(ctx, 0, 0, 0, -78, 18);
      ctx.restore();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy + 4, 58, -Math.PI * 0.82, -Math.PI * 0.18); ctx.stroke(); ctx.setLineDash([]);
    }

    // Bottom info summary inside canvas
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(T(`Motion: ${info.axes.en}`, `Arah gerak: ${info.axes.id}`), cx, H - 62);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 11.5px system-ui, sans-serif';
    ctx.fillText(T(`Examples: ${info.examples.en}`, `Contoh: ${info.examples.id}`), cx, H - 42);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(T(info.desc.en, info.desc.id), cx, H - 22, W - 28);
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    const b = biomechanics();

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    if (mode === 'arm') {
      drawArmScene(ctx, W, H, b);
    } else {
      drawJointShowcase(ctx, W, H);
    }

    // Readout underneath canvas
    cv.readout(10, 10, 320, 88);
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillStyle = '#fb7185';
    ctx.fillText(
      T(
        `Biceps force Fb = ${num(b.bicepsForce, 1)} N  ·  Load weight = ${num(b.loadWeight, 1)} N`,
        `Gaya bisep Fb = ${num(b.bicepsForce, 1)} N  ·  Berat beban = ${num(b.loadWeight, 1)} N`
      ),
      14, 24
    );
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(
      T(
        `Elbow angle = ${Math.round(elbowDeg)}°  ·  Torque = ${num(b.torque, 2)} N·m  ·  Moment arm = ${num(b.rPerp * 100, 1)} cm`,
        `Sudut siku = ${Math.round(elbowDeg)}°  ·  Torsi = ${num(b.torque, 2)} N·m  ·  Lengan gaya = ${num(b.rPerp * 100, 1)} cm`
      ),
      14, 44
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(
      b.flexFrac > 0.55
        ? T('Flexion: Biceps contracts (shortens & thickens), Triceps relaxes (lengthens).', 'Fleksi (menekuk): Bisep berkontraksi (memendek & menggembung), Trisep berelaksasi (memanjang).')
        : b.tricepsFrac > 0.55
          ? T('Extension: Triceps contracts to straighten the arm, Biceps relaxes.', 'Ekstensi (meluruskan): Trisep berkontraksi meluruskan lengan, Bisep berelaksasi.')
          : T('Muscles only pull — never push — so pairs act on opposite sides of a joint.', 'Otot hanya bisa menarik — tidak pernah mendorong — sehingga bekerja berpasangan.'),
      14, 64
    );

    cv.canvas.setAttribute('aria-label', T(
      `Human arm skeleton and muscles at elbow angle ${Math.round(elbowDeg)} degrees holding ${num(loadKg, 1)} kg. Biceps force ${num(b.bicepsForce, 1)} newtons.`,
      `Rangka dan otot lengan manusia pada sudut siku ${Math.round(elbowDeg)} derajat menahan beban ${num(loadKg, 1)} kg. Gaya bisep ${num(b.bicepsForce, 1)} newton.`
    ));
  }

  const runner = loop((dt) => {
    animPhase += dt;
    if (mode === 'arm') {
      elbowDeg += animDir * 52 * dt;
      if (elbowDeg <= 38) { elbowDeg = 38; animDir = 1; }
      if (elbowDeg >= 165) { elbowDeg = 165; animDir = -1; }
      angleSlider.value = Math.round(elbowDeg);
    }
    draw();
  });

  const ro = new ResizeObserver(() => draw());
  ro.observe(canvasWrap);
  draw();

  return {
    destroy() {
      runner.stop();
      ro.disconnect();
      drag.destroy();
      cv.destroy();
    },
  };
}
