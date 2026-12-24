// The model volcano: magma with bubbles in the pipe, the eruption that comes out, and the mountain that many eruptions build.
// `v` is how sticky the magma is and `g` how much gas it holds, both from 0 to 1. Not to scale, and time runs very fast.
import { getLocale } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mix = (a, b, f) => a + (b - a) * f;
const rgb = (a, b, f) => `rgb(${a.map((c, i) => Math.round(mix(c, b[i], f))).join(',')})`;
const smooth = (a, b, x) => { const f = clamp((x - a) / (b - a)); return f * f * (3 - 2 * f); };

/** The gas that cannot leave the magma on its way up: little gas, or runny magma, leaves little behind. */
export const trapped = (v, g) => g * (0.25 + 0.75 * v);

/** What comes out: quiet flows, a fountain of lava, a growing dome, a dome that breaks into glowing clouds, or a column of ash. */
export function eruptionOf(v, g) {
  const t = trapped(v, g);
  if (v < 0.5) return t < 0.2 ? 'flow' : 'fountain';
  return t < 0.2 ? 'dome' : t < 0.4 ? 'cloud' : 'ash';
}

// The mountains, as heights over x = −1 … 1 (parts of half the width of the scene). The slopes are those of real ones:
// about 7° for the shield, and about 32° near the top of the cones.
const SHAPES = {
  flow: (x) => 0.125 * Math.max(0, 1 - x / 0.98) ** 0.95,
  fountain: (x) => (x < 0.075 ? 0.145 + 0.3 * (x - 0.075) : 0.145 - (x - 0.075) * 0.62),
  ash: (x) => (x < 0.035 ? 0.315 : 0.33 * Math.max(0, 1 - x / 0.9) ** 1.65),
  dome: (x) => 0.09 * Math.max(0, 1 - x / 0.62) ** 1.7 + 0.13 * Math.max(0, 1 - (x / 0.19) ** 2) ** 0.7, // a steep lump on a low skirt of broken stones
};
const HOME = { flow: [0.15, 0.1], fountain: [0.25, 0.85], ash: [0.78, 0.75], dome: [0.85, 0.12] }; // where in (v, g) each shape is pure
const KINDS = Object.keys(SHAPES), N = 160;

export function volcanoModel() {
  const st = {};
  const reset = () => Object.assign(st, { w: { flow: 0, fountain: 0, ash: 0, dome: 0 }, grown: 0, fall: 0, falling: false, lake: 0, young: 0, on: 0, t: 0, smoke: [], sparks: [], flows: 0, done: false, due: 0, family: '' });
  reset();

  // The lens: bubbles on their way up the pipe, y = 0 deep and 1 at the opening
  const bubbles = Array.from({ length: 90 }, (_, i) => ({ y: (i * 0.618) % 1, x: ((Math.sin(i * 78.23) * 437.58) % 1), size: 0.7 + ((i * 7) % 11) / 16, rank: (i + 0.5) / 90 }));

  function weights(v, g) {
    const out = {};
    let sum = 0;
    for (const k of KINDS) { const [a, b] = HOME[k]; out[k] = Math.exp(-((v - a) ** 2 + (g - b) ** 2) / 0.05); sum += out[k]; }
    for (const k of KINDS) out[k] /= sum;
    return out;
  }

  /** Height of the mountain at x (−1 … 1). */
  function heightAt(x) {
    const a = Math.abs(x);
    let h = 0;
    for (const k of KINDS) h += st.w[k] * Math.max(0, SHAPES[k](a));
    h *= st.grown;
    if (st.fall > 0) { // the middle has sunk: a flat floor with steep walls
      const floor = 0.035, wall = smooth(0.25, 0.32, a), rim = h;
      h = mix(h, Math.min(h, mix(floor, rim, wall)), sunk());
      if (st.young > 0 && a < 0.18) h = Math.max(h, floor + st.young * (0.1124 - Math.max(0.02, a) * 0.62));
    }
    return h;
  }
  /** How far the ground above the chamber has sunk (0 … 1): the magma goes first, the roof follows. */
  const sunk = () => smooth(0.2, 1, st.fall);
  const canFall = (v, g) => eruptionOf(v, g) === 'ash' && st.grown > 0.6 && !st.fall && st.on > 0.5;

  function step(dt, { v, g, erupting }) {
    st.t += dt;
    const kind = eruptionOf(v, g), t = trapped(v, g);
    st.on += Math.sign((erupting ? 1 : 0) - st.on) * Math.min(Math.abs((erupting ? 1 : 0) - st.on), dt / 0.6);
    if (erupting && !st.fall && !st.falling) {
      const family = kind === 'cloud' ? 'ash' : kind;
      if (st.family && st.family !== family) { st.grown = 0; st.sparks = []; } // another kind of eruption builds its own mountain, from flat land
      st.family = family;
      const goal = kind === 'cloud' ? { flow: 0, fountain: 0, ash: 0.8, dome: 0.2 } : weights(v, g), f = st.grown < 0.02 ? 1 : 1 - Math.exp(-dt / 1.4);
      for (const k of KINDS) st.w[k] = mix(st.w[k], goal[k], f);
      st.grown = Math.min(1, st.grown + dt / 7);
    }
    if (st.falling) { st.fall = Math.min(1, st.fall + dt / 5); if (st.fall >= 1) st.falling = false; }
    if (st.fall >= 1 && !erupting) st.lake = Math.min(1, st.lake + dt / 4);
    if (st.fall >= 1 && erupting) st.young = Math.min(1, st.young + dt / 7);
    st.flows = mix(st.flows, erupting && kind !== 'ash' ? 1 : 0, 1 - Math.exp(-dt / 1.6));
    for (const b of bubbles) { // in runny magma a bubble overtakes the magma, in sticky magma it is carried along
      b.y += dt * (0.1 + 0.62 * (1 - v) ** 2) * (0.55 + 0.45 * erupting); // all alike, so that they stay spread out evenly
      if (b.y > 1) b.y -= 1;
    }
    // smoke and ash
    const vent = heightAt(0);
    const rate = st.on * (kind === 'ash' ? 30 : kind === 'cloud' ? 14 : kind === 'fountain' ? 7 : 2.4);
    st.due = (st.due || 0) + dt * rate;
    while (st.due > 1) {
      st.due -= 1;
      if (st.smoke.length > 170) continue;
      const power = kind === 'ash' ? 0.5 + 0.9 * (t - 0.4) : kind === 'cloud' ? 0.2 : 0.13;
      const r = Math.random();
      if (kind === 'cloud' && r < 0.7) { // a glowing cloud that runs down the side
        const side = Math.sin(st.t * 0.45) > 0 ? 1 : -1;
        st.smoke.push({ down: side, x: side * 0.02, y: vent, u: 0.3 + 0.12 * Math.random(), r: 0.016, grow: 0.028, age: 0, life: 2.4 + Math.random(), dark: 0.55, sprite: st.smoke.length % 3, a: 0.9 });
      } else st.smoke.push({ x: (Math.random() - 0.5) * 0.03, y: vent + 0.01, u: (Math.random() - 0.5) * 0.05, up: power * (0.75 + 0.5 * Math.random()), r: kind === 'ash' ? 0.04 : 0.02, grow: kind === 'ash' ? 0.085 : 0.032, age: 0, life: kind === 'ash' ? 5 : 3.2, dark: kind === 'ash' ? 0.75 : kind === 'cloud' ? 0.5 : 0.12, sprite: Math.floor(Math.random() * 3), a: kind === 'flow' ? 0.35 : kind === 'dome' ? 0.45 : kind === 'fountain' ? 0.5 : 0.95 });
    }
    for (const q of st.smoke) {
      q.age += dt;
      q.r += q.grow * dt;
      if (q.down) { q.x += q.down * q.u * dt; q.y = heightAt(q.x) + q.r * 0.55; q.u *= 1 - 0.18 * dt; }
      else { q.up *= 1 - 0.32 * dt; q.y += q.up * dt; q.x += (q.u * (1 + q.age) - 0.03 - 0.035 * q.age) * dt; }
    }
    st.smoke = st.smoke.filter((q) => q.age < q.life);
    // glowing drops
    if (kind === 'fountain' && st.on > 0.2) {
      const many = Math.round(dt * 95 * st.on) || (Math.random() < dt * 95 ? 1 : 0);
      for (let i = 0; i < many && st.sparks.length < 230; i++) {
        const power = (0.32 + 0.38 * t) * (0.55 + 0.45 * Math.random()), a = (Math.random() - 0.5) * 0.62;
        st.sparks.push({ x: 0, y: vent, vx: Math.sin(a) * power, vy: Math.cos(a) * power, age: 0, r: 0.6 + Math.random() });
      }
    }
    for (const s of st.sparks) {
      if (s.lies) { s.age += dt; continue; }
      s.vy -= 0.36 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.age += dt;
      if (s.vy < 0 && s.y <= heightAt(s.x)) { s.y = heightAt(s.x); s.lies = true; }
    }
    st.sparks = st.sparks.filter((s) => s.age < (s.lies ? 3.2 : 4));
  }

  // ---- Pictures
  let puffs = null;
  function makePuffs() { // lumps of smoke, lit from the upper left, once in light grey and once in dark
    puffs = [0, 1, 2].map((k) => ['light', 'dark'].map((tone) => {
      const c = document.createElement('canvas'), R = 64;
      c.width = c.height = 2 * R;
      const q = c.getContext('2d'), base = tone === 'dark' ? [92, 84, 78] : [236, 236, 238], shade = tone === 'dark' ? [44, 40, 38] : [168, 174, 186], light = tone === 'dark' ? [156, 146, 136] : [255, 255, 255];
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4 + k, d = 40 * Math.sqrt(i / 26), x = R + Math.cos(a) * d, y = R + Math.sin(a) * d, r = 22 - i * 0.35, up = (R - y - (x - R) * 0.7) / 60;
        const g = q.createRadialGradient(x - r * 0.3, y - r * 0.35, 1, x, y, r), col = up > 0 ? base.map((b, j) => mix(b, light[j], clamp(up))) : base.map((b, j) => mix(b, shade[j], clamp(-up)));
        const css = (al) => `rgba(${col.map(Math.round).join(',')},${al})`;
        g.addColorStop(0, css(0.6));
        g.addColorStop(0.6, css(0.32));
        g.addColorStop(1, css(0));
        q.fillStyle = g;
        q.fillRect(0, 0, 2 * R, 2 * R);
      }
      return c;
    }));
  }
  let rock = null;
  function makeRock() { // a grain for the cut through the ground
    rock = document.createElement('canvas');
    rock.width = rock.height = 160;
    const q = rock.getContext('2d');
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 900; i++) {
      q.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,240,220'},${0.03 + rnd() * 0.07})`;
      const r = 0.5 + rnd() * 1.8;
      q.beginPath();
      q.ellipse(rnd() * 160, rnd() * 160, r * 1.6, r, rnd() * 3, 0, 7);
      q.fill();
    }
  }

  function layout(W, H) {
    const lens = { w: clamp(W * 0.24, 92, 220) };
    lens.x = W - lens.w - 8;
    lens.y = W < 600 ? 30 : 38;
    lens.h = H - lens.y - 10;
    const cx = (lens.x - 6) * 0.5, half = (lens.x - 6) * 0.5, ground = H * 0.66;
    return { lens, cx, half, ground, X: (x) => cx + x * half, Y: (h) => ground - h * half * 1.02, chamber: { x: cx, y: H * 0.875, rx: half * 0.56, ry: H * 0.085 } };
  }

  function draw(ctx, W, H, { v, g }) {
    if (!puffs) { makePuffs(); makeRock(); }
    const L = layout(W, H), { X, Y, cx, half, ground, chamber, lens } = L, kind = eruptionOf(v, g), small = W < 600;
    const hot = [255, 196, 64], cool = [206, 60, 32], magma = rgb(hot, cool, v), deep = rgb([232, 104, 28], [138, 28, 22], v);
    const sky = ctx.createLinearGradient(0, 0, 0, ground);
    sky.addColorStop(0, '#5f9fd6');
    sky.addColorStop(1, '#dcebf5');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, ground + 2);
    // far hills
    for (const [amp, base, col] of [[0.05, 0.035, '#a9bfd0'], [0.035, 0.012, '#8ea891']]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, ground);
      for (let x = 0; x <= W; x += 6) ctx.lineTo(x, ground - H * (base + amp * (0.5 + 0.5 * Math.sin(x * 0.011 + amp * 90) * Math.cos(x * 0.0047 + amp * 30))));
      ctx.lineTo(W, ground);
      ctx.fill();
    }
    drawSmoke(ctx, L, false);
    // the ground, cut open
    const soil = ctx.createLinearGradient(0, ground, 0, H);
    soil.addColorStop(0, '#6b5a48');
    soil.addColorStop(0.25, '#594a3d');
    soil.addColorStop(1, '#3b3029');
    ctx.fillStyle = soil;
    ctx.fillRect(0, ground, W, H - ground);
    // the mountain, cut open: older layers inside, younger ones outside
    const outline = [];
    for (let i = 0; i <= N; i++) { const x = (i / N) * 2 - 1; outline.push([X(x), heightAt(x), x]); }
    const path = (f) => { ctx.beginPath(); ctx.moveTo(outline[0][0], ground + 1); for (const [px, h] of outline) ctx.lineTo(px, Y(h * f)); ctx.lineTo(outline[N][0], ground + 1); ctx.closePath(); };
    const ashy = clamp(st.w.ash + 0.35 * st.w.dome + 0.5 * st.w.fountain), layers = 12;
    if (st.grown > 0.01) {
      path(1);
      ctx.save();
      ctx.clip();
      for (let i = layers; i > 0; i--) {
        // layers lie on top of each other, so all of them reach out: draw from the youngest inwards
        const f = i / layers, isAsh = i % 2 === 0;
        ctx.fillStyle = isAsh ? rgb([104, 84, 72], [186, 174, 156], ashy) : rgb([86, 68, 60], [118, 70, 52], ashy);
        path(f);
        ctx.fill();
      }
      ctx.fillStyle = ctx.createPattern(rock, 'repeat');
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    ctx.fillStyle = ctx.createPattern(rock, 'repeat');
    ctx.fillRect(0, ground, W, H - ground);
    // grass on the plain, bare rock on the mountain
    ctx.lineJoin = 'round';
    ctx.lineWidth = small ? 2.5 : 3.5;
    for (let i = 0; i < N; i++) {
      ctx.strokeStyle = rgb([96, 134, 70], [92, 76, 66], clamp(outline[i][1] / 0.07));
      ctx.beginPath();
      ctx.moveTo(outline[i][0], Y(outline[i][1]));
      ctx.lineTo(outline[i + 1][0] + 0.4, Y(outline[i + 1][1]));
      ctx.stroke();
    }
    ctx.fillStyle = 'rgb(96,134,70)';
    ctx.fillRect(X(1), ground - 1, W - X(1), small ? 2.5 : 3.5);
    if (st.fall >= 1 && st.lake > 0) { // rain fills the hole
      const top = 0.035 + 0.045 * st.lake;
      ctx.fillStyle = 'rgba(46,118,176,0.88)';
      ctx.beginPath();
      let open = false;
      for (let i = 0; i <= N; i++) { const [px, h, x] = outline[i]; if (Math.abs(x) > 0.33) continue; if (!open) { ctx.moveTo(px, Y(top)); open = true; } ctx.lineTo(px, Y(Math.min(h, top))); }
      ctx.lineTo(X(0.33), Y(top));
      ctx.fill();
    }
    drawMagma(ctx, L, { v, magma, deep });
    drawLava(ctx, L, outline, { v, g, kind, magma, small });
    drawSmoke(ctx, L, true);
    drawLens(ctx, L, { v, g, magma, deep, small });
    if (st.grown < 0.02 && !st.on) label(ctx, T('flat land', 'tanah datar'), cx, ground - 10, small ? 12 : 14, '#334155', 'center');
    label(ctx, T('magma chamber', 'dapur magma'), chamber.x, chamber.y + 5 + chamber.ry * 0.6 * smooth(0, 0.5, st.fall), small ? 11 : 14, '#ffffff', 'center');
  }

  function label(ctx, words, x, y, size, color, align = 'left', weight = 700) {
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.textAlign = align;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color === '#ffffff' ? 'rgba(60,20,8,0.65)' : 'rgba(255,255,255,0.75)';
    ctx.strokeText(words, x, y);
    ctx.fillStyle = color;
    ctx.fillText(words, x, y);
    ctx.textAlign = 'left';
  }

  function drawMagma(ctx, { X, Y, cx, half, chamber }, { v, magma, deep }) {
    const { x, y, rx, ry } = chamber, wide = half * 0.018 + 1.6, vent = Y(heightAt(0)), level = 0.62 * smooth(0, 0.5, st.fall), roof = 0.62 * sunk(); // the part of the chamber that the magma has left, and how far the roof has come down into it
    ctx.fillStyle = 'rgba(20,10,6,0.55)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx + 3, ry + 3, 0, 0, 7);
    ctx.fill();
    const g = ctx.createRadialGradient(x, y, 4, x, y, rx);
    g.addColorStop(0, magma);
    g.addColorStop(1, deep);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, 7);
    ctx.clip();
    ctx.fillStyle = '#2a1a14';
    ctx.fillRect(x - rx, y - ry, 2 * rx, 2 * ry);
    ctx.fillStyle = g;
    ctx.fillRect(x - rx, y - ry + 2 * ry * level, 2 * rx, 2 * ry);
    if (roof > 0) { // the roof, broken into blocks, sinks into the chamber
      const n = 10, wide10 = (2 * rx) / n;
      for (let i = 0; i < n; i++) {
        const bottom = y - ry + 2 * ry * roof + ((i * 5) % 7) - 2;
        ctx.fillStyle = i % 2 ? '#51433a' : '#5a4b40';
        ctx.fillRect(x - rx + i * wide10, y - ry, wide10 + 0.5, bottom - (y - ry));
        ctx.fillStyle = 'rgba(20,10,6,0.5)';
        ctx.fillRect(x - rx + i * wide10, y - ry, 1, bottom - (y - ry));
      }
    }
    ctx.restore();
    if (roof > 0) { // the cracks along which the ground went down
      ctx.strokeStyle = `rgba(20,10,6,${0.75 * Math.min(1, st.fall * 3)})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (const side of [-1, 1]) {
        ctx.moveTo(X(side * 0.27), Y(Math.min(heightAt(0.27), 0.035)));
        for (let i = 1; i <= 6; i++) ctx.lineTo(X(side * 0.27) + (i % 2 ? 2 : -1.5), mix(Y(0.035), y - ry * Math.sqrt(1 - (0.27 * half / rx) ** 2), i / 6));
      }
      ctx.stroke();
    }
    const pipe = st.fall > 0 && !st.on ? 0 : 1;
    if (!pipe) return;
    const h = ctx.createLinearGradient(0, vent, 0, y - ry);
    h.addColorStop(0, magma);
    h.addColorStop(1, deep);
    ctx.fillStyle = h;
    const top = st.on > 0.05 ? vent : mix(vent, y - ry, 0.35); // at rest the magma stands lower in the pipe
    ctx.fillStyle = 'rgba(20,10,6,0.45)';
    ctx.fillRect(cx - wide - 1.2, vent, 2 * wide + 2.4, y - ry * 0.85 - vent);
    ctx.fillStyle = h;
    ctx.fillRect(cx - wide, top, 2 * wide, y - ry * 0.85 + 2 * ry * level - top);
  }

  function drawLava(ctx, { X, Y, half }, outline, { v, g, kind, magma, small }) {
    const mid = N / 2;
    if (st.flows > 0.03 && (kind === 'flow' || kind === 'fountain')) {
      // glowing lava runs down both sides: far and thin when it is runny
      const reach = st.flows * mix(0.95, 0.3, clamp(v / 0.5)) * (kind === 'fountain' ? 0.55 : 1), thick = mix(2.6, 6.5, clamp(v / 0.5)) * (small ? 0.75 : 1);
      ctx.lineCap = 'round';
      for (const side of [-1, 1]) {
        const steps = Math.floor(reach * mid * (side < 0 ? 0.92 : 1));
        for (let i = 0; i < steps; i++) {
          const a = outline[mid + side * i], b = outline[mid + side * (i + 1)];
          if (!b) break;
          const far = i / Math.max(1, reach * mid), pulse = 0.5 + 0.5 * Math.sin(i * 0.45 - st.t * 3.2);
          ctx.strokeStyle = rgb([255, 206, 92], [150, 40, 22], clamp(far * 0.9 + 0.12 * pulse));
          ctx.lineWidth = thick * (1 - 0.35 * far);
          ctx.beginPath();
          ctx.moveTo(a[0], Y(a[1]) - thick * 0.25);
          ctx.lineTo(b[0], Y(b[1]) - thick * 0.25);
          ctx.stroke();
        }
      }
      ctx.lineCap = 'butt';
    }
    const alone = st.family === 'dome' && st.grown > 0.01;
    if ((alone || (kind === 'cloud' && st.on > 0.05)) && !st.fall) { // a stiff lump with glowing cracks
      // alone it is the whole upper part of the hill; on a stratovolcano it is a small lump at the top
      const r = alone ? half * 0.19 : half * 0.075 * mix(0.5, 1, st.grown), high = alone ? half * 0.133 * st.grown : r * 0.72, y = Y(heightAt(0)) + (alone ? high - 2 : r * 0.25), x = X(0);
      const crust = ctx.createLinearGradient(x - r, 0, x + r, 0);
      crust.addColorStop(0, '#6b524a');
      crust.addColorStop(1, '#3a2a26');
      ctx.fillStyle = crust;
      ctx.beginPath();
      if (alone) for (let i = -40; i <= 40; i++) { const a = (i / 20) * 0.19; ctx.lineTo(X(i <= 20 && i >= -20 ? a : Math.sign(i) * 0.38 - a), i <= 20 && i >= -20 ? Y(heightAt(a)) - 1.5 : Y(0.09 * st.grown * Math.max(0, 1 - Math.abs(Math.sign(i) * 0.38 - a) / 0.62) ** 1.7)); }
      else ctx.ellipse(x, y, r, high, 0, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = `rgba(255,120,40,${(0.55 + 0.25 * Math.sin(st.t * 0.9)) * st.on})`;
      ctx.lineWidth = small ? 1.2 : 1.8;
      ctx.beginPath();
      for (const [a, b, c, d] of [[-0.7, -0.1, -0.3, -0.45], [-0.3, -0.45, -0.1, -0.12], [-0.1, -0.7, 0.05, -0.35], [0.05, -0.35, 0.4, -0.5], [0.4, -0.5, 0.7, -0.12], [0.05, -0.35, 0.2, -0.06]]) { ctx.moveTo(x + a * r, y + (b * high) / 0.72); ctx.lineTo(x + c * r, y + (d * high) / 0.72); }
      ctx.stroke();
    }
    if (st.on > 0.05 && kind !== 'dome') { // glow at the opening
      const x = X(0), y = Y(heightAt(0)), r = half * (kind === 'ash' ? 0.07 : 0.1) * st.on, q = ctx.createRadialGradient(x, y, 1, x, y, r);
      q.addColorStop(0, 'rgba(255,210,110,0.85)');
      q.addColorStop(1, 'rgba(255,110,30,0)');
      ctx.fillStyle = q;
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    for (const s of st.sparks) {
      const heat = clamp(1.25 - s.age / (s.lies ? 2.4 : 2.2));
      ctx.fillStyle = heat > 0.02 ? rgb([88, 48, 38], [255, 188, 72], heat) : '#4a3a33';
      ctx.beginPath();
      ctx.arc(X(s.x), Y(s.y) - 1, s.r * (small ? 1.2 : 2), 0, 7);
      ctx.fill();
    }
  }

  function drawSmoke(ctx, { X, Y, half, lens }, front) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, lens.x - 4, 1e4);
    ctx.clip();
    for (const q of st.smoke) {
      if (front !== !!q.down && front !== q.age < 0.9) continue; // the plume rises behind the rim, the glowing clouds run in front
      if (!front && q.down) continue;
      if (front && !q.down && q.age >= 0.9) continue;
      const f = q.age / q.life, r = q.r * half * (q.down ? 1.25 : 1.35), x = X(q.x), y = Y(q.y), a = q.a * Math.min(1, q.age * 5) * (f > 0.6 ? (1 - f) / 0.4 : 1), set = puffs[q.sprite];
      ctx.globalAlpha = clamp(a * (1 - q.dark));
      ctx.drawImage(set[0], x - r, y - r, 2 * r, 2 * r);
      ctx.globalAlpha = clamp(a * q.dark);
      ctx.drawImage(set[1], x - r, y - r, 2 * r, 2 * r);
      if (q.down && q.age < 1.1) { ctx.globalAlpha = 0.35 * (1 - q.age / 1.1); ctx.fillStyle = '#ff7a30'; ctx.beginPath(); ctx.arc(x, y + r * 0.2, r * 0.5, 0, 7); ctx.fill(); }
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  /** The pipe through a magnifying glass. */
  function drawLens(ctx, { lens, cx, X, Y, chamber }, { v, g, magma, deep, small }) {
    const { x, y, w, h } = lens, from = { x: cx, y: mix(Y(heightAt(0)), chamber.y - chamber.ry, 0.45) }, size = small ? 11 : 13;
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x, y + 8);
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x, y + h - 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(from.x, from.y, small ? 5 : 7, 0, 7);
    ctx.stroke();
    label(ctx, T('Inside the pipe', 'Di dalam pipa'), x + w / 2, y - 10, size, '#0f172a', 'center');
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.clip();
    ctx.fillStyle = '#3f332b';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = ctx.createPattern(rock, 'repeat');
    ctx.fillRect(x, y, w, h);
    const side = w * 0.12, inner = w - 2 * side, q = ctx.createLinearGradient(0, y, 0, y + h);
    q.addColorStop(0, magma);
    q.addColorStop(1, deep);
    ctx.fillStyle = q;
    ctx.fillRect(x + side, y, inner, h);
    ctx.beginPath();
    ctx.rect(x + side, y, inner, h);
    ctx.clip();
    const t = trapped(v, g), torn = v >= 0.5 && t >= 0.4 && st.on > 0.05 ? 0.45 + 0.55 * smooth(0.4, 0.6, t) : 0, tear = y + h * 0.3 * torn; // sticky magma full of gas is torn into ash
    for (const b of bubbles) {
      if (b.rank > g * (0.4 + 0.62 * v)) continue; // out of runny magma they are gone sooner, so fewer are there at a time
      const up = b.y, r = inner * (0.022 + 0.105 * up ** 1.6) * b.size * mix(0.8, 1.15, v), px = x + side + inner * 0.5 + b.x * (inner * 0.5 - r), py = y + h - up * h;
      if (torn && py < tear + r) continue;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, 7);
      ctx.fillStyle = 'rgba(255,248,232,0.4)';
      ctx.fill();
      ctx.lineWidth = Math.max(0.8, r * 0.12);
      ctx.strokeStyle = 'rgba(255,252,244,0.85)';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(px - r * 0.35, py - r * 0.35, r * 0.2, 0, 7);
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.fill();
    }
    if (torn) { // bits of torn magma fly up in the gas
      const top = tear, shade = ctx.createLinearGradient(0, y, 0, top + 14);
      shade.addColorStop(0, 'rgba(214,206,196,0.96)');
      shade.addColorStop(0.75, 'rgba(214,206,196,0.85)');
      shade.addColorStop(1, 'rgba(214,206,196,0)');
      ctx.fillStyle = shade;
      ctx.fillRect(x + side, y, inner, top + 14 - y);
      for (let i = 0; i < 34; i++) {
        const lane = Math.abs(Math.sin(i * 12.9898) * 43758.5) % 1, f = ((Math.abs(Math.sin(i * 78.233) * 9631.7) + st.t * (0.6 + 0.4 * lane)) % 1), px = x + side + inner * lane, py = top - f * (top - y + 6), r = inner * (0.012 + 0.022 * ((i * 5) % 7) / 7);
        ctx.fillStyle = f < 0.3 ? 'rgb(170,64,38)' : 'rgb(84,70,64)';
        ctx.beginPath();
        ctx.moveTo(px - r, py + r * 0.6);
        ctx.lineTo(px - r * 0.1, py - r);
        ctx.lineTo(px + r, py - r * 0.1);
        ctx.lineTo(px + r * 0.3, py + r);
        ctx.fill();
      }
    }
    ctx.restore();
    const shut = st.fall > 0.6 && !st.on; // the pipe is gone: rock has fallen in
    if (shut) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 10);
      ctx.clip();
      ctx.fillStyle = '#5a4a3e';
      ctx.fillRect(x, y, w, h);
      for (let i = 0; i < 40; i++) {
        const bx = x + w * (Math.abs(Math.sin(i * 12.9898) * 43758.5) % 1), by = y + h * ((i + 0.5) / 40), r = w * (0.08 + 0.1 * (Math.abs(Math.sin(i * 7.77) * 999) % 1));
        ctx.fillStyle = ['#6d5b4c', '#7b685a', '#4d3f35'][i % 3];
        ctx.beginPath();
        for (let k = 0; k < 6; k++) { const a = k * 1.047 + i, q = r * (0.8 + 0.3 * (Math.abs(Math.sin(i * 3.1 + k * 5.7)))); ctx.lineTo(bx + Math.cos(a) * q, by + Math.sin(a) * q * 0.8); }
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.stroke();
    const tag = (words, py) => { ctx.font = `700 ${small ? 11 : 12}px ${FONT}`; const tw = Math.min(w - 6, ctx.measureText(words).width + 8); ctx.fillStyle = 'rgba(15,23,42,0.72)'; ctx.beginPath(); ctx.roundRect(x + w / 2 - tw / 2, py - 12, tw, 17, 4); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.fillText(words, x + w / 2, py + 1, w - 12); ctx.textAlign = 'left'; };
    if (shut) tag(T('filled with rock', 'tertutup batu'), y + h / 2);
    else { tag(T('deep', 'dalam'), y + h - 8); tag(T('opening', 'lubang atas'), y + 17); }
  }

  return { st, reset, step, draw, canFall, heightAt, collapse() { st.falling = true; st.fall = 0.001; } };
}
