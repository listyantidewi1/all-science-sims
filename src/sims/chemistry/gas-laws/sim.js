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

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    n: 80,         // particle count
    T: 300,        // K — drives speed: v ∝ sqrt(T)
    Vfrac: 1.0,    // volume fraction (0.3 .. 1.0) — shrinks the right wall
  };

  let particles = [];
  let impulsePerSec = 0;
  let impulse = 0;
  let lastTick = 0;
  let paused = false;

  const RADIUS = 4;

  function box() {
    const w = cv.width, h = cv.height;
    const padX = 30, padY = 30;
    const fullW = w - padX * 2;
    return {
      x: padX,
      y: padY,
      w: fullW * params.Vfrac,
      h: h - padY * 2,
    };
  }

  function spawn() {
    const b = box();
    particles = [];
    const speed = Math.sqrt(params.T) * 6;
    for (let i = 0; i < params.n; i++) {
      const a = Math.random() * Math.PI * 2;
      particles.push({
        x: b.x + RADIUS + Math.random() * (b.w - RADIUS * 2),
        y: b.y + RADIUS + Math.random() * (b.h - RADIUS * 2),
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
      });
    }
  }
  spawn();

  function rescaleSpeeds() {
    let sum2 = 0;
    for (const p of particles) sum2 += p.vx * p.vx + p.vy * p.vy;
    const currRMS = Math.sqrt(sum2 / Math.max(1, particles.length));
    const targetRMS = Math.sqrt(params.T) * 6;
    if (currRMS < 1e-6) return;
    const r = targetRMS / currRMS;
    for (const p of particles) { p.vx *= r; p.vy *= r; }
  }

  function step(dt) {
    if (paused) return;
    const b = box();

    while (particles.length < params.n) {
      const speed = Math.sqrt(params.T) * 6;
      const a = Math.random() * Math.PI * 2;
      particles.push({
        x: b.x + RADIUS + Math.random() * (b.w - RADIUS * 2),
        y: b.y + RADIUS + Math.random() * (b.h - RADIUS * 2),
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
      });
    }
    while (particles.length > params.n) particles.pop();

    rescaleSpeeds();

    for (const p of particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.x < b.x + RADIUS) { p.x = b.x + RADIUS; p.vx = -p.vx; impulse += 2 * Math.abs(p.vx); }
      if (p.x > b.x + b.w - RADIUS) { p.x = b.x + b.w - RADIUS; p.vx = -p.vx; impulse += 2 * Math.abs(p.vx); }
      if (p.y < b.y + RADIUS) { p.y = b.y + RADIUS; p.vy = -p.vy; impulse += 2 * Math.abs(p.vy); }
      if (p.y > b.y + b.h - RADIUS) { p.y = b.y + b.h - RADIUS; p.vy = -p.vy; impulse += 2 * Math.abs(p.vy); }
      if (p.x > b.x + b.w - RADIUS) p.x = b.x + b.w - RADIUS;
    }

    lastTick += dt;
    if (lastTick > 0.5) {
      const rate = impulse / lastTick;
      impulsePerSec = impulsePerSec * 0.5 + rate * 0.5;
      impulse = 0;
      lastTick = 0;
    }
  }

  function pressure() {
    const b = box();
    const wallLen = 2 * (b.w + b.h);
    const fullArea = (b.w / params.Vfrac) * b.h;
    return (impulsePerSec / wallLen) * fullArea / (18 * 24);
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    const b = box();

    ctx.strokeStyle = 'rgba(120,130,150,0.9)';
    ctx.lineWidth = 2;
    ctx.strokeRect(b.x, b.y, b.w, b.h);

    for (const p of particles) {
      const sp = Math.hypot(p.vx, p.vy);
      const norm = Math.min(1, sp / (Math.sqrt(800) * 6));
      const r = 60 + 195 * norm;
      const g = 60;
      const blue = 60 + 195 * (1 - norm);
      ctx.fillStyle = `rgb(${r | 0},${g},${blue | 0})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, RADIUS, 0, Math.PI * 2);
      ctx.fill();
    }

    const pseudoP = pressure();
    const PV_nT = (pseudoP * params.Vfrac) / (params.n * params.T);

    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.font = 'bold 12px system-ui, -apple-system, Roboto, sans-serif';
    const lines = [
      `n = ${num(params.n, 0)}   T = ${num(params.T, 0)} K   V (${T('rel', 'rel')}) = ${num(params.Vfrac, 2)}`,
      `${T('Pressure', 'Tekanan')} ≈ ${num(pseudoP, 1)} (${T('wall impulse/s/len', 'impuls dinding/s/panjang')})`,
      `PV / nT = ${num(PV_nT, 4)}  (${T('roughly constant', 'hampir konstan')})`,
    ];
    let y0 = 18;
    cv.readout(b.x + 4, b.y + 4, Math.min(360, W - b.x - 12), lines.length * 16 + 6);
    ctx.fillStyle = '#fff';
    for (const line of lines) { ctx.fillText(line, b.x + 10, y0 + b.y); y0 += 16; }
    cv.canvas.setAttribute('aria-label', `${T('Ideal Gas Laws', 'Hukum Gas Ideal')}: n=${params.n}, T=${params.T} K, V=${num(params.Vfrac, 2)}, P=${num(pseudoP, 1)}`);
  }

  // controls (exact English labels preserve deep links)
  const nS = slider({
    label: { en: 'Particles (n)', id: 'Jumlah partikel (n)' }, min: 10, max: 250, step: 1, value: params.n,
    onInput: (v) => { params.n = v; },
  });
  const tS = slider({
    label: { en: 'Temperature T (K)', id: 'Suhu T (K)' }, min: 100, max: 800, step: 5, value: params.T,
    onInput: (v) => { params.T = v; rescaleSpeeds(); },
  });
  const vS = slider({
    label: { en: 'Volume (V relative)', id: 'Volume (V relatif)' }, min: 0.3, max: 1.0, step: 0.01, value: params.Vfrac, format: (v) => v.toFixed(2),
    onInput: (v) => { params.Vfrac = v; },
  });
  const pauseB = button({
    label: { en: 'Pause', id: 'Jeda' },
    primary: true,
    onClick: () => {
      paused = !paused;
      pauseB.label = paused ? { en: 'Play', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' };
    },
  });
  const resetB = button({ label: { en: 'Reset', id: 'Ulangi' }, onClick: spawn });

  ctrlPanel.append(nS.el, tS.el, vS.el, row(pauseB, resetB));

  // Lab — verify Boyle/Charles/Gay-Lussac and that PV/nT ≈ constant.
  const lab = labPanel({
    title: { en: 'Gas laws lab — PV = nRT', id: 'Lab hukum gas — PV = nRT' },
    filename: 'gas-laws-lab.csv',
    columns: [
      { key: 'n',    label: { en: 'n (particles)', id: 'n (partikel)' }, format: (v) => num(v, 0) },
      { key: 'T',    label: { en: 'T (K)', id: 'T (K)' },                format: (v) => num(v, 0) },
      { key: 'V',    label: { en: 'V (rel)', id: 'V (rel)' },            format: (v) => num(v, 2) },
      { key: 'P',    label: { en: 'P (units)', id: 'P (satuan)' },       format: (v) => num(v, 1) },
      { key: 'PV',   label: { en: 'P·V', id: 'P·V' },                    format: (v) => num(v, 2) },
      { key: 'PVnT', label: { en: 'PV/(nT)', id: 'PV/(nT)' },            format: (v) => num(v, 4) },
    ],
    procedure: [
      { en: "Boyle's law: hold T and n constant. Set V = 1.0, wait ~2 s, press Record. Repeat at 0.7, 0.5, and 0.3.", id: 'Hukum Boyle: jaga T dan n tetap. Atur V = 1,0, tunggu ~2 dtk, tekan Catat. Ulangi pada 0,7; 0,5; dan 0,3.' },
      { en: 'Verify: as V drops, P rises so that P·V stays roughly constant.', id: 'Periksa: saat V mengecil, P naik sehingga P·V tetap hampir konstan.' },
      { en: "Gay-Lussac's law: hold V and n constant. Set T = 200, 400, 600, 800 K and Record each.", id: 'Hukum Gay-Lussac: jaga V dan n tetap. Atur T = 200, 400, 600, 800 K lalu Catat tiap kali.' },
      { en: 'Combined check: change n, T, and V together. Confirm PV/(nT) stays roughly constant.', id: 'Uji gabungan: ubah n, T, dan V bersama. Pastikan nilai PV/(nT) tetap hampir konstan.' },
    ],
    predict: {
      en: 'If you halve volume V at constant T, what should happen to pressure P? What if you halve T (in kelvin) at constant V?',
      id: 'Jika kamu memotong volume V menjadi setengah pada T tetap, bagaimana tekanan P berubah? Bagaimana jika T (dalam kelvin) menjadi setengah pada V tetap?',
    },
    conclude: {
      en: 'Explain at the particle level why compressing V to half doubles wall collisions per second, doubling pressure.',
      id: 'Jelaskan pada tingkat partikel mengapa memampatkan V menjadi setengah menggandakan tumbukan dinding per detik sehingga tekanan menjadi dua kali lipat.',
    },
    source: () => {
      const P = pressure();
      const V = params.Vfrac;
      return {
        n: params.n,
        T: params.T,
        V,
        P,
        PV: P * V,
        PVnT: (P * V) / (params.n * params.T),
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => { step(dt); draw(); });
  animator.start();

  return () => { animator.stop(); cv.destroy(); };
}
