import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, button, row, toggle } from '../../../lib/controls.js';

const ILLUSIONS = {
  mullerLyer: { name: 'Müller-Lyer (length)' },
  ponzo:      { name: 'Ponzo (perspective length)' },
  cafeWall:   { name: 'Café Wall (parallel lines)' },
  ebbinghaus: { name: 'Ebbinghaus (size context)' },
  hering:     { name: 'Hering (parallel lines bowed)' },
  checker:    { name: 'Checker shadow (color = gray)' },
};

// Checker board greys. Seen inside the shadow, a light tile sends exactly the
// same grey to the eye as a dark tile outside it: that is the whole illusion,
// so both squares are painted with one constant instead of a see-through shadow.
const SHADE = 0.46;                      // share of the light left in the shadow
const LIGHT = [214, 218, 224];
const DARK = LIGHT.map((v) => Math.round(v * SHADE));
const DEEP = DARK.map((v) => Math.round(v * SHADE));
const rgb = (c) => `rgb(${c.join(',')})`;

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = { which: 'mullerLyer', overlay: false };

  function draw() {
    const ctx = cv.ctx;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, cv.width, cv.height);

    // The figures are laid out for a canvas at least 800 px wide; on a phone
    // they are shrunk as a whole so that nothing falls outside the picture.
    const s = Math.min(1, cv.width / 800);
    const W = cv.width / s, H = cv.height / s;
    ctx.save();
    ctx.scale(s, s);
    if (params.which === 'mullerLyer') drawML(ctx, W, H);
    else if (params.which === 'ponzo') drawPonzo(ctx, W, H);
    else if (params.which === 'cafeWall') drawCafe(ctx, W, H);
    else if (params.which === 'ebbinghaus') drawEbb(ctx, W, H);
    else if (params.which === 'hering') drawHering(ctx, W, H);
    else if (params.which === 'checker') drawChecker(ctx, W, H);

    ctx.restore();

    // Header
    const small = s < 0.7;
    const name = ILLUSIONS[params.which].name;
    ctx.font = `bold ${small ? 11 : 14}px system-ui, -apple-system, Roboto, sans-serif`;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    if (small) ctx.fillRect(0, 0, ctx.measureText(name).width + 12, 18);
    else ctx.fillRect(8, 8, ctx.measureText(name).width + 16, 38);
    ctx.fillStyle = '#fff';
    ctx.fillText(name, small ? 6 : 16, small ? 13 : 30);
  }

  // Font size inside a shrunken figure: at least 10 px on the screen.
  const readable = (px) => Math.max(px, 10 * Math.max(1, 800 / cv.width));

  function drawML(ctx, W, H) {
    const cy = H / 2;
    const len = 280;
    const cx = W / 2;
    // Top: fins opening outward (looks longer)
    drawLineWithArrows(ctx, cx - len, cy - 60, cx + len, cy - 60, 'in');
    // Bottom: arrowheads (looks shorter) — same actual length
    drawLineWithArrows(ctx, cx - len, cy + 60, cx + len, cy + 60, 'out');
    if (params.overlay) {
      ctx.strokeStyle = 'rgba(251,191,36,0.7)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx - len, cy - 100); ctx.lineTo(cx - len, cy + 100);
      ctx.moveTo(cx + len, cy - 100); ctx.lineTo(cx + len, cy + 100);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#fbbf24';
      ctx.font = `${readable(11)}px ui-monospace, Menlo, Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('both line ends align — same length', cx, cy + 140);
      ctx.textAlign = 'left';
    }
  }

  function drawLineWithArrows(ctx, x1, y, x2, y2, dir) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y2); ctx.stroke();
    const sz = 24;
    function arrow(x, y, leftSide, dirIn) {
      const ang = leftSide ? Math.PI / 4 : 3 * Math.PI / 4;
      const sign = dirIn ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(x + sign * sz * Math.cos(ang), y - sz * Math.sin(ang));
      ctx.lineTo(x, y);
      ctx.lineTo(x + sign * sz * Math.cos(ang), y + sz * Math.sin(ang));
      ctx.stroke();
    }
    arrow(x1, y, true, dir === 'in');
    arrow(x2, y2, false, dir === 'in');
  }

  function drawPonzo(ctx, W, H) {
    const cx = W / 2, cy = H / 2;
    // Two "track" lines that run together towards the top, like rails going
    // into the distance.
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 250, cy + 200); ctx.lineTo(cx - 40, cy - 200);
    ctx.moveTo(cx + 250, cy + 200); ctx.lineTo(cx + 40, cy - 200);
    ctx.stroke();

    // Two same-length horizontal bars — the top bar, near the narrow end, looks longer.
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    const barLen = 200;
    ctx.beginPath();
    ctx.moveTo(cx - barLen / 2, cy - 100); ctx.lineTo(cx + barLen / 2, cy - 100);
    ctx.moveTo(cx - barLen / 2, cy + 100); ctx.lineTo(cx + barLen / 2, cy + 100);
    ctx.stroke();

    if (params.overlay) {
      ctx.strokeStyle = 'rgba(251,191,36,0.5)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx - barLen / 2, cy - 200); ctx.lineTo(cx - barLen / 2, cy + 200);
      ctx.moveTo(cx + barLen / 2, cy - 200); ctx.lineTo(cx + barLen / 2, cy + 200);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function drawCafe(ctx, W, H) {
    const tile = 36;
    const startX = (W - 14 * tile) / 2;
    const startY = 80;
    for (let row = 0; row < 8; row++) {
      const offset = (row % 2 === 0 ? 0 : tile / 2);
      for (let col = 0; col < 14; col++) {
        const x = startX + col * tile + offset;
        const y = startY + row * tile;
        ctx.fillStyle = (col % 2 === 0) ? '#0b1220' : '#fff';
        ctx.fillRect(x, y, tile, tile);
      }
      // Mortar line
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, startY + (row + 1) * tile);
      ctx.lineTo(startX + 14 * tile, startY + (row + 1) * tile);
      ctx.stroke();
    }
    if (params.overlay) {
      ctx.strokeStyle = 'rgba(251,191,36,0.7)';
      ctx.lineWidth = 2;
      for (let row = 0; row <= 8; row++) {
        ctx.beginPath();
        ctx.moveTo(startX, startY + row * tile); ctx.lineTo(startX + 14 * tile, startY + row * tile);
        ctx.stroke();
      }
    }
  }

  function drawEbb(ctx, W, H) {
    const cx1 = W * 0.30, cx2 = W * 0.70, cy = H / 2;
    // Left center small surrounded by big circles
    ctx.fillStyle = '#94a3b8';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx1 + Math.cos(a) * 104, cy + Math.sin(a) * 104, 44, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(cx1, cy, 28, 0, Math.PI * 2); ctx.fill();
    // Right: same center surrounded by small circles
    ctx.fillStyle = '#94a3b8';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx2 + Math.cos(a) * 60, cy + Math.sin(a) * 60, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(cx2, cy, 28, 0, Math.PI * 2); ctx.fill();

    if (params.overlay) {
      ctx.strokeStyle = '#10b981';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx1, cy, 28, 0, Math.PI * 2);
      ctx.moveTo(cx2 + 28, cy);
      ctx.arc(cx2, cy, 28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function drawHering(ctx, W, H) {
    const cx = W / 2, cy = H / 2;
    // Radial fan
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1;
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * 600, cy + Math.sin(a) * 600);
      ctx.stroke();
    }
    // Two parallel horizontal lines
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(80, cy - 80); ctx.lineTo(W - 80, cy - 80);
    ctx.moveTo(80, cy + 80); ctx.lineTo(W - 80, cy + 80);
    ctx.stroke();
    // Rulers just outside the lines: the gap stays the same from end to end
    if (params.overlay) {
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(80, cy - 90); ctx.lineTo(W - 80, cy - 90);
      ctx.moveTo(80, cy + 90); ctx.lineTo(W - 80, cy + 90);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function drawChecker(ctx, W, H) {
    const tile = 44;
    const start = W / 2 - 5 * tile, top = H - 8 * tile - 14;
    const inShadow = (c) => c >= 4 && c <= 6;
    // Checkerboard, with the shadow of the cylinder over columns 4-6
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 10; c++) {
        const dark = (r + c) % 2 === 0;
        ctx.fillStyle = rgb(inShadow(c) ? (dark ? DEEP : DARK) : (dark ? DARK : LIGHT));
        ctx.fillRect(start + c * tile, top + r * tile, tile, tile);
      }
    }
    // Soft edges, just outside the shadow, so that it reads as a shadow
    const soft = tile / 2;
    for (const [edge, dir] of [[start + 4 * tile, -1], [start + 7 * tile, 1]]) {
      const g = ctx.createLinearGradient(edge, 0, edge + dir * soft, 0);
      g.addColorStop(0, `rgba(0,0,0,${1 - SHADE})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(Math.min(edge, edge + dir * soft), top, soft, 8 * tile);
    }
    // Cylinder that casts the shadow
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(start + 5.5 * tile - 30, top - 48, 60, 48);
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath(); ctx.ellipse(start + 5.5 * tile, top - 48, 30, 8, 0, 0, Math.PI * 2); ctx.fill();

    // "A" is a dark tile in the light, "B" a light tile in the shadow.
    const row = 4, colA = 2, colB = 5;
    const y = top + row * tile + tile / 2;
    const Ax = start + (colA + 0.5) * tile, Bx = start + (colB + 0.5) * tile;

    if (params.overlay) {
      // Join A and B with a strip of their own grey: no edge shows at either end.
      ctx.fillStyle = rgb(DARK);
      ctx.fillRect(Ax, y - 11, Bx - Ax, 22);
      const fs = readable(14), proof = 'same gray from A to B', mid = (Ax + Bx) / 2;
      ctx.font = `bold ${fs}px ui-monospace, Menlo, Consolas, monospace`;
      const pw = ctx.measureText(proof).width + 16;
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(mid - pw / 2, y + tile, pw, fs * 1.8);
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.fillText(proof, mid, y + tile + fs * 1.25);
    }
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${readable(18)}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('A', Ax, y + 6);
    ctx.fillText('B', Bx, y + 6);
    ctx.textAlign = 'left';
  }

  // controls
  const sel = select({
    label: 'Illusion',
    options: Object.entries(ILLUSIONS).map(([k, v]) => ({ value: k, label: v.name })),
    value: params.which,
    onChange: (v) => { params.which = v; },
  });
  const overlayT = toggle({ label: 'Show ruler / proof overlay', value: params.overlay, onChange: (v) => { params.overlay = v; } });
  ctrlPanel.append(sel.el, overlayT.el);

  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
