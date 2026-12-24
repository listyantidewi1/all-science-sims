// The Moon as we see it, lit point by point from the direction of the Sun.
// moon.webp: the side that faces us, north up. relief.webp: how the ground slopes there, three pictures side by side.
// above.webp: the Moon (left) and the Earth (right) from above their north poles, longitude 0 to the right.
// Made from maps of NASA's Scientific Visualization Studio (CGI Moon Kit) and NASA Earth Observatory (Blue Marble).

const load = (url) => new Promise((done, fail) => {
  const img = new Image();
  img.onload = () => done(img);
  img.onerror = () => fail(new Error(`picture: ${url}`));
  img.src = url;
});
function pixels(img, x, w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = img.height;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, -x, 0);
  return ctx.getImageData(0, 0, w, img.height).data;
}

export async function loadPictures(urls) {
  const [face, relief, above] = await Promise.all(urls.map(load));
  const n = face.height;
  return { n, color: pixels(face, 0, n), slope: [0, 1, 2].map((i) => pixels(relief, i * n, n)), above };
}

const STEEP = 2.2; // slopes drawn steeper than they are, or the craters would not show at this size

export function createMoon() {
  const canvas = document.createElement('canvas');
  let made = '';
  // `turn`: the angle Moon - Earth - Sun in degrees: 0 new, 90 first quarter, 180 full. North is up.
  function paint(pic, turn, size) {
    const s = Math.max(24, Math.min(pic ? pic.n : 360, Math.round(size)));
    const key = `${!!pic} ${turn.toFixed(2)} ${s}`;
    if (key === made) return canvas;
    made = key;
    canvas.width = canvas.height = s;
    const ctx = canvas.getContext('2d'), out = ctx.createImageData(s, s), d = out.data;
    const a = (turn * Math.PI) / 180, sx = Math.sin(a), sz = -Math.cos(a);
    const glow = 0.13 * (1 + Math.cos(a)) / 2; // light that the Earth throws back: strongest at new Moon
    const r = s / 2;
    for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
      const x = (i + 0.5 - r) / (r - 0.5), y = -(j + 0.5 - r) / (r - 0.5), q = Math.hypot(x, y);
      if (q > 1.01) continue;
      const z = Math.sqrt(Math.max(0, 1 - q * q)), k = (j * s + i) * 4;
      let R = 190, G = 186, B = 180, sun = x * sx + z * sz;
      if (pic) {
        const m = (Math.min(pic.n - 1, Math.floor(((j + 0.5) / s) * pic.n)) * pic.n + Math.min(pic.n - 1, Math.floor(((i + 0.5) / s) * pic.n))) * 4;
        R = pic.color[m]; G = pic.color[m + 1]; B = pic.color[m + 2];
        const f = (STEEP / 420) * Math.min(1, 0.25 + z * 1.6); // calmer near the edge
        const nx = x + (pic.slope[0][m] - 128) * f, ny = y + (pic.slope[1][m] - 128) * f, nz = z + (pic.slope[2][m] - 128) * f;
        const over = Math.min(1, Math.max(0, (sun + 0.09) / 0.12)); // no light behind the edge, however steep the ground
        sun = Math.max(0, ((nx * sx + nz * sz) / Math.hypot(nx, ny, nz)) * over);
      }
      // dust sends light back to where it came from, so a full Moon is bright up to its edge
      const lit = sun > 0 ? Math.min(1.25, (2 * sun) / (sun + Math.max(0.05, z))) * Math.min(1, 0.8 + sun) * 0.94 : 0;
      d[k] = R * (lit + glow * 0.8);
      d[k + 1] = G * (lit + glow * 0.95);
      d[k + 2] = B * (lit * 0.93 + glow * 1.25);
      d[k + 3] = 255 * Math.min(1, Math.max(0, (1 - q) * (r - 0.5) + 0.5));
    }
    ctx.putImageData(out, 0, 0);
    return canvas;
  }
  return { paint };
}
