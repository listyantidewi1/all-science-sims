import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const MONO = 'ui-monospace, Menlo, Consolas, monospace';

const DEFAULTS = { mode: 'series', R: [10, 20, 30], on: [true, true, true], V: 12 };

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  // Nearly square on phones so the circuit diagram and labels have room without shrinking below 10 px.
  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 500 ? 1.05 : 16 / 9) });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    mode: DEFAULTS.mode,
    R: DEFAULTS.R.slice(),
    on: DEFAULTS.on.slice(),
    V: DEFAULTS.V,
  };

  // Phase offsets (px) for animated conventional-current dots: [seriesLoop, trunk0, trunk1, trunk2, b0, b1, b2]
  const phases = [0, 0, 0, 0, 0, 0, 0];
  let paused = false;
  let lastAria = '';

  function compute() {
    const Rs = params.R.map((r, i) => (params.on[i] ? r : Infinity));
    if (params.mode === 'series') {
      const sum = Rs.reduce((a, b) => a + b, 0);
      if (!Number.isFinite(sum)) {
        return { Rt: Infinity, I: 0, Ptotal: 0, perBulb: Rs.map(() => ({ V: 0, I: 0, P: 0 })) };
      }
      const I = params.V / sum;
      const perBulb = Rs.map((r) => ({ V: I * r, I, P: I * I * r }));
      return { Rt: sum, I, Ptotal: params.V * I, perBulb };
    }
    let invSum = 0;
    for (const r of Rs) if (Number.isFinite(r)) invSum += 1 / r;
    const Rt = invSum > 0 ? 1 / invSum : Infinity;
    const I = invSum > 0 ? params.V / Rt : 0;
    const perBulb = Rs.map((r) => {
      if (!Number.isFinite(r)) return { V: 0, I: 0, P: 0 };
      const Ib = params.V / r;
      return { V: params.V, I: Ib, P: Ib * Ib * r };
    });
    return { Rt, I, Ptotal: params.V * I, perBulb };
  }

  // Perceptual glow level in [0, 1]: keeps dim (~0.1 W) and bright (>10 W) bulbs visually distinct.
  function brightness(P) {
    if (P <= 0) return 0;
    return Math.min(1, Math.log10(1 + P * 10) / Math.log10(251));
  }

  // Monotonic dot speed (px/s) so small currents still move visibly and large currents never strobe.
  function dotSpeed(I) {
    return I <= 0 ? 0 : 18 + 95 * (1 - Math.exp(-I * 1.4));
  }

  function fmtPower(P) {
    return `${num(P, P >= 10 ? 2 : 3)} W`;
  }

  function getLayout(W, H) {
    const narrow = W < 480;
    const leftX = narrow ? 66 : Math.max(92, W * 0.14);
    const bulbR = narrow ? 18 : 22;
    if (params.mode === 'series') {
      const rightX = W - (narrow ? 24 : Math.max(46, W * 0.08));
      const topY = Math.round(H * (narrow ? 0.25 : 0.26));
      const botY = Math.round(H * (narrow ? 0.79 : 0.76));
      const span = rightX - leftX;
      const xs = [0.19, 0.5, 0.81].map((f) => leftX + span * f);
      return {
        narrow, leftX, rightX, topY, botY, bulbR,
        batY: (topY + botY) / 2,
        bulbs: xs.map((x) => ({ x, y: topY })),
        switches: xs.map((x) => ({ x, y: botY, vertical: false })),
      };
    }
    const rightMost = W - (narrow ? 48 : Math.max(76, W * 0.12));
    const topY = Math.round(H * (narrow ? 0.19 : 0.2));
    const botY = Math.round(H * (narrow ? 0.83 : 0.82));
    const firstX = leftX + (narrow ? 62 : Math.max(88, (rightMost - leftX) * 0.22));
    const step = (rightMost - firstX) / 2;
    const xs = [0, 1, 2].map((i) => firstX + i * step);
    const bulbY = topY + (botY - topY) * 0.3;
    const swY = topY + (botY - topY) * 0.74;
    return {
      narrow, leftX, rightX: xs[2], topY, botY, bulbR,
      batY: (topY + botY) / 2,
      bulbs: xs.map((x) => ({ x, y: bulbY })),
      switches: xs.map((x) => ({ x, y: swY, vertical: true })),
    };
  }

  // ---- Drawing helpers
  function drawWireSegment(ctx, x1, y1, x2, y2, energized) {
    ctx.strokeStyle = energized ? '#f59e0b' : '#475569';
    ctx.lineWidth = energized ? 2.6 : 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function drawDotsAlong(ctx, x1, y1, x2, y2, phase, spacing = 26, skip = null) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 6) return;
    const ux = dx / len, uy = dy / len;
    const offset = ((phase % spacing) + spacing) % spacing;
    for (let d = offset; d < len; d += spacing) {
      const px = x1 + ux * d, py = y1 + uy * d;
      if (skip && skip(px, py)) continue;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(px, py, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawArrow(ctx, x, y, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(5, 0);
    ctx.lineTo(-4, -4);
    ctx.lineTo(-4, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBattery(ctx, x, y, narrow) {
    // Clear gap in the vertical wire for battery plates
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(x - 16, y - 12, 32, 24);
    // Long thin plate (+) on top, short thick plate (−) on bottom
    ctx.strokeStyle = '#f8fafc';
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 7);
    ctx.lineTo(x + 13, y - 7);
    ctx.stroke();
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(x - 7, y + 7);
    ctx.lineTo(x + 7, y + 7);
    ctx.stroke();

    // Polarity marks (right of plates)
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `700 ${narrow ? 12 : 13}px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillText('+', x + 17, y - 4);
    ctx.fillText('−', x + 17, y + 14);

    // Voltage label (left of plates, guaranteed inside canvas)
    ctx.fillStyle = '#fbbf24';
    ctx.font = `700 ${narrow ? 11 : 13}px ${MONO}`;
    ctx.textAlign = 'right';
    ctx.fillText(`${num(params.V, 1)} V`, x - 18, y + 4);
    ctx.textAlign = 'left';
  }

  function drawBulb(ctx, x, y, r, on, P, R, idx, narrow, isParallel) {
    const lvl = on ? brightness(P) : 0;

    // Radial glow behind glass
    if (lvl > 0) {
      const glowR = r + 14 + lvl * (narrow ? 22 : 32);
      const grad = ctx.createRadialGradient(x, y, r * 0.25, x, y, glowR);
      grad.addColorStop(0, `rgba(253, 224, 71, ${0.22 + lvl * 0.55})`);
      grad.addColorStop(0.45, `rgba(251, 191, 36, ${0.12 + lvl * 0.34})`);
      grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, glowR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle light rays when power is high so brightness differences show clearly without colour alone
      if (lvl > 0.32) {
        const rays = 8;
        const rayLen = 4 + (lvl - 0.32) * (narrow ? 11 : 16);
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.35 + lvl * 0.5})`;
        ctx.lineWidth = 1.6;
        for (let k = 0; k < rays; k++) {
          const a = (k * Math.PI * 2) / rays + Math.PI / 8;
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4));
          ctx.lineTo(x + Math.cos(a) * (r + 4 + rayLen), y + Math.sin(a) * (r + 4 + rayLen));
          ctx.stroke();
        }
      }
    }

    // Bulb glass circle (opaque dark base first so wire does not show behind the filament)
    ctx.fillStyle = '#0b1220';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lvl > 0
      ? `rgba(254, 240, 138, ${0.18 + lvl * 0.68})`
      : on ? '#1e293b' : '#0f172a';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = lvl > 0 ? '#fde047' : on ? '#94a3b8' : '#475569';
    ctx.lineWidth = lvl > 0 ? 2.4 : 2;
    ctx.stroke();

    // Filament zigzag
    const fw = r * 0.55, fh = r * 0.36;
    ctx.strokeStyle = lvl > 0
      ? `rgba(255, 255, 255, ${0.45 + lvl * 0.55})`
      : 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = lvl > 0 ? 2 : 1.5;
    ctx.beginPath();
    ctx.moveTo(x - fw, y);
    ctx.lineTo(x - fw * 0.45, y - fh);
    ctx.lineTo(x, y + fh);
    ctx.lineTo(x + fw * 0.45, y - fh);
    ctx.lineTo(x + fw, y);
    ctx.stroke();

    // Labels
    ctx.textAlign = 'center';
    if (!isParallel) {
      // Series: #idx above bulb, R below bulb
      ctx.fillStyle = on ? '#f8fafc' : '#94a3b8';
      ctx.font = `700 ${narrow ? 12 : 13}px ${FONT}`;
      ctx.fillText(`#${idx}`, x, y - r - 9);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = `600 ${narrow ? 11 : 12}px ${MONO}`;
      ctx.fillText(`${num(R, 0)} Ω`, x, y + r + 16);
    } else {
      // Parallel: R in a dark pill below bulb so the vertical wire stays tidy
      const rText = `${num(R, 0)} Ω`;
      ctx.font = `600 ${narrow ? 11 : 12}px ${MONO}`;
      const tw = ctx.measureText(rText).width + 10;
      const py = y + r + 15;
      ctx.fillStyle = '#0b1220';
      ctx.beginPath();
      ctx.roundRect(x - tw / 2, py - 11, tw, 16, 4);
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(rText, x, py + 1);
    }
    ctx.textAlign = 'left';
  }

  function drawSwitch(ctx, x, y, vertical, closed, idx, narrow, labelY) {
    const half = 13;
    ctx.fillStyle = '#0b1220';
    if (!vertical) ctx.fillRect(x - half - 2, y - 6, (half + 2) * 2, 12);
    else ctx.fillRect(x - 6, y - half - 2, 12, (half + 2) * 2);

    // Terminals
    const t1 = vertical ? { x, y: y - half } : { x: x - half, y };
    const t2 = vertical ? { x, y: y + half } : { x: x + half, y };

    // Lever arm
    ctx.strokeStyle = closed ? '#34d399' : '#f87171';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(t1.x, t1.y);
    if (closed) {
      ctx.lineTo(t2.x, t2.y);
    } else if (!vertical) {
      ctx.lineTo(x + half * 0.72, y - 14);
    } else {
      ctx.lineTo(x + 14, y + half * 0.65);
    }
    ctx.stroke();

    // Terminal dots
    for (const pt of [t1, t2]) {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Accessible text label (never colour alone)
    ctx.textAlign = 'center';
    ctx.font = `600 ${narrow ? 11 : 12}px ${FONT}`;
    ctx.fillStyle = closed ? '#cbd5e1' : '#fca5a5';
    const stateWord = closed ? '' : ` · ${T('open', 'buka')}`;
    ctx.fillText(`S${idx}${stateWord}`, x, labelY);
    ctx.textAlign = 'left';
  }

  function drawSeries(ctx, L, c) {
    const live = c.I > 0;
    const { leftX, rightX, topY, botY, batY, bulbR, narrow, bulbs, switches } = L;

    // Outer loop wires
    drawWireSegment(ctx, leftX, topY, rightX, topY, live);
    drawWireSegment(ctx, rightX, topY, rightX, botY, live);
    drawWireSegment(ctx, rightX, botY, leftX, botY, live);
    drawWireSegment(ctx, leftX, botY, leftX, topY, live);

    // Animated conventional current dots (clockwise: + up -> right -> down -> left -> -)
    if (live) {
      const skipBulb = (px, py) => bulbs.some((b) => Math.hypot(px - b.x, py - b.y) < bulbR + 3);
      const skipSw = (px, py) => switches.some((s) => Math.abs(px - s.x) < 16 && Math.abs(py - s.y) < 10);
      const skipBat = (px, py) => Math.abs(px - leftX) < 12 && Math.abs(py - batY) < 16;
      const p = phases[0];
      const topLen = rightX - leftX;
      const sideLen = botY - topY;
      drawDotsAlong(ctx, leftX, botY, leftX, topY, p, 26, skipBat);
      drawDotsAlong(ctx, leftX, topY, rightX, topY, p - sideLen, 26, skipBulb);
      drawDotsAlong(ctx, rightX, topY, rightX, botY, p - sideLen - topLen, 26);
      drawDotsAlong(ctx, rightX, botY, leftX, botY, p - sideLen * 2 - topLen, 26, skipSw);

      // Static direction arrows (visible even when paused / reduced motion)
      drawArrow(ctx, (bulbs[0].x + bulbs[1].x) / 2, topY, 0);
      drawArrow(ctx, (bulbs[1].x + bulbs[2].x) / 2, topY, 0);
      drawArrow(ctx, rightX, batY, Math.PI / 2);
      drawArrow(ctx, (switches[0].x + switches[1].x) / 2, botY, Math.PI);
    }

    drawBattery(ctx, leftX, batY, narrow);
    for (let i = 0; i < 3; i++) {
      drawBulb(ctx, bulbs[i].x, bulbs[i].y, bulbR, params.on[i] && live, c.perBulb[i].P, params.R[i], i + 1, narrow, false);
      drawSwitch(ctx, switches[i].x, switches[i].y, false, params.on[i], i + 1, narrow, botY + 22);
    }

    // Center status text inside the loop
    const cx = (leftX + rightX) / 2;
    ctx.textAlign = 'center';
    ctx.font = `600 ${narrow ? 11 : 12}px ${FONT}`;
    if (!live) {
      ctx.fillStyle = '#fca5a5';
      ctx.fillText(T('Open circuit — no current', 'Rangkaian terbuka — tidak ada arus'), cx, batY + 4);
    } else {
      ctx.fillStyle = '#7dd3fc';
      const pauseNote = paused ? ` (${T('paused', 'dijeda')})` : '';
      ctx.fillText(`I = ${num(c.I * 1000, 1)} mA →${pauseNote}`, cx, batY + 4);
    }
    ctx.textAlign = 'left';
  }

  function drawParallel(ctx, L, c) {
    const { leftX, topY, botY, batY, bulbR, narrow, bulbs, switches } = L;
    const xs = bulbs.map((b) => b.x);
    const Ib = c.perBulb.map((b) => b.I);
    const trunkI = [Ib[0] + Ib[1] + Ib[2], Ib[1] + Ib[2], Ib[2]];

    // Left battery rail
    drawWireSegment(ctx, leftX, botY, leftX, topY, trunkI[0] > 0);
    // Top and bottom bus segments
    const busPts = [leftX, xs[0], xs[1], xs[2]];
    for (let s = 0; s < 3; s++) {
      const live = trunkI[s] > 0;
      drawWireSegment(ctx, busPts[s], topY, busPts[s + 1], topY, live);
      drawWireSegment(ctx, busPts[s + 1], botY, busPts[s], botY, live);
    }
    // 3 vertical branches
    for (let i = 0; i < 3; i++) {
      drawWireSegment(ctx, xs[i], topY, xs[i], botY, Ib[i] > 0);
    }

    // Junction nodes at branches 1 & 2
    for (let i = 0; i < 2; i++) {
      for (const jy of [topY, botY]) {
        ctx.fillStyle = trunkI[i] > 0 ? '#fbbf24' : '#64748b';
        ctx.beginPath();
        ctx.arc(xs[i], jy, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Animated current dots & static direction arrows
    const skipBat = (px, py) => Math.abs(px - leftX) < 12 && Math.abs(py - batY) < 16;
    if (trunkI[0] > 0) {
      drawDotsAlong(ctx, leftX, botY, leftX, topY, phases[1], 24, skipBat);
      drawArrow(ctx, leftX, (topY + batY) / 2 - 4, -Math.PI / 2);
    }
    for (let s = 0; s < 3; s++) {
      if (trunkI[s] <= 0) continue;
      drawDotsAlong(ctx, busPts[s], topY, busPts[s + 1], topY, phases[1 + s], 24);
      drawDotsAlong(ctx, busPts[s + 1], botY, busPts[s], botY, phases[1 + s], 24);
      const midX = (busPts[s] + busPts[s + 1]) / 2;
      drawArrow(ctx, midX, topY, 0);
      drawArrow(ctx, midX, botY, Math.PI);
    }
    for (let i = 0; i < 3; i++) {
      if (Ib[i] <= 0) continue;
      const b = bulbs[i], sw = switches[i];
      const skip = (px, py) =>
        Math.hypot(px - b.x, py - b.y) < bulbR + 3 ||
        (Math.abs(px - b.x) < 18 && py > b.y + bulbR && py < b.y + bulbR + 26) ||
        (Math.abs(px - sw.x) < 10 && Math.abs(py - sw.y) < 16);
      drawDotsAlong(ctx, xs[i], topY, xs[i], botY, phases[4 + i], 24, skip);
      drawArrow(ctx, xs[i], (topY + b.y - bulbR) / 2, Math.PI / 2);
    }

    drawBattery(ctx, leftX, batY, narrow);
    for (let i = 0; i < 3; i++) {
      // Branch title (#1, #2, #3) above top rail
      ctx.textAlign = 'center';
      ctx.fillStyle = params.on[i] ? '#f8fafc' : '#94a3b8';
      ctx.font = `700 ${narrow ? 12 : 13}px ${FONT}`;
      ctx.fillText(`#${i + 1}`, xs[i], topY - 12);
      ctx.textAlign = 'left';

      drawBulb(ctx, bulbs[i].x, bulbs[i].y, bulbR, params.on[i] && Ib[i] > 0, c.perBulb[i].P, params.R[i], i + 1, narrow, true);
      drawSwitch(ctx, switches[i].x, switches[i].y, true, params.on[i], i + 1, narrow, botY + 20);
    }
  }

  function updateAria(c) {
    const modeName = params.mode === 'series' ? T('Series circuit', 'Rangkaian seri') : T('Parallel circuit', 'Rangkaian paralel');
    const rtText = Number.isFinite(c.Rt) ? `${num(c.Rt, 2)} Ω` : T('open', 'terbuka');
    const openList = params.on.map((o, i) => (o ? null : i + 1)).filter(Boolean);
    const swSummary = openList.length === 0
      ? T('All switches closed.', 'Semua sakelar tertutup.')
      : openList.length === 3
        ? T('All switches open.', 'Semua sakelar terbuka.')
        : T(`Switch ${openList.join(', ')} open.`, `Sakelar ${openList.join(', ')} terbuka.`);
    const bulbParts = c.perBulb.map((b, i) =>
      T(
        `Bulb ${i + 1} (${num(params.R[i], 0)} Ω): ${num(b.V, 2)} V, ${num(b.I * 1000, 1)} mA, ${fmtPower(b.P)}`,
        `Bohlam ${i + 1} (${num(params.R[i], 0)} Ω): ${num(b.V, 2)} V, ${num(b.I * 1000, 1)} mA, ${fmtPower(b.P)}`,
      ),
    ).join('. ');
    const text = T(
      `${modeName} with a ${num(params.V, 1)} V battery. ${swSummary} Total resistance ${rtText}, total current ${num(c.I * 1000, 1)} mA. ${bulbParts}.`,
      `${modeName} dengan baterai ${num(params.V, 1)} V. ${swSummary} Hambatan total ${rtText}, arus total ${num(c.I * 1000, 1)} mA. ${bulbParts}.`,
    );
    if (text !== lastAria) {
      lastAria = text;
      cv.canvas.setAttribute('aria-label', text);
    }
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    if (W < 20 || H < 20) return;

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const c = compute();
    const L = getLayout(W, H);

    // Crisp top header inside the diagram
    ctx.textAlign = 'center';
    ctx.font = `600 ${L.narrow ? 11 : 13}px ${FONT}`;
    ctx.fillStyle = '#94a3b8';
    const modeLabel = params.mode === 'series' ? T('Series', 'Seri') : T('Parallel', 'Paralel');
    const banner = !Number.isFinite(c.Rt) && params.mode === 'parallel'
      ? `${modeLabel} — ${T('all switches open (I = 0 mA)', 'semua sakelar terbuka (I = 0 mA)')}`
      : `${modeLabel} — ${T('tap a bulb or switch to toggle', 'ketuk bohlam atau sakelar')}`;
    ctx.fillText(banner, W / 2, 22);
    ctx.textAlign = 'left';

    if (params.mode === 'series') drawSeries(ctx, L, c);
    else drawParallel(ctx, L, c);

    // Structured readouts under the picture (never drawn over the circuit)
    const rtStr = Number.isFinite(c.Rt) ? `${num(c.Rt, 2)} Ω` : T('open', 'terbuka');
    cv.readout(0, 0, 300, 100);
    ctx.textAlign = 'left';
    ctx.font = `700 12px ${MONO}`;
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(modeLabel, 8, 16);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `12px ${MONO}`;
    ctx.fillText(`R_total = ${rtStr}`, 76, 16);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText(`I_total = ${num(c.I * 1000, 1)} mA`, 156, 16);
    ctx.fillStyle = '#fde047';
    ctx.fillText(`P_total = ${fmtPower(c.Ptotal)}`, 236, 16);

    for (let i = 0; i < 3; i++) {
      const b = c.perBulb[i];
      const lit = params.on[i] && b.I > 0;
      const y = 36 + i * 20;
      const tag = params.on[i]
        ? `${T('Bulb', 'Bohlam')} ${i + 1} (${num(params.R[i], 0)} Ω)`
        : `${T('Bulb', 'Bohlam')} ${i + 1} (${T('open', 'buka')})`;
      ctx.font = `700 12px ${MONO}`;
      ctx.fillStyle = lit ? '#fbbf24' : '#94a3b8';
      ctx.fillText(tag, 8, y);
      ctx.font = `12px ${MONO}`;
      ctx.fillStyle = lit ? '#f1f5f9' : '#94a3b8';
      ctx.fillText(`V = ${num(b.V, 2)} V`, 88, y);
      ctx.fillText(`I = ${num(b.I * 1000, 1)} mA`, 164, y);
      ctx.fillText(`P = ${fmtPower(b.P)}`, 240, y);
    }

    updateAria(c);
  }

  // ---- Interactive switches on the canvas (mouse, touch, and keyboard handles)
  function toggleBulb(i, next = !params.on[i]) {
    params.on[i] = Boolean(next);
    syncSwitchButton(i);
    draw();
  }

  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const L = getLayout(cv.width, cv.height);
      const hitR = L.bulbR + 10;
      for (let i = 0; i < 3; i++) {
        if (Math.hypot(x - L.bulbs[i].x, y - L.bulbs[i].y) <= hitR) return i;
        if (Math.hypot(x - L.switches[i].x, y - L.switches[i].y) <= 24) return i;
      }
      return null;
    },
    onStart(id) { toggleBulb(id); },
    handles: () => {
      const L = getLayout(cv.width, cv.height);
      return L.switches.map((s, i) => ({
        id: i,
        x: s.x,
        y: s.y,
        label: params.on[i]
          ? T(`Switch ${i + 1}, closed. Press an arrow key to open it`, `Sakelar ${i + 1}, tertutup. Tekan tombol panah untuk membukanya`)
          : T(`Switch ${i + 1}, open. Press an arrow key to close it`, `Sakelar ${i + 1}, terbuka. Tekan tombol panah untuk menutupnya`),
      }));
    },
    cursor: 'default',
    hoverCursor: 'pointer',
    grabbingCursor: 'pointer',
    keyStep: 1,
  });

  // ---- Controls
  const modeSel = select({
    label: { en: 'Configuration', id: 'Susunan rangkaian' },
    key: 'configuration',
    options: [
      { value: 'series', label: { en: 'Series', id: 'Seri' } },
      { value: 'parallel', label: { en: 'Parallel', id: 'Paralel' } },
    ],
    value: params.mode,
    onChange: (v) => { params.mode = v; draw(); },
  });
  ctrlPanel.appendChild(modeSel.el);

  const VS = slider({
    label: { en: 'Battery voltage (V)', id: 'Tegangan baterai (V)' },
    key: 'battery-v',
    min: 1,
    max: 24,
    step: 0.5,
    value: params.V,
    format: (v) => `${num(v, 1)} V`,
    onInput: (v) => { params.V = v; draw(); },
  });
  ctrlPanel.appendChild(VS.el);

  const rSliders = [];
  for (let i = 0; i < 3; i++) {
    const s = slider({
      label: { en: `Bulb ${i + 1} resistance (Ω)`, id: `Hambatan bohlam ${i + 1} (Ω)` },
      key: `bulb-${i + 1}-r`,
      min: 1,
      max: 100,
      step: 1,
      value: params.R[i],
      format: (v) => `${num(v, 0)} Ω`,
      onInput: (v) => { params.R[i] = v; draw(); },
    });
    rSliders.push(s);
    ctrlPanel.appendChild(s.el);
  }

  const swBtns = [];
  function syncSwitchButton(i) {
    const b = swBtns[i];
    if (!b) return;
    b.label = params.on[i]
      ? { en: `Switch ${i + 1}: Closed`, id: `Sakelar ${i + 1}: Tutup` }
      : { en: `Switch ${i + 1}: Open`, id: `Sakelar ${i + 1}: Buka` };
    b.el.setAttribute('aria-pressed', String(params.on[i]));
    b.el.classList.toggle('btn--primary', params.on[i]);
  }
  for (let i = 0; i < 3; i++) {
    const b = button({
      label: { en: `Switch ${i + 1}: Closed`, id: `Sakelar ${i + 1}: Tutup` },
      primary: true,
      onClick: () => toggleBulb(i),
    });
    b.el.style.minHeight = '40px';
    swBtns.push(b);
    syncSwitchButton(i);
    registerParam(`s${i + 1}`, {
      get: () => (params.on[i] ? 1 : 0),
      set: (v) => toggleBulb(i, v === true || v === '1' || v === 'true'),
      initial: 1,
    });
  }
  ctrlPanel.appendChild(row(...swBtns));

  const PAUSE_LABEL = { en: '❚❚ Pause flow', id: '❚❚ Jeda aliran' };
  const RESUME_LABEL = { en: '▶ Resume flow', id: '▶ Lanjutkan aliran' };
  const pauseBtn = button({
    label: PAUSE_LABEL,
    onClick: () => setPaused(!paused),
  });
  pauseBtn.el.style.minHeight = '40px';

  function setPaused(next) {
    paused = Boolean(next);
    pauseBtn.label = paused ? RESUME_LABEL : PAUSE_LABEL;
    pauseBtn.el.setAttribute('aria-pressed', String(paused));
    draw();
  }

  const resetBtn = button({
    label: { en: 'Reset', id: 'Ulang' },
    onClick: () => {
      params.mode = DEFAULTS.mode;
      modeSel.value = DEFAULTS.mode;
      params.V = DEFAULTS.V;
      VS.value = DEFAULTS.V;
      for (let i = 0; i < 3; i++) {
        params.R[i] = DEFAULTS.R[i];
        rSliders[i].value = DEFAULTS.R[i];
        params.on[i] = DEFAULTS.on[i];
        syncSwitchButton(i);
      }
      setPaused(animator.reduceMotion);
    },
  });
  resetBtn.el.style.minHeight = '40px';
  ctrlPanel.appendChild(row(pauseBtn, resetBtn));

  // ---- Virtual lab: predict → follow steps → measure → conclude
  const lab = labPanel({
    title: {
      en: "Circuits lab — Ohm's law, series & parallel",
      id: 'Lab rangkaian — hukum Ohm, seri & paralel',
    },
    filename: 'circuits-lab.csv',
    sheetRows: 12,
    graph: { x: 'V', y: 'I' },
    predict: {
      en: 'You have three bulbs (10 Ω, 20 Ω, and 30 Ω) on a 12 V battery. First wire them in series, then switch the same three bulbs to parallel. Will the total current be smaller, the same, or larger in parallel? And in each circuit, which bulb (10 Ω or 30 Ω) will receive the most power?',
      id: 'Kamu memiliki tiga bohlam (10 Ω, 20 Ω, dan 30 Ω) pada baterai 12 V. Mula-mula susun secara seri, lalu ubah ketiga bohlam yang sama menjadi paralel. Apakah arus total pada rangkaian paralel akan lebih kecil, sama, atau lebih besar? Dan pada masing-masing rangkaian, bohlam mana (10 Ω atau 30 Ω) yang menerima daya paling besar?',
    },
    procedure: [
      {
        en: 'Set Series mode, V = 12 V, and R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 30 Ω with all switches closed. Press Record and note each bulb\'s voltage and power.',
        id: 'Pilih mode Seri, atur V = 12 V, serta R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 30 Ω dengan semua sakelar tertutup. Tekan Catat dan perhatikan tegangan serta daya tiap bohlam.',
      },
      {
        en: 'Change only the configuration to Parallel (keep V = 12 V and the same resistances). Press Record and compare each bulb\'s readings with row 1.',
        id: 'Ubah hanya susunannya menjadi Paralel (biarkan V = 12 V dan hambatan tetap sama). Tekan Catat dan bandingkan bacaan tiap bohlam dengan baris 1.',
      },
      {
        en: 'In Parallel mode, open only Switch 2 and press Record. Next, close Switch 2, switch to Series mode, open only Switch 2, and press Record.',
        id: 'Pada mode Paralel, buka hanya Sakelar 2 lalu tekan Catat. Setelah itu tutup Sakelar 2, pindah ke mode Seri, buka hanya Sakelar 2, lalu tekan Catat.',
      },
      {
        en: 'Close all switches in Series mode with R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 30 Ω. Change only V to 6 V, 12 V, 18 V, and 24 V, pressing Record at each value.',
        id: 'Tutup semua sakelar pada mode Seri dengan R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 30 Ω. Ubah hanya V menjadi 6 V, 12 V, 18 V, dan 24 V, lalu tekan Catat pada setiap nilai.',
      },
      {
        en: 'Keep V = 12 V in Series mode with R₂ = 20 Ω and R₃ = 30 Ω. Change only R₁ to 10 Ω, 30 Ω, 50 Ω, and 90 Ω, pressing Record each time.',
        id: 'Pertahankan V = 12 V pada mode Seri dengan R₂ = 20 Ω dan R₃ = 30 Ω. Ubah hanya R₁ menjadi 10 Ω, 30 Ω, 50 Ω, dan 90 Ω, lalu tekan Catat setiap kali.',
      },
    ],
    columns: [
      { key: 'mode', label: { en: 'Circuit', id: 'Rangkaian' } },
      { key: 'V', label: { en: 'V (V)', id: 'V (V)' }, format: (v) => num(v, 1) },
      { key: 'R1', label: { en: 'R₁ (Ω)', id: 'R₁ (Ω)' }, format: (v) => num(v, 0) },
      { key: 'R2', label: { en: 'R₂ (Ω)', id: 'R₂ (Ω)' }, format: (v) => num(v, 0) },
      { key: 'R3', label: { en: 'R₃ (Ω)', id: 'R₃ (Ω)' }, format: (v) => num(v, 0) },
      {
        key: 'Rt',
        label: { en: 'R_total (Ω)', id: 'R_total (Ω)' },
        format: (v) => (typeof v === 'number' && Number.isFinite(v) ? num(v, 2) : T('open', 'terbuka')),
      },
      { key: 'I', label: { en: 'I_total (mA)', id: 'I_total (mA)' }, format: (v) => num(v, 1) },
      { key: 'note', label: { en: 'Switches', id: 'Sakelar' } },
    ],
    conclude: {
      en: 'Compare your results with your prediction. How do total resistance, total current, and the highest-power bulb change between series and parallel? What happened when you opened Switch 2 in each circuit? Cite numbers from your table.',
      id: 'Bandingkan hasilmu dengan prediksimu. Bagaimana hambatan total, arus total, dan bohlam berdaya terbesar berubah antara seri dan paralel? Apa yang terjadi ketika kamu membuka Sakelar 2 pada masing-masing rangkaian? Sertakan angka dari tabelmu.',
    },
    source: () => {
      const c = compute();
      const openNames = params.on.map((o, i) => (o ? '' : `S${i + 1}`)).filter(Boolean);
      const note = openNames.length === 0
        ? T('all closed', 'semua tutup')
        : openNames.length === 3
          ? T('all open', 'semua buka')
          : `${openNames.join(', ')} ${T('open', 'buka')}`;
      return {
        mode: params.mode === 'series' ? T('Series', 'Seri') : T('Parallel', 'Paralel'),
        V: params.V,
        R1: params.R[0],
        R2: params.R[1],
        R3: params.R[2],
        Rt: Number.isFinite(c.Rt) ? Number(c.Rt.toFixed(4)) : T('open', 'terbuka'),
        I: Number((c.I * 1000).toFixed(2)),
        note,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Animation loop
  let seenResizes = -1;
  const animator = loop((dt) => {
    const c = compute();
    let moving = false;
    if (!paused && c.I > 0) {
      moving = true;
      if (params.mode === 'series') {
        phases[0] = (phases[0] + dt * dotSpeed(c.I)) % 1e6;
      } else {
        const Ib = c.perBulb.map((b) => b.I);
        const trunkI = [Ib[0] + Ib[1] + Ib[2], Ib[1] + Ib[2], Ib[2]];
        for (let s = 0; s < 3; s++) phases[1 + s] = (phases[1 + s] + dt * dotSpeed(trunkI[s])) % 1e6;
        for (let i = 0; i < 3; i++) phases[4 + i] = (phases[4 + i] + dt * dotSpeed(Ib[i])) % 1e6;
      }
    }
    if (moving || cv.resizes !== seenResizes) {
      seenResizes = cv.resizes;
      draw();
    }
  });

  setPaused(animator.reduceMotion);
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
