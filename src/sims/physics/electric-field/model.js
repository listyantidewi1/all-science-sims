// Coordinates in metres and charge in nC. k ≈ 8.99 × 10^9 N m²/C².
export function fieldAt(charges, x, y) {
  let ex=0, ey=0, potential=0;
  for (const c of charges) {
    const dx=x-c.x, dy=y-c.y, r2=dx*dx+dy*dy;
    if (r2 < 1e-16) return null;
    const term=8.99*c.q/Math.sqrt(r2);
    potential+=term;
    ex+=term*dx/r2;
    ey+=term*dy/r2;
  }
  return {ex,ey,potential,magnitude:Math.hypot(ex,ey)};
}
