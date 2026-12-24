/**
 * The Earth as a ball, painted from two maps of NASA: one by day, one with the lights of the cities at night.
 *
 * The caller says how the ball stands: `a` points to the North Pole, `p` and `q` lie in the plane of the equator, `s`
 * points to the Sun; all as [right, up, towards the viewer]. `shift` is the longitude that lies in the direction of `p`.
 */
const picture = (url) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => reject(new Error(`could not load ${url}`));
  img.src = url;
});

/** Loads both maps in four sizes, so that a small ball does not flicker. */
export async function loadMaps(dayUrl, nightUrl) {
  const [day, night] = await Promise.all([picture(dayUrl), picture(nightUrl).catch(() => null)]);
  return [256, 512, 1024, 2048].map((w) => {
    const h = w / 2, c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(day, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    if (night) ctx.drawImage(night, 0, 0, w, h); else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); }
    const lights = ctx.getImageData(0, 0, w, h).data;
    for (let i = 0; i < data.length; i += 4) data[i + 3] = lights[i]; // the lights travel in the fourth channel
    return { w, h, data };
  });
}

export const EDGE = 1.07; // the picture is a little wider than the ball, for the air around it

export function createGlobe() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  let size = 0, image = null, n = 0, stands = '', lit = '';
  let at, col, row, sun, dark, haze, nx, ny, nz; // one entry per pixel of the ball

  function resize(next) {
    size = next; stands = lit = '';
    canvas.width = canvas.height = size;
    image = ctx.createImageData(size, size);
    const most = size * size, R = size / 2 / EDGE;
    if (!at || at.length < most) {
      at = new Int32Array(most);
      [col, row, sun, dark, haze, nx, ny, nz] = Array.from({ length: 8 }, () => new Float32Array(most));
    }
    n = 0;
    for (let j = 0; j < size; j++) {
      const y = (size / 2 - j - 0.5) / R;
      for (let i = 0; i < size; i++) {
        const x = (i + 0.5 - size / 2) / R, r2 = x * x + y * y, cover = Math.min(1, Math.max(0, (1 - Math.sqrt(r2)) * R + 0.5));
        if (cover <= 0) continue;
        at[n] = (j * size + i) * 4;
        nx[n] = x; ny[n] = y; nz[n] = Math.sqrt(Math.max(0, 1 - r2));
        image.data[at[n] + 3] = 255 * cover;
        n++;
      }
    }
  }
  function place([ax, ay, az], [px, py, pz], [qx, qy, qz]) { // which place on the map belongs to a pixel
    for (let k = 0; k < n; k++) {
      const x = nx[k], y = ny[k], z = nz[k];
      col[k] = (Math.atan2(x * qx + y * qy + z * qz, x * px + y * py + z * pz) / (2 * Math.PI) + 1) % 1;
      row[k] = 0.5 - Math.asin(Math.min(1, Math.max(-1, x * ax + y * ay + z * az))) / Math.PI;
    }
  }
  function light([sx, sy, sz]) {
    for (let k = 0; k < n; k++) {
      const L = nx[k] * sx + ny[k] * sy + nz[k] * sz; // height of the Sun there, as a sine: 1 overhead, 0 at sunrise and sunset
      sun[k] = L > 0 ? 0.24 + 0.98 * L ** 0.6 : 0.075 + 0.1 * Math.exp(L / 0.016);
      dark[k] = Math.min(1, Math.max(0, (0.01 - L) / 0.1));
      haze[k] = (1 - nz[k]) ** 2.4 * (L > 0 ? 0.3 + 0.7 * Math.min(1, L * 3) : 0.07);
    }
    const px = image.data, R = size / 2 / EDGE; // the air shines only on the side of the Sun
    for (let j = 0; j < size; j++) {
      const y = (size / 2 - j - 0.5) / R;
      for (let i = 0; i < size; i++) {
        const x = (i + 0.5 - size / 2) / R, r = Math.hypot(x, y);
        if ((1 - r) * R + 0.5 > 0) continue;
        const glow = Math.max(0, 1 - (r - 1) / (EDGE - 1)) ** 2.2 * Math.min(1, Math.max(0, 0.1 + ((x * sx + y * sy) / r) * 1.6)), p = (j * size + i) * 4;
        px[p] = 110; px[p + 1] = 175; px[p + 2] = 255; px[p + 3] = 190 * glow;
      }
    }
  }

  return {
    canvas,
    /** `pixels`: the width of the picture in screen pixels. */
    paint(levels, { a, p: east0, q, s }, shiftDeg, pixels) {
      const want = Math.max(24, Math.round(pixels));
      if (want !== size) resize(want);
      const how = [...a, ...east0].map((v) => v.toFixed(4)).join(), where = s.map((v) => v.toFixed(4)).join();
      if (how !== stands) { stands = how; place(a, east0, q); }
      if (where !== lit) { lit = where; light(s); }
      const { w, h, data } = levels.find((l) => l.w >= size * 2.6) ?? levels[levels.length - 1];
      const px = image.data, shift = ((((shiftDeg + 180) / 360) % 1) + 1) % 1;
      for (let k = 0; k < n; k++) {
        let u = (col[k] + shift) * w - 0.5;
        if (u >= w) u -= w; else if (u < 0) u += w;
        const v = Math.min(h - 1.001, Math.max(0, row[k] * h - 0.5));
        const u0 = u | 0, v0 = v | 0, fu = u - u0, fv = v - v0, u1 = u0 + 1 === w ? 0 : u0 + 1;
        const i = (v0 * w + u0) * 4, j = (v0 * w + u1) * 4, c = i + w * 4, d = j + w * 4;
        const wa = (1 - fu) * (1 - fv), wb = fu * (1 - fv), wc = (1 - fu) * fv, wd = fu * fv;
        const o = at[k], b = sun[k], hz = haze[k];
        const lamp = dark[k] ? dark[k] * (data[i + 3] * wa + data[j + 3] * wb + data[c + 3] * wc + data[d + 3] * wd) : 0;
        px[o] = (data[i] * wa + data[j] * wb + data[c] * wc + data[d] * wd) * b + lamp * 1.35 + 95 * hz;
        px[o + 1] = (data[i + 1] * wa + data[j + 1] * wb + data[c + 1] * wc + data[d + 1] * wd) * b + lamp * 1.05 + 150 * hz;
        px[o + 2] = (data[i + 2] * wa + data[j + 2] * wb + data[c + 2] * wc + data[d + 2] * wd) * (b + 0.025) + lamp * 0.6 + 235 * hz;
      }
      ctx.putImageData(image, 0, 0);
      return canvas;
    },
  };
}
