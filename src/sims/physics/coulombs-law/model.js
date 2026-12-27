export const K = 8.99e9, HIDDEN = -3.5; // N·m²/C², and the charge (μC) that pupils have to find

/** Force (N) on charge a from charge b, as a vector. Charges in μC, places in m. */
export function push(a, b) {
  const dx = a.x - b.x, dy = a.y - b.y, r = Math.hypot(dx, dy), f = K * a.q * b.q * 1e-12 / (r * r);
  return { x: f * dx / r, y: f * dy / r };
}
export function charges({ q1, q2, second, r, third, q3, x3, y3 }) {
  const all = [{ q: q1, x: 0, y: 0 }, { q: second === 'hidden' ? HIDDEN : q2, x: r, y: 0 }];
  if (third === '1') all.push({ q: q3, x: x3, y: y3 });
  const parts = all.map((a) => all.filter((b) => b !== a).map((b) => push(a, b)));
  const net = parts.map((list) => list.reduce((sum, f) => ({ x: sum.x + f.x, y: sum.y + f.y }), { x: 0, y: 0 }));
  return { all, parts, net, size: net.map((f) => Math.hypot(f.x, f.y)) };
}
