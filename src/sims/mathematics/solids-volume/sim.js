import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, toggle, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { CUBE_FACE_INFO, CUBE_NETS, measure as measureRaw } from './model.js';

export { CUBE_NETS };
export function measure(solid, p) {
  return measureRaw(solid, p);
}

const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const EDGE = '#e2e8f0', HIDDEN = 'rgba(148,163,184,0.45)', FACE = 'rgba(56,189,248,0.16)', NET_FILL = 'rgba(56,189,248,0.18)', NET_EDGE = '#38bdf8';
const PAIR_FILLS = ['rgba(56,189,248,0.28)', 'rgba(52,211,153,0.28)', 'rgba(251,191,36,0.28)'];
const PAIR_STROKES = ['#38bdf8', '#34d399', '#fbbf24'];
const N_CIRC = 48;
const PI = Math.PI;

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 460 ? 0.86 : 16 / 9) });
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fontPx = (f) => clamp(Math.round(cv.width * f), 9, 19);
  const f2 = (v) => {
    if (!Number.isFinite(v)) return '0';
    if (Math.abs(v - Math.round(v)) < 1e-9) return num(Math.round(v), 0);
    const s = v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    return getLocale() === 'id' ? s.replace('.', ',') : s;
  };

  const state = {
    solid: 'cube',
    view: '3d',
    netPattern: 'cross',
    showDiag: true,
    yaw: -0.6,
    pitch: 0.42,
    p: { l: 6, w: 4, h: 8, r: 3, s: 5, b: 6, t: 4 },
  };
  const NAMES = {
    cube: ['Cube', 'Kubus'],
    box: ['Rectangular prism (box)', 'Balok (prisma persegi panjang)'],
    tprism: ['Triangular prism', 'Prisma segitiga'],
    cylinder: ['Cylinder', 'Tabung'],
    sphere: ['Sphere', 'Bola'],
    pyramid: ['Square pyramid', 'Limas persegi'],
    cone: ['Cone', 'Kerucut'],
  };
  const DIMS = {
    cube: ['s'],
    box: ['l', 'w', 'h'],
    tprism: ['b', 't', 'l'],
    cylinder: ['r', 'h'],
    sphere: ['r'],
    pyramid: ['s', 'h'],
    cone: ['r', 'h'],
  };

  // ---- 3-D geometry ----------------------------------------------------
  function rot(v) {
    const [cy, sy] = [Math.cos(state.yaw), Math.sin(state.yaw)];
    const [cp, sp] = [Math.cos(state.pitch), Math.sin(state.pitch)];
    const x1 = v[0] * cy + v[2] * sy, z1 = -v[0] * sy + v[2] * cy, y1 = v[1];
    return [x1, y1 * cp - z1 * sp, y1 * sp + z1 * cp];
  }
  function circle(y, r) {
    const out = [];
    for (let i = 0; i < N_CIRC; i++) {
      const a = (i / N_CIRC) * 2 * PI;
      out.push([r * Math.cos(a), y, r * Math.sin(a)]);
    }
    return out;
  }
  function boxDims() {
    return state.solid === 'cube'
      ? { lx: state.p.s, ly: state.p.s, lz: state.p.s }
      : { lx: state.p.l, ly: state.p.h, lz: state.p.w };
  }
  function polyhedron() {
    const { l, w, h, s, b, t } = state.p;
    if (state.solid === 'box' || state.solid === 'cube') {
      const { lx, ly, lz } = boxDims();
      const V = [];
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) V.push([sx * lx / 2, sy * ly / 2, sz * lz / 2]);
      const F = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
      return { V, F };
    }
    if (state.solid === 'tprism') {
      const V = [];
      for (const sz of [-1, 1]) V.push([-b / 2, -t / 2, sz * l / 2], [b / 2, -t / 2, sz * l / 2], [0, t / 2, sz * l / 2]);
      const F = [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]];
      return { V, F };
    }
    if (state.solid === 'pyramid') {
      const V = [[-s / 2, -h / 2, -s / 2], [s / 2, -h / 2, -s / 2], [s / 2, -h / 2, s / 2], [-s / 2, -h / 2, s / 2], [0, h / 2, 0]];
      const F = [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]];
      return { V, F };
    }
    return null;
  }
  function boundRadius() {
    const { l, w, h, r, s, b, t } = state.p;
    switch (state.solid) {
      case 'cube': return Math.hypot(s, s, s) / 2;
      case 'box': return Math.hypot(l, w, h) / 2;
      case 'tprism': return Math.hypot(b, t, l) / 2;
      case 'cylinder': return Math.hypot(2 * r, h) / 2;
      case 'sphere': return r;
      case 'pyramid': return Math.hypot(s, s, h) / 2;
      case 'cone': return Math.hypot(2 * r, h) / 2;
      default: return 5;
    }
  }

  function viewRect() {
    const W = cv.width, H = cv.height;
    return W < 460 ? { x: 0, y: 0, w: W, h: H * 0.56 } : { x: 0, y: 0, w: W * 0.56, h: H };
  }

  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

  function draw3D(ctx) {
    const R = viewRect();
    const cx = R.x + R.w / 2, cy = R.y + R.h / 2 + R.h * 0.02;
    const scale = Math.min(R.w, R.h) * 0.41 / Math.max(boundRadius(), 0.1);
    const P = (v) => { const q = rot(v); return { x: cx + q[0] * scale, y: cy - q[1] * scale, z: q[2] }; };
    ctx.lineWidth = 2; ctx.lineJoin = 'round';
    const poly = polyhedron();
    if (poly) {
      const pts = poly.V.map(P);
      const front = poly.F.map((f) => {
        const a = poly.V[f[0]], b2 = poly.V[f[1]], c = poly.V[f[2]];
        let n = cross(sub(b2, a), sub(c, a));
        const cen = f.reduce((acc, i) => add(acc, poly.V[i]), [0, 0, 0]).map((v) => v / f.length);
        if (dot(n, cen) < 0) n = n.map((v) => -v);
        return rot(n)[2] > 0;
      });
      poly.F.forEach((f, i) => {
        if (!front[i]) return;
        ctx.fillStyle = FACE; ctx.beginPath();
        f.forEach((vi, k) => (k ? ctx.lineTo(pts[vi].x, pts[vi].y) : ctx.moveTo(pts[vi].x, pts[vi].y)));
        ctx.closePath(); ctx.fill();
      });

      // Interior diagonal right triangle A–C–G for cube & box
      if (state.showDiag && (state.solid === 'cube' || state.solid === 'box')) {
        const { lx, ly, lz } = boxDims();
        const vA = P([-lx / 2, -ly / 2, lz / 2]);
        const vB = P([lx / 2, -ly / 2, lz / 2]);
        const vC = P([lx / 2, -ly / 2, -lz / 2]);
        const vG = P([lx / 2, ly / 2, -lz / 2]);
        // Shaded interior right triangle A-C-G
        ctx.fillStyle = 'rgba(244,114,182,0.18)';
        ctx.beginPath();
        ctx.moveTo(vA.x, vA.y); ctx.lineTo(vC.x, vC.y); ctx.lineTo(vG.x, vG.y); ctx.closePath();
        ctx.fill();
        // Face diagonal A-C (emerald)
        ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(vA.x, vA.y); ctx.lineTo(vC.x, vC.y); ctx.stroke();
        // Space diagonal A-G (pink)
        ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(vA.x, vA.y); ctx.lineTo(vG.x, vG.y); ctx.stroke();
        // Vertex badges A, B, C, G
        const dfs = fontPx(0.015);
        ctx.font = `700 ${dfs}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (const [pt, ch, col] of [[vA, 'A', '#f8fafc'], [vB, 'B', '#cbd5e1'], [vC, 'C', '#34d399'], [vG, 'G', '#f472b6']]) {
          ctx.fillStyle = col;
          ctx.fillText(ch, pt.x + (ch === 'A' ? -10 : 10), pt.y + (ch === 'G' ? -10 : 10));
        }
        ctx.lineWidth = 2;
      }

      const edges = new Map();
      poly.F.forEach((f, fi) => {
        for (let k = 0; k < f.length; k++) {
          const a = f[k], b2 = f[(k + 1) % f.length];
          const key = a < b2 ? `${a}-${b2}` : `${b2}-${a}`;
          if (!edges.has(key)) edges.set(key, { a, b: b2, vis: false });
          if (front[fi]) edges.get(key).vis = true;
        }
      });
      for (const e of edges.values()) {
        ctx.strokeStyle = e.vis ? EDGE : HIDDEN; ctx.setLineDash(e.vis ? [] : [5, 5]);
        ctx.beginPath(); ctx.moveTo(pts[e.a].x, pts[e.a].y); ctx.lineTo(pts[e.b].x, pts[e.b].y); ctx.stroke();
      }
      ctx.setLineDash([]);
      drawDimLabels3D(ctx, P);
      return;
    }

    const { r, h } = state.p;
    const strokeCircle = (c3, faceFront) => {
      const pp = c3.map(P);
      for (let i = 0; i < pp.length; i++) {
        const a = pp[i], b2 = pp[(i + 1) % pp.length];
        const vis = faceFront || (a.z + b2.z) / 2 > 0;
        ctx.strokeStyle = vis ? EDGE : HIDDEN; ctx.setLineDash(vis ? [] : [5, 5]);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
      }
      ctx.setLineDash([]);
      return pp;
    };
    const extremes = (pp) => { let lo = 0, hi = 0; pp.forEach((q, i) => { if (q.x < pp[lo].x) lo = i; if (q.x > pp[hi].x) hi = i; }); return [lo, hi]; };
    const fillPoly = (pp) => { ctx.fillStyle = FACE; ctx.beginPath(); pp.forEach((q, k) => (k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fill(); };
    if (state.solid === 'cylinder') {
      const upFront = rot([0, 1, 0])[2] > 0;
      const top = circle(h / 2, r).map(P), bot = circle(-h / 2, r).map(P);
      const [lo, hi] = extremes(top);
      ctx.fillStyle = FACE; ctx.beginPath();
      ctx.moveTo(top[lo].x, top[lo].y); ctx.lineTo(bot[lo].x, bot[lo].y); ctx.lineTo(bot[hi].x, bot[hi].y); ctx.lineTo(top[hi].x, top[hi].y); ctx.closePath(); ctx.fill();
      fillPoly(upFront ? top : bot);
      strokeCircle(circle(h / 2, r), upFront); strokeCircle(circle(-h / 2, r), !upFront);
      ctx.strokeStyle = EDGE;
      for (const i of [lo, hi]) { ctx.beginPath(); ctx.moveTo(top[i].x, top[i].y); ctx.lineTo(bot[i].x, bot[i].y); ctx.stroke(); }
    } else if (state.solid === 'cone') {
      const upFront = rot([0, 1, 0])[2] > 0;
      const base = circle(-h / 2, r).map(P), apex = P([0, h / 2, 0]);
      const [lo, hi] = extremes(base);
      ctx.fillStyle = FACE; ctx.beginPath(); ctx.moveTo(apex.x, apex.y); ctx.lineTo(base[lo].x, base[lo].y); ctx.lineTo(base[hi].x, base[hi].y); ctx.closePath(); ctx.fill();
      if (!upFront) fillPoly(base);
      strokeCircle(circle(-h / 2, r), !upFront);
      ctx.strokeStyle = EDGE;
      for (const i of [lo, hi]) { ctx.beginPath(); ctx.moveTo(apex.x, apex.y); ctx.lineTo(base[i].x, base[i].y); ctx.stroke(); }
      const foot = P([0, -h / 2, 0]);
      ctx.strokeStyle = '#f59e0b'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(apex.x, apex.y); ctx.lineTo(foot.x, foot.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(foot.x, foot.y); ctx.lineTo(base[hi].x, base[hi].y); ctx.stroke();
      ctx.setLineDash([]);
    } else if (state.solid === 'sphere') {
      ctx.fillStyle = FACE; ctx.beginPath(); ctx.arc(cx, cy, r * scale, 0, 2 * PI); ctx.fill();
      ctx.strokeStyle = EDGE; ctx.beginPath(); ctx.arc(cx, cy, r * scale, 0, 2 * PI); ctx.stroke();
      strokeCircle(circle(0, r), false);
      const merid = []; for (let i = 0; i < N_CIRC; i++) { const a = (i / N_CIRC) * 2 * PI; merid.push([r * Math.cos(a), r * Math.sin(a), 0]); }
      strokeCircle(merid, false);
      const c0 = P([0, 0, 0]), rp = P([r, 0, 0]);
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(c0.x, c0.y); ctx.lineTo(rp.x, rp.y); ctx.stroke();
    }
    drawDimLabels3D(ctx, P);
  }

  function drawDimLabels3D(ctx, P) {
    const { l, w, h, r, s, b, t } = state.p;
    const fs = fontPx(0.016);
    ctx.font = `bold ${fs}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const label = (txt, v3, col = '#fbbf24') => {
      const q = P(v3);
      ctx.fillStyle = 'rgba(11,18,32,0.75)';
      const wdt = ctx.measureText(txt).width + 8;
      ctx.fillRect(q.x - wdt / 2, q.y - fs * 0.7, wdt, fs * 1.4);
      ctx.fillStyle = col; ctx.fillText(txt, q.x, q.y);
    };
    switch (state.solid) {
      case 'cube': label(`s = ${f2(s)}`, [0, -s / 2, s / 2]); break;
      case 'box': label(`l = ${f2(l)}`, [0, -h / 2, w / 2]); label(`w = ${f2(w)}`, [l / 2, -h / 2, 0]); label(`h = ${f2(h)}`, [l / 2, 0, w / 2]); break;
      case 'tprism': label(`b = ${f2(b)}`, [0, -t / 2, l / 2]); label(`t = ${f2(t)}`, [0, 0, l / 2]); label(`L = ${f2(l)}`, [b / 2, -t / 2, 0]); break;
      case 'cylinder': label(`r = ${f2(r)}`, [r / 2, h / 2, 0]); label(`h = ${f2(h)}`, [r, 0, 0]); break;
      case 'sphere': label(`r = ${f2(r)}`, [r / 2, 0.08 * r, 0]); break;
      case 'pyramid': label(`s = ${f2(s)}`, [0, -h / 2, s / 2]); label(`h = ${f2(h)}`, [0, 0, 0]); break;
      case 'cone': label(`r = ${f2(r)}`, [r / 2, -h / 2, 0]); label(`h = ${f2(h)}`, [0, 0, 0]); label(`ℓ = ${f2(Math.hypot(h, r))}`, [r / 2, 0, 0], '#4ade80'); break;
      default: break;
    }
  }

  // ---- nets ----------------------------------------------------------
  function netShapes() {
    const { l, w, h, r, s, b, t } = state.p;
    const M = measureRaw(state.solid, state.p, f2);
    const rect = (x, y, wd, ht, label, pair = -1) => ({ type: 'poly', pts: [[x, y], [x + wd, y], [x + wd, y + ht], [x, y + ht]], label, pair });
    const out = [];
    switch (state.solid) {
      case 'cube': {
        const tiles = CUBE_NETS[state.netPattern] || CUBE_NETS.cross;
        for (const tile of tiles) {
          const info = CUBE_FACE_INFO[tile.face];
          out.push(rect(tile.col * s, tile.row * s, s, s, `${T(info.label.en, info.label.id)}\n${f2(s * s)}`, info.pair));
        }
        break;
      }
      case 'box': {
        const lw = `l×w = ${f2(l * w)}`, lhL = `l×h = ${f2(l * h)}`, wh = `w×h = ${f2(w * h)}`;
        out.push(rect(h, 0, l, h, lhL, 1), rect(h, h, l, w, lw, 0), rect(h, h + w, l, h, lhL, 1), rect(h, 2 * h + w, l, w, lw, 0),
          rect(0, h, h, w, wh, 2), rect(h + l, h, h, w, wh, 2));
        break;
      }
      case 'tprism': {
        const c = M.c;
        out.push(rect(0, t, b, l, `b×L = ${f2(b * l)}`), rect(b, t, c, l, `c×L = ${f2(c * l)}`), rect(b + c, t, c, l, `c×L = ${f2(c * l)}`));
        out.push({ type: 'poly', pts: [[0, t], [b, t], [b / 2, 0]], label: `½bt = ${f2(0.5 * b * t)}`, pair: -1 });
        out.push({ type: 'poly', pts: [[0, t + l], [b, t + l], [b / 2, t + l + t]], label: `½bt = ${f2(0.5 * b * t)}`, pair: -1 });
        break;
      }
      case 'cylinder': {
        const C = 2 * PI * r;
        out.push(rect(0, r * 2, C, h, `2πr × h = ${f2(C * h)}`));
        out.push({ type: 'circle', c: [C / 2, r], r, label: `πr² = ${f2(PI * r * r)}`, pair: -1 });
        out.push({ type: 'circle', c: [C / 2, 2 * r + h + r], r, label: `πr² = ${f2(PI * r * r)}`, pair: -1 });
        break;
      }
      case 'pyramid': {
        const sl = M.sl;
        out.push(rect(sl, sl, s, s, `s² = ${f2(s * s)}`));
        const tri = `½sℓ = ${f2(0.5 * s * sl)}`;
        out.push({ type: 'poly', pts: [[sl, sl], [sl + s, sl], [sl + s / 2, 0]], label: tri, pair: -1 });
        out.push({ type: 'poly', pts: [[sl, sl + s], [sl + s, sl + s], [sl + s / 2, sl + s + sl]], label: tri, pair: -1 });
        out.push({ type: 'poly', pts: [[sl, sl], [sl, sl + s], [0, sl + s / 2]], label: tri, pair: -1 });
        out.push({ type: 'poly', pts: [[sl + s, sl], [sl + s, sl + s], [sl + s + sl, sl + s / 2]], label: tri, pair: -1 });
        break;
      }
      case 'cone': {
        const sl = M.sl, ang = (2 * PI * r) / sl;
        const a0 = PI / 2 - ang / 2, a1 = PI / 2 + ang / 2;
        out.push({ type: 'sector', c: [sl, sl], r: sl, a0, a1, label: `πrℓ = ${f2(PI * r * sl)}`, pair: -1 });
        out.push({ type: 'circle', c: [sl, sl + sl + r], r, label: `πr² = ${f2(PI * r * r)}`, pair: -1 });
        break;
      }
      default: break;
    }
    return out;
  }
  function netBounds(shapes) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    const take = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
    for (const s of shapes) {
      if (s.type === 'poly') s.pts.forEach(([x, y]) => take(x, y));
      else if (s.type === 'circle') { take(s.c[0] - s.r, s.c[1] - s.r); take(s.c[0] + s.r, s.c[1] + s.r); }
      else if (s.type === 'sector') { take(s.c[0], s.c[1]); for (let k = 0; k <= 24; k++) { const a = s.a0 + ((s.a1 - s.a0) * k) / 24; take(s.c[0] + s.r * Math.cos(a), s.c[1] + s.r * Math.sin(a)); } }
    }
    if (!Number.isFinite(x0)) return { x0: 0, y0: 0, x1: 1, y1: 1 };
    return { x0, y0, x1, y1 };
  }
  function drawNet(ctx) {
    const R = viewRect();
    const shapes = netShapes();
    const fs = fontPx(0.014);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (!shapes.length) {
      ctx.fillStyle = '#cbd5e1'; ctx.font = `${fontPx(0.017)}px ${FONT}`;
      ctx.fillText(T('A sphere has no flat net:', 'Bola tidak memiliki jaring-jaring datar:'), R.x + R.w / 2, R.y + R.h * 0.42);
      ctx.fillText(T('it cannot unfold without stretching.', 'tidak dapat dibuka tanpa meregang.'), R.x + R.w / 2, R.y + R.h * 0.42 + fontPx(0.017) * 1.5);
      return;
    }
    const B = netBounds(shapes);
    const pad = fs * 2.2;
    const sc = Math.min((R.w - 2 * pad) / Math.max(B.x1 - B.x0, 1e-6), (R.h - 2 * pad - 14) / Math.max(B.y1 - B.y0, 1e-6));
    const ox = R.x + (R.w - (B.x1 - B.x0) * sc) / 2 - B.x0 * sc;
    const oy = R.y + (R.h - 14 - (B.y1 - B.y0) * sc) / 2 - B.y0 * sc;
    const X = (x) => ox + x * sc, Y = (y) => oy + y * sc;
    ctx.lineWidth = 1.6; ctx.font = `${fs}px ${FONT}`;
    for (const s of shapes) {
      ctx.fillStyle = s.pair >= 0 ? PAIR_FILLS[s.pair] : NET_FILL;
      ctx.strokeStyle = s.pair >= 0 ? PAIR_STROKES[s.pair] : NET_EDGE;
      let lx, ly;
      if (s.type === 'poly') {
        ctx.beginPath(); s.pts.forEach(([x, y], k) => (k ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)))); ctx.closePath(); ctx.fill(); ctx.stroke();
        lx = X(s.pts.reduce((a, p) => a + p[0], 0) / s.pts.length);
        ly = Y(s.pts.reduce((a, p) => a + p[1], 0) / s.pts.length);
      } else if (s.type === 'circle') {
        ctx.beginPath(); ctx.arc(X(s.c[0]), Y(s.c[1]), s.r * sc, 0, 2 * PI); ctx.fill(); ctx.stroke();
        lx = X(s.c[0]); ly = Y(s.c[1]);
      } else {
        ctx.beginPath(); ctx.moveTo(X(s.c[0]), Y(s.c[1])); ctx.arc(X(s.c[0]), Y(s.c[1]), s.r * sc, s.a0, s.a1); ctx.closePath(); ctx.fill(); ctx.stroke();
        const am = (s.a0 + s.a1) / 2;
        lx = X(s.c[0] + s.r * 0.6 * Math.cos(am)); ly = Y(s.c[1] + s.r * 0.6 * Math.sin(am));
      }
      if (s.label) {
        ctx.fillStyle = '#f8fafc';
        const lines = s.label.includes('\n') ? s.label.split('\n') : [s.label];
        lines.forEach((ln, k) => ctx.fillText(ln, lx, ly + (k - (lines.length - 1) / 2) * fs * 1.15));
      }
    }
    ctx.fillStyle = '#94a3b8'; ctx.font = `${fontPx(0.012)}px ${FONT}`; ctx.textBaseline = 'bottom';
    const foot = state.solid === 'cube'
      ? T('Same colour = opposite faces when folded (areas in cm²)', 'Warna sama = sisi berhadapan saat dilipat (luas dalam cm²)')
      : T('Net: every face laid flat (areas in cm²)', 'Jaring-jaring: setiap sisi dibuka datar (luas dalam cm²)');
    ctx.fillText(foot, R.x + R.w / 2, R.y + R.h - 4);
  }

  // ---- text panel --------------------------------------------------------
  function drawPanel(ctx) {
    const W = cv.width, H = cv.height;
    const narrow = W < 460;
    const R = viewRect();
    const px = narrow ? 0 : R.w;
    const py = narrow ? R.h : 0;
    const pw = narrow ? W : W - R.w;
    const ph = narrow ? H - R.h : H;
    const x0 = px + Math.max(10, W * 0.018), maxW = pw - Math.max(18, W * 0.03);
    const M = measureRaw(state.solid, state.p, f2);
    const fs = narrow ? 12 : fontPx(0.016);
    const fh = narrow ? 14 : fontPx(0.019);
    const lh = fs * 1.38;

    ctx.fillStyle = 'rgba(15,23,42,0.82)';
    ctx.fillRect(px, py, pw, ph);
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    let y = py + (narrow ? 8 : H * 0.035);
    const put = (txt, col = '#e2e8f0', bold = false, size = fs) => {
      if (y > py + ph - size) return;
      ctx.font = `${bold ? 'bold ' : ''}${size}px ${FONT}`; ctx.fillStyle = col;
      const words = String(txt).split(' '); let line = '';
      for (const wd of words) {
        const test = line ? line + ' ' + wd : wd;
        if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x0, y); y += size * 1.25; line = wd; }
        else line = test;
      }
      ctx.fillText(line, x0, y); y += lh;
    };

    put(T(NAMES[state.solid][0], NAMES[state.solid][1]), '#38bdf8', true, fh);
    const dimTxt = DIMS[state.solid].map((k) => `${k === 'l' && state.solid === 'tprism' ? 'L' : k} = ${f2(state.p[k])} cm`).join(',  ');
    put(dimTxt, '#fbbf24');
    put(`${T('Volume', 'Volume')}: ${M.vSteps[0]} = ${num(M.V, 2)} cm³`, '#4ade80', true);
    put(`${T('Surface area', 'Luas permukaan')}: ${M.aSteps[0]} = ${num(M.A, 2)} cm²`, '#4ade80', true);
    if ((state.solid === 'cube' || state.solid === 'box') && Number.isFinite(M.dFace)) {
      const fFormula = state.solid === 'cube' ? 's√2' : '√(l²+w²)';
      const sFormula = state.solid === 'cube' ? 's√3' : '√(l²+w²+h²)';
      put(`${T('Face diagonal (AC)', 'Diagonal bidang (AC)')}: ${fFormula} = ${num(M.dFace, 2)} cm`, '#34d399', true);
      put(`${T('Space diagonal (AG)', 'Diagonal ruang (AG)')}: ${sFormula} = ${num(M.dSpace, 2)} cm`, '#f472b6', true);
    }
    if (!narrow && M.faces.length && y < py + ph - lh * 2) {
      y += lh * 0.25;
      put(T('Faces in the net:', 'Sisi pada jaring-jaring:'), '#94a3b8');
      for (const [name, area, count] of M.faces) {
        if (y > py + ph - lh * 1.6) break;
        put(`${count} × ${name} = ${count} × ${f2(area)} = ${f2(count * area)} cm²`, '#cbd5e1', false, fontPx(0.014));
      }
    }
    if (!narrow) {
      ctx.fillStyle = '#64748b'; ctx.font = `${fontPx(0.012)}px ${FONT}`; ctx.textBaseline = 'bottom';
      ctx.fillText(
        state.view === '3d' ? T('drag the solid to rotate it', 'seret bangun untuk memutarnya') : T('net view · switch back to 3-D to rotate', 'tampilan jaring-jaring · kembali ke 3-D untuk memutar'),
        x0, H - 5,
      );
    }
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    if (W < 10 || H < 10) return;
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, W, H);
    if (state.view === '3d') draw3D(ctx); else drawNet(ctx);
    drawPanel(ctx);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.setLineDash([]);
  }

  // ---- rotation drag ------------------------------------------------------
  let start = null;
  const drag = dragHandle(cv.canvas, {
    sideways: true,
    hitTest(x, y) { const R = viewRect(); return state.view === '3d' && x >= R.x && x <= R.x + R.w && y >= R.y && y <= R.y + R.h ? 'rot' : null; },
    onStart(id, x, y) { start = { x, y, yaw: state.yaw, pitch: state.pitch }; },
    onDrag(id, x, y) {
      if (!start) return;
      const k = 2.4 / Math.max(cv.width, 1);
      state.yaw = start.yaw + (x - start.x) * k * 2;
      state.pitch = clamp(start.pitch + (y - start.y) * k * 2, -PI / 2 + 0.05, PI / 2 - 0.05);
    },
    onEnd() { start = null; },
    handles: () => (state.view === '3d' ? [{ id: 'rot', x: viewRect().w / 2, y: viewRect().h / 2, label: T('Rotate the solid (arrow keys)', 'Putar bangun ruang (tombol panah)') }] : []),
    keyStep: 12,
    cursor: 'default',
    hoverCursor: 'grab',
  });

  // ---- controls -------------------------------------------------------------
  const solidSel = select({
    label: { en: 'Solid', id: 'Bangun ruang' }, key: 'solid', value: state.solid,
    options: Object.keys(NAMES).map((k) => ({ value: k, label: { en: NAMES[k][0], id: NAMES[k][1] } })),
    onChange: (v) => { state.solid = v; syncControls(); },
  });
  const viewSel = select({
    label: { en: 'View', id: 'Tampilan' }, key: 'view', value: state.view,
    options: [
      { value: '3d', label: { en: '3-D wireframe (drag to rotate)', id: 'Rangka 3-D (seret untuk memutar)' } },
      { value: 'net', label: { en: 'Net (unfolded faces)', id: 'Jaring-jaring (sisi dibuka)' } },
    ],
    onChange: (v) => { state.view = v; syncControls(); },
  });
  const netSel = select({
    label: { en: 'Cube net pattern (4 of 11 valid nets)', id: 'Pola jaring-jaring kubus (4 dari 11 pola)' },
    key: 'netPattern',
    value: state.netPattern,
    options: [
      { value: 'cross', label: { en: 'Cross (1-4-1)', id: 'Salib (1-4-1)' } },
      { value: 't-shape', label: { en: 'T-shape (1-4-1)', id: 'Huruf T (1-4-1)' } },
      { value: 'z-shape', label: { en: 'Stairs / Z-shape (2-2-2)', id: 'Tangga / Huruf Z (2-2-2)' } },
      { value: 'l-shape', label: { en: 'L-shape (1-4-1)', id: 'Huruf L (1-4-1)' } },
    ],
    onChange: (v) => { state.netPattern = v; },
  });
  const diagTgl = toggle({
    label: { en: 'Show face (AC) & space (AG) diagonals', id: 'Tampilkan diagonal bidang (AC) & ruang (AG)' },
    key: 'diag',
    value: state.showDiag,
    onChange: (v) => { state.showDiag = v; },
  });

  const sliders = {};
  const mk = (k, label) => {
    sliders[k] = slider({ label, key: k, min: 1, max: 12, step: 0.5, value: state.p[k], format: (v) => f2(v), onInput: (v) => { state.p[k] = v; } });
    return sliders[k].el;
  };
  const sliderBox = document.createElement('div');
  sliderBox.append(
    mk('s', { en: 'Side length s (cm)', id: 'Panjang rusuk s (cm)' }),
    mk('l', { en: 'Length l / L (cm)', id: 'Panjang l / L (cm)' }),
    mk('w', { en: 'Width w (cm)', id: 'Lebar w (cm)' }),
    mk('h', { en: 'Height h (cm)', id: 'Tinggi h (cm)' }),
    mk('r', { en: 'Radius r (cm)', id: 'Jari-jari r (cm)' }),
    mk('b', { en: 'Triangle base b (cm)', id: 'Alas segitiga b (cm)' }),
    mk('t', { en: 'Triangle height t (cm)', id: 'Tinggi segitiga t (cm)' }),
  );
  function syncControls() {
    const on = DIMS[state.solid];
    for (const k of Object.keys(sliders)) sliders[k].el.style.display = on.includes(k) ? '' : 'none';
    netSel.el.style.display = state.solid === 'cube' && state.view === 'net' ? '' : 'none';
    diagTgl.el.style.display = (state.solid === 'cube' || state.solid === 'box') && state.view === '3d' ? '' : 'none';
  }
  syncControls();

  const resetB = button({ label: { en: 'Reset view', id: 'Atur ulang tampilan' }, onClick: () => { state.yaw = -0.6; state.pitch = 0.42; } });
  ctrlPanel.append(solidSel.el, viewSel.el, netSel.el, diagTgl.el, sliderBox, row(resetB));

  const lab = labPanel({
    title: { en: 'Volume, Surface Area & Cube Diagonals', id: 'Volume, Luas Permukaan & Diagonal Kubus' },
    filename: 'solids-volume-data.csv',
    columns: [
      { key: 'solid', label: { en: 'Solid', id: 'Bangun' } },
      { key: 'dims', label: { en: 'Dimensions (cm)', id: 'Ukuran (cm)' } },
      { key: 'V', label: { en: 'V (cm³)', id: 'V (cm³)' }, format: (v) => num(v, 2) },
      { key: 'A', label: { en: 'A (cm²)', id: 'A (cm²)' }, format: (v) => num(v, 2) },
      { key: 'dSpace', label: { en: 'Space diag (cm)', id: 'Diag. ruang (cm)' }, format: (v) => (v > 0 ? num(v, 2) : '—') },
    ],
    procedure: [
      { en: 'Choose Cube and set s = 4 cm. Record V, A, and space diagonal AG. Double s to 8 cm and Record again.', id: 'Pilih Kubus dan atur s = 4 cm. Catat V, A, dan diagonal ruang AG. Gandakan s ke 8 cm lalu Catat lagi.' },
      { en: 'Switch View to Net on Cube and cycle through Cross, T-shape, Z-shape, and L-shape. Verify opposite face colours match in every net.', id: 'Ubah Tampilan ke Jaring-jaring pada Kubus dan coba pola Salib, T, Z, dan L. Pastikan warna sisi berhadapan cocok pada semua pola.' },
      { en: 'Compare Cylinder (r = 3, h = 6) and Cone (r = 3, h = 6). Record both and divide the two volumes.', id: 'Bandingkan Tabung (r = 3, h = 6) dan Kerucut (r = 3, h = 6). Catat keduanya lalu bagi kedua volumenya.' },
    ],
    predict: {
      en: 'If every edge of a cube is doubled from 4 cm to 8 cm, by what factor will its face diagonal, surface area, and volume each grow?',
      id: 'Jika panjang rusuk kubus digandakan dari 4 cm menjadi 8 cm, berapa kali lipat diagonal bidang, luas permukaan, dan volumenya bertambah?',
    },
    conclude: {
      en: 'Explain how triangle A–C–G inside the cube proves AG = s√3 from AC = s√2 and CG = s.',
      id: 'Jelaskan bagaimana segitiga A–C–G di dalam kubus membuktikan AG = s√3 dari AC = s√2 dan CG = s.',
    },
    source: () => {
      const M = measureRaw(state.solid, state.p, f2);
      return {
        solid: T(NAMES[state.solid][0], NAMES[state.solid][1]),
        dims: DIMS[state.solid].map((k) => `${k} = ${f2(state.p[k])}`).join('; '),
        V: Number(M.V.toFixed(2)),
        A: Number(M.A.toFixed(2)),
        dSpace: Number((M.dSpace || 0).toFixed(2)),
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(() => { draw(); });
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
