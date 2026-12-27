import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, select, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';

import { G, P_ATM, gauge, jet } from './model.js';

const LIQUIDS = [
  { id: 'water', label: { en: 'Water', id: 'Air' }, rho: 1000, color: '#2563eb' },
  { id: 'oil', label: { en: 'Kerosene (lamp oil)', id: 'Minyak tanah' }, rho: 800, color: '#ca8a04' },
  { id: 'salt', label: { en: 'Salt water (sea)', id: 'Air garam (laut)' }, rho: 1030, color: '#0e7490' },
];
const BOTTLE_H = 1.0;                 // m
const HOLE_HEIGHTS = [0.75, 0.5, 0.25]; // m above the ground
const SEA_DEPTH = 40;                 // m, diver scene

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w => w < 500 ? 1.12 : 1.7 });
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const params = { scene: 'bottle', liquid: 'water', level: 1.0 /* m */ };
  // Probe depth below the surface (m) per scene; the probe's horizontal position is a fraction of the container width.
  const state = { probeDepthBottle: 0.5, probeDepthSea: 10, probeFrac: 0.5, t: 0 };

  const liquid = () => LIQUIDS.find((l) => l.id === params.liquid);
  const probeDepth = () => (params.scene === 'bottle' ? Math.min(state.probeDepthBottle, params.level) : state.probeDepthSea);
  const pressure = (h, rho = liquid().rho) => gauge(h, rho);

  function geomBottle() {
    const W = cv.width, H = cv.height;
    const groundY = H * 0.9;
    const pxPerM = Math.min(H * 0.78 / BOTTLE_H, W * 0.58);
    const bx0 = Math.max(61, W * 0.11), bw = clamp(W * 0.16, 44, 190);
    const bx1 = bx0 + bw;
    const topY = groundY - BOTTLE_H * pxPerM;
    const surfY = groundY - params.level * pxPerM;
    return { W, H, groundY, pxPerM, bx0, bx1, bw, topY, surfY };
  }
  function geomSea() {
    const W = cv.width, H = cv.height;
    const surfY = H * 0.14;
    const bedY = H * 0.87;
    const pxPerM = (bedY - surfY) / SEA_DEPTH;
    return { W, H, surfY, bedY, pxPerM, x0: 0, x1: W };
  }
  function probePos() {
    if (params.scene === 'bottle') {
      const g = geomBottle();
      return { x: g.bx0 + g.bw * state.probeFrac, y: g.surfY + probeDepth() * g.pxPerM };
    }
    const g = geomSea();
    return { x: g.x0 + (g.x1 - g.x0) * state.probeFrac, y: g.surfY + probeDepth() * g.pxPerM };
  }

  const readout = document.createElement('div');
  readout.className = 'sim-readout';
  canvasWrap.append(readout);
  cv.canvas.setAttribute('role', 'img');
  const font = s => Math.max(12, Math.round(s)) + 'px system-ui, sans-serif';
  function updateReadout() {
    const bottle = params.scene === 'bottle';
    const h = probeDepth();
    const P = pressure(h);
    const lines = [
      tr(liquid().label) + ' · ρ = ' + num(liquid().rho) + ' kg/m³ · h = ' + num(h, 2) + ' m',
      T('Gauge', 'Hidrostatis') + ' = ' + num(P / 1000, 2) + ' kPa',
      T('Absolute', 'Mutlak') + ' = ' + num((P + P_ATM) / 1000, 2) + ' kPa',
    ];
    if (bottle) {
      lines.push(T('Hole · speed · range', 'Lubang · laju · jangkauan'));
      HOLE_HEIGHTS.forEach((y, i) => {
        const j = jet(params.level, y);
        lines.push('ABC'[i] + ' · ' + (j
          ? num(j.speed, 2) + ' m/s · ' + num(j.range, 2) + ' m'
          : T('No jet', 'Tidak memancar')));
      });
    }
    readout.replaceChildren(...lines.map(line => {
      const p = document.createElement('p');
      p.textContent = line;
      return p;
    }));
    cv.canvas.setAttribute('aria-label', bottle
      ? T('Open bottle. Holes A, B and C are 75, 50 and 25 cm above the ground. Arrows show gauge pressure on the probe.', 'Botol terbuka. Lubang A, B dan C berada 75, 50 dan 25 cm di atas tanah. Panah menunjukkan tekanan hidrostatis pada sensor.')
      : T('A diver and a depth scale down to 40 m. Arrows show gauge pressure.', 'Penyelam dan skala kedalaman hingga 40 m. Panah menunjukkan tekanan hidrostatis.'));
  }

  function drawProbe(ctx, p) {
    const r = clamp(cv.width * 0.014, 7, 12);
    ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(p.x, p.y - r - 12); ctx.lineTo(p.x, p.y - r); ctx.stroke();
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // pressure arrows all around the probe (pressure acts in every direction)
    if (probeDepth() === 0) return;
    const L = Math.max(6, Math.min(cv.height - p.y - r - 5, cv.width - p.x - r - 5, (params.scene === 'bottle' ? 15 : 34) * Math.sqrt(pressure(probeDepth()) /
      pressure(params.scene === 'bottle' ? BOTTLE_H : SEA_DEPTH, 1030))));
    ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4;
      const x0 = p.x + Math.cos(a) * (r + L + 3), y0 = p.y + Math.sin(a) * (r + L + 3);
      const x1 = p.x + Math.cos(a) * (r + 3), y1 = p.y + Math.sin(a) * (r + 3);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + Math.cos(a + 0.5) * 6, y1 + Math.sin(a + 0.5) * 6); ctx.lineTo(x1 + Math.cos(a - 0.5) * 6, y1 + Math.sin(a - 0.5) * 6); ctx.closePath(); ctx.fillStyle = '#f87171'; ctx.fill();
    }
  }

  function drawBottle(ctx, fs) {
    const g = geomBottle();
    const { W, H, groundY, pxPerM, bx0, bx1, bw, topY, surfY } = g;
    const liq = liquid();
    // ground
    ctx.fillStyle = '#1f2937'; ctx.fillRect(0, groundY, W, H - groundY);
    // liquid
    ctx.fillStyle = liq.color; ctx.globalAlpha = 0.85;
    ctx.fillRect(bx0, surfY, bw, groundY - surfY);
    ctx.globalAlpha = 1;
    // bottle walls
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(bx0, topY - 6); ctx.lineTo(bx0, groundY); ctx.lineTo(bx1, groundY); ctx.lineTo(bx1, topY - 6); ctx.stroke();
    // depth ruler (left of bottle) in metres below the surface
    ctx.strokeStyle = '#94a3b8'; ctx.fillStyle = '#94a3b8'; ctx.lineWidth = 1; ctx.font = font(fs * 0.8); ctx.textAlign = 'right';
    for (let d = 0; d <= params.level + 1e-9; d += 0.25) {
      const y = surfY + d * pxPerM;
      ctx.beginPath(); ctx.moveTo(bx0 - 10, y); ctx.lineTo(bx0 - 4, y); ctx.stroke();
      ctx.fillText(`${num(d, 2)} m`, bx0 - 13, y + fs * 0.33);
    }
    // holes and jets
    HOLE_HEIGHTS.forEach((yh, i) => {
      const hy = groundY - yh * pxPerM;
      const stream = jet(params.level, yh);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = font(fs);
      ctx.textAlign = 'left';
      ctx.fillText('ABC'[i], bx1 + 7, hy - 7);
      ctx.fillStyle = '#0b1220';
      ctx.beginPath(); ctx.arc(bx1, hy, 4, 0, Math.PI * 2); ctx.fill();
      if (stream) {
        const { speed: v, flight: tf, range } = stream;
        ctx.strokeStyle = liq.color === '#ca8a04' ? '#fbbf24' : '#93c5fd'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let k = 0; k <= 24; k++) {
          const t = tf * k / 24;
          const x = bx1 + v * t * pxPerM, y = hy + 0.5 * G * t * t * pxPerM;
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke(); ctx.lineCap = 'butt';
        // moving droplets so the jet reads as flowing
        ctx.fillStyle = '#e0f2fe';
        for (let k = 0; k < 3; k++) {
          const t = ((state.t / tf + k / 3 + i * 0.17) % 1) * tf;
          ctx.beginPath(); ctx.arc(bx1 + v * t * pxPerM, hy + 0.5 * G * t * t * pxPerM, 2.5, 0, Math.PI * 2); ctx.fill();
        }
        // splash mark and range
        const rx = bx1 + range * pxPerM;
        ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(rx, groundY - 6); ctx.lineTo(rx, groundY + 2); ctx.stroke();
      }
    });
    drawProbe(ctx, probePos());
  }

  function drawSea(ctx, fs) {
    const g = geomSea();
    const { W, H, surfY, bedY, pxPerM, x0, x1 } = g;
    const liq = liquid();
    // sky, sea gradient, seabed
    ctx.fillStyle = '#1e3a8a'; ctx.fillRect(0, 0, W, surfY);
    const grad = ctx.createLinearGradient(0, surfY, 0, bedY);
    grad.addColorStop(0, liq.color); grad.addColorStop(1, '#020617');
    ctx.fillStyle = grad; ctx.fillRect(0, surfY, W, bedY - surfY);
    ctx.fillStyle = '#44403c'; ctx.fillRect(0, bedY, W, H - bedY);
    // waves
    ctx.strokeStyle = '#bfdbfe'; ctx.lineWidth = 2; ctx.beginPath();
    for (let x = 0; x <= W; x += 4) ctx.lineTo(x, surfY + Math.sin(x / 18 + state.t * 2) * 2);
    ctx.stroke();
    // boat
    const bx = W * 0.3;
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.moveTo(bx - 30, surfY - 4); ctx.lineTo(bx + 30, surfY - 4); ctx.lineTo(bx + 20, surfY + 8); ctx.lineTo(bx - 20, surfY + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fef3c7'; ctx.fillRect(bx - 8, surfY - 24, 16, 20);
    // depth ruler every 10 m with pressure lines
    ctx.font = font(fs * 0.85); ctx.textAlign = 'left';
    for (let d = 0; d <= SEA_DEPTH; d += 10) {
      const y = surfY + d * pxPerM;
      ctx.strokeStyle = 'rgba(226,232,240,0.35)'; ctx.setLineDash([6, 6]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(d + ' m', 8, y - 4);
    }
    // diver (the probe)
    const p = probePos();
    const r = clamp(W * 0.014, 7, 12);
    // body
    ctx.strokeStyle = '#111827'; ctx.lineWidth = r * 0.9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x - r * 2.2, p.y + r * 0.6); ctx.lineTo(p.x + r * 2.4, p.y + r * 0.2); ctx.stroke();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = r * 0.5;
    ctx.beginPath(); ctx.moveTo(p.x - r * 2.2, p.y + r * 0.6); ctx.lineTo(p.x - r * 3.4, p.y + r * 1.4); ctx.stroke();
    ctx.lineCap = 'butt';
    ctx.fillStyle = '#9ca3af'; ctx.fillRect(p.x - r * 0.3, p.y - r * 0.9, r * 2.0, r * 0.7);
    // bubbles
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    for (let k = 0; k < 4; k++) {
      const ph = (state.t * 0.5 + k * 0.25) % 1;
      const by = p.y - r - ph * Math.max(10, p.y - surfY - 10);
      if (by > surfY) { ctx.beginPath(); ctx.arc(p.x + r * 2.8 + Math.sin(ph * 12 + k) * 4, by, 2 + k * 0.6, 0, Math.PI * 2); ctx.fill(); }
    }
    drawProbe(ctx, { x: p.x + r * 2.6, y: p.y });
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    if (W < 10 || H < 10) return;
    const fs = clamp(W * 0.021, 10, 16);
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, W, H);
    if (params.scene === 'bottle') drawBottle(ctx, fs); else drawSea(ctx, fs);
  }

  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const p = probePos();
      const r = Math.max(20, cv.width * 0.035);
      if (params.scene === 'sea') return Math.abs(x - p.x) < r * 2 && Math.abs(y - p.y) < r ? 'probe' : null;
      return Math.hypot(x - p.x, y - p.y) < r ? 'probe' : null;
    },
    onDrag(id, x, y) {
      if (params.scene === 'bottle') {
        const g = geomBottle();
        state.probeFrac = clamp((x - g.bx0) / g.bw, 0.25, 0.75);
        bottleDepth.apply((y - g.surfY) / g.pxPerM);
      } else {
        const g = geomSea();
        state.probeFrac = clamp((x - g.x0) / (g.x1 - g.x0), 0.22, 0.79);
        seaDepth.apply((y - g.surfY) / g.pxPerM);
      }
    },
    handles: () => { const p = probePos(); return [{ id: 'probe', x: p.x, y: p.y, label: params.scene === 'bottle' ? T('Pressure probe (drag up/down)', 'Sensor tekanan (geser naik/turun)') : T('Diver (drag up/down)', 'Penyelam (geser naik/turun)') }]; },
    cursor: 'default', hoverCursor: 'grab',
  });

  // Controls
  const sceneSel = select({
    label: T('Scene', 'Adegan'), key: 'scene',
    options: [{ value: 'bottle', label: T('Bottle with holes', 'Botol berlubang') }, { value: 'sea', label: T('Diver in the sea', 'Penyelam di laut') }],
    value: params.scene,
    onChange: (v) => { if (v === 'bottle' || v === 'sea') params.scene = v; refresh(); },
  });
  const liqSel = select({
    label: T('Liquid', 'Zat cair'), key: 'liquid',
    options: LIQUIDS.map((l) => ({ value: l.id, label: `${T(l.label.en, l.label.id)} (${l.rho} kg/m³)` })),
    value: params.liquid,
    onChange: (v) => { if (LIQUIDS.some((l) => l.id === v)) params.liquid = v; refresh(); },
  });
  const levelS = slider({
    label: T('Liquid level in bottle (m)', 'Tinggi zat cair dalam botol (m)'), key: 'level',
    min: 0.2, max: 1, step: 0.05, value: params.level, format: v => num(v, 2),
    onInput: v => {
      params.level = v;
      bottleDepth.el.querySelector('input').max = String(v);
      bottleDepth.apply(Math.min(v, state.probeDepthBottle));
    },
  });
  const bottleDepth = slider({
    label: T('Probe depth (m)', 'Kedalaman sensor (m)'), key: 'probe-depth',
    min: 0, max: 1, step: 0.01, value: state.probeDepthBottle, format: v => num(v, 2),
    onInput: v => { state.probeDepthBottle = v; refresh(); },
  });
  const seaDepth = slider({
    label: T('Diver depth (m)', 'Kedalaman penyelam (m)'), key: 'diver-depth',
    min: 0, max: SEA_DEPTH, step: 0.1, value: state.probeDepthSea, format: v => num(v, 1),
    onInput: v => { state.probeDepthSea = v; refresh(); },
  });
  function refresh() {
    const bottle = params.scene === 'bottle';
    levelS.el.style.display = bottle ? '' : 'none';
    bottleDepth.el.style.display = bottle ? '' : 'none';
    seaDepth.el.style.display = bottle ? 'none' : '';
    updateReadout();
    draw();
  }
  const diverB = button({
    label: T('Diver in sea water at 10 m', 'Penyelam di air laut pada 10 m'),
    onClick: () => { sceneSel.apply('sea'); liqSel.apply('salt'); seaDepth.apply(10); },
  });
  const bottleB = button({
    label: T('Full bottle of water', 'Botol penuh air'),
    onClick: () => { sceneSel.apply('bottle'); liqSel.apply('water'); levelS.apply(1); bottleDepth.apply(0.5); },
  });
  let moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motionLabel = () => moving ? T('Pause motion', 'Jeda gerak') : T('Play motion', 'Jalankan gerak');
  const motion = button({ label: motionLabel(), onClick: () => {
    moving = !moving;
    motion.label = motionLabel();
    if (moving) animator.start(); else animator.stop();
  } });
  const note = document.createElement('p');
  note.textContent = T(
    'Depth starts at the surface. Absolute pressure includes 101.325 kPa of air pressure. The bottle stays filled to the chosen level. Holes A, B and C are 75, 50 and 25 cm above ground. The model ignores friction and air drag. Arrows show direction, not scale.',
    'Kedalaman diukur dari permukaan. Tekanan mutlak mencakup tekanan udara 101,325 kPa. Tinggi cairan dijaga tetap. Lubang A, B dan C berada 75, 50 dan 25 cm di atas tanah. Model mengabaikan gesekan dan hambatan udara. Panah hanya menunjukkan arah.'
  );
  ctrlPanel.append(sceneSel.el, liqSel.el, levelS.el, bottleDepth.el, seaDepth.el, row(bottleB, diverB, motion), note);

  const lab = labPanel({
    title: { en: 'Pressure below the surface', id: 'Tekanan di bawah permukaan' },
    filename: 'pressure-below-surface.csv',
    columns: [
      { key: 'scene', label: { en: 'Scene', id: 'Adegan' } },
      { key: 'liquid', label: { en: 'Liquid', id: 'Zat cair' } },
      { key: 'rho', label: 'ρ (kg/m³)' },
      { key: 'h', label: { en: 'Depth (m)', id: 'Kedalaman (m)' }, format: v => num(v, 2) },
      { key: 'P', label: { en: 'Gauge (kPa)', id: 'Hidrostatis (kPa)' }, format: v => num(v, 2) },
      { key: 'absolute', label: { en: 'Absolute (kPa)', id: 'Mutlak (kPa)' }, format: v => num(v, 2) },
    ],
    graph: { x: 'h', y: 'P' },
    predict: {
      en: 'If you double the depth, will both pressure readings double? Explain your prediction.',
      id: 'Jika kedalaman kamu lipatgandakan, apakah kedua nilai tekanan juga menjadi dua kali lipat? Jelaskan dugaanmu.',
    },
    procedure: [
      { en: 'Choose Full bottle of water. Record at depths of 0, 0.25, 0.50 and 1 m.', id: 'Pilih Botol penuh air. Catat pada kedalaman 0 m, 0,25 m, 0,50 m dan 1 m.' },
      { en: 'Compare both pressure columns at 0.50 and 1 m. Check your explanation against the surface row.', id: 'Bandingkan kedua kolom tekanan pada 0,50 dan 1 m. Periksa alasanmu menggunakan baris permukaan.' },
      { en: 'Return to 0.50 m. Change only the liquid. Record kerosene and then salt water.', id: 'Kembali ke 0,50 m. Ubah hanya jenis zat cair. Catat untuk minyak tanah lalu air garam.' },
      { en: 'Choose the sea water preset. Record at 10, 20 and 30 m. Compare the increases over each 10 m.', id: 'Pilih tombol penyelam di air laut. Catat pada 10, 20 dan 30 m. Bandingkan kenaikan tiap 10 m.' },
    ],
    conclude: {
      en: 'Use the surface reading and two depths in water to check your prediction. At one fixed depth, which liquid gave the greatest pressure? Cite the values.',
      id: 'Periksa dugaanmu dengan data permukaan dan dua kedalaman dalam air. Pada kedalaman yang sama, zat cair mana yang memberikan tekanan terbesar? Sertakan angkanya.',
    },
    source: () => {
      const h = probeDepth();
      const P = pressure(h);
      return {
        scene: params.scene === 'bottle' ? T('Bottle', 'Botol') : T('Diver', 'Penyelam'),
        liquid: tr(liquid().label), rho: liquid().rho, h,
        P: P / 1000, absolute: (P + P_ATM) / 1000,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(dt => { state.t += dt; draw(); });
  const observer = new ResizeObserver(draw);
  observer.observe(cv.canvas);
  refresh();
  if (moving) animator.start();
  return () => { observer.disconnect(); animator.stop(); drag.destroy(); cv.destroy(); };
}
