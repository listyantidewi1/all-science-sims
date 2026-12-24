/**
 * The Sun, the Earth and the Moon, painted point by point.
 * earth.webp: map of the Earth (NASA, Blue Marble Next Generation). moon.webp: the side of the Moon that faces us, north
 * up (NASA, CGI Moon Kit). The Sun and its corona are made here.
 */
import { covered } from './model.js';

const TAU = Math.PI * 2, RAD = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
function sheet(w, h = w) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  return { canvas, ctx };
}

async function pixels(url, w, h) {
  const img = await new Promise((done, fail) => {
    const i = new Image();
    i.onload = () => done(i);
    i.onerror = () => fail(new Error(`picture: ${url}`));
    i.src = url;
  });
  const { ctx } = sheet(w, h);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, w, h);
  return { w, h, data: ctx.getImageData(0, 0, w, h).data };
}
/** Both maps; the Earth in two sizes, so that a small ball does not flicker. */
export async function loadPictures(earthUrl, moonUrl) {
  const [big, small, moon] = await Promise.all([pixels(earthUrl, 1280, 640), pixels(earthUrl, 400, 200), pixels(moonUrl, 400, 400)]);
  return { big, small, moon };
}

/** The Earth as a ball. from: 'sun' (what the Sun sees) or 'side' (Sun on the left). */
export function globePainter(from) {
  const { canvas, ctx } = sheet(8);
  let made = '', shaped = '', n = 0, image, at, lon, lat, light, edge, right, up;
  return (pics, size, earth, later, shade, tag) => {
    size = Math.max(24, Math.round(size));
    const key = `${!!pics} ${size} ${earth.noon} ${earth.pole} ${later} ${tag}`;
    if (key === made) return canvas;
    made = key;
    const shape = `${size} ${earth.pole}`, R = size / 2 - 0.5;
    if (shape !== shaped) {
      shaped = shape;
      canvas.width = canvas.height = size;
      image = ctx.createImageData(size, size);
      at = new Int32Array(size * size);
      [lon, lat, light, edge, right, up] = Array.from({ length: 6 }, () => new Float32Array(size * size));
      n = 0;
      const { pole, m, east } = earth;
      for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
        const a = (i + 0.5 - size / 2) / R, b = (size / 2 - j - 0.5) / R, q = Math.hypot(a, b), cover = clamp((1 - q) * R + 0.5);
        if (!cover) continue;
        const c = Math.sqrt(Math.max(0, 1 - q * q)), x = from === 'sun' ? -c : a, z = from === 'sun' ? a : c;
        at[n] = (j * size + i) * 4;
        lat[n] = Math.asin(clamp(x * pole[0] + b * pole[1] + z * pole[2], -1, 1));
        lon[n] = Math.atan2(x * east[0] + b * east[1] + z * east[2], x * m[0] + b * m[1] + z * m[2]);
        const sun = -x;
        light[n] = sun > 0 ? 0.2 + 1.02 * sun ** 0.55 : 0.055 + 0.13 * Math.exp(sun / 0.02);
        edge[n] = (1 - c) ** 2.6 * (sun > 0 ? 0.25 + 0.75 * Math.min(1, sun * 3) : 0.1);
        right[n] = a; up[n] = b;
        image.data[at[n] + 3] = 255 * cover;
        n++;
      }
    }
    const px = image.data, map = pics && (size > 190 ? pics.big : pics.small), turn = earth.noon * RAD - 15 * later * RAD;
    for (let k = 0; k < n; k++) {
      const p = at[k];
      let r = 38, g = 92, b = 170;
      if (map) {
        const u = ((((lon[k] + turn) / TAU + 0.5) % 1) + 1) % 1 * map.w - 0.5, v = clamp((0.5 - lat[k] / Math.PI) * map.h - 0.5, 0, map.h - 1.001);
        const u0 = Math.floor(u), v0 = v | 0, fu = u - u0, fv = v - v0, A = (v0 * map.w + (u0 + map.w) % map.w) * 4, B = (v0 * map.w + (u0 + 1) % map.w) * 4, C = A + map.w * 4, D = B + map.w * 4, d = map.data;
        const wa = (1 - fu) * (1 - fv), wb = fu * (1 - fv), wc = (1 - fu) * fv, wd = fu * fv;
        r = d[A] * wa + d[B] * wb + d[C] * wc + d[D] * wd;
        g = d[A + 1] * wa + d[B + 1] * wb + d[C + 1] * wc + d[D + 1] * wd;
        b = d[A + 2] * wa + d[B + 2] * wb + d[C + 2] * wc + d[D + 2] * wd;
      }
      const s = shade ? shade(right[k], up[k]) : 1, l = light[k] * s, e = edge[k] * (0.25 + 0.75 * s);
      px[p] = r * l + 95 * e; px[p + 1] = g * l + 150 * e; px[p + 2] = b * (l + 0.02) + 235 * e;
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  };
}

/** The Moon as we see it. sunlight(right, up, front) gives [red, green, blue] factors for each point of the disc. */
export function moonPainter() {
  const { canvas, ctx } = sheet(8);
  let made = '';
  return (pics, size, sunlight, tag) => {
    size = Math.max(16, Math.min(400, Math.round(size)));
    const key = `${!!pics} ${size} ${tag}`;
    if (key === made) return canvas;
    made = key;
    canvas.width = canvas.height = size;
    const image = ctx.createImageData(size, size), px = image.data, R = size / 2 - 0.5;
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const a = (i + 0.5 - size / 2) / R, b = (size / 2 - j - 0.5) / R, q = Math.hypot(a, b), cover = clamp((1 - q) * R + 0.5);
      if (!cover) continue;
      const p = (j * size + i) * 4, l = sunlight(a, b, Math.sqrt(Math.max(0, 1 - q * q)));
      let r = 176, g = 172, bl = 165;
      if (pics) {
        const m = pics.moon, k = (Math.min(m.h - 1, Math.floor(((j + 0.5) / size) * m.h)) * m.w + Math.min(m.w - 1, Math.floor(((i + 0.5) / size) * m.w))) * 4;
        r = m.data[k]; g = m.data[k + 1]; bl = m.data[k + 2];
      }
      px[p] = r * l[0]; px[p + 1] = g * l[1]; px[p + 2] = bl * l[2]; px[p + 3] = 255 * cover;
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  };
}
/**
 * Light on a point of the Moon `off` km from the middle of the Earth's shadow: grey in the penumbra, copper red in the
 * umbra. `dark` (0 to 1): how much of the Moon is in the umbra; the red shows well only when the bright part is gone.
 */
export function eclipsedLight({ umbra, penumbra }, off, dark) {
  const free = 1 - covered((penumbra - umbra) / 2, (penumbra + umbra) / 2, off), sun = 1.08 * free ** 0.45;
  const red = (0.42 + 0.5 * clamp(off / umbra) ** 2) * (1 - step(0, 0.12, free)) * (0.3 + 0.7 * dark ** 4);
  return [sun + red, sun + red * 0.35, sun + red * 0.19];
}

// Soft noise that repeats, for the grain of the Sun and the streamers of the corona
function noise(seed) {
  const v = Float32Array.from({ length: 4096 }, (_, i) => { const s = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453; return s - Math.floor(s); });
  return (x, y) => {
    const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), w = b * b * (3 - 2 * b), g = (i, j) => v[(((i & 63) + ((j & 63) << 6)))];
    return (g(X, Y) * (1 - u) + g(X + 1, Y) * u) * (1 - w) + (g(X, Y + 1) * (1 - u) + g(X + 1, Y + 1) * u) * w;
  };
}
/** The disc of the Sun: darker towards its edge, with a fine grain and two small spots. `color` as [middle, edge]; `edge`: how bright the edge is. */
export function makeSun(size, [mid, rim], edge = 0.4) {
  const { canvas, ctx } = sheet(size), image = ctx.createImageData(size, size), px = image.data, R = size / 2 - 0.5, f = noise(3);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const a = (i + 0.5 - size / 2) / R, b = (j + 0.5 - size / 2) / R, q = Math.hypot(a, b), cover = clamp((1 - q) * R + 0.5);
    if (!cover) continue;
    const c = Math.sqrt(Math.max(0, 1 - q * q)), k = 1 / (0.35 + c * 0.65);
    const grain = f(a * k * 26 + 40, b * k * 26 + 40) * 0.5 + f(a * k * 60 + 9, b * k * 60) * 0.35 + f(a * k * 9, b * k * 9 + 20) * 0.35 - 0.6;
    let l = edge + (1 - edge) * c + grain * 0.13;
    for (const [x, y, r] of [[0.34, -0.22, 0.03], [0.42, -0.19, 0.018], [-0.3, 0.26, 0.022]]) { const d = Math.hypot(a - x, b - y) / r; l *= 1 - 0.62 * (1 - step(0.6, 1.5, d)) - 0.14 * (1 - step(1.4, 2.4, d)); }
    const p = (j * size + i) * 4, m = clamp((c - 0.1) * 1.1);
    for (let n = 0; n < 3; n++) px[p + n] = (rim[n] + (mid[n] - rim[n]) * m) * l * 1.02;
    px[p + 3] = 255 * cover;
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}
/** The corona: the thin hot gas around the Sun, seen only while the Moon hides the whole disc. The Sun fills 1/3.2 of the width. */
export function makeCorona(size) {
  const { canvas, ctx } = sheet(size), image = ctx.createImageData(size, size), px = image.data, R = size / 6.4, f = noise(8);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const a = (i + 0.5 - size / 2) / R, b = (j + 0.5 - size / 2) / R, q = Math.hypot(a, b);
    if (q < 0.9 || q > 3.2) continue;
    const w = Math.atan2(b, a) + 0.25, belt = 0.42 + 0.58 * Math.abs(Math.cos(w)) ** 1.4; // longer above the Sun's equator
    const c = Math.cos(w), s = Math.sin(w), ray = f(c * 5 + 20 + q * 0.25, s * 5 + 20) * 0.55 + f(c * 14 + 30, s * 14 + 30 + q * 0.3) * 0.3 + f(c * 34 + 40, s * 34 + 40) * 0.15;
    const far = Math.max(1, q), l = (0.95 / far ** 9 + (0.62 * belt * (0.35 + 1.1 * ray)) / far ** (2.6 + 1.2 * (1 - belt))) * (1 - step(2.1, 3.2, q));
    const p = (j * size + i) * 4;
    px[p] = 236; px[p + 1] = 242; px[p + 2] = 255; px[p + 3] = 255 * clamp(l);
  }
  ctx.putImageData(image, 0, 0);
  // a few pink flames at the edge
  ctx.fillStyle = 'rgba(255,92,120,0.9)';
  for (const [w, h] of [[0.5, 0.07], [0.58, 0.045], [2.5, 0.06], [4.1, 0.08], [4.2, 0.04]]) {
    ctx.save(); ctx.translate(size / 2, size / 2); ctx.rotate(w);
    ctx.beginPath(); ctx.ellipse(R, 0, h * R, 0.045 * R, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  return canvas;
}
