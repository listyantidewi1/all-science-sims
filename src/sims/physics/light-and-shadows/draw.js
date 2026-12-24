import { LAMP_POINTS, MIDDLE, STICK, THROUGH, shadow } from './optics.js';
import { OUTLINES, PARTS } from './parts.js';

// The camera looks from 12 degrees above and 60 degrees from the side, without perspective, so every plane in the room is a
// simple stretch on the screen. x runs towards the wall (wall: x = 0), u to the right along the wall, z up from the table.
const TURN = Math.PI / 3, DOWN = Math.PI / 15;
const XR = Math.cos(TURN), XU = Math.sin(TURN) * Math.sin(DOWN), UR = Math.sin(TURN), UD = Math.cos(TURN) * Math.sin(DOWN), ZU = Math.cos(DOWN);
/** What the picture shows at least, in cm around the foot of the wall behind the toy. */
export const VIEW = { left: -57, right: 30, up: 60, down: -26, downSmall: -28 }; // on a phone the numbers need more room
const PPC = 24, ROOM = 8, ROOM_AT = [800, 544];

export function camera(W, H) {
  const down = W < 560 ? VIEW.downSmall : VIEW.down, s = Math.min(W / (VIEW.right - VIEW.left), H / (VIEW.up - down)), ox = W - VIEW.right * s, oy = H + down * s;
  return {
    s, ox, oy,
    at: (x, u, z) => ({ x: ox + s * (XR * x + UR * u), y: oy - s * (XU * x - UD * u + ZU * z) }),
    /** From a point on the screen in the plane u = 0 back to x and z. */
    back: (X, Y) => { const x = (X - ox) / s / XR; return { x, z: ((oy - Y) / s - XU * x) / ZU }; },
  };
}

export function loadPictures(onChange) {
  const pics = {};
  for (const [name, href] of [['parts', new URL('./parts.webp', import.meta.url).href], ['room', new URL('./room.webp', import.meta.url).href]]) {
    const img = new Image();
    img.onload = () => { pics[name] = img; onChange(); };
    img.src = href;
  }
  return pics;
}

const sheet = (w, h, read = false) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c.getContext('2d', { willReadFrequently: read });
};

export function outline(ctx, shape, k = 1) {
  ctx.beginPath();
  for (const line of OUTLINES[shape]) {
    for (let i = 0; i < line.length; i += 2) ctx[i ? 'lineTo' : 'moveTo'](line[i] * k, -line[i + 1] * k);
    ctx.closePath();
  }
}

const GAMMA = 1 / 2.2;
const M = 20; // px per cm in the cut-out of the toy
const WALL = { r: 8, u0: -32, u1: 32, z1: 64 }; // px per cm and the part of the wall that can lie in shadow
const LIGHT = { r: 3, u0: -120, u1: 40, z1: 90 };
const FLOOR = { r: 3, x0: -165, x1: 0, u0: -130, u1: 105 };

export function makeLight() {
  const cut = sheet(12 * M, 36 * M), dark = sheet((WALL.u1 - WALL.u0) * WALL.r, WALL.z1 * WALL.r, true);
  const wall = sheet((LIGHT.u1 - LIGHT.u0) * LIGHT.r, LIGHT.z1 * LIGHT.r), floor = sheet((FLOOR.x1 - FLOOR.x0) * FLOOR.r, (FLOOR.u1 - FLOOR.u0) * FLOOR.r);
  const trail = sheet(45 * 6, 16 * 6, true);
  let cutFor = '';

  // The toy in red, its stick in green: the stick stays dark when the toy is made of clear plastic. Blue is the end of the
  // stick behind the toy: there the stick stops only the light that the toy lets through.
  function cutOut(shape) {
    if (cutFor === shape) return;
    cutFor = shape;
    cut.setTransform(1, 0, 0, 1, 0, 0);
    cut.clearRect(0, 0, cut.canvas.width, cut.canvas.height);
    cut.fillStyle = '#0f0';
    cut.fillRect((6 - STICK / 2) * M, 6 * M, STICK * M, 30 * M);
    cut.setTransform(M, 0, 0, M, 6 * M, 6 * M);
    cut.globalCompositeOperation = 'destination-out';
    outline(cut, shape);
    cut.fill('evenodd');
    cut.globalCompositeOperation = 'source-over';
    cut.fillStyle = '#f00';
    cut.fill('evenodd');
    // The top of the stick goes a little way into the toy: you see it through the plastic, so its shadow belongs there too.
    cut.globalCompositeOperation = 'lighter';
    cut.fillStyle = '#00f';
    cut.fillRect(-STICK / 2, 4.1, STICK, 0.9);
    cut.globalCompositeOperation = 'source-over';
  }

  // Add up what each of the 127 points of the lamp leaves dark, then turn light into brightness on the screen.
  function finish(ctx, through) {
    const { width, height } = ctx.canvas, img = ctx.getImageData(0, 0, width, height), d = img.data;
    const by = new Uint8ClampedArray(256 * 2);
    for (let i = 0; i < 256; i++) by[i] = 255 * (1 - (0.014 + 0.986 * (1 - Math.min(1, i / 254))) ** GAMMA);
    for (let i = 0; i < d.length; i += 4) {
      const lost = Math.min(254, d[i] * (1 - through) + d[i + 1] + d[i + 2] * through);
      d[i] = d[i + 1] = d[i + 2] = 0;
      const lo = lost | 0, f = lost - lo;
      d[i + 3] = by[lo] * (1 - f) + by[lo + 1] * f;
    }
    ctx.putImageData(img, 0, 0);
  }

  function glow(ctx, r, x, y, off, power) {
    // Brightness at a distance q from the foot of the lamp's normal: I * off / (off^2 + q^2)^1.5. Very bright places
    // turn white little by little, as in a photo, so that no ring shows on the wall.
    const soft = (v) => (v < 0.7 ? v : 0.7 + 0.3 * (1 - Math.exp((0.7 - v) / 0.3)));
    const far = 170, g = ctx.createRadialGradient(x * r, y * r, 0, x * r, y * r, far * r);
    for (let i = 0; i <= 24; i++) {
      const q = far * (i / 24) ** 1.6, e = soft(power * (off / (off * off + q * q) ** 1.5) ** GAMMA), c = (v) => Math.round(255 * e * v);
      g.addColorStop((i / 24) ** 1.6, `rgb(${c(1)},${c(0.955)},${c(0.865)})`);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  }
  function roomLight(ctx) { // a little light that comes from everywhere
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = 'rgb(22,25,36)';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.globalCompositeOperation = 'source-over';
  }

  return {
    update(o) {
      const { times } = shadow(o), lampZ = MIDDLE + o.height, away = o.distance + o.wall, power = 46;
      cutOut(o.shape);
      const R = WALL.r, half = (-WALL.u0) * R, bottom = WALL.z1 * R;
      dark.globalCompositeOperation = 'source-over';
      dark.fillStyle = '#000';
      dark.fillRect(0, 0, dark.canvas.width, dark.canvas.height);
      dark.globalCompositeOperation = 'lighter';
      dark.globalAlpha = 2 / 255;
      for (const [pu, pz] of LAMP_POINTS) {
        const lu = pu * o.lamp, lz = lampZ + pz * o.lamp; // this point of the lamp throws a sharp shadow, `times` as large
        const left = lu + (-6 - lu) * times, top = lz + (MIDDLE + 6 - lz) * times;
        dark.drawImage(cut.canvas, half + left * R, bottom - top * R, 12 * times * R, 36 * times * R);
      }
      dark.globalAlpha = 1;
      finish(dark, THROUGH[o.material]);

      glow(wall, LIGHT.r, -LIGHT.u0, LIGHT.z1 - lampZ, away, power);
      wall.drawImage(dark.canvas, (WALL.u0 - LIGHT.u0) * LIGHT.r, (LIGHT.z1 - WALL.z1) * LIGHT.r, (WALL.u1 - WALL.u0) * LIGHT.r, WALL.z1 * LIGHT.r);
      roomLight(wall);

      // On the table only the stick throws a shadow: it runs straight away from the lamp to the wall.
      trail.globalCompositeOperation = 'source-over';
      trail.fillStyle = '#000';
      trail.fillRect(0, 0, trail.canvas.width, trail.canvas.height);
      trail.globalCompositeOperation = 'lighter';
      trail.fillStyle = 'rgba(0,255,0,0.00784)';
      for (const [pu] of LAMP_POINTS) {
        const end = -pu * o.lamp * (times - 1), w = STICK / 2;
        trail.beginPath();
        trail.moveTo((45 - o.wall) * 6, (8 - w) * 6);
        trail.lineTo(45 * 6, (8 + end - w * times) * 6);
        trail.lineTo(45 * 6, (8 + end + w * times) * 6);
        trail.lineTo((45 - o.wall) * 6, (8 + w) * 6);
        trail.fill();
      }
      finish(trail, 0);
      glow(floor, FLOOR.r, -away - FLOOR.x0, -FLOOR.u0, lampZ, power);
      const r = FLOOR.r;
      floor.drawImage(trail.canvas, (-45 - FLOOR.x0) * r, (-8 - FLOOR.u0) * r, 45 * r, 16 * r);
      for (const [x, size] of [[-o.wall, 4.6], [-away, 5.8]]) { // where the stands touch the table
        const g = floor.createRadialGradient((x - FLOOR.x0) * r, -FLOOR.u0 * r, size * 0.6 * r, (x - FLOOR.x0) * r, -FLOOR.u0 * r, size * r);
        g.addColorStop(0, 'rgba(0,0,0,0.6)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        floor.fillStyle = g;
        floor.fillRect(0, 0, floor.canvas.width, floor.canvas.height);
      }
      roomLight(floor);
    },
    wall, dark, floor,
  };
}

/** Everything except words and rays. `o`: the set-up, `dpr`: pixels of the canvas per CSS pixel. */
export function drawRoom(ctx, W, H, dpr, o, pics, light) {
  const cam = camera(W, H), { s, ox, oy } = cam;
  const onWall = () => ctx.setTransform(dpr * UR * s, dpr * UD * s, 0, dpr * ZU * s, dpr * ox, dpr * oy); // (u, -z)
  const onTable = () => ctx.setTransform(dpr * XR * s, -dpr * XU * s, dpr * UR * s, dpr * UD * s, dpr * ox, dpr * oy); // (x, u)
  const onScreen = () => ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const edge = (u) => cam.at(0, u, 0);
  const a = edge(-140), b = edge(60);
  const wallOnly = () => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(b.x, -9); ctx.lineTo(a.x, -9); ctx.clip(); };
  const tableOnly = () => { ctx.beginPath(); ctx.moveTo(a.x, a.y - 0.6); ctx.lineTo(b.x, b.y - 0.6); ctx.lineTo(b.x, H + 9); ctx.lineTo(a.x, H + 9); ctx.clip(); };

  onScreen();
  if (pics.room) {
    const k = s / ROOM;
    ctx.drawImage(pics.room, ox - ROOM_AT[0] * k, oy - ROOM_AT[1] * k, pics.room.width * k, pics.room.height * k);
  } else {
    ctx.save(); ctx.fillStyle = '#e9dfd0'; ctx.fillRect(0, 0, W, H); tableOnly(); ctx.fillStyle = '#d2ae86'; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  // Squares of 5 cm on the wall, drawn before the light falls on them.
  onWall();
  ctx.beginPath();
  for (let u = -30; u <= 30; u += 5) { ctx.moveTo(u, 0); ctx.lineTo(u, -60); }
  for (let z = 0; z <= 60; z += 5) { ctx.moveTo(-30, -z); ctx.lineTo(30, -z); }
  ctx.lineWidth = Math.max(0.12, 0.7 / s);
  ctx.strokeStyle = 'rgba(70,80,105,0.42)';
  ctx.stroke();

  ctx.globalCompositeOperation = 'multiply';
  onScreen(); ctx.save(); wallOnly(); onWall();
  ctx.drawImage(light.wall.canvas, LIGHT.u0, -LIGHT.z1, LIGHT.u1 - LIGHT.u0, LIGHT.z1);
  ctx.restore();
  onScreen(); ctx.save(); tableOnly(); onTable();
  ctx.drawImage(light.floor.canvas, FLOOR.x0, FLOOR.u0, FLOOR.x1 - FLOOR.x0, FLOOR.u1 - FLOOR.u0);
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';
  onScreen();
  return cam;
}

const scratch = { ctx: null };
function part(ctx, pics, name, x, y, s, bright = 1, alpha = 1) {
  const [px, py, w, h, ax, ay] = PARTS[name], k = s / PPC;
  scratch.ctx ||= sheet(320, 760);
  const c = scratch.ctx;
  c.globalCompositeOperation = 'copy';
  c.drawImage(pics.parts, px, py, w, h, 0, 0, w, h);
  if (bright < 1) {
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = `rgba(8,10,20,${1 - bright})`;
    c.fillRect(0, 0, w, h);
  }
  ctx.globalAlpha = alpha;
  ctx.drawImage(c.canvas, 0, 0, w, h, x - ax * k, y - ay * k, w * k, h * k);
  ctx.globalAlpha = 1;
}

const PLAIN = { teddy: '#a8683a', cup: '#2f8f5b', circle: '#c23a3a', letter: '#7a4fc0' };
export function drawToy(ctx, cam, o, pics) {
  const { s } = cam, foot = cam.at(-o.wall, 0, 0), mid = cam.at(-o.wall, 0, MIDDLE), bright = Math.min(1, 0.12 + (32 / o.distance) ** 0.8);
  if (!pics.parts) { ctx.fillStyle = '#5b6472'; ctx.fillRect(foot.x - 0.25 * s, mid.y, 0.5 * s, foot.y - mid.y); ctx.fillRect(foot.x - 3.6 * s, foot.y - s, 7.2 * s, s); } else part(ctx, pics, 'stand', foot.x, foot.y, s, bright);
  const face = (fill, line) => {
    ctx.save();
    ctx.transform(UR * s, UD * s, 0, ZU * s, mid.x, mid.y);
    outline(ctx, o.shape);
    if (fill) { ctx.fillStyle = fill; ctx.fill('evenodd'); }
    if (line) { ctx.lineWidth = Math.max(0.12, 0.9 / s); ctx.strokeStyle = line; ctx.stroke(); }
    ctx.restore();
  };
  if (!pics.parts) return face(o.material === 'solid' ? PLAIN[o.shape] : o.material === 'frost' ? 'rgba(214,226,238,0.8)' : 'rgba(214,236,250,0.18)', 'rgba(235,245,255,0.8)');
  if (o.material === 'solid') return part(ctx, pics, `${o.shape}_solid`, mid.x, mid.y, s, bright);
  if (o.material === 'frost') return part(ctx, pics, `${o.shape}_frost`, mid.x, mid.y, s, bright, 0.82);
  face('rgba(205,232,250,0.16)', 'rgba(232,246,255,0.8)');
  return part(ctx, pics, `${o.shape}_clear`, mid.x, mid.y, s, 1);
}

export function drawLamp(ctx, cam, o, pics) {
  const { s } = cam, x = -(o.distance + o.wall), z = MIDDLE + o.height, foot = cam.at(x, 0, 0), mid = cam.at(x, 0, z), r = (o.lamp / 2) * s, neck = cam.at(x, 0, z - o.lamp / 2);
  if (pics.parts) {
    part(ctx, pics, 'top', neck.x, neck.y + 0.25 * s, s, 0.9);
    part(ctx, pics, 'foot', foot.x, foot.y, s, 0.95);
  } else {
    ctx.fillStyle = '#334155';
    ctx.fillRect(foot.x - 0.4 * s, neck.y, 0.8 * s, foot.y - neck.y);
    ctx.fillRect(foot.x - 4.6 * s, foot.y - 1.2 * s, 9.2 * s, 1.4 * s);
  }
  // The round lamp and the glare around it.
  ctx.globalCompositeOperation = 'lighter';
  const wide = r + 7 * s, g = ctx.createRadialGradient(mid.x, mid.y, r * 0.8, mid.x, mid.y, wide);
  for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, `rgba(255,${222 - 3 * i},${160 - 4 * i},${(0.6 * (1 - i / 10) ** 2.6).toFixed(3)})`);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(mid.x, mid.y, wide, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  const b = ctx.createRadialGradient(mid.x, mid.y, 0, mid.x, mid.y, Math.max(r, 1));
  b.addColorStop(0, '#ffffff'); b.addColorStop(0.7, '#fffaf0'); b.addColorStop(1, '#ffe3ab');
  ctx.fillStyle = b;
  ctx.beginPath(); ctx.arc(mid.x, mid.y, r, 0, Math.PI * 2); ctx.fill();
}
