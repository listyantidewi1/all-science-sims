/**
 * The Earth as a ball, painted from two maps of NASA: one by day, one with the lights of the cities at night.
 *
 * The Sun is always on the left of the picture. The camera looks at right angles to the sunlight, so the border between
 * day and night is a straight line down the middle, wherever the camera stands: beside the equator (tilt 0) or above
 * the North Pole (tilt 90°). `lonMid` is the longitude that faces the camera; there the Sun is just setting.
 */
const DEG = Math.PI / 180;

/** Where a place on the ball is seen: x to the right, y up, z towards the camera, all in parts of the radius. */
export function project(lat, lon, lonMid, tilt) {
  const a = lat * DEG, b = (lon - lonMid) * DEG, t = tilt * DEG;
  const X = Math.cos(a) * Math.sin(b), Y = Math.sin(a), Z = Math.cos(a) * Math.cos(b);
  return { x: X, y: Y * Math.cos(t) - Z * Math.sin(t), z: Y * Math.sin(t) + Z * Math.cos(t) };
}

const picture = (url) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => reject(new Error(`could not load ${url}`));
  img.src = url;
});

/** Loads both maps. `levels` holds them in three sizes, so that a small ball does not flicker. */
export async function loadMaps(dayUrl, nightUrl) {
  const [day, night] = await Promise.all([picture(dayUrl), picture(nightUrl).catch(() => null)]);
  return [512, 1024, 2048].map((w) => {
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

const EDGE = 1.07; // the picture is a little wider than the ball, for the air around it

export function createGlobe() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  let size = 0, tilt = NaN, image = null, n = 0;
  let at, col, row, sun, dark, haze; // one entry per pixel of the ball

  // Everything that does not change while the Earth turns is worked out once.
  function shape(nextSize, nextTilt) {
    size = nextSize; tilt = nextTilt;
    canvas.width = size; canvas.height = size;
    image = ctx.createImageData(size, size);
    const most = size * size, px = image.data, c = Math.cos(tilt * DEG), s = Math.sin(tilt * DEG), R = size / 2 / EDGE;
    if (!at || at.length < most) {
      at = new Int32Array(most);
      [col, row, sun, dark, haze] = Array.from({ length: 5 }, () => new Float32Array(most));
    }
    n = 0;
    for (let j = 0; j < size; j++) {
      const y = (size / 2 - j - 0.5) / R;
      for (let i = 0; i < size; i++) {
        const x = (i + 0.5 - size / 2) / R, r2 = x * x + y * y, r = Math.sqrt(r2), p = (j * size + i) * 4;
        const cover = Math.min(1, Math.max(0, (1 - r) * R + 0.5)); // soft edge
        if (cover > 0) {
          const z = Math.sqrt(Math.max(0, 1 - r2)), Y = Math.min(1, Math.max(-1, y * c + z * s)), Z = z * c - y * s;
          const L = -x; // height of the Sun there, as a sine: 1 overhead, 0 at sunrise and sunset
          at[n] = p;
          col[n] = (Math.atan2(x, Z) / (2 * Math.PI) + 1) % 1;
          row[n] = 0.5 - Math.asin(Y) / Math.PI;
          sun[n] = L > 0 ? 0.24 + 0.98 * L ** 0.6 : 0.075 + 0.1 * Math.exp(L / 0.016);
          dark[n] = Math.min(1, Math.max(0, (0.01 - L) / 0.1));
          haze[n] = (1 - z) ** 2.4 * (L > 0 ? 0.3 + 0.7 * Math.min(1, L * 3) : 0.07);
          n++;
          px[p + 3] = 255 * cover;
        } else {
          const glow = Math.max(0, 1 - (r - 1) / (EDGE - 1)) ** 2.2 * Math.min(1, Math.max(0, 0.1 - x * 1.6));
          px[p] = 110; px[p + 1] = 175; px[p + 2] = 255; px[p + 3] = 190 * glow;
        }
      }
    }
  }

  return {
    canvas,
    EDGE,
    /** `pixels`: the width of the picture in screen pixels. */
    paint(levels, lonMid, nextTilt, pixels) {
      const want = Math.max(32, Math.round(pixels));
      if (want !== size || Math.abs(nextTilt - tilt) > 1e-6) shape(want, nextTilt);
      const map = levels.find((l) => l.w >= size * 2.6) ?? levels[levels.length - 1];
      const { w, h, data } = map, px = image.data, shift = ((((lonMid + 180) / 360) % 1) + 1) % 1;
      for (let k = 0; k < n; k++) {
        let u = (col[k] + shift) * w - 0.5;
        if (u >= w) u -= w; else if (u < 0) u += w;
        const v = Math.min(h - 1.001, Math.max(0, row[k] * h - 0.5));
        const u0 = u | 0, v0 = v | 0, fu = u - u0, fv = v - v0, u1 = u0 + 1 === w ? 0 : u0 + 1;
        const a = (v0 * w + u0) * 4, b = (v0 * w + u1) * 4, c = a + w * 4, d = b + w * 4;
        const wa = (1 - fu) * (1 - fv), wb = fu * (1 - fv), wc = (1 - fu) * fv, wd = fu * fv;
        const p = at[k], s = sun[k], hz = haze[k];
        const lamp = dark[k] ? dark[k] * (data[a + 3] * wa + data[b + 3] * wb + data[c + 3] * wc + data[d + 3] * wd) : 0;
        px[p] = (data[a] * wa + data[b] * wb + data[c] * wc + data[d] * wd) * s + lamp * 1.35 + 95 * hz;
        px[p + 1] = (data[a + 1] * wa + data[b + 1] * wb + data[c + 1] * wc + data[d + 1] * wd) * s + lamp * 1.05 + 150 * hz;
        px[p + 2] = (data[a + 2] * wa + data[b + 2] * wb + data[c + 2] * wc + data[d + 2] * wd) * (s + 0.025) + lamp * 0.6 + 235 * hz;
      }
      ctx.putImageData(image, 0, 0);
      return canvas;
    },
  };
}
