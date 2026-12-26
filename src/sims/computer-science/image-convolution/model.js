// Pure DOM-free 2D image convolution engine for 10x10 grayscale images (0..255).
// Border handling: edge clamping (nearest boundary pixel is repeated outside [0, N-1]).
// Post-processing: edge detectors (Laplacian, Sobel X/Y) take Math.abs(rawSum) before clamping
// to [0, 255]; Emboss adds a +128 mid-gray offset before clamping to [0, 255].

export const GRID_SIZE = 10;

// Five crisp 10x10 grayscale test images with pixel intensities in 0..255.
export const IMAGES = {
  house: {
    name: { en: 'House', id: 'Rumah' },
    defaultPixel: [3, 5],
    pixels: [
      [ 20,  20,  20,  20, 235, 235,  20,  20,  20,  20],
      [ 20,  20,  20, 235, 235, 235, 235,  20,  20,  20],
      [ 20,  20, 235, 235, 235, 235, 235, 235,  20,  20],
      [ 20, 235, 235, 235, 235, 235, 235, 235, 235,  20],
      [ 20,  20, 200, 200, 200, 200, 200, 200,  20,  20],
      [ 20,  20, 200,  40,  40, 200,  40, 200,  20,  20],
      [ 20,  20, 200,  40,  40, 200, 200, 200,  20,  20],
      [ 20,  20, 200, 200, 200,  35,  35, 200,  20,  20],
      [ 20,  20, 200, 200, 200,  35,  35, 200,  20,  20],
      [ 85,  85,  85,  85,  85,  85,  85,  85,  85,  85],
    ],
  },
  letterA: {
    name: { en: 'Letter A', id: 'Huruf A' },
    defaultPixel: [5, 4],
    pixels: [
      [ 18,  18,  18,  18, 245, 245,  18,  18,  18,  18],
      [ 18,  18,  18, 245, 245, 245, 245,  18,  18,  18],
      [ 18,  18, 245, 245,  18,  18, 245, 245,  18,  18],
      [ 18,  18, 245, 245,  18,  18, 245, 245,  18,  18],
      [ 18, 245, 245,  18,  18,  18,  18, 245, 245,  18],
      [ 18, 245, 245, 245, 245, 245, 245, 245, 245,  18],
      [ 18, 245, 245, 245, 245, 245, 245, 245, 245,  18],
      [ 18, 245, 245,  18,  18,  18,  18, 245, 245,  18],
      [ 18, 245, 245,  18,  18,  18,  18, 245, 245,  18],
      [ 18,  18,  18,  18,  18,  18,  18,  18,  18,  18],
    ],
  },
  checker: {
    name: { en: 'Checkerboard', id: 'Papan Catur' },
    defaultPixel: [4, 4],
    // 2x2 block checkerboard so vertical, horizontal, and corner edges respond cleanly to 3x3 kernels.
    pixels: Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 10 }, (_, c) => (((r >> 1) + (c >> 1)) % 2 === 0 ? 235 : 20)),
    ),
  },
  diagonal: {
    name: { en: 'Diagonal Band', id: 'Garis Diagonal' },
    defaultPixel: [4, 5],
    pixels: Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 10 }, (_, c) => {
        const d = Math.abs(r - c);
        if (d <= 1) return 240;
        if (d === 2) return 110;
        return 18;
      }),
    ),
  },
  circle: {
    name: { en: 'Bright Circle', id: 'Lingkaran Terang' },
    defaultPixel: [4, 8],
    pixels: Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 10 }, (_, c) => {
        const dist = Math.hypot(r - 4.5, c - 4.5);
        if (dist <= 2.9) return 240;
        if (dist <= 3.6) return 140;
        return 20;
      }),
    ),
  },
};

// Eight classic 3x3 convolution kernels.
// - mode: 'base' | 'smooth' | 'enhance' | 'edge' | 'relief'
// - abs: true for edge detectors (maps negative & positive gradients to bright edges via Math.abs)
// - bias: additive offset after weighted sum (128 for Emboss relief)
export const KERNELS = {
  identity: {
    name: { en: 'Identity (Original)', id: 'Identitas (Asli)' },
    short: { en: 'Identity', id: 'Identitas' },
    weights: [
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ],
    divisor: 1,
    bias: 0,
    abs: false,
    mode: 'base',
  },
  boxBlur: {
    name: { en: 'Box Blur (3×3 Mean)', id: 'Kabur Kotak (Rata-rata 3×3)' },
    short: { en: 'Box Blur', id: 'Kabur Kotak' },
    weights: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
    divisor: 9,
    bias: 0,
    abs: false,
    mode: 'smooth',
  },
  gaussian: {
    name: { en: 'Gaussian Blur', id: 'Kabur Gaussian' },
    short: { en: 'Gaussian', id: 'Gaussian' },
    weights: [
      [1, 2, 1],
      [2, 4, 2],
      [1, 2, 1],
    ],
    divisor: 16,
    bias: 0,
    abs: false,
    mode: 'smooth',
  },
  sharpen: {
    name: { en: 'Sharpen', id: 'Pertajam (Sharpen)' },
    short: { en: 'Sharpen', id: 'Pertajam' },
    weights: [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0],
    ],
    divisor: 1,
    bias: 0,
    abs: false,
    mode: 'enhance',
  },
  laplacian: {
    name: { en: 'Laplacian Edge', id: 'Tepi Laplacian' },
    short: { en: 'Laplacian', id: 'Laplacian' },
    weights: [
      [0, -1, 0],
      [-1, 4, -1],
      [0, -1, 0],
    ],
    divisor: 1,
    bias: 0,
    abs: true,
    mode: 'edge',
  },
  sobelX: {
    name: { en: 'Sobel X (Vertical Edges)', id: 'Sobel X (Tepi Vertikal)' },
    short: { en: 'Sobel X', id: 'Sobel X' },
    weights: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
    divisor: 1,
    bias: 0,
    abs: true,
    mode: 'edge',
  },
  sobelY: {
    name: { en: 'Sobel Y (Horizontal Edges)', id: 'Sobel Y (Tepi Horizontal)' },
    short: { en: 'Sobel Y', id: 'Sobel Y' },
    weights: [
      [-1, -2, -1],
      [0, 0, 0],
      [1, 2, 1],
    ],
    divisor: 1,
    bias: 0,
    abs: true,
    mode: 'edge',
  },
  emboss: {
    name: { en: 'Emboss (3D Relief)', id: 'Embos (Relief 3D)' },
    short: { en: 'Emboss', id: 'Embos' },
    weights: [
      [-2, -1, 0],
      [-1, 0, 1],
      [0, 1, 2],
    ],
    divisor: 1,
    bias: 128,
    abs: false,
    mode: 'relief',
  },
};

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function resolveKernel(kernel) {
  if (typeof kernel === 'string') return KERNELS[kernel] || KERNELS.identity;
  if (kernel && Array.isArray(kernel.weights)) return kernel;
  return KERNELS.identity;
}

/**
 * Compute effective 3x3 weights for a kernel at a given strength in [0, 2].
 * - At strength = 1.0, every kernel equals its exact textbook normalized weights.
 * - For smooth kernels (Box Blur, Gaussian): blends smoothly from Identity (0) through exact kernel (1)
 *   to stronger neighbor-weighted averaging (2), always keeping non-negative weights summing to 1.
 * - For enhance kernels (Sharpen): linear blend I + s*(K - I), always keeping weight sum = 1.
 * - For edge & relief kernels (Laplacian, Sobel X/Y, Emboss): scales kernel contrast directly by s.
 */
export function getEffectiveKernel(kernel, strength = 1) {
  const k = resolveKernel(kernel);
  const s = clamp(Number.isFinite(Number(strength)) ? Number(strength) : 1, 0, 2);
  const div = k.divisor || 1;
  const norm = k.weights.map((row) => row.map((w) => w / div));
  const mode = k.mode || (k.abs ? 'edge' : k.bias ? 'relief' : 'enhance');

  let weights;
  if (mode === 'base') {
    weights = [
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ];
  } else if (mode === 'smooth') {
    if (s <= 1) {
      weights = norm.map((row, r) =>
        row.map((w, c) => (r === 1 && c === 1 ? (1 - s) + s * w : s * w)),
      );
    } else {
      const c1 = norm[1][1];
      const off1 = 1 - c1;
      const cNew = c1 * (2 - s);
      const scale = off1 > 0 ? (1 - cNew) / off1 : 0;
      weights = norm.map((row, r) =>
        row.map((w, c) => (r === 1 && c === 1 ? cNew : w * scale)),
      );
    }
  } else if (mode === 'edge' || mode === 'relief') {
    weights = norm.map((row) => row.map((w) => w * s));
  } else {
    // 'enhance' (e.g., sharpen): (1 - s)*I + s*K
    weights = norm.map((row, r) =>
      row.map((w, c) => (r === 1 && c === 1 ? (1 - s) + s * w : s * w)),
    );
  }

  return {
    weights,
    bias: k.bias || 0,
    abs: Boolean(k.abs),
    divisor: div,
    strength: s,
    mode,
    meta: k,
  };
}

/**
 * Convolve a single pixel (r, c) of a 2D grayscale image with a 3x3 kernel.
 * Uses edge clamping for border pixels outside [0, rows-1] x [0, cols-1].
 */
export function convolveAt(img, kernel, r, c, strength = 1) {
  const rows = img.length;
  const cols = rows > 0 ? img[0].length : 0;
  const cr = clamp(Math.floor(Number(r) || 0), 0, Math.max(0, rows - 1));
  const cc = clamp(Math.floor(Number(c) || 0), 0, Math.max(0, cols - 1));
  const eff = getEffectiveKernel(kernel, strength);

  const terms = [];
  let rawSum = 0;

  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const rr = cr + dr;
      const rc = cc + dc;
      const nr = clamp(rr, 0, rows - 1);
      const nc = clamp(rc, 0, cols - 1);
      const pixel = Number(img[nr][nc]) || 0;
      const weight = eff.weights[dr + 1][dc + 1];
      const product = pixel * weight;
      rawSum += product;
      terms.push({
        dr,
        dc,
        nr,
        nc,
        clamped: rr !== nr || rc !== nc,
        pixel,
        weight,
        product,
      });
    }
  }

  const afterAbs = eff.abs ? Math.abs(rawSum) : rawSum;
  const adjusted = afterAbs + eff.bias;
  const output = Math.round(clamp(adjusted, 0, 255));

  return {
    r: cr,
    c: cc,
    inputPixel: Number(img[cr][cc]) || 0,
    terms,
    rawSum,
    afterAbs,
    adjusted,
    output,
    abs: eff.abs,
    bias: eff.bias,
    strength: eff.strength,
    weights: eff.weights,
  };
}

function gridStats(grid) {
  let sum = 0;
  let count = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      sum += grid[r][c];
      count++;
    }
  }
  const mean = count > 0 ? sum / count : 0;
  let sq = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const d = grid[r][c] - mean;
      sq += d * d;
    }
  }
  const std = count > 0 ? Math.sqrt(sq / count) : 0;
  return { mean, std };
}

/**
 * Convolve an entire 2D grayscale image and compute input/output statistics.
 */
export function convolveImage(img, kernel, strength = 1) {
  const rows = img.length;
  const cols = rows > 0 ? img[0].length : 0;
  const eff = getEffectiveKernel(kernel, strength);
  const output = Array.from({ length: rows }, () => new Array(cols).fill(0));
  const rawSums = Array.from({ length: rows }, () => new Array(cols).fill(0));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const res = convolveAt(img, kernel, r, c, eff.strength);
      output[r][c] = res.output;
      rawSums[r][c] = res.rawSum;
    }
  }

  const inSt = gridStats(img);
  const outSt = gridStats(output);

  return {
    output,
    rawSums,
    weights: eff.weights,
    abs: eff.abs,
    bias: eff.bias,
    strength: eff.strength,
    stats: {
      meanInput: inSt.mean,
      meanOutput: outSt.mean,
      stdInput: inSt.std,
      stdOutput: outSt.std,
      contrast: outSt.std,
      edgeEnergy: eff.abs ? outSt.mean : outSt.std,
    },
  };
}
