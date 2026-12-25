import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const G = 9.81;
const DOMAIN_KM = 300; // 0 km (deep trench) to 300 km (coastline)
const COAST_D = 5;     // 5 m near-shore depth

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  let deepDepth = 4000;   // m (2000–6000)
  let initHeight = 1.0;   // m deep-ocean amplitude H0 (0.3–2.5)
  let periodMin = 15;     // minutes (10–30)
  let slopeKind = 'medium'; // 'gentle' | 'medium' | 'steep'
  let probeKm = 180;      // draggable depth sensor position (0..295 km)

  // Live wave packet position (integrated along local c(x) = sqrt(g*d(x)))
  let frontKm = 65;       // wave crest leading position in km
  let elapsedMin = 0;     // simulated travel minutes since earthquake
  let paused = false;
  let quakeFlash = 0;     // brief seismic pulse highlight at trench

  // Bathymetry: smooth realistic trench -> abyssal plain -> continental slope -> shallow shelf
  function depthAt(xKm) {
    const x = Math.max(0, Math.min(DOMAIN_KM, xKm));
    const shelfKnee = slopeKind === 'gentle' ? 140 : slopeKind === 'steep' ? 235 : 195;
    const slopeW = slopeKind === 'gentle' ? 42 : slopeKind === 'steep' ? 16 : 26;
    const s = 0.5 * (1 - Math.tanh((x - shelfKnee) / slopeW));
    // Shelf tapers smoothly from ~180 m down to 5 m at the coast
    const shelfFrac = Math.max(0, (DOMAIN_KM - x) / Math.max(1, DOMAIN_KM - shelfKnee + 30));
    const shelfD = COAST_D + 165 * Math.min(1, shelfFrac) ** 1.35;
    return Math.max(COAST_D, shelfD + (deepDepth - shelfD) * s);
  }

  function localWave(xKm) {
    const d = depthAt(xKm);
    const vMs = Math.sqrt(G * d);
    const vKmh = vMs * 3.6;
    const Tsec = periodMin * 60;
    const lambdaKm = (vMs * Tsec) / 1000;
    // Green's Law shoaling: H = H0 * (d0 / d)^(1/4)
    const H = initHeight * (deepDepth / d) ** 0.25;
    return { d, vMs, vKmh, lambdaKm, H };
  }

  // Compute total travel time from x = 0 to x = xTarget (in minutes) by integrating dx / v(x)
  function travelTimeMin(xTargetKm) {
    const steps = 120;
    const dxM = (xTargetKm * 1000) / steps;
    let sec = 0;
    for (let i = 0; i < steps; i++) {
      const xm = ((i + 0.5) * xTargetKm) / steps;
      sec += dxM / Math.sqrt(G * depthAt(xm));
    }
    return sec / 60;
  }

  // Wave surface elevation eta(x) for a realistic leading-trough + shoaling crest train
  function surfaceEta(xKm) {
    const w = localWave(xKm);
    // Use travel-time phase tau(x) - t so wavelength naturally compresses as v(x) drops!
    const tauMin = travelTimeMin(xKm);
    const dtMin = elapsedMin - tauMin; // > 0 means wave has passed xKm
    // Wave train: leading small drawdown trough (sea recedes), then main tall crest + trailing crest
    const u = (dtMin - periodMin * 0.45) / (periodMin * 0.85);
    const env = Math.exp(-(u * u));
    const phase = (2 * Math.PI * dtMin) / periodMin;
    // -sin(phase) gives a leading trough (receding water) followed by a tall surge!
    const shape = -Math.sin(phase) * env;
    return shape * (w.H * 0.6);
  }

  const depthSlider = slider({
    label: { en: 'Deep ocean depth (m)', id: 'Kedalaman laut dalam (m)' },
    key: 'depth',
    min: 2000, max: 6000, step: 250, value: deepDepth,
    format: (v) => `${Math.round(v)} m`,
    onInput: (v) => { deepDepth = v; draw(); },
  });

  const heightSlider = slider({
    label: { en: 'Deep-ocean wave height H₀ (m)', id: 'Tinggi gelombang laut dalam H₀ (m)' },
    key: 'height',
    min: 0.3, max: 2.5, step: 0.1, value: initHeight,
    format: (v) => `${v.toFixed(1)} m`,
    onInput: (v) => { initHeight = v; draw(); },
  });

  const periodSlider = slider({
    label: { en: 'Wave period T (min)', id: 'Periode gelombang T (menit)' },
    key: 'period',
    min: 10, max: 30, step: 1, value: periodMin,
    format: (v) => `${Math.round(v)} ${T('min', 'mnt')}`,
    onInput: (v) => { periodMin = v; draw(); },
  });

  const slopeSel = select({
    label: { en: 'Continental shelf slope', id: 'Kemiringan lereng benua' },
    key: 'slope',
    value: slopeKind,
    options: [
      { value: 'gentle', label: { en: 'Gentle wide shelf', id: 'Landai (paparan luas)' } },
      { value: 'medium', label: { en: 'Medium (Sunda margin)', id: 'Sedang (tepi Sunda)' } },
      { value: 'steep',  label: { en: 'Steep trench wall', id: 'Curam (dinding palung)' } },
    ],
    onChange: (val) => { slopeKind = val; draw(); },
  });

  const probeSlider = slider({
    label: { en: 'Sensor buoy position (km)', id: 'Posisi pelampung sensor (km)' },
    key: 'probe',
    min: 10, max: 295, step: 5, value: probeKm,
    format: (v) => `${Math.round(v)} km`,
    onInput: (v) => { probeKm = v; draw(); },
  });

  function triggerQuake() {
    elapsedMin = 0;
    frontKm = 0;
    quakeFlash = 1.0;
    if (paused) {
      paused = false;
      pauseBtn.label = { en: 'Pause', id: 'Jeda' };
      runner.start();
    }
    draw();
  }

  const quakeBtn = button({
    label: { en: 'Trigger earthquake', id: 'Picu gempa laut' },
    primary: true,
    onClick: triggerQuake,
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

  const lab = labPanel({
    title: { en: 'Tsunami Shoaling Lab', id: 'Lab Pendangkalan Tsunami' },
    filename: 'tsunami-waves-data.csv',
    predict: {
      en: 'As a tsunami moves from 4000 m deep ocean to 10 m shallow water near shore, predict what happens to (a) its speed, (b) its wavelength, and (c) its height.',
      id: 'Saat tsunami bergerak dari laut dalam 4000 m ke perairan dangkal 10 m dekat pantai, prediksikan perubahan pada (a) lajunya, (b) panjang gelombangnya, dan (c) tingginya.',
    },
    procedure: [
      { en: 'Drag the yellow sensor buoy (or use the position slider) to 30 km (deep trench) and click Record.', id: 'Seret pelampung sensor kuning (atau geser posisi sensor) ke 30 km (palung dalam) lalu klik Catat.' },
      { en: 'Move the buoy step by step toward shore — try 150 km, 200 km, 240 km, and 290 km — recording at each position.', id: 'Geser pelampung bertahap menuju pantai — coba 150 km, 200 km, 240 km, dan 290 km — lalu catat di tiap titik.' },
      { en: 'Inspect the graph of Wave height vs Depth, then switch the y-axis to Speed (km/h) to compare both trends.', id: 'Amati grafik Tinggi gelombang terhadap Kedalaman, lalu ubah sumbu-y ke Laju (km/jam) untuk membandingkan kedua polanya.' },
      { en: 'Press Trigger earthquake and watch the wave slow down and rise near the coast — notice how the sea recedes first before the big crest hits.', id: 'Tekan Picu gempa laut dan amati gelombang melambat serta menjulang dekat pantai — perhatikan air laut yang surut dulu sebelum puncak besar tiba.' },
    ],
    columns: [
      { key: 'xKm', label: { en: 'Distance (km)', id: 'Jarak (km)' }, format: (v) => String(Math.round(v)) },
      { key: 'depthM', label: { en: 'Depth d (m)', id: 'Kedalaman d (m)' }, format: (v) => v.toFixed(0) },
      { key: 'speedKmh', label: { en: 'Speed (km/h)', id: 'Laju (km/jam)' }, format: (v) => v.toFixed(0) },
      { key: 'lambdaKm', label: { en: 'Wavelength λ (km)', id: 'Panjang λ (km)' }, format: (v) => v.toFixed(1) },
      { key: 'heightM', label: { en: 'Height H (m)', id: 'Tinggi H (m)' }, format: (v) => v.toFixed(2) },
    ],
    graph: { x: 'depthM', y: 'heightM' },
    conclude: {
      en: 'Why can ships in the open ocean barely feel a passing tsunami, while the exact same wave becomes devastating at the coastline?',
      id: 'Mengapa kapal di tengah laut dalam nyaris tidak merasakan tsunami yang melintas, padahal gelombang yang sama menjadi sangat dahsyat saat mencapai pantai?',
    },
    source: () => {
      const w = localWave(probeKm);
      return {
        xKm: Math.round(probeKm),
        depthM: Number(w.d.toFixed(1)),
        speedKmh: Number(w.vKmh.toFixed(1)),
        lambdaKm: Number(w.lambdaKm.toFixed(1)),
        heightM: Number(w.H.toFixed(2)),
      };
    },
  });

  ctrlPanel.append(
    depthSlider.el,
    heightSlider.el,
    periodSlider.el,
    slopeSel.el,
    probeSlider.el,
    row(quakeBtn, pauseBtn),
    lab.el,
  );

  // Coordinate helpers for canvas
  const padL = 44, padR = 54, padT = 62, padB = 34;
  function xToPx(xKm, W) { return padL + (xKm / DOMAIN_KM) * (W - padL - padR); }
  function pxToX(px, W) { return ((px - padL) / Math.max(1, W - padL - padR)) * DOMAIN_KM; }
  function depthToPy(dMeters, H) {
    // Use nonlinear compressed vertical display (sqrt scale) so both 4000 m trench AND 20 m coastal shelf are clearly visible!
    const seaY = padT + 46;
    const maxBot = H - padB;
    const frac = Math.sqrt(Math.max(0, dMeters) / 6000);
    return seaY + frac * (maxBot - seaY);
  }

  const drag = dragHandle(cv.canvas, {
    sideways: true,
    hitTest(x, y) {
      const px = xToPx(probeKm, cv.width || 560);
      return Math.abs(x - px) <= 22 && y >= padT - 10 && y <= (cv.height || 420) - padB ? 'buoy' : null;
    },
    onDrag(_, x) {
      const next = Math.max(10, Math.min(295, Math.round(pxToX(x, cv.width || 560) / 5) * 5));
      if (next !== probeKm) {
        probeKm = next;
        probeSlider.value = next;
        draw();
      }
    },
    handles: () => [{
      id: 'buoy',
      x: xToPx(probeKm, cv.width || 560),
      y: padT + 46,
      label: T(
        `Sensor buoy at ${probeKm} km. Use Left/Right arrows to move between deep ocean and shore.`,
        `Pelampung sensor di ${probeKm} km. Gunakan panah Kiri/Kanan untuk menggeser antara laut dalam dan pantai.`
      ),
    }],
    keyStep: 12,
  });

  function draw() {
    const { ctx, width: W, height: H } = cv;
    const seaY = padT + 46;
    const botY = H - padB;
    const coastX = xToPx(DOMAIN_KM, W);
    const totalTravel = travelTimeMin(DOMAIN_KM);

    // Night-to-dusk coastal sky
    const sky = ctx.createLinearGradient(0, 0, 0, seaY);
    sky.addColorStop(0, '#0b1220');
    sky.addColorStop(1, '#162542');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, seaY);

    // Sub-seabed earth background
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(0, seaY, W, H - seaY);

    // Build wave surface path across ocean [0..DOMAIN_KM]
    const samples = 180;
    const surfPts = [];
    const waveScale = 6.5; // exaggerated vertical wave scale (m -> px) for clear visual comparison
    for (let i = 0; i <= samples; i++) {
      const xk = (i / samples) * DOMAIN_KM;
      const sx = xToPx(xk, W);
      const eta = surfaceEta(xk);
      const sy = seaY - Math.max(-24, Math.min(54, eta * waveScale));
      surfPts.push([sx, sy, xk]);
    }

    // Water fill polygon between wave surface and seabed
    const waterGrad = ctx.createLinearGradient(0, seaY - 20, 0, botY);
    waterGrad.addColorStop(0, '#0284c7');
    waterGrad.addColorStop(0.45, '#0369a1');
    waterGrad.addColorStop(1, '#0c2340');
    ctx.fillStyle = waterGrad;
    ctx.beginPath();
    ctx.moveTo(surfPts[0][0], surfPts[0][1]);
    for (let i = 1; i < surfPts.length; i++) ctx.lineTo(surfPts[i][0], surfPts[i][1]);
    for (let i = samples; i >= 0; i--) {
      const xk = (i / samples) * DOMAIN_KM;
      ctx.lineTo(xToPx(xk, W), depthToPy(depthAt(xk), H));
    }
    ctx.closePath();
    ctx.fill();

    // Calm sea level dashed reference line
    ctx.strokeStyle = 'rgba(226,232,240,0.32)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(padL, seaY);
    ctx.lineTo(coastX, seaY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Bright tsunami wave crest line
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    surfPts.forEach(([sx, sy], i) => { if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); });
    ctx.stroke();

    // Seabed + Coastal land polygon
    const landGrad = ctx.createLinearGradient(0, seaY, 0, H);
    landGrad.addColorStop(0, '#57534e');
    landGrad.addColorStop(1, '#292524');
    ctx.fillStyle = landGrad;
    ctx.beginPath();
    ctx.moveTo(padL, botY);
    for (let i = 0; i <= samples; i++) {
      const xk = (i / samples) * DOMAIN_KM;
      ctx.lineTo(xToPx(xk, W), depthToPy(depthAt(xk), H));
    }
    // Rise gently into coastal town & evacuation hill on the right
    ctx.lineTo(coastX + 18, seaY - 6);
    ctx.lineTo(W, seaY - 26);
    ctx.lineTo(W, botY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#a8a29e';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Little coastal village + high ground marker on right
    const townX = coastX + 12;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(townX, seaY - 15, 11, 9);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(townX - 2, seaY - 15);
    ctx.lineTo(townX + 5.5, seaY - 22);
    ctx.lineTo(townX + 13, seaY - 15);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#86efac';
    ctx.font = '600 10px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(T('Coast', 'Pantai'), W - 6, seaY - 28);

    // Undersea earthquake fault marker at trench (x = 0)
    const faultY = depthToPy(depthAt(15), H);
    if (quakeFlash > 0.02) {
      ctx.strokeStyle = `rgba(251,113,133,${quakeFlash.toFixed(2)})`;
      ctx.lineWidth = 2.5;
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath();
        ctx.arc(padL + 10, faultY, (1.1 - quakeFlash) * 38 * r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(padL + 10, faultY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '700 10.5px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('Fault / Trench', 'Sesar / Palung'), padL + 4, Math.min(botY - 14, faultY + 8));

    // Depth axis ticks on left
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 10.5px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const dm of [0, 500, 2000, 4000]) {
      if (dm > deepDepth + 200) continue;
      const py = depthToPy(dm, H);
      ctx.fillText(dm === 0 ? '0 m' : `${dm}`, padL - 6, py);
    }

    // Distance ticks along bottom
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let xk = 0; xk <= DOMAIN_KM; xk += 50) {
      const sx = xToPx(xk, W);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`${xk} km`, sx, botY + 8);
    }

    // Draggable Sensor Buoy & vertical depth line
    const bx = xToPx(probeKm, W);
    const wProbe = localWave(probeKm);
    const buoyY = seaY - Math.max(-24, Math.min(54, surfaceEta(probeKm) * waveScale));
    const bedY = depthToPy(wProbe.d, H);

    ctx.strokeStyle = 'rgba(250,204,21,0.75)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(bx, buoyY);
    ctx.lineTo(bx, bedY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Buoy body
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(bx, buoyY, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Floating callout above buoy
    ctx.fillStyle = '#fde047';
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(
      `d = ${num(wProbe.d, 0)} m · H = ${num(wProbe.H, 1)} m`,
      Math.max(padL + 65, Math.min(W - 70, bx)),
      buoyY - 12
    );

    // Top status strip inside canvas
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      T(
        `Elapsed: ${num(elapsedMin, 1)} min  ·  ETA to coast (300 km): ${num(totalTravel, 0)} min`,
        `Waktu tempuh: ${num(elapsedMin, 1)} mnt  ·  Tiba di pantai (300 km): ${num(totalTravel, 0)} mnt`
      ),
      12, 10, W - 24
    );
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 11px system-ui, sans-serif';
    ctx.fillText(
      T('Drag the yellow sensor buoy from trench to shore (vertical wave height exaggerated for visibility).', 'Seret pelampung kuning dari palung ke pantai (tinggi gelombang diperbesar secara visual agar jelas).'),
      12, 28, W - 24
    );

    // Readout underneath canvas
    const wDeep = localWave(10);
    const wShore = localWave(295);
    cv.readout(10, 10, 320, 92);
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText(
      T(
        `At buoy (${probeKm} km): d = ${num(wProbe.d, 0)} m · v = ${num(wProbe.vKmh, 0)} km/h (${num(wProbe.vMs, 1)} m/s)`,
        `Di pelampung (${probeKm} km): d = ${num(wProbe.d, 0)} m · v = ${num(wProbe.vKmh, 0)} km/jam (${num(wProbe.vMs, 1)} m/s)`
      ),
      14, 24
    );
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(
      T(
        `Wavelength λ = ${num(wProbe.lambdaKm, 1)} km  ·  Wave height H = ${num(wProbe.H, 2)} m  (period T = ${periodMin} min)`,
        `Panjang gelombang λ = ${num(wProbe.lambdaKm, 1)} km  ·  Tinggi H = ${num(wProbe.H, 2)} m  (periode T = ${periodMin} mnt)`
      ),
      14, 44
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(
      T(
        `Deep ocean (${num(wDeep.vKmh, 0)} km/h, ${num(wDeep.H, 2)} m) → Near shore (${num(wShore.vKmh, 0)} km/h, ${num(wShore.H, 1)} m)`,
        `Laut dalam (${num(wDeep.vKmh, 0)} km/jam, ${num(wDeep.H, 2)} m) → Dekat pantai (${num(wShore.vKmh, 0)} km/jam, ${num(wShore.H, 1)} m)`
      ),
      14, 66
    );

    cv.canvas.setAttribute('aria-label', T(
      `Tsunami wave shoaling cross-section. Buoy at ${probeKm} km where depth is ${num(wProbe.d, 0)} meters, speed ${num(wProbe.vKmh, 0)} km/h, wave height ${num(wProbe.H, 2)} meters.`,
      `Penampang pendangkalan gelombang tsunami. Pelampung di ${probeKm} km dengan kedalaman ${num(wProbe.d, 0)} meter, laju ${num(wProbe.vKmh, 0)} km/jam, tinggi gelombang ${num(wProbe.H, 2)} meter.`
    ));
  }

  const runner = loop((dt) => {
    const total = travelTimeMin(DOMAIN_KM) + periodMin * 1.4;
    elapsedMin += dt * 4.5; // 4.5 simulated minutes per real second
    if (elapsedMin > total) elapsedMin = 0;
    if (quakeFlash > 0) quakeFlash = Math.max(0, quakeFlash - dt * 1.4);
    draw();
  });

  if (runner.reduceMotion) {
    paused = true;
    elapsedMin = travelTimeMin(220); // informative mid-shoaling snapshot
    pauseBtn.label = { en: 'Play', id: 'Mulai' };
    draw();
  } else {
    elapsedMin = travelTimeMin(140);
    runner.start();
  }

  const ro = new ResizeObserver(() => draw());
  ro.observe(canvasWrap);

  return {
    destroy() {
      runner.stop();
      ro.disconnect();
      drag.destroy();
      cv.destroy();
    },
  };
}
