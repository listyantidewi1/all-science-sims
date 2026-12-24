import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row, toggle } from '../../../lib/controls.js';

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 1 });

  const params = {
    mass: 80,           // mass param (sets bend strength + horizon size)
    showStarfield: true,
  };
  let star = { x: 0.62, y: 0.4 }; // beside the hole: two images; the button puts it behind the hole
  let drag = false;

  function bh() { return { cx: cv.width / 2, cy: cv.height / 2 }; }
  // Horizon radius r_s = 2GM/c² scales with M; the Einstein radius θE scales with √M.
  // Both are normalised so that the default mass (80) gives R_horizon = 40, R_Einstein = 120.
  const horizonUnits = () => params.mass * 0.5, einsteinUnits = () => 1.5 * Math.sqrt(80 * params.mass);
  const scale = () => cv.width / 600; // the same picture on every screen
  const horizonR = () => horizonUnits() * scale();
  const einsteinR = () => einsteinUnits() * scale();

  // Thin-lens model. For a point at angle β from the line of sight the image angles θ satisfy
  //   θ - α(θ) = β, with α(θ) = θ_E² / θ,
  // which has two solutions θ± = (β ± √(β² + 4θ_E²)) / 2: one on the side of the star, one on the other side.
  const STAR = 7; // radius of the star's disc
  /** The images of the star's disc: its edge, point by point through the lens. */
  function imagePath(ctx, b, dx, dy) {
    const R = STAR * scale(), E = einsteinR();
    ctx.beginPath();
    for (const sign of [1, -1]) {
      for (let k = 0; k <= 180; k++) {
        const a = (k / 180) * Math.PI * 2, x = dx + R * Math.cos(a), y = dy + R * Math.sin(a);
        const beta = Math.hypot(x, y) || 1e-6, theta = (beta + sign * Math.sqrt(beta * beta + 4 * E * E)) / 2;
        const px = b.cx + (x / beta) * theta, py = b.cy + (y / beta) * theta;
        if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.closePath();
    }
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, W, H);

    // starfield, deflected by simple inverse-r kernel for visual
    if (params.showStarfield) {
      const b = bh();
      for (let i = 0; i < 80; i++) {
        let sx = (i * 137) % W;
        let sy = (i * 91) % H;
        // deflect
        const dx = sx - b.cx, dy = sy - b.cy;
        const r = Math.hypot(dx, dy) + 1;
        const def = (params.mass * 8 * scale() ** 2) / r;
        const nx = dx / r, ny = dy / r;
        sx += nx * def;
        sy += ny * def;
        if (r < horizonR()) continue;
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.fillRect(sx, sy, 1, 1);
      }
    }

    const b = bh();

    // accretion disk hint
    const disk = ctx.createRadialGradient(b.cx, b.cy, horizonR(), b.cx, b.cy, horizonR() * 4);
    disk.addColorStop(0, 'rgba(251,146,60,0.6)');
    disk.addColorStop(0.4, 'rgba(251,191,36,0.2)');
    disk.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = disk;
    ctx.beginPath();
    ctx.arc(b.cx, b.cy, horizonR() * 4, 0, Math.PI * 2);
    ctx.fill();

    // Source star (the actual star, drawn slightly translucent)
    const sx = star.x * cv.width, sy = star.y * cv.height;
    const dx = sx - b.cx, dy = sy - b.cy;
    ctx.fillStyle = 'rgba(168, 162, 158, 0.4)';
    ctx.beginPath();
    ctx.arc(sx, sy, STAR * scale(), 0, Math.PI * 2);
    ctx.fill();

    // Lensed images. When the star is right behind the hole its two images join into the Einstein ring:
    // the first solution gives the outer edge of the ring and the second its inner edge ('evenodd').
    imagePath(ctx, b, dx, dy);
    ctx.fillStyle = '#fbbf24';
    ctx.fill('evenodd');
    ctx.strokeStyle = '#fff7c2';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    // Black hole event horizon (drawn last on top)
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(b.cx, b.cy, horizonR(), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(251,191,36,0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Info
    cv.readout(8, 8, 280, 44);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(`Mass param: ${params.mass}`, 16, 26);
    ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(`R_horizon=${horizonUnits().toFixed(0)}    R_Einstein=${einsteinUnits().toFixed(0)}`, 16, 44);

    ctx.fillStyle = 'rgba(120,130,150,0.7)';
    ctx.font = '11px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText('Drag the dim star — the yellow shapes are its lensed images', 12, H - 12);
  }

  // drag star
  function localPos(e) {
    const rect = cv.canvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * cv.width / rect.width, y: (e.clientY - rect.top) * cv.height / rect.height };
  }
  cv.canvas.style.cursor = 'grab';
  cv.canvas.style.touchAction = 'none'; // let touch drags reach the canvas instead of scrolling
  cv.canvas.addEventListener('pointerdown', (e) => {
    drag = true;
    const p = localPos(e);
    star.x = p.x / cv.width; star.y = p.y / cv.height;
    cv.canvas.style.cursor = 'grabbing';
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = localPos(e);
    star.x = p.x / cv.width; star.y = p.y / cv.height;
  });
  window.addEventListener('pointerup', () => { drag = false; cv.canvas.style.cursor = 'grab'; });

  // controls
  const mS = slider({ label: 'Black hole mass', min: 20, max: 200, step: 1, value: params.mass,
    onInput: (v) => { params.mass = v; } });
  const sfT = toggle({ label: 'Show distorted starfield', value: params.showStarfield, onChange: (v) => { params.showStarfield = v; } });
  const ringB = button({ label: 'Set up Einstein ring', primary: true, onClick: () => { star.x = 0.5; star.y = 0.5; } });

  ctrlPanel.append(mS.el, sfT.el, row(ringB));

  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
