import { createCanvas } from '../../../lib/canvas.js';
import { slider, select } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';

import { num, tr } from '../../../i18n/index.js';

// Demand:  P = a - b*Q     (downward sloping)
// Supply:  P = c + d*Q     (upward sloping)
// Shifts adjust intercepts a and c.

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });

  const state = {
    a: 100, b: 1.0,    // demand
    c: 10,  d: 0.8,    // supply
    control: 'none',   // 'none' | 'ceiling' | 'floor'
    controlPrice: 50,
  };

  const L = (en, id) => ({ en, id });
  const options = {
    none: L('None', 'Tanpa batas'),
    ceiling: L('Price ceiling', 'Harga maksimum'),
    floor: L('Price floor', 'Harga minimum'),
  };
  const noTrade = L('No trade', 'Tidak ada transaksi');
  const P_MAX = 160;
  let Q_MAX = 100;

  function equilibrium() {
    // a - b*Q = c + d*Q  →  Q = (a - c) / (b + d)
    const {a, b, c, d, control, controlPrice: pc} = state;
    const Q = Math.max(0, (a - c) / (b + d));
    const P = Q > 0 ? a - b * Q : null;
    const demand = Math.max(0, (a - pc) / b);
    const supply = Math.max(0, (pc - c) / d);
    const ceiling = control === 'ceiling' && demand - supply > 1e-9;
    const floor = control === 'floor' && supply - demand > 1e-9;
    const binding = ceiling || floor;
    const gap = binding ? Math.abs(demand - supply) : 0;
    const traded = binding ? Math.min(demand, supply) : Q;
    const status = ceiling ? L('Shortage', 'Kekurangan') : floor ? L('Surplus', 'Kelebihan')
      : Q === 0 ? noTrade : control === 'none' ? L('Equilibrium','Keseimbangan') : L('Nonbinding','Tidak mengikat');
    return { Q, P, gap, traded, status: tr(status), demand, supply };
  }

  function w2sX(q, W) { return 60 + (q / Q_MAX) * (W - 80); }
  function w2sY(p, H) { return H - 50 - (p / P_MAX) * (H - 84); }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    const eq = equilibrium();
    Q_MAX = Math.ceil(Math.max(100, 1.1 * eq.Q, eq.gap ? Math.max(eq.demand, eq.supply) : 0) / 20) * 20;
    // grid
    ctx.strokeStyle = 'rgba(120,130,150,0.25)';
    ctx.lineWidth = 1;
    for (let q = 0; q <= Q_MAX; q += 20) {
      ctx.beginPath();
      ctx.moveTo(w2sX(q, W), w2sY(0, H));
      ctx.lineTo(w2sX(q, W), w2sY(P_MAX, H));
      ctx.stroke();
    }
    for (let p = 0; p <= P_MAX; p += 20) {
      ctx.beginPath();
      ctx.moveTo(w2sX(0, W), w2sY(p, H));
      ctx.lineTo(w2sX(Q_MAX, W), w2sY(p, H));
      ctx.stroke();
    }

    // axes
    ctx.strokeStyle = 'rgba(120,130,150,0.9)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w2sX(0, W), w2sY(0, H));
    ctx.lineTo(w2sX(Q_MAX, W), w2sY(0, H));
    ctx.moveTo(w2sX(0, W), w2sY(0, H));
    ctx.lineTo(w2sX(0, W), w2sY(P_MAX, H));
    ctx.stroke();
    ctx.fillStyle = 'rgba(120,130,150,0.9)';
    ctx.font = '12px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(tr(L('Q (quantity)', 'Q (jumlah)')), W - 100, w2sY(0, H) + 32);
    ctx.fillText(tr(L('P (price)', 'P (harga)')), 10, w2sY(P_MAX, H) - 15);
    for (let i=0; i<=4; i++) {
      ctx.fillText(String(i*Q_MAX/4), w2sX(i*Q_MAX/4,W)-6, w2sY(0,H)+15);
      ctx.fillText(String(i*P_MAX/4), 30, w2sY(i*P_MAX/4,H)+4);
    }

    // demand line: from (Q=0, P=a) to (Q=a/b, P=0)
    const demandQAtZero = state.a / state.b;
    drawLine(ctx, 0, state.a, Math.min(Q_MAX, demandQAtZero), Math.max(0, state.a - state.b * Q_MAX), '#f97316', W, H, 'D');

    // supply line: from (Q=0, P=c) to (Q=Q_MAX, P=c + d*Q_MAX)
    const end = Math.min(Q_MAX, (P_MAX - state.c) / state.d);
    drawLine(ctx, 0, state.c, end, state.c + state.d * end, '#3b82f6', W, H, 'S');

    // Unregulated reference point
    if (eq.Q > 0 && eq.P > 0) {
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(w2sX(eq.Q, W), w2sY(eq.P, H), 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(16,185,129,0.4)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(w2sX(eq.Q, W), w2sY(0, H));
      ctx.lineTo(w2sX(eq.Q, W), w2sY(eq.P, H));
      ctx.lineTo(w2sX(0, W), w2sY(eq.P, H));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // price control line + labels
    if (state.control !== 'none') {
      const pc = state.controlPrice;
      ctx.strokeStyle = state.control === 'ceiling' ? '#ef4444' : '#8b5cf6';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(w2sX(0, W), w2sY(pc, H));
      ctx.lineTo(w2sX(Q_MAX, W), w2sY(pc, H));
      ctx.stroke();
      ctx.setLineDash([]);

      const { demand: qd, supply: qs } = eq;
      if (eq.gap) {
        ctx.fillStyle = state.control === 'ceiling' ? 'rgba(239,68,68,0.18)' : 'rgba(139,92,246,0.18)';
        const x1 = w2sX(Math.min(qd, qs), W);
        const x2 = w2sX(Math.max(qd, qs), W);
        const y1 = w2sY(pc, H);
        ctx.fillRect(x1, y1 - 12, x2 - x1, 24);

      }
    }

    const lines = [
      tr(L('D = demand · S = supply', 'D = permintaan · S = penawaran')),
      eq.P == null ? tr(noTrade) + ' · Q* = 0' : tr(L('Free market', 'Pasar bebas')) + ' · P* = ' + num(eq.P,2) + ' · Q* = ' + num(eq.Q,2),
      eq.status + (eq.gap ? ' ' + num(eq.gap,2) : '') + ' · ' + tr(L('Traded','Terjual')) + ' = ' + num(eq.traded,2),
    ];
    cv.canvas.setAttribute('aria-label', lines.join('. '));
    cv.readout(0,0,W,76);
    ctx.fillStyle = '#fff';
    ctx.font = '14px system-ui';
    lines.forEach((line,i) => ctx.fillText(line, 5, 16 + i*22));
  }

  function drawLine(ctx, q1, p1, q2, p2, color, W, H, label) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w2sX(q1, W), w2sY(p1, H));
    ctx.lineTo(w2sX(q2, W), w2sY(p2, H));
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = 'bold 14px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(label, w2sX(q2, W) + 4, w2sY(p2, H) + 4);
  }

  // controls
  const aS = slider({
    label: L('Demand intercept (a)', 'Intersep permintaan (a)'), min: 30, max: 150, step: 1, value: state.a,
    onInput: (v) => { state.a = v; },
  });
  const bS = slider({
    key: 'Demand slope (b)', label: L('Demand slope magnitude (b)', 'Besar kemiringan permintaan (b)'), min: 0.3, max: 2, step: 0.05, value: state.b, format: (v) => v.toFixed(2),
    onInput: (v) => { state.b = v; },
  });
  const cS = slider({
    label: L('Supply intercept (c)', 'Intersep penawaran (c)'), min: 0, max: 60, step: 1, value: state.c,
    onInput: (v) => { state.c = v; },
  });
  const dS = slider({
    label: L('Supply slope (d)', 'Kemiringan penawaran (d)'), min: 0.2, max: 2, step: 0.05, value: state.d, format: (v) => v.toFixed(2),
    onInput: (v) => { state.d = v; },
  });
  const ctrlSel = select({
    label: L('Price control', 'Pengaturan harga'),
    options: Object.entries(options).map(([value,label]) => ({value,label})),
    value: state.control,
    onChange: (v) => { state.control = v; },
  });
  const pcS = slider({
    label: L('Control price','Batas harga'), min: 0, max: 110, step: 1, value: state.controlPrice,
    onInput: (v) => { state.controlPrice = v; },
  });

  ctrlPanel.append(aS.el, bS.el, cS.el, dS.el, ctrlSel.el, pcS.el);

  // Lab — find equilibrium price/quantity and effect of ceiling/floor.
  const lab = labPanel({
    title: L('Supply and demand', 'Penawaran dan permintaan'),
    filename: 'supply-demand-observations.csv',
    columns: [
      ...['a','b','c','d'].map(key => ({key, label: key})),
      { key: 'Pe', label: 'P*', format: v => v.toFixed(2) },
      { key: 'Qe', label: 'Q*', format: v => v.toFixed(2) },
      { key: 'control', label: L('Control','Aturan') },
      { key: 'controlP', label: L('Limit','Batas') },
      { key: 'status', label: L('Outcome','Hasil') },
      { key: 'gap', label: L('Gap','Selisih'), format: v => v.toFixed(2) },
      { key: 'traded', label: L('Traded','Terjual'), format: v => v.toFixed(2) },
    ],
    procedure: [
      L('Remove price controls. Set a = 100, b = 1 and d = 0.8.', 'Pilih Tanpa batas. Atur a = 100, b = 1 dan d = 0,8.'),
      L('Record at c = 10, 20 and 30. Compare P* and Q* for the free market.', 'Catat saat c = 10, 20 dan 30. Bandingkan P* dan Q* di pasar bebas.'),
      L('Return c to 10. Record a ceiling of 30, then a floor of 70. Compare units traded with Q*.', 'Kembalikan c ke 10. Catat dengan harga maksimum 30, lalu harga minimum 70. Bandingkan jumlah terjual dengan Q*.'),
    ],
    predict: L('If only supply cost c rises, what happens to the free market price and quantity?', 'Jika hanya biaya penawaran c yang naik, apa yang terjadi pada harga dan jumlah di pasar bebas?'),
    conclude: L('Use two rows to explain the effect of a cost increase. How did each price limit affect trade?', 'Gunakan dua baris untuk menjelaskan pengaruh kenaikan biaya. Bagaimana tiap batas harga memengaruhi transaksi?'),
    source: () => {
      const e = equilibrium();
      return {
        a: state.a, b: state.b, c: state.c, d: state.d,
        Pe: e.P, Qe: e.Q,
        control: tr(options[state.control]),
        controlP: state.control === 'none' ? null : state.controlPrice,
        traded: e.traded, status: e.status, gap: e.gap,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  let raf = 0;
  const tick = () => { draw(); raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    cv.destroy();
  };
}
