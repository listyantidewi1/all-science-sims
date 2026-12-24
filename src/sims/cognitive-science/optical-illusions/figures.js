// The six figures. Everything is measured in millimetres on a sheet of paper that fills the picture, and every edge that
// is compared lies on a whole pixel of the screen, so that things that are equally long are so to the pixel.
// `v` is the size of the part that the student can change, as a share of what it is compared with: 1 = really equal.
import { getLocale, num } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
export const PAPER = '#f4f1e8';
const INK = '#263244', MARK = '#b4231f';

/** The sheet: 180 × 108 mm, or 120 × 120 mm on a phone. `k` is the number of CSS pixels in a millimetre. */
export function sheetOf(W, H) {
  const small = W < 600, w = small ? 120 : 180;
  return { small, w, h: (H * w) / W, k: W / w, dpr: window.devicePixelRatio || 1 };
}

// Sizes in mm
export const LINE = 64, BAR = 30, DISC = 18, GAP = 44, ROW = 10, GREY = 132;
const SHADE = 72, BRIGHT = 219; // a dark tile in the shadow and a light tile in the light, only for the plain drawing
const SHADOW = ['33', '23', '32', '22', '12', '21']; // the tiles in the shadow there: column and row, counted from the front left corner

// The corners of tile A, tile B and the board in the rendered picture, as parts of its width and height (from checker.py).
const TILES = {
  A: [[0.26042, 0.59214], [0.35439, 0.58151], [0.35219, 0.48928], [0.26299, 0.49886]],
  B: [[0.4549, 0.67241], [0.55178, 0.66083], [0.5391, 0.56062], [0.44728, 0.57101]],
};
const BOARD = [[0.25076, 0.94344], [0.79525, 0.8701], [0.68108, 0.3721], [0.2653, 0.4146]];
const HORIZON = 0.179; // of the railway picture

export function gallery(redraw) {
  const pictures = {};
  const FILES = { rails: new URL('./rails.webp', import.meta.url).href, checker: new URL('./checker.webp', import.meta.url).href };
  function picture(name) {
    if (!pictures[name]) {
      const img = new Image(), pic = { img, ready: false };
      pictures[name] = pic;
      img.onload = () => { pic.ready = true; redraw(); };
      img.src = FILES[name];
    }
    return pictures[name].ready ? pictures[name].img : null;
  }

  /** Where a picture of 5 : 3 lies when it covers the whole sheet. */
  function cover(s) {
    const h = Math.max(s.h, (s.w * 3) / 5), w = (h * 5) / 3;
    return { x: (s.w - w) / 2, y: (s.h - h) / 2, w, h };
  }
  const onPicture = (s, [x, y]) => { const c = cover(s); return [c.x + x * c.w, c.y + y * c.h]; };
  const tile = (s, name) => TILES[name].map((p) => onPicture(s, p));
  const middle = (pts) => [0, 1].map((i) => pts.reduce((sum, p) => sum + p[i], 0) / pts.length);

  function pen(ctx, s) {
    const px = s.k * s.dpr, snap = (x) => Math.round(x * px) / px;
    /** A bar whose length is a whole number of pixels, the same number for the same length wherever it lies. */
    const bar = (x, y, length, thick, color) => {
      const l = snap(length), t = Math.max(1 / px, snap(thick));
      const x0 = snap(x), y0 = snap(y - t / 2);
      ctx.fillStyle = color;
      ctx.fillRect(x0, y0, l, t);
      return { x0, x1: x0 + l, y0, y1: y0 + t };
    };
    const poly = (pts, color) => {
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    const disc = (x, y, r, color) => { ctx.beginPath(); ctx.arc(snap(x), snap(y), snap(2 * r) / 2, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill(); };
    const text = (words, x, y, { size = 12, color = INK, align = 'center', weight = 700, halo = null } = {}) => {
      ctx.font = `${weight} ${Math.max(size, 10.5) / s.k}px ${FONT}`;
      ctx.textAlign = align;
      if (halo) { ctx.lineWidth = 3.5 / s.k; ctx.lineJoin = 'round'; ctx.strokeStyle = halo; ctx.strokeText(words, x, y); }
      ctx.fillStyle = color;
      ctx.fillText(words, x, y);
      ctx.textAlign = 'left';
    };
    /** A measured length: a red line with an end at each side and the number beside it. */
    const measured = (xa, ya, xb, yb, words, { side = 0, halo = 'rgba(255,255,255,0.92)' } = {}) => {
      const up = Math.abs(xa - xb) < 1e-6, e = 1.6;
      for (const [w, c] of [[4 / s.k, halo], [1.8 / s.k, MARK]]) {
        ctx.strokeStyle = c;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(xa, ya); ctx.lineTo(xb, yb);
        for (const [x, y] of [[xa, ya], [xb, yb]]) { if (up) { ctx.moveTo(x - e, y); ctx.lineTo(x + e, y); } else { ctx.moveTo(x, y - e); ctx.lineTo(x, y + e); } }
        ctx.stroke();
      }
      if (up) text(words, xa + (side || 1) * 2.4, (ya + yb) / 2 + 1.4, { size: 13, color: MARK, align: (side || 1) > 0 ? 'left' : 'right', halo });
      else text(words, (xa + xb) / 2, ya + (side < 0 ? -2.6 : 5.6), { size: 13, color: MARK, halo });
    };
    return { px, snap, bar, poly, disc, text, measured };
  }


  // ---- Müller-Lyer: two dark lines, blue fins that open outwards on the upper one and blue arrowheads on the lower one.
  // The dark lines lie on top and end square, so where a line ends is beyond doubt.
  function mullerLyer(ctx, s, p, { v, extras, told, shift }) {
    const yA = s.small ? 42 : 36, yB = s.small ? 78 : 70, long = 13, a = (38 * Math.PI) / 180, thick = 1.1;
    // while the student sets the lower line, it never starts straight below the upper one: the ends cannot simply be lined up
    const left = (s.w - LINE) / 2, from = !shift ? (s.w - LINE * v) / 2 : s.small ? 12 + Math.max(-5, Math.min(5, shift)) : shift < 0 ? left - 8 + shift : left + 6 + 0.6 * shift;
    const lines = () => [
      p.bar(left, yA, LINE, thick, INK),
      p.bar(from, yB, LINE * v, thick, INK),
    ];
    let [one, two] = lines();
    if (extras) {
      const fin = (x, y, outside, arrow) => { // `outside` is -1 at the left end and 1 at the right end
        const dx = (arrow ? -outside : outside) * long * Math.cos(a), dy = long * Math.sin(a);
        ctx.save();
        ctx.beginPath();
        if (arrow) ctx.rect(outside < 0 ? x : x - 60, y - 30, 60, 60); // the point does not reach past the end of the line
        else ctx.rect(outside < 0 ? x - 60 : x, y - 30, 60, 60);
        ctx.clip();
        ctx.beginPath();
        ctx.moveTo(x + dx, y - dy);
        ctx.lineTo(x, y);
        ctx.lineTo(x + dx, y + dy);
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = '#2f6db5';
        ctx.stroke();
        ctx.restore();
      };
      const y1 = (one.y0 + one.y1) / 2, y2 = (two.y0 + two.y1) / 2;
      fin(one.x0, y1, -1, false); fin(one.x1, y1, 1, false);
      fin(two.x0, y2, -1, true); fin(two.x1, y2, 1, true);
      [one, two] = lines();
    }
    if (told) { p.measured(one.x0, yA + 4, one.x1, yA + 4, mm(LINE)); p.measured(two.x0, yB + 4, two.x1, yB + 4, mm(Number((LINE * v).toFixed(1)))); }
  }

  // ---- Ponzo: two bars on a railway line that runs away from us
  function plainRails(ctx, s, p) {
    const y0 = HORIZON * s.h;
    p.poly([[0, 0], [s.w, 0], [s.w, y0], [0, y0]], '#cfe0ee');
    p.poly([[0, y0], [s.w, y0], [s.w, s.h], [0, s.h]], '#8a8f86');
    const c = s.w / 2, half = 0.4 * (s.h - y0);
    for (let i = 1; i < 16; i++) { const y = y0 + (s.h - y0) / (1 + i * 0.42), w = (half * 1.7 * (y - y0)) / (s.h - y0); p.poly([[c - w, y - 0.25 * (16 / i) ** 0.7], [c + w, y - 0.25 * (16 / i) ** 0.7], [c + w, y], [c - w, y]], '#5b4636'); }
    for (const d of [-1, 1]) p.poly([[c, y0], [c + d * half, s.h], [c + d * (half + 4), s.h]], '#3f4854');
  }
  function ponzo(ctx, s, p, { v, extras, told, shift }) {
    const yA = 0.36 * s.h, yB = 0.8 * s.h, thick = 3.2, gold = '#ffd21f';
    if (extras) {
      const img = picture('rails'), c = cover(s);
      if (img) ctx.drawImage(img, c.x, c.y, c.w, c.h);
      else plainRails(ctx, s, p);
    }
    const bars = [];
    for (const [length, y, dx] of [[BAR * v, yA, 0], [BAR, yB, shift * 0.6]]) {
      const l = p.snap(length), edge = 0.5; // a dark border round the bar, part of its length
      const b = p.bar(s.w / 2 - l / 2 + dx, y, length, thick, '#3a2a00');
      const e = p.snap(edge);
      ctx.fillStyle = gold;
      ctx.fillRect(b.x0 + e, b.y0 + e, b.x1 - b.x0 - 2 * e, b.y1 - b.y0 - 2 * e);
      bars.push(b);
    }
    if (told) { p.measured(bars[0].x0, yA + 4, bars[0].x1, yA + 4, mm(Number((BAR * v).toFixed(1)))); p.measured(bars[1].x0, yB + 4, bars[1].x1, yB + 4, mm(BAR)); }
  }

  // ---- Café wall: rows of dark and light tiles, each row moved by half a tile, with thin grey lines between them
  function cafeWall(ctx, s, p, { v, extras, told }) {
    const wide = 12, cols = s.small ? 9 : 12, rows = 6, x0 = p.snap((s.w - cols * wide) / 2), x1 = p.snap(x0 + cols * wide), top = (s.h - rows * ROW) / 2 - (s.small ? 6 : 4);
    const lean = ((v - 1) * ROW) / 4, c = (x0 + x1) / 2;
    const y = (i, x) => (lean ? top + i * ROW + (i % 2 ? 1 : -1) * lean * ((x - c) / (x1 - c)) : p.snap(top + i * ROW));
    if (extras) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, 0, x1 - x0, s.h);
      ctx.clip();
      for (let r = 0; r < rows; r++) {
        for (let n = -1; n <= cols; n++) {
          const a = p.snap(x0 + n * wide + (r % 2 ? wide / 2 : 0)), b = p.snap(x0 + (n + 1) * wide + (r % 2 ? wide / 2 : 0));
          p.poly([[a, y(r, a)], [b, y(r, b)], [b, y(r + 1, b)], [a, y(r + 1, a)]], (n + 2) % 2 ? '#3a4350' : '#e9e5d9');
        }
      }
      ctx.restore();
    }
    for (let i = 0; i <= rows; i++) {
      if (!lean) p.bar(x0, y(i, 0), x1 - x0, 0.6, '#93928c');
      else { const h = 0.3; p.poly([[x0, y(i, x0) - h], [x1, y(i, x1) - h], [x1, y(i, x1) + h], [x0, y(i, x0) + h]], '#93928c'); }
    }
    if (told) {
      const left = y(1, x0) - y(0, x0), right = y(1, x1) - y(0, x1);
      p.measured(x0 + 3, y(0, x0 + 3), x0 + 3, y(1, x0 + 3), mm(Number(left.toFixed(1))));
      p.measured(x1 - 3, y(0, x1 - 3), x1 - 3, y(1, x1 - 3), mm(Number(right.toFixed(1))), { side: -1 });
    }
  }

  // ---- Ebbinghaus: two orange discs, one among large circles and one among small ones
  function ebbinghaus(ctx, s, p, { v, extras, told }) {
    const [xA, yA, xB, yB] = s.small ? [42, 44, 97, 93] : [58, s.h / 2, 138, s.h / 2];
    const ring = (x, y, n, R, r, turn) => { for (let i = 0; i < n; i++) { const a = turn + (i * 2 * Math.PI) / n; p.disc(x + R * Math.cos(a), y + R * Math.sin(a), r, '#7d92ab'); } };
    if (extras) { ring(xA, yA, 5, 28, 12, -Math.PI / 2); ring(xB, yB, 9, 15, 2.5, 0); }
    p.disc(xA, yA, DISC / 2, '#e8791a');
    p.disc(xB, yB, (DISC * v) / 2, '#e8791a');
    if (told) for (const [x, y, d] of [[xA, yA, DISC], [xB, yB, DISC * v]]) p.measured(x - d / 2, y - 1.5, x + d / 2, y - 1.5, mm(Number(d.toFixed(1))));
  }

  // ---- Hering: two lines in front of rays that come from one point
  function hering(ctx, s, p, { v, extras, told }) {
    const c = s.w / 2, m = s.h / 2, X = c - (s.small ? 7 : 12), thick = 1.1;
    if (extras) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(4, 4, s.w - 8, s.h - 8);
      ctx.clip();
      ctx.strokeStyle = '#a4613f';
      ctx.lineWidth = 0.35;
      ctx.beginPath();
      for (let i = 0; i < 48; i++) { const a = ((i + 0.5) * 2 * Math.PI) / 48; ctx.moveTo(c + 3 * Math.cos(a), m + 3 * Math.sin(a)); ctx.lineTo(c + 140 * Math.cos(a), m + 140 * Math.sin(a)); }
      ctx.stroke();
      ctx.restore();
    }
    if (told) { // first, so that the lines stay whole
      p.measured(c, m - (GAP * v) / 2, c, m + (GAP * v) / 2, mm(Number((GAP * v).toFixed(1))));
      p.measured(c - X, m - GAP / 2, c - X, m + GAP / 2, mm(GAP));
    }
    for (const d of [-1, 1]) {
      if (v === 1) { p.bar(c - X, m + (d * GAP) / 2, 2 * X, thick, INK); continue; }
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) { const u = i / 30 - 1, y = m + ((d * GAP) / 2) * (1 + (v - 1) * (1 - u * u)); if (i) ctx.lineTo(c + u * X, y); else ctx.moveTo(c + u * X, y); }
      ctx.lineWidth = thick;
      ctx.strokeStyle = INK;
      ctx.stroke();
    }
  }

  // ---- Checker shadow: tile A in the light and tile B in the shadow of the cylinder
  function plainBoard(ctx, s, p) { // drawn when the picture is missing
    p.poly([[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]], '#8d857a');
    const [a, b, c, d] = BOARD.map((q) => onPicture(s, q));
    // the place (i, j) on the board, from 0 to 5, in the same perspective
    const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], dx1 = b[0] - c[0], dx2 = d[0] - c[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], den = dx1 * dy2 - dx2 * dy1;
    const g = (sx * dy2 - dx2 * sy) / den, h = (dx1 * sy - sx * dy1) / den;
    const at = (i, j) => { const u = i / 5, w = j / 5, z = g * u + h * w + 1; return [((b[0] - a[0] + g * b[0]) * u + (d[0] - a[0] + h * d[0]) * w + a[0]) / z, ((b[1] - a[1] + g * b[1]) * u + (d[1] - a[1] + h * d[1]) * w + a[1]) / z]; };
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
      const light = (i + j) % 2 === 0, dim = SHADOW.includes(`${i}${j}`), level = light ? (dim ? GREY : BRIGHT) : dim ? SHADE : GREY;
      p.poly([at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], `rgb(${level},${level},${level})`);
    }
    const [x, y] = at(3.7, 4);
    p.poly([[x - 9, y - 34], [x + 9, y - 34], [x + 9, y], [x - 9, y]], '#2f7d3c');
  }
  function checker(ctx, s, p, { v, extras, told }) {
    if (extras) {
      const img = picture('checker'), c = cover(s);
      if (img) ctx.drawImage(img, c.x, c.y, c.w, c.h);
      else plainBoard(ctx, s, p);
    } else p.poly([[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]], '#b9b6ae');
    const b = Math.round(GREY * v);
    for (const [name, level] of [['A', GREY], ['B', b]]) {
      const pts = tile(s, name), [x, y] = middle(pts);
      p.poly(pts, `rgb(${level},${level},${level})`);
      p.text(name, x, y - 0.4, { size: s.small ? 13 : 19, color: '#ffffff', halo: 'rgba(0,0,0,0.55)' });
      if (told) p.text(String(level), x, y + 4, { size: s.small ? 11.5 : 16, color: '#ffffff', halo: 'rgba(0,0,0,0.55)' });
    }
  }

  const FIGURES = { mullerLyer, ponzo, cafeWall, ebbinghaus, hering, checker };
  /** Draws a figure in millimetres; the caller has scaled the canvas by `s.k`. */
  function draw(ctx, s, which, how) {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, s.w, s.h);
    FIGURES[which](ctx, s, pen(ctx, s), { v: 1, extras: true, told: false, shift: 0, ...how });
  }
  return {
    draw, pen,
    /** Where the strip of paper touches the two tiles: below their letters. */
    spots: (s) => { const under = ([x, y]) => [x, y + 2.7]; return { A: under(middle(tile(s, 'A'))), B: under(middle(tile(s, 'B'))) }; },
  };
}

/** A length with its unit; whole numbers without a decimal. */
export function mm(x) { return `${num(x, Number.isInteger(x) ? 0 : 1)}\u00a0mm`; }
