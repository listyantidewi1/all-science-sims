/**
 * The picture: a shelf with things, and a glass of water on a kitchen scale. The room, the glass and the things are
 * rendered photographs; the water level, the heaps and all that moves are drawn in the same view: parallel, 12 degrees
 * from above. World units are cm: x to the right, y backwards, z upwards. The table is z = 0.
 */
import { tr, num, getLocale } from '../../../i18n/index.js';
import { THINGS } from './glass.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const UP = Math.cos((12 * Math.PI) / 180), BACK = Math.sin((12 * Math.PI) / 180);
const FLOOR = 2.62, BRIM = 11.4, RI = 3.5, RO = 3.72, RX = 3.64; // glass: floor inside, brim, inner and outer radius; RX: the water seems to fill it
const AREA = Math.PI * RI * RI;
const LOW = -1.5; // the lower edge of the picture

const url = {
  scene: new URL('./pictures/scene.webp', import.meta.url).href,
  water: new URL('./pictures/water.webp', import.meta.url).href,
  spoons: new URL('./pictures/spoons.webp', import.meta.url).href,
  cubes: new URL('./pictures/cubes.webp', import.meta.url).href,
  stir: new URL('./pictures/stir.webp', import.meta.url).href,
};
// The shelf does not sort the things: which of them dissolve is for the student to find out.
export const SHELF = ['cube', 'sand', 'salt', 'flour', 'powder', 'oil', 'sugar'];
export const NAMES = {
  cube: { en: 'Sugar cube', id: 'Gula kubus' },
  sugar: { en: 'Granulated sugar', id: 'Gula pasir' },
  powder: { en: 'Powdered sugar', id: 'Gula halus' },
  salt: { en: 'Salt', id: 'Garam' },
  sand: { en: 'Sand', id: 'Pasir' },
  flour: { en: 'Flour', id: 'Tepung' },
  oil: { en: 'Cooking oil', id: 'Minyak goreng' },
};
const ROW = { sugar: 0, powder: 1, salt: 2, sand: 3, flour: 4, oil: 5, empty: 6 }; // in the picture of the spoons
const GRAINS = { // colour under water, how rough the skin looks
  cube: { color: [236, 242, 244], rough: 26 }, sugar: { color: [236, 242, 244], rough: 30 }, powder: { color: [240, 245, 248], rough: 9 },
  salt: { color: [228, 236, 242], rough: 20 }, sand: { color: [176, 132, 80], rough: 74 }, flour: { color: [236, 222, 190], rough: 8 }, oil: { color: [240, 190, 50], rough: 0 },
};
const CUBES = [[0.15, -0.35], [-1.75, 0.55], [1.95, 0.45], [-0.55, 1.95], [1.1, -2.0]]; // where the cubes come to rest
const FIVE = [[0, -1.95], [-1.95, -0.25], [1.95, -0.15], [-0.95, 1.8], [1.0, 1.85]];
const cubePlaces = (n) => (n > 3 ? FIVE : CUBES).slice(0, n);

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lens = (x) => { const t = clamp(x / RI, -1, 1); return RX * (1.2 * t - 0.2 * t ** 3); }; // the round glass of water widens what is in it
const NOISE = (() => { const n = new Float32Array(65536); let s = 7; for (let i = 0; i < n.length; i++) { s = (s * 16807) % 2147483647; n[i] = s / 2147483647; } return n; })();

export function createPicture(cv, onLoad) {
  const img = {};
  for (const [name, src] of Object.entries(url)) {
    const i = new Image();
    i.onload = () => { img[name] = i; onLoad(); };
    i.src = src;
  }
  let place = null, bed = { key: '' };
  const seen = { left: 0, lift: 0, flat: 0, cube: 0 }; // what the picture shows runs a little behind the numbers
  const swirl = Array.from({ length: 150 }, (_, i) => ({ a: i * 2.4, r: 0.35 + 2.9 * Math.sqrt(((i * 37) % 150) / 150), z: ((i * 61) % 150) / 150, w: 4.2 + ((i * 17) % 20) / 9, s: 0.7 + ((i * 7) % 10) / 14 }));
  const drops = Array.from({ length: 46 }, (_, i) => ({ a: i * 2.4, r: 0.3 + 2.8 * Math.sqrt(((i * 29) % 46) / 46), z: ((i * 17) % 46) / 46, s: 0.07 + ((i * 13) % 10) / 75 }));
  let falling = [];

  function layout() {
    const W = cv.width, H = cv.height, phone = W < 600;
    const side = phone ? 0 : clamp(W * 0.275, 180, 260);
    const photo = phone ? { x: 0, y: 0, w: W, h: H - shelfHeight(W) } : { x: side, y: 0, w: W - side, h: H };
    const shelf = phone ? { x: 0, y: photo.h, w: W, h: H - photo.h, cols: 4, rows: 2 } : { x: 0, y: 0, w: side, h: H, cols: 2, rows: 4 };
    const k = photo.h / 16.1, cx = photo.x + Math.max(photo.w * 0.42, phone ? 0 : 6.8 * k);
    const right = photo.x + photo.w, edge = cx + (RO + 0.35) * k, gap = right - edge;
    const watch = { w: phone ? 96 : 124, h: phone ? 50 : 60 };
    Object.assign(watch, { x: right - watch.w - (phone ? 8 : 16), y: phone ? 20 : 26 });
    const r = clamp(gap / 2 - 5, 40, 108);
    place = { phone, photo, shelf, k, cx, watch, lens: { r, x: right - r - 6, y: watch.y + watch.h + (phone ? 22 : 30) + r } };
    return place;
  }
  const shelfHeight = (W) => Math.round(W * 0.205) * 2;
  const sx = (x) => place.cx + x * place.k;
  const sy = (z, y = 0) => place.photo.y + place.photo.h - (z * UP + y * BACK - LOW) * place.k;
  const tile = (i) => { const s = place.shelf, w = s.w / s.cols, h = s.h / s.rows; return { x: s.x + (i % s.cols) * w, y: s.y + Math.floor(i / s.cols) * h, w, h }; };

  const font = (ctx, size, weight = 600, family = 'system-ui, -apple-system, Roboto, sans-serif') => { ctx.font = `${weight} ${size}px ${family}`; };
  const LCD = 'ui-monospace, "SF Mono", Menlo, Consolas, "Roboto Mono", monospace';
  function write(ctx, text, x, y, size, color, align = 'left', weight = 600, halo = null, most) {
    font(ctx, size, weight);
    ctx.textAlign = align;
    if (halo) { ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeStyle = halo; ctx.strokeText(text, x, y, most); }
    ctx.fillStyle = color;
    ctx.fillText(text, x, y, most);
    ctx.textAlign = 'left';
  }

  // ---- What moves in the picture only
  function pour(id, grams) {
    falling = [];
    if (id === 'cube') return;
    const n = Math.round(clamp(60 + grams * 3, 60, 190));
    for (let i = 0; i < n; i++) falling.push({ at: 0.32 + (i / n) * 0.55 + Math.random() * 0.04, x: 0.1 + (Math.random() - 0.5) * 0.75, y: (Math.random() - 0.5) * 0.7, z: 12.3, v: 1 + Math.random() * 3, s: 0.7 + Math.random() * 0.6 });
  }
  /** Returns true while the picture still changes. */
  function step(dt, glass, s) {
    const near = (key, goal, speed) => { const d = goal - seen[key]; seen[key] = Math.abs(d) < 0.002 ? goal : seen[key] + d * Math.min(1, dt * speed); return seen[key] !== goal; };
    let moves = near('left', glass.left, 7);
    moves = near('lift', glass.stir && glass.left > 0 ? 1 : 0, glass.stir ? 5 : 2.2) || moves;
    moves = near('flat', glass.stir ? 1 : seen.flat, 4) || moves;
    if (s.pour) for (const p of falling) { if (s.pour.t < p.at) continue; const wet = p.z < level(glass); p.v = wet ? 9 : p.v + 260 * dt; p.z -= p.v * dt; if (p.z < FLOOR + 0.3) p.gone = true; }
    return moves || glass.stir || glass.busy || !!s.pour;
  }
  const settle = (glass) => { Object.assign(seen, { left: glass.left, lift: glass.stir && glass.left > 0 ? 1 : 0 }); if (glass.stir) seen.flat = 1; falling = []; };
  const refresh = () => { seen.flat = 0; seen.left = 0; seen.lift = 0; };
  const level = (glass) => FLOOR + Math.min(8.5, (glass.volume - (glass.left - seen.left) * THINGS[glass.id].solid) / AREA);

  // ---- Draw
  function draw(ctx, glass, s) {
    layout();
    const { photo } = place, top = level(glass);
    ctx.fillStyle = '#8fa4ab';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.save();
    ctx.beginPath();
    ctx.rect(photo.x, photo.y, photo.w, photo.h);
    ctx.clip();
    room(ctx);
    scaleDisplay(ctx, glass);
    probe(ctx, glass, top, false);
    under(ctx, glass, s, top);
    surface(ctx, glass, s, top);
    above(ctx, glass, s, top);
    marks(ctx);
    probe(ctx, glass, top, true);
    if (glass.T >= 50) steam(ctx, glass, s, top);
    stopwatch(ctx, glass, s);
    if (s.lens) magnified(ctx, glass, s, top);
    ctx.restore();
    shelf(ctx, glass, s);
  }

  function room(ctx) {
    const { k, photo } = place;
    if (img.scene) { ctx.drawImage(img.scene, sx(-11), sy(0) - (14.7) * k, 26 * k, 16.4 * k); return; }
    const table = sy(0, 26), wall = ctx.createLinearGradient(0, 0, 0, table);
    wall.addColorStop(0, '#8ba0a7');
    wall.addColorStop(1, '#7b929a');
    ctx.fillStyle = wall;
    ctx.fillRect(photo.x, photo.y, photo.w, photo.h);
    ctx.fillStyle = '#365b6d';
    ctx.fillRect(photo.x, table, photo.w, photo.h);
    ctx.fillStyle = '#d5dade';
    ctx.beginPath();
    ctx.roundRect(sx(-6.4), sy(1.7, 5.9), 12.8 * k, sy(0.2, -5.9) - sy(1.7, 5.9), 8);
    ctx.fill();
    ctx.fillStyle = '#0d151b';
    ctx.fillRect(sx(-2.8), sy(1.5, -5.93), 5.6 * k, 1.08 * k);
    ctx.fillStyle = '#9aa8af';
    ctx.beginPath();
    ctx.ellipse(sx(0), sy(2), 5.4 * k, 5.4 * BACK * k, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(235,246,250,0.85)';
    ctx.beginPath();
    ctx.ellipse(sx(0), sy(BRIM), RO * k, RO * BACK * k, 0, 0, Math.PI * 2);
    ctx.moveTo(sx(-RO), sy(BRIM));
    ctx.lineTo(sx(-RO), sy(FLOOR - 0.3));
    ctx.ellipse(sx(0), sy(FLOOR - 0.3), RO * k, RO * BACK * k, 0, Math.PI, 0, true);
    ctx.lineTo(sx(RO), sy(BRIM));
    ctx.stroke();
  }

  function scaleDisplay(ctx, glass) {
    const size = 0.86 * place.k;
    font(ctx, size, 700, LCD);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8df0c4';
    ctx.fillText(`${num(100 + glass.added)} g`, sx(0), sy(0.95, -5.93) + size * 0.35);
    ctx.textAlign = 'left';
  }

  /** The body of water below its front edge. */
  function body(ctx, z, low = 0.6) {
    const { k } = place;
    ctx.beginPath();
    ctx.moveTo(sx(-RX), sy(low / UP));
    ctx.lineTo(sx(-RX), sy(z));
    ctx.ellipse(sx(0), sy(z), RX * k, RI * BACK * k, 0, Math.PI, 0, true);
    ctx.lineTo(sx(RX), sy(low / UP));
    ctx.closePath();
  }
  function foot(ctx, z) { // the same, ending on the round floor of the glass
    const { k } = place;
    ctx.beginPath();
    ctx.ellipse(sx(0), sy(z), RX * k, RI * BACK * k, 0, Math.PI, 0, true);
    ctx.lineTo(sx(RX), sy(FLOOR + 0.1));
    ctx.ellipse(sx(0), sy(FLOOR + 0.1), RX * k, RI * BACK * k * 1.05, 0, 0, Math.PI);
    ctx.closePath();
  }

  function under(ctx, glass, s, top) {
    const { k } = place, g = GRAINS[glass.id];
    ctx.save();
    body(ctx, top);
    ctx.clip();
    if (img.water) ctx.drawImage(img.water, sx(-4), sy(13 / UP), 8 * k, 12.4 * k);
    foot(ctx, top);
    if (!img.water) { ctx.fillStyle = 'rgba(120,180,205,0.45)'; ctx.fill(); }
    const blue = ctx.createLinearGradient(0, sy(top), 0, sy(FLOOR));
    blue.addColorStop(0, 'rgba(96,178,214,0.34)');
    blue.addColorStop(1, 'rgba(96,178,214,0.16)');
    ctx.fillStyle = blue;
    ctx.fill();
    probeRod(ctx, true);

    if (glass.id === 'oil') { if (seen.left > 0) oilBody(ctx, glass, s, top); } else {
      const lifted = seen.lift * (glass.id === 'flour' ? 1 : glass.id === 'cube' ? 0 : 0.75);
      const inBed = glass.id === 'flour' ? seen.left * (1 - glass.afloat) : glass.id === 'cube' ? seen.left * 0.5 * (1 - glass.size) * (glass.state === 'full' ? 2 : 1) : seen.left * (1 - lifted);
      if (glass.soluble && glass.state === 'dissolving' && !glass.stir) streaks(ctx, s, glass);
      if (inBed > 0.004) heap(ctx, glass, inBed, g);
      if (glass.id === 'cube' && (glass.left > 0 || s.pour)) cubes(ctx, glass, s, top, true);
      if (lifted > 0.02 && glass.id !== 'flour' && seen.left > 0.02) grains(ctx, glass, s, top, lifted, g);
      if (glass.id === 'flour' && seen.left > 0) cloud(ctx, glass, s, top);
    }
    if (s.pour) stream(ctx, glass, s, top, true);
    if (s.spoon > 0) stirrer(ctx, s, top, true);
    // the light in the corners of the water, over everything in it
    const shade = ctx.createLinearGradient(sx(-RX), 0, sx(RX), 0);
    shade.addColorStop(0, 'rgba(12,48,66,0.42)');
    shade.addColorStop(0.1, 'rgba(12,48,66,0.06)');
    shade.addColorStop(0.16, 'rgba(255,255,255,0.16)');
    shade.addColorStop(0.22, 'rgba(255,255,255,0.03)');
    shade.addColorStop(0.88, 'rgba(12,48,66,0.04)');
    shade.addColorStop(1, 'rgba(12,48,66,0.42)');
    foot(ctx, top);
    ctx.fillStyle = shade;
    ctx.fill();
    ctx.restore();
  }

  function surface(ctx, glass, s, top) {
    const { k } = place, x = sx(0), y = sy(top), a = RX * k, b = RI * BACK * k;
    ctx.beginPath();
    ctx.ellipse(x, y, a, b, 0, 0, Math.PI * 2);
    const skin = ctx.createLinearGradient(x - a, y - b, x + a * 0.6, y + b);
    const cloudy = glass.id === 'flour' ? clamp(glass.afloat * seen.left * 0.3, 0, 0.75) : 0, oil = glass.id === 'oil' && seen.left > 0 && seen.lift < 0.8;
    const mix = (c, w) => c.map((v, i) => Math.round(v + ([238, 226, 198][i] - v) * w));
    const c1 = oil ? [250, 222, 120] : mix([214, 232, 238], cloudy), c2 = oil ? [222, 160, 30] : mix([120, 168, 188], cloudy);
    skin.addColorStop(0, `rgba(${c1},0.88)`);
    skin.addColorStop(1, `rgba(${c2},0.80)`);
    ctx.fillStyle = skin;
    ctx.fill();
    if (glass.stir && s.spoon > 0.5) {
      ctx.lineWidth = Math.max(1, k * 0.05);
      for (let i = 0; i < 4; i++) {
        const q = 0.9 - i * 0.2, from = s.angle - i * 0.7;
        ctx.strokeStyle = `rgba(255,255,255,${0.5 - i * 0.08})`;
        ctx.beginPath();
        ctx.ellipse(x, y + i * b * 0.04, a * q, b * q, 0, -from, -from + 1.9);
        ctx.stroke();
      }
    }
    if (s.pour && s.pour.t > 0.4) {
      const t = s.pour.t - 0.4;
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 2; i++) {
        const q = clamp(t * 0.9 - i * 0.22, 0, 1);
        if (!q) continue;
        ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - q)})`;
        ctx.beginPath();
        ctx.ellipse(x, y, a * q, b * q, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    // the bright line where the water meets the glass
    ctx.lineWidth = Math.max(1.4, k * 0.06);
    ctx.strokeStyle = 'rgba(248,253,255,0.92)';
    ctx.beginPath();
    ctx.ellipse(x, y, a, b, 0, 0, Math.PI);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(225,240,246,0.55)';
    ctx.beginPath();
    ctx.ellipse(x, y, a, b, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(16,62,84,0.5)';
    ctx.beginPath();
    ctx.ellipse(x, y + Math.max(1.4, k * 0.06), a, b, 0, 0.05, Math.PI - 0.05);
    ctx.stroke();
  }

  function above(ctx, glass, s, top) {
    if (s.spoon > 0) stirrer(ctx, s, top, false);
    if (!s.pour) return;
    if (glass.id === 'cube') cubes(ctx, glass, s, top, false);
    else { stream(ctx, glass, s, top, false); pouringSpoon(ctx, glass, s); }
  }

  /**
   * Grains at the bottom: a mound, and under it a layer from wall to wall when there is much of it. Every column of the
   * picture is filled from the front to the back, so that the near side covers the far side.
   */
  function heap(ctx, glass, grams, g) {
    const { k } = place, q = Math.min(2, window.devicePixelRatio || 1) * k, volume = (grams * THINGS[glass.id].solid) / 0.6;
    const key = `${glass.id} ${volume.toPrecision(3)} ${seen.flat.toFixed(2)} ${q.toFixed(1)} ${glass.size.toFixed(1)}`;
    if (bed.key !== key) {
      const steep = 0.3 - 0.17 * seen.flat, most = RI - 0.05;
      const r = Math.min(most, Math.cbrt(volume / (1.428 * steep))), over = (volume - 1.428 * steep * r ** 3) / AREA, layer = over > 0.002 ? over : 0, high = steep * r;
      const cols = Math.ceil(2 * RX * q), rows = Math.ceil((layer + high) * UP * q + 2 * most * BACK * q) + 3;
      const c = bed.canvas ?? document.createElement('canvas');
      c.width = cols; c.height = rows;
      const cc = c.getContext('2d'), image = cc.createImageData(cols, rows), d = image.data, reach = layer > 0 ? most : r;
      const thin = glass.soluble ? clamp(glass.size * 1.6, 0.25, 1) : 1;
      for (let col = 0; col < cols; col++) {
        const xa = (col + 0.5) / q - RX;
        let t = xa / RX;
        for (let i = 0; i < 4; i++) t -= (1.2 * t - 0.2 * t ** 3 - xa / RX) / (1.2 - 0.6 * t * t);
        const x = t * RI;
        if (Math.abs(x) >= reach) continue;
        const half = Math.sqrt(reach * reach - x * x), dy = 0.45 / (q * BACK);
        let drawn = Math.round((-half * BACK + most * BACK) * q); // rows filled so far, counted from the bottom
        for (let y = -half; y <= half; y += dy) {
          const p = Math.sqrt(x * x + y * y) / r, z = layer + (p < 1 ? high * (1 - p * p) ** 1.2 : 0), v = Math.round((z * UP + (y + most) * BACK) * q);
          if (v < drawn) continue;
          const slope = p < 1 ? (2.4 * high * p * (1 - p * p) ** 0.2) / r : 0, nx = p > 0 ? (slope * x) / (p * r) : 0, ny = p > 0 ? (slope * y) / (p * r) : 0;
          const face = y === -half && layer > 0, light = face ? 0.86 - 0.08 * (x / RI) - 0.1 * Math.abs(x / RI) ** 6 : clamp((0.64 - nx * 0.75 - ny * 0.55) / Math.sqrt(1 + slope * slope) + 0.16, 0.38, 1.02);
          for (; drawn <= v; drawn++) {
            const row = rows - 1 - drawn;
            if (row < 0) break;
            const n = NOISE[((col * 1) & 255) + (((row + drawn * 3) & 255) << 8)], n2 = NOISE[((col >> 1) & 255) + ((((rows - drawn) >> 1) & 255) << 8)];
            const at = (row * cols + col) * 4, l = light + ((n - 0.5) * g.rough) / 150 + ((n2 - 0.5) * g.rough) / 190;
            const rim = p > 0.86 && !layer ? clamp((1 - p) * 7.2 + (n - 0.5) * 0.9, 0, 1) : 1;
            d[at] = g.color[0] * l; d[at + 1] = g.color[1] * l; d[at + 2] = g.color[2] * l; d[at + 3] = 255 * rim * thin;
          }
        }
      }
      cc.putImageData(image, 0, 0);
      bed = { key, canvas: c, w: cols / q, h: rows / q, low: -most * BACK };
    }
    ctx.drawImage(bed.canvas, sx(-RX), sy(FLOOR) - (bed.h + bed.low) * k, bed.w * k, bed.h * k);
  }

  function cubes(ctx, glass, s, top, wet) {
    const { k } = place, n = Math.max(1, Math.round((s.pour?.id === 'cube' ? s.pour.grams : glass.portion) / 5)), y = s.pour ? 1 : glass.size;
    if (!s.pour && glass.state === 'full') return;
    const spin = glass.stir ? s.angle * 0.5 : s.rest;
    const list = cubePlaces(n).map(([px, py], i) => {
      let z = FLOOR;
      if (s.pour) { const t = s.pour.t - i * 0.1; z = Math.max(FLOOR, 14.6 - 165 * Math.max(0, t) ** 2); if (z < top - 1.7) z = Math.max(FLOOR, top - 1.7 - Math.max(0, t - 0.28) * 14); if (t < 0) z = 99; }
      const c = Math.cos(spin), q = Math.sin(spin);
      return { x: px * c - py * q, y: px * q + py * c, z };
    }).sort((a, b) => b.y - a.y);
    for (const c of list) {
      const isWet = c.z < top - 0.6;
      if (isWet !== wet) continue;
      const x = wet ? lens(c.x) : c.x, stage = y > 0.86 ? 0 : y > 0.62 ? 1 : 2, w = wet ? 1.14 : 1;
      if (wet && c.z < FLOOR + 0.1) { ctx.fillStyle = 'rgba(10,40,55,0.28)'; ctx.beginPath(); ctx.ellipse(sx(x), sy(FLOOR, c.y) + 1, 1.05 * y * w * k, 0.32 * y * k, 0, 0, Math.PI * 2); ctx.fill(); }
      block(ctx, stage, sx(x), sy(c.z, c.y), 1.7 * y, w, wet ? clamp(y * 2.4, 0, 1) : 1);
    }
  }
  /** One cube of a given edge (cm), standing with the middle of its foot at x, y. */
  function block(ctx, stage, x, y, edge, wide, alpha, k = place.k) {
    const at = [-2.8, 0, 2.6][stage], own = [1.7, 1.52, 1.22][stage], q = (edge / own) * k;
    ctx.globalAlpha = alpha;
    if (img.cubes) { const p = img.cubes.naturalWidth / 8.4; ctx.drawImage(img.cubes, (at - 1.4 + 4.2) * p, 0, 2.8 * p, 2.8 * p, x - 1.4 * q * wide, y - 2.2 * q, 2.8 * q * wide, 2.8 * q); } else {
      const h = 1.7 * q;
      ctx.fillStyle = '#eef2f4';
      ctx.fillRect(x - h / 2, y - h, h, h);
      ctx.strokeStyle = '#9fb0b8';
      ctx.lineWidth = 1;
      ctx.strokeRect(x - h / 2, y - h, h, h);
    }
    ctx.globalAlpha = 1;
  }

  function streaks(ctx, s, glass) { // sugar water is heavier than water and flows away from the piece in thin, shaky veils
    const { k } = place, wide = 1.1 + Math.cbrt(glass.left) * 0.7;
    ctx.lineWidth = Math.max(1, k * 0.09);
    for (let i = 0; i < 9; i++) {
      const u = (i / 8 - 0.5) * 2, x = u * Math.min(3, wide), z0 = 1.5 - Math.abs(u) * 0.9, t = s.t * 0.9 + i;
      ctx.strokeStyle = i % 2 ? 'rgba(255,255,255,0.13)' : 'rgba(10,45,62,0.12)';
      ctx.beginPath();
      for (let j = 0; j <= 10; j++) ctx.lineTo(sx(lens(x + u * j * 0.07) + 0.1 * Math.sin(j * 0.9 - t * 2.2)), sy(FLOOR + z0 * (1 - j / 10) + 0.1, -0.6));
      ctx.stroke();
    }
  }

  function grains(ctx, glass, s, top, lifted, g) {
    const { k } = place, n = Math.round(clamp(25 + seen.left * 6, 0, swirl.length)), soluble = glass.soluble, size = Math.max(1.3, k * 0.062) * (soluble ? clamp(glass.size * 1.3, 0.35, 1) : 1), high = top - FLOOR - 0.35;
    for (let i = 0; i < n; i++) {
      const p = swirl[i], a = p.a + s.angle * (p.w / 4.6), r = Math.min(RI - 0.2, p.r), z = FLOOR + 0.15 + p.z * high * lifted * (glass.id === 'sand' ? 0.6 : 0.9);
      const y = Math.sin(a) * r, l = 0.72 + 0.28 * (0.5 - y / (2 * RI)) + (NOISE[i] - 0.5) * (g.rough / 160);
      ctx.fillStyle = `rgb(${g.color.map((c) => Math.round(Math.min(255, c * l)))})`;
      const w = size * p.s;
      ctx.fillRect(sx(lens(Math.cos(a) * r)) - w, sy(z, y) - w, 2 * w, 2 * w);
    }
  }

  function cloud(ctx, glass, s, top) {
    const { k } = place, thick = (glass.afloat * seen.left) / glass.volume, full = 1 - Math.exp(-thick * 70);
    foot(ctx, top);
    const g = ctx.createLinearGradient(0, sy(top), 0, sy(FLOOR));
    g.addColorStop(0, `rgba(238,228,204,${full * (glass.stir ? 0.95 : 0.55 + 0.4 * glass.afloat)})`);
    g.addColorStop(1, `rgba(234,221,192,${full * 0.97})`);
    ctx.fillStyle = g;
    ctx.fill();
    if (full < 0.12) return;
    for (let i = 0; i < 9; i++) { // thicker and thinner places
      const a = i * 2.4 + s.t * (glass.stir ? 2.2 : 0.12), r = 0.6 + (i % 4) * 0.7, x = sx(lens(Math.cos(a) * r)), y = sy(FLOOR + 0.5 + ((i * 5) % 9) / 9 * (top - FLOOR - 0.8)), R = (0.7 + (i % 3) * 0.35) * k;
      const p = ctx.createRadialGradient(x, y, 0, x, y, R);
      p.addColorStop(0, i % 2 ? `rgba(255,250,236,${0.3 * full})` : `rgba(196,180,146,${0.22 * full})`);
      p.addColorStop(1, 'rgba(255,250,236,0)');
      ctx.fillStyle = p;
      ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    }
  }

  function oilBody(ctx, glass, s, top) {
    const { k } = place, volume = seen.left * THINGS.oil.solid, layer = Math.max((volume * (1 - glass.afloat)) / AREA, 0.06 * (1 - glass.afloat));
    const y = sy(top), b = RI * BACK * k;
    ctx.beginPath(); // between the front edges of the oil and of the water below it
    ctx.ellipse(sx(0), y, RX * k, b, 0, 0, Math.PI);
    ctx.ellipse(sx(0), y + layer * UP * k, RX * k, b, 0, Math.PI, 0, true);
    ctx.closePath();
    const g = ctx.createLinearGradient(sx(-RX), 0, sx(RX), 0);
    g.addColorStop(0, 'rgba(176,112,10,0.92)');
    g.addColorStop(0.25, 'rgba(250,206,72,0.86)');
    g.addColorStop(0.7, 'rgba(238,176,40,0.84)');
    g.addColorStop(1, 'rgba(168,104,8,0.92)');
    ctx.fillStyle = g;
    ctx.fill();
    const n = Math.round(drops.length * clamp(glass.afloat * (0.4 + seen.left / 30), 0, 1));
    for (let i = 0; i < n; i++) {
      const p = drops[i], a = p.a + s.angle * 0.9, up = glass.stir ? p.z : 1 - (1 - p.z) * glass.afloat, py = Math.sin(a) * p.r, x = sx(lens(Math.cos(a) * p.r)), yy = sy(FLOOR + 0.2 + up * (top - FLOOR - 0.5), py), r = p.s * k * (0.8 + seen.left / 60);
      ctx.beginPath();
      ctx.arc(x, yy, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(244,190,52,0.88)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x - r * 0.3, yy - r * 0.35, r * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,248,214,0.8)';
      ctx.fill();
    }
  }

  function stream(ctx, glass, s, top, wet) {
    const g = GRAINS[glass.id], { k } = place, size = Math.max(1.1, k * (glass.id === 'oil' ? 0.11 : 0.055));
    ctx.fillStyle = `rgba(${g.color.map((c) => Math.round(c * (wet ? 0.92 : 1)))},0.95)`;
    for (const p of falling) {
      if (s.pour.t < p.at || p.gone || p.z < top !== wet || (wet && glass.id === 'oil')) continue;
      const w = size * p.s, h = wet ? w : w * 1.8;
      ctx.fillRect(sx(wet ? lens(p.x) : p.x) - w, sy(p.z, p.y) - h, 2 * w, 2 * h);
    }
  }
  function pouringSpoon(ctx, glass, s) {
    const { k } = place, t = s.pour.t, turn = clamp((t - 0.18) / 0.35, 0, 1), big = s.pour.grams > 15 ? 1.45 : 1, away = clamp((t - 0.95) / 0.25, 0, 1);
    ctx.save();
    ctx.globalAlpha = Math.min(1, t * 9) * (1 - away);
    ctx.translate(sx(1.3 + away), sy(12.6 + big * 0.2));
    ctx.rotate(-turn * 1.05);
    const empty = clamp((t - 0.45) / 0.4, 0, 1), base = ctx.globalAlpha;
    if (empty > 0) spoon(ctx, 'empty', 0, 0, k * big, 10.4);
    ctx.globalAlpha = base * (1 - empty);
    if (empty < 1) spoon(ctx, glass.id, 0, 0, k * big, 10.4);
    ctx.restore();
  }
  /** A spoon with something on it; its bowl at x, y. long: how much of it, in cm to the right of the bowl. */
  function spoon(ctx, what, x, y, k, long) {
    if (img.spoons) { const p = img.spoons.naturalWidth / 12.4; ctx.drawImage(img.spoons, 0, 3.6 * ROW[what] * p, (long + 2) * p, 3.6 * p, x - 2 * k, y - 1.9 * k, (long + 2) * k, 3.6 * k); return; }
    ctx.lineWidth = 0.25 * k;
    ctx.strokeStyle = '#97a3aa';
    ctx.beginPath();
    ctx.moveTo(x + 1.5 * k, y);
    ctx.lineTo(x + long * k, y - 0.6 * k);
    ctx.stroke();
    if (what !== 'empty') { ctx.fillStyle = `rgb(${GRAINS[what].color})`; ctx.beginPath(); ctx.ellipse(x, y, 1.5 * k, 0.8 * k, 0, Math.PI, 0); ctx.fill(); }
    ctx.fillStyle = '#aeb9bf';
    ctx.beginPath();
    ctx.ellipse(x, y, 1.65 * k, 0.6 * k, 0, 0, Math.PI);
    ctx.fill();
  }

  function stirrer(ctx, s, top, wet) {
    const { k } = place, bx = 1.15 * Math.cos(s.angle), by = 1.5 * Math.sin(s.angle), out = (1 - s.spoon) * 9, zb = FLOOR + 1.85 + out, slant = Math.tan((12 * Math.PI) / 180);
    const line = sy(top, by), at = bx + (top - zb) * slant; // where the handle goes through the surface
    ctx.save();
    ctx.beginPath();
    if (wet) { if (zb > top) { ctx.restore(); return; } ctx.rect(place.photo.x, line, place.photo.w, 999); } else ctx.rect(place.photo.x, -99, place.photo.w, line + 99);
    ctx.clip();
    ctx.globalAlpha = (wet ? 0.86 : 1) * clamp(s.spoon * 3, 0, 1);
    const shift = wet ? lens(at) - at : 0;
    if (img.stir) ctx.drawImage(img.stir, sx(bx + shift - 1.6 * (wet ? 1.12 : 1)), sy(zb, by) - (14.6 - 1.17) * k, 5.2 * k * (wet ? 1.12 : 1), 15.4 * k);
    else { ctx.lineWidth = 0.3 * k; ctx.strokeStyle = '#a5b1b8'; ctx.beginPath(); ctx.moveTo(sx(bx + shift), sy(zb, by)); ctx.lineTo(sx(bx + shift + 12 * slant), sy(zb + 12, by)); ctx.stroke(); }
    ctx.restore();
  }

  // The thermometer: a thin steel probe over the brim, with a display.
  function probeRod(ctx, wet) {
    const { k } = place, a = wet ? [lens(-2.35), FLOOR + 0.35] : [-2.35, FLOOR + 0.35], b = [-3.72, BRIM + 0.12];
    const g = ctx.createLinearGradient(sx(a[0]), 0, sx(a[0]) + 0.3 * k, 0);
    g.addColorStop(0, '#dfe7ea');
    g.addColorStop(1, '#8b99a1');
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(2.2, 0.13 * k);
    ctx.strokeStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx(a[0]), sy(a[1], 0.6));
    ctx.lineTo(sx(wet ? lens(-3.35) : b[0]), sy(b[1], 0.3));
    ctx.stroke();
    ctx.lineCap = 'butt';
  }
  function probe(ctx, glass, top, head) {
    const { k } = place;
    if (!head) { probeRod(ctx, false); return; }
    const w = clamp(2.75 * k, 58, 90), h = w * 0.44, x = clamp(sx(-4.35) - w / 2, place.photo.x + 5, 9999), y = sy(BRIM + 0.35) - h;
    ctx.fillStyle = 'rgba(10,30,40,0.25)';
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 3, w, h, h * 0.35);
    ctx.fill();
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#f8fafb');
    g.addColorStop(1, '#c3ccd1');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, h * 0.35);
    ctx.fill();
    ctx.fillStyle = '#0d1820';
    ctx.beginPath();
    ctx.roundRect(x + w * 0.09, y + h * 0.16, w * 0.82, h * 0.68, 4);
    ctx.fill();
    font(ctx, h * 0.52, 700, LCD);
    ctx.textAlign = 'center';
    ctx.fillStyle = glass.T >= 50 ? '#ffb07a' : glass.T >= 30 ? '#ffe08a' : '#8fd8ff';
    ctx.fillText(`${num(glass.T)} °C`, x + w / 2, y + h * 0.69, w * 0.78);
    ctx.textAlign = 'left';
  }

  // Marks of the glass: read them at the front edge of the water.
  function marks(ctx) {
    const { k } = place;
    for (const ml of [100, 200, 300]) {
      const z = FLOOR + ml / AREA, from = 1.5, to = 2.45;
      ctx.lineWidth = Math.max(1.5, 0.05 * k);
      ctx.strokeStyle = 'rgba(255,255,255,0.95)';
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) { const x = from + ((to - from) * i) / 6; ctx.lineTo(sx(x), sy(z, -Math.sqrt(RI * RI - x * x))); }
      ctx.stroke();
      write(ctx, ml === 300 ? '300 mL' : num(ml), sx(from) - 4, sy(z, -Math.sqrt(RI * RI - from * from)) + 1.5, clamp(k * 0.42, 11, 14), '#ffffff', 'right', 700, 'rgba(18,56,74,0.75)');
    }
  }

  function steam(ctx, glass, s, top) {
    const { k } = place, strong = clamp((glass.T - 40) / 50, 0, 1) * 0.34;
    for (let i = 0; i < 12; i++) {
      const life = (s.t * 0.13 + i / 12) % 1, x = sx(Math.sin(i * 2.4) * 2.2 + Math.sin(s.t * 0.7 + i) * 0.5 * life + 0.6 * life), y = sy(top + 0.6 + life * (15 - top)), r = (0.8 + 1.5 * life) * k;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,255,255,${strong * Math.sin(Math.PI * life)})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
  }

  function stopwatch(ctx, glass, s) {
    const { x, y, w, h } = place.watch;
    ctx.fillStyle = '#5b6770';
    ctx.beginPath();
    ctx.roundRect(x + w / 2 - 9, y - 9, 18, 11, 3);
    ctx.fill();
    ctx.fillStyle = 'rgba(10,30,40,0.28)';
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 4, w, h, 14);
    ctx.fill();
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#46525b');
    g.addColorStop(1, '#232c33');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    ctx.fillStyle = '#c9d8c5';
    ctx.beginPath();
    ctx.roundRect(x + 8, y + 8, w - 16, h - 16, 6);
    ctx.fill();
    const size = h * 0.44;
    font(ctx, size, 700, LCD);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#17241c';
    ctx.fillText(clockText(glass.clock), x + w / 2, y + h / 2 + size * 0.35, w - 22);
    ctx.textAlign = 'left';
    const small = place.phone ? 11 : 12.5, fast = glass.busy && !s.paused && !s.pour ? T(`${num(roundPace(glass.pace()))}× faster`, `${num(roundPace(glass.pace()))}× lebih cepat`) : T('min : s', 'menit : detik');
    write(ctx, fast, x + w / 2, y + h + small + 2, small, '#ffffff', 'center', 600, 'rgba(24,52,66,0.7)', w + 20);
  }
  const roundPace = (v) => (v <= 20 ? v : v < 100 ? Math.round(v / 10) * 10 : Math.round(v / 100) * 100);

  function magnified(ctx, glass, s, top) {
    const { x, y, r } = place.lens, { k, phone } = place, half = clamp(glass.left > 0 ? 0.5 : 0.9, 0, (top - FLOOR) * 0.8);
    const at = { x: sx(1.55), y: glass.id === 'oil' && seen.left ? sy(top - 0.25, -2.6) : sy(FLOOR + half, -1.6) };
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(at.x, at.y, 6, 0, Math.PI * 2);
    const d = Math.hypot(x - at.x, y - at.y), nx = (x - at.x) / d, ny = (y - at.y) / d;
    for (const side of [-1, 1]) { ctx.moveTo(at.x - ny * side * 6, at.y + nx * side * 6); ctx.lineTo(x - ny * side * r, y + nx * side * r); }
    ctx.stroke();
    s.particles.draw(ctx, x, y, r);
    const size = phone ? 11 : 13, lines = [['water', T('water particle', 'partikel air')]];
    if (glass.added || s.particles.has()) lines.push(['thing', FAMILY[THINGS[glass.id].family]()]);
    font(ctx, size, 600);
    const wide = Math.max(...lines.map((l) => ctx.measureText(l[1]).width)) + 30, bx = clamp(x - wide / 2, 0, place.photo.x + place.photo.w - wide - 3), by = y + r + 8;
    ctx.fillStyle = 'rgba(13,37,54,0.82)';
    ctx.beginPath();
    ctx.roundRect(bx, by, wide, lines.length * (size + 5) + 7, 7);
    ctx.fill();
    lines.forEach(([what, text], i) => { const ly = by + 6 + (i + 0.5) * (size + 5); s.particles.token(ctx, what, bx + 13, ly - 1, what === 'water' ? 4.4 : 6); write(ctx, text, bx + 24, ly + size * 0.34, size, '#ffffff'); });
  }
  const FAMILY = {
    sugar: () => T('sugar particle', 'partikel gula'), salt: () => T('salt particle', 'partikel garam'), sand: () => T('piece of a sand grain', 'bagian butir pasir'),
    flour: () => T('piece of a flour grain', 'bagian butir tepung'), oil: () => T('oil particle', 'partikel minyak'),
  };

  function shelf(ctx, glass, s) {
    const { shelf: a, phone } = place, back = ctx.createLinearGradient(a.x, a.y, a.x + a.w * 0.4, a.y + a.h);
    back.addColorStop(0, '#edf2f3');
    back.addColorStop(1, '#cdd9dc');
    ctx.fillStyle = back;
    ctx.fillRect(a.x, a.y, a.w, a.h);
    const size = phone ? 11 : 12.5, foot = size * (phone ? 1.3 : 1.5) + 9;
    for (let r = 0; r < a.rows; r++) {
      const y = a.y + ((r + 1) * a.h) / a.rows - foot, g = ctx.createLinearGradient(0, y, 0, y + 6);
      g.addColorStop(0, '#caa074');
      g.addColorStop(1, '#94683f');
      ctx.fillStyle = 'rgba(40,50,50,0.13)';
      ctx.fillRect(a.x + 4, y + 5, a.w - 4, 5);
      ctx.fillStyle = g;
      ctx.fillRect(a.x, y, a.w, 6);
    }
    SHELF.forEach((id, i) => {
      const t = tile(i), base = t.y + t.h - foot, on = id === glass.id;
      if (on) {
        ctx.fillStyle = 'rgba(37,99,235,0.14)';
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(t.x + 3, t.y + 3, t.w - 6, t.h - 5, 7);
        ctx.fill();
        ctx.stroke();
      }
      const k = Math.min((t.w - 14) / 6.2, (t.h - foot - 6) / 2.3);
      if (id === 'cube') block(ctx, 0, t.x + t.w / 2, base + 1, 1.7, 1, 1, k * 1.25);
      else spoon(ctx, id, t.x + t.w / 2 - 1.1 * k, base - 0.62 * k, k, 4.2);
      write(ctx, tr(NAMES[id]), t.x + t.w / 2, t.y + t.h - (phone ? 6 : 8), size, '#22303a', 'center', on ? 700 : 600, null, t.w - 10);
    });
    if (!phone) { ctx.fillStyle = 'rgba(30,50,60,0.35)'; ctx.fillRect(a.x + a.w - 1, 0, 1, a.h); }
  }

  return {
    pour, step, settle, refresh, draw,
    ready: () => Object.keys(img).length === Object.keys(url).length,
    /** The thing on the shelf at this place, or null. */
    hit(x, y) { layout(); const i = SHELF.findIndex((_, n) => { const t = tile(n); return x >= t.x && x < t.x + t.w && y >= t.y && y < t.y + t.h; }); return i < 0 ? null : SHELF[i]; },
  };
}

export const aspect = (w) => (w < 600 ? w / (Math.round(w * 0.93) + 2 * Math.round(w * 0.205)) : 1 / 0.6);

export function clockText(seconds) {
  const s = Math.round(seconds), h = Math.floor(s / 3600);
  const two = (v) => String(v).padStart(2, '0');
  return h ? `${h}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}` : `${Math.floor(s / 60)}:${two(s % 60)}`;
}
