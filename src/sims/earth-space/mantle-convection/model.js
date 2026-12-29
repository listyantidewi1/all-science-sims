export const W = 80, H = 40;

export function mantle(params) {
  let T = new Float32Array(W*H), newT = new Float32Array(W*H);
  const psi = new Float32Array(W*H), newPsi = new Float32Array(W*H);

  function reset() {
    psi.fill(0);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const f = y/(H-1), phase = Math.PI*x/(W-1);
        // Same initial perturbation for every comparison.
        T[y*W+x] = f + Math.sin(f*Math.PI)*(.12*Math.cos(4*phase) - .03*Math.cos(3*phase));
      }
    }
  }

  function paint(cx,cy,hot) {
    for (let y = Math.max(1,cy-4); y <= Math.min(H-2,cy+4); y++) {
      for (let x = Math.max(1,cx-4); x <= Math.min(W-2,cx+4); x++) {
        if ((x-cx)**2+(y-cy)**2 <= 16) T[y*W+x] = hot ? 1 : 0;
      }
    }
  }

  function velocity(i) {
    return [(psi[i+W]-psi[i-W])*.5,(psi[i-1]-psi[i+1])*.5];
  }

  function step() {
    const dt = 1/60;
    // relax stream function
    for (let iter = 0; iter < 8; iter++) {
      for (let y = 1; y < H - 1; y++) {
        for (let x = 1; x < W - 1; x++) {
          const dTdx = (T[y * W + (x + 1)] - T[y * W + (x - 1)]) * 0.5;
          const right = psi[y * W + (x + 1)];
          const left = psi[y * W + (x - 1)];
          const up = psi[(y - 1) * W + x];
          const down = psi[(y + 1) * W + x];
          newPsi[y * W + x] = (right + left + up + down - params.Ra * 0.0001 * dTdx) * 0.25; // minus: hot rock rises
        }
      }
      for (let x = 0; x < W; x++) { newPsi[x] = 0; newPsi[(H - 1) * W + x] = 0; }
      for (let y = 0; y < H; y++) { newPsi[y * W] = 0; newPsi[y * W + (W - 1)] = 0; }
      psi.set(newPsi);
    }

    // semi-Lagrangian advection
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const u = (psi[(y + 1) * W + x] - psi[(y - 1) * W + x]) * 0.5;
        const v = -(psi[y * W + (x + 1)] - psi[y * W + (x - 1)]) * 0.5;
        const px = x - u * dt * 60;
        const py = y - v * dt * 60;
        const xi = Math.max(0, Math.min(W - 1, px));
        const yi = Math.max(0, Math.min(H - 1, py));
        const x0 = Math.floor(xi), x1 = Math.min(W - 1, x0 + 1);
        const y0 = Math.floor(yi), y1 = Math.min(H - 1, y0 + 1);
        const fx = xi - x0, fy = yi - y0;
        const tA = T[y0 * W + x0] * (1 - fx) + T[y0 * W + x1] * fx;
        const tB = T[y1 * W + x0] * (1 - fx) + T[y1 * W + x1] * fx;
        newT[y * W + x] = tA * (1 - fy) + tB * fy;
      }
    }
    for (let x = 0; x < W; x++) { newT[x] = 0; newT[(H - 1) * W + x] = 1; }

    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const lap = T[y * W + (x + 1)] + T[y * W + (x - 1)] + T[(y - 1) * W + x] + T[(y + 1) * W + x] - 4 * T[y * W + x];
        const i = y * W + x;
        newT[i] = Math.max(0,Math.min(1,newT[i] + params.diffusion * dt * lap));
      }
    }
    // Insulating side walls. Never wrap a brush across the box.
    for (let y = 1; y < H-1; y++) {
      newT[y*W] = newT[y*W+1];
      newT[y*W+W-1] = newT[y*W+W-2];
    }
    [T,newT] = [newT,T];
  }
  reset();
  return { get temperature() { return T; }, reset, paint, step, velocity };
}
