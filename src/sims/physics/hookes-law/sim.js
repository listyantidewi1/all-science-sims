import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button } from '../../../lib/controls.js';
import { hoverProbe, drawCrosshair } from '../../../lib/chart.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';

const g = 9.8;
const SPRINGS = [
  { id: 'soft', name: { en: 'Soft', id: 'Lunak' }, k: 20, color: '#0ea5e9' },
  { id: 'medium', name: { en: 'Medium', id: 'Sedang' }, k: 80, color: '#10b981' },
  { id: 'stiff', name: { en: 'Stiff', id: 'Kaku' }, k: 200, color: '#fbbf24' },
];
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const MONO = 'ui-monospace, Menlo, Consolas, monospace';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const fmt = (v, d = 2) => num(Number(v.toFixed(d)), d).replace('-', '−');

  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    activeIdx: 1,
    mass: 1.0,
    elasticLimit: 0.6,
  };

  let chartRect = null;
  let massPos = null;
  const YIELD_FRAC = 0.3;

  function forceOf(spring, x) {
    if (x <= params.elasticLimit) return spring.k * x;
    return spring.k * params.elasticLimit + YIELD_FRAC * spring.k * (x - params.elasticLimit);
  }
  function stretchOf(spring, force) {
    const elasticForce = spring.k * params.elasticLimit;
    if (force <= elasticForce) return force / spring.k;
    return params.elasticLimit + (force - elasticForce) / (YIELD_FRAC * spring.k);
  }

  function updateAria() {
    const sp = SPRINGS[params.activeIdx];
    const F = params.mass * g;
    const x = stretchOf(sp, F);
    cv.canvas.setAttribute('aria-label', T(
      `${tr(sp.name)} spring (k = ${sp.k} N/m) holding ${fmt(params.mass, 2)} kg (F = ${fmt(F, 2)} N), stretched ${fmt(x * 100, 1)} cm, beside a force-versus-stretch graph.`,
      `Pegas ${tr(sp.name).toLowerCase()} (k = ${sp.k} N/m) menahan beban ${fmt(params.mass, 2)} kg (F = ${fmt(F, 2)} N), memanjang ${fmt(x * 100, 1)} cm, di samping grafik gaya terhadap pemanjangan.`
    ));
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width;
    const H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const halfW = W * 0.4;
    drawSpring(ctx, 26, 26, halfW - 44, H - 52);

    const cx = halfW + 34;
    const cy = 28;
    const cw = W - cx - 22;
    const ch = H - 62;
    chartRect = { x: cx, y: cy, w: cw, h: ch };
    drawChart(ctx, cx, cy, cw, ch);

    const probe = hover.get();
    if (probe) drawCrosshair(ctx, probe, { bounds: chartRect, color: '#fbbf24', label: probe.label });
  }

  function drawSpring(ctx, x, y, w, h) {
    const spring = SPRINGS[params.activeIdx];
    const force = params.mass * g;
    const xM = stretchOf(spring, force);
    const pixelsPerM = (h - 96) / 1.5;
    const cx = x + w * 0.44;
    const topY = y + 18;
    const stretchPx = Math.min(h - 96, xM * pixelsPerM);
    const massY = topY + stretchPx + 56;

    ctx.fillStyle = '#475569';
    ctx.fillRect(cx - 46, topY - 8, 92, 8);

    const coils = 14;
    const coilWidth = 24;
    ctx.strokeStyle = spring.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, topY);
    const len = stretchPx + 48;
    for (let i = 0; i <= coils * 2; i++) {
      const u = i / (coils * 2);
      ctx.lineTo(cx + (i % 2 === 0 ? -coilWidth / 2 : coilWidth / 2), topY + u * len);
    }
    ctx.lineTo(cx, topY + len);
    ctx.stroke();

    const mw = 68;
    const mh = 46;
    massPos = { x: cx, y: massY + mh / 2 };
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(cx - mw / 2, massY, mw, mh);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - mw / 2, massY, mw, mh);
    ctx.fillStyle = '#fff';
    ctx.font = `700 12px ${MONO}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${fmt(params.mass, 2)} kg`, cx, massY + 27);
    ctx.textAlign = 'left';

    const rulerX = cx + 46;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(rulerX, topY); ctx.lineTo(rulerX, massY); ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.font = `700 11px ${MONO}`;
    ctx.fillText(`x = ${fmt(xM * 100, 1)} cm`, rulerX + 6, (topY + massY) / 2);

    cv.readout(8, 8, 480, xM > params.elasticLimit ? 68 : 48);
    ctx.fillStyle = spring.color;
    ctx.font = `700 13px ${MONO}`;
    ctx.fillText(`${T(`${tr(spring.name)} spring`, `Pegas ${tr(spring.name).toLowerCase()}`)}   k = ${spring.k} N/m`, 14, 24);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `12px ${MONO}`;
    ctx.fillText(`F = mg = ${fmt(force, 2)} N   x = ${fmt(xM * 100, 1)} cm`, 14, 42);
    if (xM > params.elasticLimit) {
      ctx.fillStyle = '#f87171';
      ctx.font = `700 12px ${MONO}`;
      ctx.fillText(T('Beyond elastic limit — spring yields!', 'Melewati batas elastis — pegas mulai melunak!'), 14, 62);
    }
  }

  function drawChart(ctx, x, y, w, h) {
    ctx.strokeStyle = 'rgba(148,163,184,0.35)';
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = 'rgba(203,213,225,0.88)';
    ctx.font = `700 12px ${FONT}`;
    ctx.fillText(T('Force F vs stretch x', 'Gaya F terhadap pemanjangan x'), x + 4, y - 8);

    const Fmax = 200;
    const xMax = 1.2;
    const x2 = (xx) => x + (xx / xMax) * w;
    const y2 = (F) => y + h - (F / Fmax) * (h - 16) - 8;

    ctx.strokeStyle = 'rgba(148,163,184,0.16)';
    for (let i = 0; i <= 6; i++) {
      const xx = (i / 6) * xMax;
      ctx.beginPath(); ctx.moveTo(x2(xx), y); ctx.lineTo(x2(xx), y + h); ctx.stroke();
      if (cv.width < 460 && i % 2 !== 0) continue;
      ctx.fillStyle = 'rgba(203,213,225,0.78)';
      ctx.font = `11px ${MONO}`;
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(xx * 100)} cm`, x2(xx), y + h + 15);
    }
    ctx.textAlign = 'right';
    for (let F = 0; F <= 200; F += 50) {
      ctx.beginPath(); ctx.moveTo(x, y2(F)); ctx.lineTo(x + w, y2(F)); ctx.stroke();
      ctx.fillStyle = 'rgba(203,213,225,0.78)';
      ctx.fillText(`${F} N`, x - 6, y2(F) + 4);
    }
    ctx.textAlign = 'left';

    for (let i = 0; i < SPRINGS.length; i++) {
      const sp = SPRINGS[i];
      const isActive = i === params.activeIdx;
      ctx.strokeStyle = sp.color + (isActive ? 'ff' : '77');
      ctx.lineWidth = isActive ? 2.6 : 1.5;
      ctx.beginPath();
      for (let s = 0; s <= 100; s++) {
        const xx = (s / 100) * xMax;
        const F = forceOf(sp, xx);
        const sx = x2(xx);
        const sy = y2(Math.min(Fmax, F));
        if (s === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(239,68,68,0.65)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(x2(params.elasticLimit), y); ctx.lineTo(x2(params.elasticLimit), y + h); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#f87171';
    ctx.font = `11px ${FONT}`;
    ctx.fillText(T('elastic limit', 'batas elastis'), x2(params.elasticLimit) + 4, y + 16);

    const sp = SPRINGS[params.activeIdx];
    const F = params.mass * g;
    const xs = Math.min(xMax, stretchOf(sp, F));
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(x2(xs), y2(Math.min(Fmax, F)), 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = sp.color;
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  const hover = hoverProbe(cv.canvas, (sx, sy) => {
    if (!chartRect) return null;
    const { x, y, w, h } = chartRect;
    if (sx < x || sx > x + w || sy < y || sy > y + h) return null;
    const xx = ((sx - x) / w) * 1.2;
    const sp = SPRINGS[params.activeIdx];
    const F = forceOf(sp, xx);
    return { x: sx, y: sy, label: [`x = ${fmt(xx * 100, 1)} cm`, `F = ${fmt(F, 1)} N`] };
  });

  let dragStartY = 0;
  let dragStartMass = 0;
  const drag = dragHandle(cv.canvas, {
    hitTest(sx, sy) {
      if (massPos && Math.hypot(sx - massPos.x, sy - massPos.y) < 42) return 'mass';
      return null;
    },
    onStart(_id, _sx, sy) { dragStartY = sy; dragStartMass = params.mass; },
    onDrag(_id, _sx, sy) {
      const next = Math.max(0.1, Math.min(20, dragStartMass + (sy - dragStartY) / 30));
      mS.apply(Number(next.toFixed(1)));
    },
    handles: () => (massPos ? [{
      id: 'mass',
      x: massPos.x,
      y: massPos.y,
      label: T('Hanging mass (Up/Down arrow keys change weight)', 'Beban gantung (tombol panah Atas/Bawah ubah massa)'),
    }] : []),
    cursor: 'grab',
    hoverCursor: 'grab',
  });

  const sprRow = document.createElement('div');
  sprRow.className = 'ctrl-row';
  const sprBtns = SPRINGS.map((sp, i) => {
    const b = button({
      label: { en: `${sp.name.en} (${sp.k} N/m)`, id: `${sp.name.id} (${sp.k} N/m)` },
      primary: i === params.activeIdx,
      onClick: () => {
        params.activeIdx = i;
        sprBtns.forEach((btn, idx) => btn.el.classList.toggle('btn--primary', idx === i));
        updateAria();
      },
    });
    sprRow.appendChild(b.el);
    return b;
  });
  const mS = slider({
    label: { en: 'Mass (kg)', id: 'Massa (kg)' }, key: 'mass-kg', min: 0.1, max: 20, step: 0.1, value: params.mass, format: (v) => v.toFixed(2),
    onInput: (v) => { params.mass = v; updateAria(); },
  });
  ctrlPanel.append(sprRow, mS.el);

  const lab = labPanel({
    title: { en: "Hooke's law lab: F = kx", id: 'Lab hukum Hooke: F = kx' },
    filename: 'hookes-law-lab.csv',
    predict: {
      en: 'If you double the hanging mass on a spring (within its elastic limit), what do you expect happens to the stretch x and to the ratio F ÷ x?',
      id: 'Jika kamu menggandakan massa beban pada pegas (di dalam batas elastisnya), apa yang kamu perkirakan terjadi pada pemanjangan x dan perbandingan F ÷ x?',
    },
    procedure: [
      { en: 'Choose the Medium spring (80 N/m). Set Mass to 0.5, 1.0, 1.5, 2.0 and 2.5 kg and press Record at each.', id: 'Pilih pegas Sedang (80 N/m). Atur Massa ke 0,5; 1,0; 1,5; 2,0; dan 2,5 kg lalu tekan Catat di tiap nilai.' },
      { en: 'Switch to the Soft spring (20 N/m) and record Mass = 0.5 kg and 1.0 kg.', id: 'Beralih ke pegas Lunak (20 N/m) lalu catat Massa = 0,5 kg dan 1,0 kg.' },
      { en: 'On the Soft spring, raise Mass to 2.0 kg (past the 60 cm elastic limit) and press Record.', id: 'Pada pegas Lunak, naikkan Massa ke 2,0 kg (melewati batas elastis 60 cm) lalu tekan Catat.' },
    ],
    columns: [
      { key: 'spring', label: { en: 'Spring', id: 'Pegas' } },
      { key: 'm', label: { en: 'Mass (kg)', id: 'Massa (kg)' }, format: (v) => v.toFixed(2) },
      { key: 'F', label: { en: 'F = mg (N)', id: 'F = mg (N)' }, format: (v) => v.toFixed(2) },
      { key: 'x', label: { en: 'Stretch x (m)', id: 'Pemanjangan x (m)' }, format: (v) => v.toFixed(4) },
      { key: 'k_calc', label: { en: 'F/x (N/m)', id: 'F/x (N/m)' }, format: (v) => v.toFixed(1) },
    ],
    conclude: {
      en: 'How does F ÷ x behave inside the elastic limit, and what changes once the spring passes 60 cm? Support your claim with numbers from your table.',
      id: 'Bagaimana perilaku F ÷ x di dalam batas elastis, dan apa yang berubah setelah pegas melewati 60 cm? Dukung jawabanmu dengan angka dari tabelmu.',
    },
    source: () => {
      const sp = SPRINGS[params.activeIdx];
      const F = params.mass * g;
      const x = stretchOf(sp, F);
      return {
        spring: tr(sp.name),
        m: params.mass,
        F,
        x,
        k_calc: x > 1e-6 ? F / x : 0,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  updateAria();
  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); hover.destroy(); drag.destroy(); cv.destroy(); };
}
