// Small drawings of the organisms, `s` is half their size.
export function drawOrganism(ctx, id, cx, cy, s, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const P = Math.PI;
  switch (id) {
    case 'frog':
      ctx.fillStyle = '#4ade80';
      ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 0.8, s * 0.55, 0, 0, 2 * P); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-s * 0.4, -s * 0.4, s * 0.25, s * 0.25, 0, 0, 2 * P); ctx.ellipse(s * 0.4, -s * 0.4, s * 0.25, s * 0.25, 0, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-s * 0.4, -s * 0.42, s * 0.13, 0, 2 * P); ctx.arc(s * 0.4, -s * 0.42, s * 0.13, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-s * 0.4, -s * 0.42, s * 0.06, 0, 2 * P); ctx.arc(s * 0.4, -s * 0.42, s * 0.06, 0, 2 * P); ctx.fill();
      ctx.strokeStyle = '#22c55e'; ctx.lineWidth = s * 0.16;
      ctx.beginPath(); ctx.moveTo(-s * 0.6, s * 0.4); ctx.lineTo(-s * 0.95, s * 0.7); ctx.moveTo(s * 0.6, s * 0.4); ctx.lineTo(s * 0.95, s * 0.7);
      ctx.moveTo(-s * 0.3, s * 0.6); ctx.lineTo(-s * 0.5, s * 0.85); ctx.moveTo(s * 0.3, s * 0.6); ctx.lineTo(s * 0.5, s * 0.85); ctx.stroke();
      break;
    case 'snake':
      ctx.strokeStyle = '#a3e635'; ctx.lineWidth = s * 0.28;
      ctx.beginPath(); ctx.moveTo(-s * 0.9, s * 0.5);
      ctx.bezierCurveTo(-s * 0.9, -s * 0.5, -s * 0.1, -s * 0.5, 0, 0.1 * s);
      ctx.bezierCurveTo(s * 0.1, s * 0.7, s * 0.8, s * 0.7, s * 0.8, -s * 0.1); ctx.stroke();
      ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.ellipse(s * 0.8, -s * 0.3, s * 0.26, s * 0.2, 0, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(s * 0.88, -s * 0.36, s * 0.05, 0, 2 * P); ctx.fill();
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = s * 0.06; ctx.beginPath(); ctx.moveTo(s * 1.05, -s * 0.3); ctx.lineTo(s * 1.25, -s * 0.3); ctx.stroke();
      break;
    case 'sparrow':
      ctx.fillStyle = '#a16207';
      ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 0.7, s * 0.45, -0.3, 0, 2 * P); ctx.fill();
      ctx.beginPath(); ctx.arc(s * 0.55, -s * 0.3, s * 0.3, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#d6d3d1'; ctx.beginPath(); ctx.ellipse(-s * 0.05, s * 0.25, s * 0.45, s * 0.25, -0.3, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.moveTo(-s * 0.55, s * 0.05); ctx.lineTo(-s * 1.05, -s * 0.15); ctx.lineTo(-s * 1.0, s * 0.3); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.05, s * 0.45, s * 0.18, -0.5, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.moveTo(s * 0.82, -s * 0.3); ctx.lineTo(s * 1.1, -s * 0.22); ctx.lineTo(s * 0.82, -s * 0.15); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(s * 0.62, -s * 0.38, s * 0.06, 0, 2 * P); ctx.fill();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = s * 0.07; ctx.beginPath(); ctx.moveTo(-s * 0.1, s * 0.58); ctx.lineTo(-s * 0.15, s * 0.9); ctx.moveTo(s * 0.2, s * 0.58); ctx.lineTo(s * 0.2, s * 0.9); ctx.stroke();
      break;
    case 'cat':
      ctx.fillStyle = '#9ca3af';
      ctx.beginPath(); ctx.ellipse(s * 0.1, s * 0.4, s * 0.75, s * 0.42, 0, 0, 2 * P); ctx.fill();
      ctx.beginPath(); ctx.arc(-s * 0.45, -s * 0.2, s * 0.42, 0, 2 * P); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * 0.8, -s * 0.4); ctx.lineTo(-s * 0.75, -s * 0.85); ctx.lineTo(-s * 0.5, -s * 0.55); ctx.closePath();
      ctx.moveTo(-s * 0.1, -s * 0.4); ctx.lineTo(-s * 0.15, -s * 0.85); ctx.lineTo(-s * 0.4, -s * 0.55); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#9ca3af'; ctx.lineWidth = s * 0.14;
      ctx.beginPath(); ctx.moveTo(s * 0.8, s * 0.3); ctx.quadraticCurveTo(s * 1.2, s * 0.1, s * 1.1, -s * 0.4); ctx.stroke();
      ctx.lineWidth = s * 0.12; ctx.beginPath(); ctx.moveTo(-s * 0.2, s * 0.7); ctx.lineTo(-s * 0.2, s * 0.95); ctx.moveTo(s * 0.5, s * 0.7); ctx.lineTo(s * 0.5, s * 0.95); ctx.stroke();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(-s * 0.6, -s * 0.25, s * 0.07, 0, 2 * P); ctx.arc(-s * 0.3, -s * 0.25, s * 0.07, 0, 2 * P); ctx.fill();
      ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = s * 0.03;
      ctx.beginPath(); ctx.moveTo(-s * 0.9, -s * 0.05); ctx.lineTo(-s * 1.2, -s * 0.1); ctx.moveTo(-s * 0.9, s * 0.05); ctx.lineTo(-s * 1.2, s * 0.1); ctx.stroke();
      break;
    case 'shark':
      ctx.fillStyle = '#64748b';
      ctx.beginPath(); ctx.ellipse(0, 0.1 * s, s * 0.95, s * 0.35, 0, 0, 2 * P); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * 0.2, -s * 0.2); ctx.lineTo(s * 0.05, -s * 0.8); ctx.lineTo(s * 0.3, -s * 0.2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * 0.85, 0.1 * s); ctx.lineTo(-s * 1.25, -s * 0.4); ctx.lineTo(-s * 1.15, 0.1 * s); ctx.lineTo(-s * 1.25, s * 0.55); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * 0.05, s * 0.35); ctx.lineTo(-s * 0.3, s * 0.75); ctx.lineTo(s * 0.2, s * 0.4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.ellipse(s * 0.1, s * 0.25, s * 0.7, s * 0.18, 0, 0, P); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(s * 0.65, -s * 0.02, s * 0.06, 0, 2 * P); ctx.fill();
      ctx.strokeStyle = '#334155'; ctx.lineWidth = s * 0.04;
      ctx.beginPath(); for (let i = 0; i < 4; i++) { ctx.moveTo(s * (0.35 + i * 0.08), -s * 0.1); ctx.lineTo(s * (0.33 + i * 0.08), s * 0.15); } ctx.stroke();
      break;
    case 'dolphin':
      ctx.fillStyle = '#60a5fa';
      ctx.beginPath(); ctx.moveTo(-s * 1.0, -s * 0.1);
      ctx.bezierCurveTo(-s * 0.6, -s * 0.7, s * 0.5, -s * 0.7, s * 1.05, -s * 0.05);
      ctx.bezierCurveTo(s * 0.6, s * 0.45, -s * 0.5, s * 0.5, -s * 1.0, 0.1 * s); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * 0.15, -s * 0.45); ctx.lineTo(0, -s * 0.9); ctx.lineTo(s * 0.25, -s * 0.45); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * 0.95, 0); ctx.lineTo(-s * 1.3, -s * 0.4); ctx.lineTo(-s * 1.1, 0); ctx.lineTo(-s * 1.3, s * 0.4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#dbeafe'; ctx.beginPath(); ctx.ellipse(0, s * 0.2, s * 0.7, s * 0.15, 0, 0, P); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(s * 0.6, -s * 0.15, s * 0.06, 0, 2 * P); ctx.fill();
      break;
    case 'butterfly':
      ctx.fillStyle = '#fb923c';
      ctx.beginPath(); ctx.ellipse(-s * 0.5, -s * 0.3, s * 0.5, s * 0.42, 0.3, 0, 2 * P); ctx.ellipse(s * 0.5, -s * 0.3, s * 0.5, s * 0.42, -0.3, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.ellipse(-s * 0.4, s * 0.4, s * 0.38, s * 0.35, -0.3, 0, 2 * P); ctx.ellipse(s * 0.4, s * 0.4, s * 0.38, s * 0.35, 0.3, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#1f2937'; ctx.beginPath(); ctx.arc(-s * 0.55, -s * 0.3, s * 0.12, 0, 2 * P); ctx.arc(s * 0.55, -s * 0.3, s * 0.12, 0, 2 * P); ctx.fill();
      ctx.strokeStyle = '#1f2937'; ctx.lineWidth = s * 0.14; ctx.beginPath(); ctx.moveTo(0, -s * 0.6); ctx.lineTo(0, s * 0.7); ctx.stroke();
      ctx.lineWidth = s * 0.04; ctx.beginPath(); ctx.moveTo(0, -s * 0.6); ctx.lineTo(-s * 0.3, -s * 1.0); ctx.moveTo(0, -s * 0.6); ctx.lineTo(s * 0.3, -s * 1.0); ctx.stroke();
      ctx.lineWidth = s * 0.05;
      ctx.beginPath(); for (let i = -1; i <= 1; i++) { ctx.moveTo(-s * 0.05, s * i * 0.25); ctx.lineTo(-s * 0.35, s * (i * 0.25 + 0.3)); ctx.moveTo(s * 0.05, s * i * 0.25); ctx.lineTo(s * 0.35, s * (i * 0.25 + 0.3)); } ctx.stroke();
      break;
    case 'spider':
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = s * 0.09;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = -0.9 + i * 0.6, L = s * 0.95;
        ctx.moveTo(-s * 0.2, 0); ctx.lineTo(-s * 0.2 - L * Math.cos(a) * 0.6, L * Math.sin(a) * 0.6 - s * 0.15); ctx.lineTo(-s * 0.2 - L * Math.cos(a), L * Math.sin(a) + s * 0.5);
        ctx.moveTo(s * 0.2, 0); ctx.lineTo(s * 0.2 + L * Math.cos(a) * 0.6, L * Math.sin(a) * 0.6 - s * 0.15); ctx.lineTo(s * 0.2 + L * Math.cos(a), L * Math.sin(a) + s * 0.5);
      }
      ctx.stroke();
      ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.ellipse(0, s * 0.2, s * 0.45, s * 0.5, 0, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#7c8aa0'; ctx.beginPath(); ctx.arc(0, -s * 0.45, s * 0.28, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#f87171'; ctx.beginPath(); ctx.arc(-s * 0.1, -s * 0.52, s * 0.05, 0, 2 * P); ctx.arc(s * 0.1, -s * 0.52, s * 0.05, 0, 2 * P); ctx.fill();
      break;
    case 'earthworm':
      ctx.strokeStyle = '#f9a8d4'; ctx.lineWidth = s * 0.3;
      ctx.beginPath(); ctx.moveTo(-s * 1.0, s * 0.3); ctx.bezierCurveTo(-s * 0.6, -s * 0.6, s * 0.0, s * 0.9, s * 0.5, 0); ctx.bezierCurveTo(s * 0.7, -s * 0.4, s * 1.0, -s * 0.2, s * 1.05, -s * 0.5); ctx.stroke();
      ctx.strokeStyle = '#be185d'; ctx.lineWidth = s * 0.03;
      ctx.beginPath();
      for (let i = 0; i < 9; i++) { const x = -s * 0.85 + i * s * 0.17, y = s * 0.3 - Math.sin((i / 9) * P) * s * 0.3; ctx.moveTo(x, y - s * 0.15); ctx.lineTo(x, y + s * 0.15); }
      ctx.stroke();
      ctx.fillStyle = '#db2777'; ctx.beginPath(); ctx.ellipse(-s * 0.1, s * 0.05, s * 0.18, s * 0.16, 0, 0, 2 * P); ctx.fill();
      break;
    case 'mushroom':
      ctx.fillStyle = '#f5f5f4'; ctx.beginPath(); ctx.roundRect(-s * 0.25, -s * 0.1, s * 0.5, s * 1.0, s * 0.15); ctx.fill();
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.ellipse(0, -s * 0.2, s * 0.95, s * 0.6, 0, P, 2 * P); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-s * 0.4, -s * 0.5, s * 0.1, 0, 2 * P); ctx.arc(s * 0.25, -s * 0.6, s * 0.12, 0, 2 * P); ctx.arc(s * 0.6, -s * 0.3, s * 0.08, 0, 2 * P); ctx.fill();
      break;
    case 'fern':
      ctx.strokeStyle = '#16a34a'; ctx.lineWidth = s * 0.08;
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath(); ctx.moveTo(0, s * 0.95); ctx.quadraticCurveTo(k * s * 0.5, 0, k * s * 0.8, -s * 0.8); ctx.stroke();
        for (let i = 1; i <= 6; i++) {
          const t = i / 7, x = (2 * (1 - t) * t * k * s * 0.5 + t * t * k * s * 0.8), y = (1 - t) * (1 - t) * s * 0.95 + t * t * -s * 0.8;
          const len = s * 0.3 * (1 - t * 0.6);
          ctx.beginPath(); ctx.moveTo(x - len, y + len * 0.2); ctx.lineTo(x, y); ctx.lineTo(x + len, y + len * 0.2); ctx.stroke();
        }
      }
      break;
    case 'mango':
      ctx.fillStyle = '#92400e'; ctx.fillRect(-s * 0.12, s * 0.1, s * 0.24, s * 0.85);
      ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(-s * 0.4, -s * 0.1, s * 0.5, 0, 2 * P); ctx.arc(s * 0.4, -s * 0.1, s * 0.5, 0, 2 * P); ctx.arc(0, -s * 0.5, s * 0.55, 0, 2 * P); ctx.fill();
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.ellipse(-s * 0.45, s * 0.1, s * 0.11, s * 0.15, 0, 0, 2 * P); ctx.ellipse(s * 0.4, -s * 0.05, s * 0.11, s * 0.15, 0, 0, 2 * P); ctx.ellipse(0, -s * 0.35, s * 0.11, s * 0.15, 0, 0, 2 * P); ctx.fill();
      break;
    case 'bat':
      ctx.fillStyle = '#6b5b73';
      for (const side of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(side * s * 0.12, -s * 0.15); ctx.lineTo(side * s * 0.6, -s * 0.7); ctx.lineTo(side * s * 1.25, -s * 0.1);
        ctx.quadraticCurveTo(side * s * 1.0, -s * 0.05, side * s * 0.95, s * 0.3); ctx.quadraticCurveTo(side * s * 0.7, s * 0.1, side * s * 0.55, s * 0.45); ctx.quadraticCurveTo(side * s * 0.35, s * 0.2, side * s * 0.1, s * 0.4); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#a07a52'; ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 0.22, s * 0.45, 0, 0, 2 * P); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -s * 0.4, s * 0.24, 0, 2 * P); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * 0.22, -s * 0.45); ctx.lineTo(-s * 0.2, -s * 0.9); ctx.lineTo(-s * 0.02, -s * 0.6); ctx.moveTo(s * 0.22, -s * 0.45); ctx.lineTo(s * 0.2, -s * 0.9); ctx.lineTo(s * 0.02, -s * 0.6); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-s * 0.09, -s * 0.42, s * 0.045, 0, 2 * P); ctx.arc(s * 0.09, -s * 0.42, s * 0.045, 0, 2 * P); ctx.fill();
      break;
    default: break;
  }
  ctx.restore();
}
