import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    saltLeft: 30,
    saltRight: 60,
    waterLeft: 200,
    waterRight: 200,
    flowSpeed: 1.0,
  };

  let waterParticles = [];
  let saltParticles = [];
  let paused = false;

  function reset() {
    waterParticles = [];
    saltParticles = [];
    populate();
  }
  function populate() {
    waterParticles = [];
    saltParticles = [];
    for (let i = 0; i < params.waterLeft; i++) waterParticles.push(makeParticle('left', 'water'));
    for (let i = 0; i < params.waterRight; i++) waterParticles.push(makeParticle('right', 'water'));
    for (let i = 0; i < params.saltLeft; i++) saltParticles.push(makeParticle('left', 'salt'));
    for (let i = 0; i < params.saltRight; i++) saltParticles.push(makeParticle('right', 'salt'));
  }
  function makeParticle(side, kind) {
    return {
      x: side === 'left' ? Math.random() * 0.45 : 0.55 + Math.random() * 0.45,
      y: 0.05 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      side, kind,
    };
  }

  function step(dt) {
    if (paused) return;
    matchCount(saltParticles, 'left', 'salt', params.saltLeft);
    matchCount(saltParticles, 'right', 'salt', params.saltRight);

    const concL = params.saltLeft / Math.max(1, countSide(waterParticles, 'left') + params.saltLeft);
    const concR = params.saltRight / Math.max(1, countSide(waterParticles, 'right') + params.saltRight);
    const drive = (concR - concL) * params.flowSpeed;
    if (Math.random() < Math.abs(drive) * 0.6 * dt * 60) {
      const from = drive > 0 ? 'left' : 'right';
      const to = drive > 0 ? 'right' : 'left';
      const candidates = [];
      for (let i = 0; i < waterParticles.length; i++) {
        if (waterParticles[i].side === from) candidates.push(i);
      }
      if (candidates.length > 1) {
        const idx = candidates[Math.floor(Math.random() * candidates.length)];
        waterParticles[idx].side = to;
        waterParticles[idx].x = to === 'left' ? Math.random() * 0.45 : 0.55 + Math.random() * 0.45;
      }
    }

    for (const p of [...waterParticles, ...saltParticles]) {
      p.x += p.vx * dt * 0.3;
      p.y += p.vy * dt * 0.3;
      const xMin = p.side === 'left' ? 0.02 : 0.55;
      const xMax = p.side === 'left' ? 0.45 : 0.98;
      if (p.x < xMin) { p.x = xMin; p.vx = -p.vx; }
      if (p.x > xMax) { p.x = xMax; p.vx = -p.vx; }
      if (p.y < 0.02) { p.y = 0.02; p.vy = -p.vy; }
      if (p.y > 0.98) { p.y = 0.98; p.vy = -p.vy; }
      if (Math.random() < 0.05) { p.vx += (Math.random() - 0.5) * 0.5; p.vy += (Math.random() - 0.5) * 0.5; }
    }
  }

  function matchCount(arr, side, kind, target) {
    let count = 0;
    for (const p of arr) if (p.side === side && p.kind === kind) count++;
    while (count < target) { arr.push(makeParticle(side, kind)); count++; }
    while (count > target) {
      for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i].side === side && arr[i].kind === kind) { arr.splice(i, 1); count--; break; }
      }
    }
  }
  function countSide(arr, side) {
    let n = 0;
    for (const p of arr) if (p.side === side) n++;
    return n;
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(0, 0, W, H);

    // semipermeable membrane
    ctx.fillStyle = '#374151';
    ctx.fillRect(W * 0.5 - 4, 0, 8, H);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    for (let i = 0; i < 30; i++) {
      ctx.fillRect(W * 0.5 - 3, ((i + 0.5) * H) / 30, 6, 4);
    }

    for (const p of waterParticles) {
      ctx.fillStyle = '#60a5fa';
      ctx.beginPath();
      ctx.arc(p.x * W, p.y * H, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const p of saltParticles) {
      ctx.fillStyle = '#fcd34d';
      ctx.beginPath();
      ctx.arc(p.x * W, p.y * H, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    const wL = countSide(waterParticles, 'left'), wR = countSide(waterParticles, 'right');
    const cLNum = (params.saltLeft / Math.max(1, wL + params.saltLeft)) * 100;
    const cRNum = (params.saltRight / Math.max(1, wR + params.saltRight)) * 100;
    const tonicL = Math.abs(cLNum - cRNum) < 0.8 ? T('isotonic', 'isotonik') : cLNum < cRNum ? T('hypotonic', 'hipotonik') : T('hypertonic', 'hipertonik');
    const tonicR = Math.abs(cLNum - cRNum) < 0.8 ? T('isotonic', 'isotonik') : cRNum < cLNum ? T('hypotonic', 'hipotonik') : T('hypertonic', 'hipertonik');

    cv.readout(8, 8, W - 16, 50);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(`${T('Left', 'Kiri')}: ${num(wL, 0)} ${T('water', 'air')}, ${num(params.saltLeft, 0)} ${T('salt', 'garam')} (${num(cLNum, 1)}% · ${tonicL})`, 14, 26);
    ctx.fillText(`${T('Right', 'Kanan')}: ${num(wR, 0)} ${T('water', 'air')}, ${num(params.saltRight, 0)} ${T('salt', 'garam')} (${num(cRNum, 1)}% · ${tonicR})`, 14, 45);

    let arrow = null;
    if (cRNum - cLNum > 0.5) arrow = 'right';
    else if (cLNum - cRNum > 0.5) arrow = 'left';
    if (arrow) {
      ctx.strokeStyle = '#22d3ee';
      ctx.fillStyle = '#22d3ee';
      ctx.lineWidth = 4;
      const cy = H / 2 + 46;
      const cx = W / 2;
      const dir = arrow === 'right' ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(cx - 32 * dir, cy);
      ctx.lineTo(cx + 32 * dir, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 36 * dir, cy);
      ctx.lineTo(cx + 22 * dir, cy - 8);
      ctx.lineTo(cx + 22 * dir, cy + 8);
      ctx.closePath();
      ctx.fill();
      ctx.font = 'bold 12px system-ui, -apple-system, Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(T('Net water flow', 'Aliran air neto'), cx, cy + 20);
      ctx.textAlign = 'left';
    }
    cv.canvas.setAttribute('aria-label', `${T('Osmosis', 'Osmosis')}: ${T('Left', 'Kiri')} ${num(cLNum, 1)}%, ${T('Right', 'Kanan')} ${num(cRNum, 1)}%`);
  }

  // controls (exact English labels preserve deep links)
  const sLS = slider({ label: { en: 'Salt left', id: 'Garam sisi kiri' }, min: 0, max: 200, step: 1, value: params.saltLeft,
    onInput: (v) => { params.saltLeft = v; } });
  const sRS = slider({ label: { en: 'Salt right', id: 'Garam sisi kanan' }, min: 0, max: 200, step: 1, value: params.saltRight,
    onInput: (v) => { params.saltRight = v; } });
  const speedS = slider({ label: { en: 'Diffusion rate', id: 'Laju difusi' }, min: 0, max: 3, step: 0.05, value: params.flowSpeed, format: (v) => v.toFixed(2),
    onInput: (v) => { params.flowSpeed = v; } });
  const isoB = button({ label: { en: 'Make isotonic', id: 'Buat isotonik' }, primary: true, onClick: () => {
    params.saltRight = params.saltLeft;
    sRS.value = params.saltRight;
  } });
  const pauseB = button({
    label: { en: 'Pause', id: 'Jeda' },
    onClick: () => {
      paused = !paused;
      pauseB.label = paused ? { en: 'Play', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' };
    },
  });
  const resetB = button({ label: { en: 'Reset', id: 'Ulangi' }, onClick: reset });
  ctrlPanel.append(sLS.el, sRS.el, speedS.el, row(isoB, pauseB, resetB));

  // Lab — water flows toward the higher solute concentration.
  const lab = labPanel({
    title: { en: 'Osmosis lab — water flow across a semipermeable membrane', id: 'Lab osmosis — aliran air melintasi membran semipermeabel' },
    filename: 'osmosis-lab.csv',
    columns: [
      { key: 'sL',   label: { en: 'Salt L', id: 'Garam Ki' },      format: (v) => num(v, 0) },
      { key: 'sR',   label: { en: 'Salt R', id: 'Garam Ka' },      format: (v) => num(v, 0) },
      { key: 'wL',   label: { en: 'Water L', id: 'Air Ki' },       format: (v) => num(v, 0) },
      { key: 'wR',   label: { en: 'Water R', id: 'Air Ka' },       format: (v) => num(v, 0) },
      { key: 'cL',   label: { en: '% Solute L', id: '% Solut Ki' }, format: (v) => num(v, 1) },
      { key: 'cR',   label: { en: '% Solute R', id: '% Solut Ka' }, format: (v) => num(v, 1) },
      { key: 'flow', label: { en: 'Net flow', id: 'Aliran neto' } },
    ],
    procedure: [
      { en: 'Set Salt left = 30, Salt right = 60. Predict: water flows L → R (from hypotonic to hypertonic).', id: 'Atur Garam kiri = 30, Garam kanan = 60. Prediksi: air mengalir Ki → Ka (dari hipotonik ke hipertonik).' },
      { en: 'Wait a few seconds for water to shift; click Record to log counts on each side.', id: 'Tunggu beberapa detik agar air berpindah lalu tekan Catat untuk merekam tiap sisi.' },
      { en: 'Click Make isotonic (equal salt) — net flow stops even though particles keep jiggling.', id: 'Tekan Buat isotonik (garam sama) — aliran neto berhenti meski partikel tetap bergerak acak.' },
      { en: 'Reverse: Salt left = 80, Salt right = 20. Record and confirm reverse flow (R → L).', id: 'Balikkan: Garam kiri = 80, Garam kanan = 20. Catat dan pastikan aliran berbalik (Ka → Ki).' },
    ],
    predict: {
      en: 'A red blood cell sits in a hypertonic salty solution. Will it gain or lose water? What if it sits in hypotonic pure water?',
      id: 'Sel darah merah dimasukkan ke larutan garam hipertonik. Apakah sel akan menerima atau kehilangan air? Bagaimana jika ditaruh di air murni hipotonik?',
    },
    conclude: {
      en: 'Explain why salt particles never cross the membrane here, yet both sides reach the same solute percentage at equilibrium.',
      id: 'Jelaskan mengapa partikel garam tidak pernah menyeberangi membran, namun kedua sisi tetap mencapai persentase solut yang sama saat setimbang.',
    },
    source: () => {
      const sL = countSide(saltParticles, 'left'), sR = countSide(saltParticles, 'right');
      const wL = countSide(waterParticles, 'left'), wR = countSide(waterParticles, 'right');
      const cL = (sL / Math.max(1, wL + sL)) * 100;
      const cR = (sR / Math.max(1, wR + sR)) * 100;
      return {
        sL, sR, wL, wR, cL, cR,
        flow: cL - cR > 0.5 ? T('R → L', 'Ka → Ki') : cR - cL > 0.5 ? T('L → R', 'Ki → Ka') : T('equilibrium', 'setimbang'),
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  populate();
  const animator = loop((dt) => { step(dt); draw(); });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
