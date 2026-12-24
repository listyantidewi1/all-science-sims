// Draws what the eyepiece shows: loads the photographs of a slide and lays them out at their true size.
const FILES = import.meta.glob('./photos/*.webp', { eager: true, query: '?url', import: 'default' });
const HALF_SHEET = 3500; // µm from the middle of a slide to the edge of its sheet

function random(seed) { // the same numbers every time, so that every student sees the same slide
  let a = (seed * 0x9e3779b1) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasOf(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

export const shows = (item, objective) => !item.at || item.at.includes(objective);

export function createView() {
  const pictures = new Map(); // file name -> { state, levels }

  /** The picture at full size, half, quarter … size: a browser that shrinks a photograph 20 times in one step loses the detail. */
  function picture(file) {
    let entry = pictures.get(file);
    if (!entry) {
      entry = { state: 'loading', levels: [], width: 0, height: 0 };
      pictures.set(file, entry);
      const img = new Image();
      entry.img = img;
      img.onload = () => { entry.levels = [img]; entry.width = img.naturalWidth; entry.height = img.naturalHeight; entry.state = 'ready'; };
      img.onerror = () => { entry.state = 'failed'; };
      img.src = FILES[`./photos/${file}.webp`];
    }
    return entry;
  }

  function level(entry, i) {
    while (entry.levels.length <= i) {
      const from = entry.levels[entry.levels.length - 1];
      const to = canvasOf((from.naturalWidth || from.width) / 2, (from.naturalHeight || from.height) / 2);
      const ctx = to.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(from, 0, 0, to.width, to.height);
      entry.levels.push(to);
    }
    return entry.levels[i];
  }

  /** The level whose pixels are closest to the size of the screen's pixels. perPixel: photo pixels in one screen pixel. */
  const levelFor = (perPixel, max = 5, up = 0) => Math.min(max, Math.max(0, Math.floor(Math.log2(Math.max(1, perPixel)) + up)));

  // ---- Sheets of tiles
  const sheets = new Map();
  function sheet(layer) {
    let s = sheets.get(layer);
    if (!s) {
      const tile = layer.tile || 256, size = tile * layer.u, n = Math.ceil(HALF_SHEET / size) * 2, rnd = random(layer.seed), grid = new Uint8Array(n * n);
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const north = y ? layer.edges[grid[(y - 1) * n + x]][1] : -1, west = x ? layer.edges[grid[y * n + x - 1]][2] : -1;
          const fits = [];
          layer.edges.forEach((e, i) => { if ((north < 0 || e[0] === north) && (west < 0 || e[3] === west)) fits.push(i); });
          grid[y * n + x] = fits[Math.floor(rnd() * fits.length)];
        }
      }
      s = { tile, size, n, grid, columns: 2 * Math.round(Math.sqrt(layer.edges.length / 2)) };
      sheets.set(layer, s);
    }
    return s;
  }
  function tilesIn(layer, c, radius) {
    const s = sheet(layer), [sx, sy] = layer.shift || [0, 0], at = (v) => Math.min(s.n - 1, Math.max(0, Math.floor(v / s.size + s.n / 2)));
    return { ...s, sx, sy, x0: at(c.x - sx - radius), x1: at(c.x - sx + radius), y0: at(c.y - sy - radius), y1: at(c.y - sy + radius) };
  }
  /** The places of one kind (`mark`) in the tiles around c. */
  function spotsIn(layer, mark, c, radius) {
    const s = tilesIn(layer, c, radius), list = [];
    for (let y = s.y0; y <= s.y1; y++) {
      for (let x = s.x0; x <= s.x1; x++) {
        for (const spot of mark.spots[s.grid[y * s.n + x]]) list.push([(x - s.n / 2) * s.size + spot[0] * layer.u + s.sx, (y - s.n / 2) * s.size + spot[1] * layer.u + s.sy]);
      }
    }
    return list;
  }
  const mosaic = canvasOf(1, 1);
  function drawTiles(ctx, layer, c, radius, k) {
    const s = tilesIn(layer, c, radius), l = levelFor(1 / (k * layer.u), 4, 0.35), from = level(picture(layer.file), l), px = s.tile >> l;
    mosaic.width = (s.x1 - s.x0 + 1) * px;
    mosaic.height = (s.y1 - s.y0 + 1) * px;
    const m = mosaic.getContext('2d');
    for (let y = s.y0; y <= s.y1; y++) {
      for (let x = s.x0; x <= s.x1; x++) {
        const t = s.grid[y * s.n + x];
        m.drawImage(from, (t % s.columns) * px, Math.floor(t / s.columns) * px, px, px, (x - s.x0) * px, (y - s.y0) * px, px, px);
      }
    }
    ctx.drawImage(mosaic, (s.x0 - s.n / 2) * s.size + s.sx, (s.y0 - s.n / 2) * s.size + s.sy, (s.x1 - s.x0 + 1) * s.size, (s.y1 - s.y0 + 1) * s.size);
  }

  // ---- Copies spread by chance: one place in every square of `step` µm
  const spreads = new Map();
  function spread(layer) {
    let list = spreads.get(layer);
    if (!list) {
      const rnd = random(layer.seed), n = Math.ceil(HALF_SHEET / layer.step);
      list = [];
      for (let j = -n; j < n; j++) {
        for (let i = -n; i < n; i++) {
          const p = { x: (i + 0.1 + 0.8 * rnd()) * layer.step, y: (j + 0.1 + 0.8 * rnd()) * layer.step, turn: rnd() * Math.PI * 2, which: Math.floor(rnd() * layer.n) };
          if (rnd() < layer.fill && !(layer.first && Math.hypot(p.x - layer.first[0], p.y - layer.first[1]) < layer.step * 0.7)) list.push(p);
        }
      }
      if (layer.first) list.push({ x: layer.first[0], y: layer.first[1], turn: 0, which: 0 });
      spreads.set(layer, list);
    }
    return list;
  }

  function drawPicture(ctx, entry, u, item, k, which = 0, n = 1) {
    const l = levelFor(1 / (k * u)), from = level(entry, l), w = (from.naturalWidth || from.width) / n, h = from.naturalHeight || from.height;
    const width = (entry.width / n) * u, height = entry.height * u;
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate(item.turn || 0);
    ctx.drawImage(from, which * w, 0, w, h, -width / 2, -height / 2, width, height);
    ctx.restore();
  }

  const sharp = canvasOf(1, 1);
  let drawn = ''; // what `sharp` shows now

  return {
    /** 'ready', 'loading' or 'failed'; also starts loading what is needed. */
    state(slide, objective) {
      const states = slide.layers.filter((l) => shows(l, objective)).map((l) => picture(l.file).state);
      return states.includes('failed') ? 'failed' : states.includes('loading') ? 'loading' : 'ready';
    },
    /** Forget the pictures that failed, so that they are asked for again. */
    retry() { for (const [file, entry] of pictures) if (entry.state === 'failed') pictures.delete(file); },
    /** Load the other pictures too, one by one, so that the slides still work when the connection is gone. */
    async loadAll(slides, going) {
      for (const slide of slides) {
        for (const { file } of slide.layers) {
          if (!going()) return;
          const entry = picture(file);
          if (entry.state === 'loading') await entry.img.decode().catch(() => {});
        }
      }
    },

    /** The view in perfect focus and plain white light. c: middle of the view (µm); field: width of the view (µm); size: in pixels. */
    draw(slide, objective, c, field, size) {
      const wanted = [slide.layers.map((l) => `${l.file} ${l.x} ${l.y}`), objective, c.x, c.y, field, size].join();
      if (wanted === drawn) return sharp; // only the focus or the light changed
      drawn = wanted;
      sharp.width = sharp.height = size;
      const ctx = sharp.getContext('2d'), k = size / field, radius = field / 2;
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, size, size);
      ctx.imageSmoothingQuality = 'high';
      ctx.setTransform(k, 0, 0, k, size / 2 - c.x * k, size / 2 - c.y * k);
      for (const layer of slide.layers) {
        if (!shows(layer, objective)) continue;
        const entry = picture(layer.file);
        // Light passes through one thing after the other: each picture says how much it lets through.
        ctx.globalCompositeOperation = layer.over ? 'source-over' : 'multiply';
        if (layer.kind === 'tiles') drawTiles(ctx, layer, c, radius, k);
        else if (layer.kind === 'repeat') {
          const l = levelFor(1 / (k * layer.u)), pattern = ctx.createPattern(level(entry, l), 'repeat');
          pattern.setTransform(new DOMMatrix().scale(layer.u * 2 ** l));
          ctx.fillStyle = pattern;
          ctx.fillRect(c.x - radius, c.y - radius, field, field);
        } else {
          const reach = (Math.hypot(entry.width / (layer.n || 1), entry.height) * layer.u) / 2 + radius;
          for (const item of layer.kind === 'scatter' ? spread(layer) : [layer]) {
            if (Math.hypot(item.x - c.x, item.y - c.y) < reach) drawPicture(ctx, entry, layer.u, layer.turn === true || layer.kind !== 'scatter' ? item : { x: item.x, y: item.y }, k, item.which, layer.n);
          }
        }
      }
      return sharp;
    },

    /** How far the nearest part called `text` is from c (µm), when it is one that is marked in the tiles. */
    distanceTo(slide, text, c, radius) {
      const all = slide.layers.flatMap((layer) => (layer.marks || []).filter((m) => m.text === text).flatMap((m) => spotsIn(layer, m, c, radius)));
      return Math.min(...all.map(([x, y]) => Math.hypot(x - c.x, y - c.y)), Infinity);
    },

    /** Names to write in the view: [{ x, y, text, size }] in µm, each name once: first the large things, then the ones nearest to the middle. */
    labels(slide, objective, c, field) {
      const radius = field / 2, found = [];
      const add = (x, y, text, size = Infinity) => { const d = Math.hypot(x - c.x, y - c.y); if (d < radius * 0.92) found.push({ x, y, text, size, d }); };
      const nearest = (list, text, size) => {
        const best = list.map(([x, y]) => [x, y, Math.hypot(x - c.x, y - c.y)]).sort((a, b) => a[2] - b[2])[0];
        if (best) add(best[0], best[1], text, size);
      };
      for (const [x, y, text, at] of slide.labels || []) if (at.includes(objective)) add(x, y, text);
      for (const layer of slide.layers) {
        if (!shows(layer, objective)) continue;
        for (const mark of layer.marks || []) if (mark.at.includes(objective)) nearest(spotsIn(layer, mark, c, radius), mark.text, mark.size);
        if (layer.kind === 'scatter') {
          if (layer.name && layer.nameAt.includes(objective)) nearest(spread(layer).map((p) => [p.x, p.y]), layer.name, layer.size);
          for (const [x, y, text, at] of layer.labels || []) {
            if (at.includes(objective)) nearest(spread(layer).map((p) => [p.x + x * Math.cos(p.turn) - y * Math.sin(p.turn), p.y + x * Math.sin(p.turn) + y * Math.cos(p.turn)]), text);
          }
        } else if (layer.kind === 'picture') {
          const cos = Math.cos(layer.turn || 0), sin = Math.sin(layer.turn || 0), put = (x, y, text, size) => add(layer.x + x * cos - y * sin, layer.y + x * sin + y * cos, text, size);
          const entry = picture(layer.file);
          if (layer.name && (layer.nameAt || [0, 1, 2]).includes(objective)) put(...(layer.nameOff || [0, 0]), layer.name, Math.min(entry.width, entry.height) * layer.u);
          for (const [x, y, text, at] of layer.labels || []) if (!at || at.includes(objective)) put(x, y, text);
        }
      }
      const large = (l) => (l.size > field / 5 && l.size < Infinity ? l.size : 0);
      return found.sort((a, b) => a.d - b.d).filter((l, i) => found.findIndex((m) => m.text.en === l.text.en) === i).sort((a, b) => large(b) - large(a));
    },

    /**
     * An unfocused lens spreads every point over a small disc: the average of copies shifted across that disc. (Unlike
     * ctx.filter this works in every browser.) A wide blur is made from a smaller picture: nobody sees the difference,
     * and a slow computer keeps up while the knob turns.
     */
    blur(source, spreadPx) {
      const halvings = spreadPx > 14 ? 2 : spreadPx > 4 ? 1 : 0;
      let from = source, r = spreadPx;
      for (let i = 0; i < halvings; i++) { from = halve(from, i); r /= 2; }
      return r < 2 ? average(from, 0, r) : average(average(from, 0, r * 0.42), 1, r * 0.9); // 8 places, or 8 × 8 = 64
    },
  };
}

const smaller = [], rounds = [];
function halve(source, i) {
  const canvas = (smaller[i] ||= canvasOf(1, 1));
  canvas.width = Math.round(source.width / 2);
  canvas.height = Math.round(source.height / 2);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}
function average(source, round, r) {
  const canvas = (rounds[round] ||= canvasOf(1, 1));
  canvas.width = source.width;
  canvas.height = source.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(source, 0, 0); // fills the rim that a shifted copy leaves open
  for (let i = 0; i < 8; i++) {
    const d = r * Math.sqrt((i + 0.5) / 8), a = i * 2.39996 + round;
    ctx.globalAlpha = 1 / (i + 2);
    ctx.drawImage(source, Math.cos(a) * d, Math.sin(a) * d);
  }
  return canvas;
}
