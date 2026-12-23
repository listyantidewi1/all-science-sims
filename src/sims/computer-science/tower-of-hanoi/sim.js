import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = { N: 4 };
  let pegs = [[], [], []];
  let moves = 0;
  let selected = -1;
  let plan = [];      // queued auto-moves
  let autoTimer = null;

  function reset() {
    pegs = [[], [], []];
    for (let i = params.N; i >= 1; i--) pegs[0].push(i);
    moves = 0;
    selected = -1;
    stopAuto();
  }
  let autoB = null;
  reset();

  function legalMove(from, to) {
    if (pegs[from].length === 0) return false;
    const top = pegs[from][pegs[from].length - 1];
    if (pegs[to].length > 0 && pegs[to][pegs[to].length - 1] < top) return false;
    return true;
  }
  function move(from, to) {
    if (!legalMove(from, to)) return false;
    pegs[to].push(pegs[from].pop());
    moves++;
    return true;
  }
  // Plan the moves that bring disks 1..n to peg `to`, wherever they stand now.
  // From the start this is the usual recursive plan of 2^n - 1 moves.
  function planSolve(n, to, at = pegs.reduce((where, disks, peg) => { disks.forEach((d) => { where[d] = peg; }); return where; }, [])) {
    if (n === 0) return;
    if (at[n] === to) { planSolve(n - 1, to, at); return; }
    const spare = 3 - at[n] - to;
    planSolve(n - 1, spare, at);
    plan.push([at[n], to]);
    at[n] = to;
    planSolve(n - 1, to, at);
  }
  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
    plan = [];
    // autoB is created further down; the first reset() runs before it exists.
    if (autoB) autoB.label = 'Auto-solve';
  }

  function pegX(i) { return cv.width * (0.25 + i * 0.25); }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // On a phone the pegs and disks shrink so that they stay below the header
    // and the widest disk (size 8) still fits between two pegs.
    const small = W < 640;
    const baseY = H - (small ? 32 : 80);
    const pegH = small ? baseY - 34 : 200;
    const diskH = small ? Math.min(22, (pegH - 12) / 8) : 22;
    const wide = Math.min(1, W * 0.24 / 190);
    // base + pegs
    ctx.fillStyle = '#475569';
    ctx.fillRect(small ? 12 : 60, baseY, W - (small ? 24 : 120), small ? 6 : 12);
    for (let i = 0; i < 3; i++) {
      const x = pegX(i);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(x - 4 * wide, baseY - pegH, 8 * wide, pegH);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px ui-monospace, Menlo, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(['A', 'B', 'C'][i], x, baseY + (small ? 23 : 32));
      if (i === selected) {
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, baseY + (small ? 18 : 30), small ? 11 : 18, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.textAlign = 'left';
    }

    // Disks
    for (let p = 0; p < 3; p++) {
      const stack = pegs[p];
      for (let s = 0; s < stack.length; s++) {
        const size = stack[s];
        const w = (30 + size * 20) * wide;
        const x = pegX(p);
        const y = baseY - (small ? 0 : 12) - (s + 1) * diskH;
        const hue = 200 + size * 30;
        ctx.fillStyle = `hsl(${hue}, 70%, 55%)`;
        ctx.fillRect(x - w / 2, y, w, diskH - 2);
        ctx.strokeStyle = '#0b1220';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - w / 2, y, w, diskH - 2);
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${Math.min(12, diskH - 2)}px ui-monospace, Menlo, Consolas, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(String(size), x, y + diskH / 2 + (small ? 2 : 3));
        ctx.textAlign = 'left';
      }
    }

    // Header
    const optimum = (1 << params.N) - 1;
    const won = pegs[2].length === params.N;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    if (!small) ctx.fillRect(8, 8, 320, 50);
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${small ? 12 : 13}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillText(`Moves: ${moves} / optimum 2^${params.N} − 1 = ${optimum}`, small ? 8 : 16, small ? 13 : 28);
    ctx.fillStyle = won ? '#10b981' : 'rgba(120,130,150,0.85)';
    ctx.font = `${small ? 11 : 12}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillText(won ? '✓ Solved!' : 'Click peg to pick up, then peg to drop on.', small ? 8 : 16, small ? 27 : 48);
  }

  cv.canvas.addEventListener('click', (e) => {
    const rect = cv.canvas.getBoundingClientRect();
    const sx = (e.clientX - rect.left) * cv.width / rect.width;
    let pegIdx = -1;
    // The nearest peg: on a phone they stand less than 80 px apart.
    for (let i = 0; i < 3; i++) {
      const d = Math.abs(sx - pegX(i));
      if (d < 80 && (pegIdx < 0 || d < Math.abs(sx - pegX(pegIdx)))) pegIdx = i;
    }
    if (pegIdx < 0) return;
    stopAuto();
    if (selected === -1) {
      if (pegs[pegIdx].length > 0) selected = pegIdx;
    } else if (selected === pegIdx) {
      selected = -1;
    } else {
      move(selected, pegIdx);
      selected = -1;
    }
  });

  // controls
  const NS = slider({ label: 'Number of disks', min: 2, max: 8, step: 1, value: params.N,
    onInput: (v) => { params.N = v; reset(); } });
  const resetB = button({ label: 'Reset', onClick: reset });
  autoB = button({ label: 'Auto-solve', primary: true, onClick: () => {
    if (autoTimer) { stopAuto(); return; }
    selected = -1;
    planSolve(params.N, 2);
    autoB.label = 'Stop';
    autoTimer = setInterval(() => {
      const m = plan.shift();
      if (!m) { stopAuto(); return; }
      move(m[0], m[1]);
    }, 380);
  } });

  ctrlPanel.append(NS.el, row(resetB, autoB));

  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); if (autoTimer) clearInterval(autoTimer); cv.destroy(); };
}
