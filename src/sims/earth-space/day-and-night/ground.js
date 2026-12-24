/**
 * The place itself: a child in the yard holds a stick of one metre upright, and both cast a shadow.
 *
 * Everything is drawn in parallel projection: east-west runs along the picture, up is up, and the direction away from
 * us is shortened to K. A straight ray of sunlight stays straight that way, so the Sun, the top of the stick and the end
 * of its shadow are on one line. We look towards the side where the Sun stands at noon: north from Indonesia at this
 * time of the year, south from London and New York.
 */
const K = 0.28;
const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

/** Direction of the Sun for solar hour h on a day when it stands above the equator: east, north, up. */
export function sunAt(lat, h) {
  const H = ((h - 12) / 24) * TAU, a = lat * DEG;
  return { e: -Math.sin(H), n: -Math.sin(a) * Math.cos(H), u: Math.cos(a) * Math.cos(H) };
}
export const sunHeight = (s) => Math.asin(Math.max(-1, Math.min(1, s.u))) / DEG;
/** Length of the shadow of a stick of 100 cm, in cm. Without sunlight there is none. */
export const shadowLength = (s) => (s.u > 0 ? (100 * Math.hypot(s.e, s.n)) / s.u : null);

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = (c, alpha = 1) => (alpha === 1 ? `rgb(${c.join(',')})` : `rgba(${c.join(',')},${alpha})`);
const along = (stops, x) => {
  for (let i = 1; i < stops.length; i++) if (x <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], Math.max(0, (x - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0])));
  return stops[stops.length - 1][1];
};
const TOP = [[-0.3, [7, 11, 28]], [-0.08, [18, 28, 66]], [0.03, [66, 96, 158]], [0.3, [58, 134, 205]], [1, [44, 118, 200]]];
const LOW = [[-0.3, [16, 24, 48]], [-0.08, [78, 58, 92]], [0.03, [247, 170, 98]], [0.16, [246, 216, 172]], [0.35, [196, 226, 246]], [1, [190, 224, 248]]];
const STARS = Array.from({ length: 60 }, (_, i) => [((i * 97) % 101) / 101, ((i * 53) % 89) / 89, 0.5 + (i % 3) * 0.35]);

// What stands at the horizon, in metres of a picture 5 m wide. Each says to a child where we are.
const SKYLINE = {
  jakarta(g) { // houses and the National Monument
    g.rects([[-2.4, 0.12, 0.3], [-2.05, 0.2, 0.18], [-1.8, 0.1, 0.3], [1.2, 0.16, 0.2], [1.45, 0.26, 0.16], [1.66, 0.14, 0.4], [2.1, 0.22, 0.2]]);
    g.poly([[-0.98, 0], [-0.92, 0.1], [-1.08, 0.12], [-1.06, 0.15], [-0.89, 0.15], [-0.865, 0.62], [-0.835, 0.62], [-0.81, 0.15], [-0.64, 0.15], [-0.62, 0.12], [-0.78, 0.1], [-0.72, 0]]);
    g.flame(-0.85, 0.62);
  },
  makassar(g) { // the sea with a phinisi, the sailing ship of South Sulawesi
    g.sea();
    g.poly([[-1.3, 0.05], [-0.6, 0.05], [-0.45, 0.11], [-0.7, 0.0], [-1.2, 0.0]]);
    g.poly([[-1.05, 0.08], [-1.05, 0.5], [-1.32, 0.12]]);
    g.poly([[-1.0, 0.08], [-1.0, 0.5], [-0.72, 0.12]]);
    g.poly([[-0.68, 0.1], [-0.94, 0.42], [-0.42, 0.13]]);
  },
  jayapura(g) { // green hills above the bay
    g.hills([[-2.6, 0], [-2.1, 0.32], [-1.6, 0.2], [-1.1, 0.42], [-0.5, 0.14], [0.2, 0.05], [0.9, 0.26], [1.5, 0.16], [2.0, 0.36], [2.6, 0.1], [2.6, 0]]);
  },
  london(g) { // the clock tower and the Houses of Parliament
    g.rects([[-2.3, 0.1, 0.4], [-1.7, 0.18, 0.9], [-1.62, 0.26, 0.06], [-1.3, 0.24, 0.05], [1.3, 0.12, 0.5], [1.9, 0.18, 0.25]]);
    g.poly([[-0.72, 0], [-0.72, 0.52], [-0.74, 0.52], [-0.74, 0.62], [-0.66, 0.76], [-0.58, 0.62], [-0.58, 0.52], [-0.6, 0.52], [-0.6, 0]]);
  },
  'new-york'(g) { // tall towers
    g.rects([[-2.4, 0.3, 0.16], [-2.2, 0.46, 0.14], [-2.02, 0.26, 0.18], [-1.8, 0.4, 0.12], [-1.64, 0.3, 0.2], [-0.62, 0.34, 0.13], [-0.46, 0.24, 0.18], [1.2, 0.3, 0.15], [1.38, 0.5, 0.13], [1.54, 0.36, 0.2], [1.78, 0.56, 0.12], [1.94, 0.3, 0.2], [2.2, 0.42, 0.15]]);
    g.poly([[-1.28, 0], [-1.28, 0.36], [-1.22, 0.36], [-1.22, 0.56], [-1.17, 0.62], [-1.15, 0.82], [-1.13, 0.62], [-1.08, 0.56], [-1.08, 0.36], [-1.02, 0.36], [-1.02, 0]]);
  },
};

export function drawGround(ctx, box, city, sun, T) {
  const { x: X, y: Y, w, h } = box, u = sun.u;
  const north = city.lat < 0;               // which way we look
  const right = north ? 1 : -1;             // east is on the right when we look north
  const away = (s) => (north ? s.n : -s.n); // part of a direction that points away from us
  const horizon = Y + h * 0.56, S = Math.min(h * 0.21, w * 0.19); // S: one metre
  const base = { x: X + w * 0.53, y: horizon + S }, tip = { x: base.x, y: horizon };
  const day = Math.max(0.06, Math.min(1, 0.34 + 0.72 * Math.sqrt(Math.max(0, u)) + Math.min(0, u) * 1.6));
  const seen = (c) => rgb(mix([8, 14, 34], c, 0.16 + 0.84 * day));

  ctx.save();
  ctx.beginPath();
  ctx.rect(X, Y, w, h);
  ctx.clip();

  // ---- Sky
  const sky = ctx.createLinearGradient(0, Y, 0, horizon);
  sky.addColorStop(0, rgb(along(TOP, u)));
  sky.addColorStop(1, rgb(along(LOW, u)));
  ctx.fillStyle = sky;
  ctx.fillRect(X, Y, w, horizon - Y + 1);
  if (u < 0) {
    ctx.fillStyle = `rgba(255,255,255,${Math.min(0.9, -u * 4)})`;
    for (const [a, b, r] of STARS) { ctx.beginPath(); ctx.arc(X + a * w, Y + b * (horizon - Y) * 0.92, r, 0, TAU); ctx.fill(); }
  }
  // the way of the Sun across the sky on this day
  const reach = Math.min(w * 0.44, horizon - Y - Math.max(68, Math.min(76, h * 0.2)));
  const inSky = (s) => ({ x: tip.x + s.e * right * reach, y: tip.y - (s.u + K * away(s)) * reach });
  ctx.setLineDash([2, 6]);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = u > 0.12 ? 'rgba(255,255,255,0.75)' : 'rgba(255,236,190,0.4)';
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const p = inSky(sunAt(city.lat, 6 + (12 * i) / 40)); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
  ctx.stroke();
  ctx.setLineDash([]);
  const place = inSky(sun), rs = Math.max(11, Math.min(17, w * 0.042));
  if (u > -0.12) {
    const low = Math.max(0, 1 - Math.max(0, u) / 0.3), glow = ctx.createRadialGradient(place.x, place.y, rs * 0.5, place.x, place.y, rs * (3.4 + low * 5));
    glow.addColorStop(0, `rgba(255,${Math.round(244 - low * 60)},${Math.round(190 - low * 90)},0.95)`);
    glow.addColorStop(0.25, `rgba(255,${Math.round(236 - low * 60)},${Math.round(170 - low * 90)},0.4)`);
    glow.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(X, Y, w, horizon - Y);
    ctx.fillStyle = rgb(mix([255, 251, 226], [255, 158, 66], low));
    ctx.beginPath();
    ctx.arc(place.x, place.y, rs, 0, TAU);
    ctx.fill();
  }

  // ---- Far away
  const far = rgb(mix(along(LOW, u), [52, 70, 84], 0.55)), m = w / 5, zero = X + w / 2;
  const at = (a, b) => [zero + a * m, horizon - b * m];
  ctx.fillStyle = far;
  SKYLINE[city.id]({
    rects: (list) => {
      for (const [a, b, c] of list) ctx.fillRect(zero + a * m, horizon - b * m, c * m, b * m + 1);
      if (u > 0.02) return;
      ctx.fillStyle = 'rgba(255,214,120,0.75)'; // lit windows
      list.forEach(([a, b, c], i) => {
        for (let q = 0.03; q < b - 0.02; q += 0.05) for (let v = 0.025; v < c - 0.03; v += 0.045) if ((Math.round(q * 100) * 7 + Math.round(v * 200) * 5 + i * 3) % 5 < 2) ctx.fillRect(...at(a + v, q + 0.02), 0.018 * m, 0.022 * m);
      });
      ctx.fillStyle = far;
    },
    poly: (pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...at(...p)) : ctx.moveTo(...at(...p)))); ctx.closePath(); ctx.fill(); },
    hills: (pts) => {
      ctx.fillStyle = rgb(mix(along(LOW, u), [34, 78, 60], 0.62));
      ctx.beginPath();
      ctx.moveTo(...at(...pts[0]));
      for (let i = 1; i < pts.length - 1; i++) { const p = at(...pts[i]), q = at(...pts[i + 1]); ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
      ctx.lineTo(...at(2.6, 0));
      ctx.closePath();
      ctx.fill();
    },
    sea: () => { ctx.fillStyle = rgb(mix(along(LOW, u), [30, 96, 140], 0.6)); ctx.fillRect(X, horizon - 0.05 * m, w, 0.05 * m + 1); ctx.fillStyle = far; },
    flame: (a, b) => { ctx.fillStyle = seen([240, 190, 70]); ctx.beginPath(); ctx.ellipse(...at(a, b + 0.03), 0.03 * m, 0.045 * m, 0, 0, TAU); ctx.fill(); ctx.fillStyle = far; },
  });

  // ---- Grass, and a paved yard on which a shadow shows well
  const yard = horizon + (Y + h - horizon) * 0.2;
  const grass = ctx.createLinearGradient(0, horizon, 0, yard);
  grass.addColorStop(0, seen([122, 158, 92]));
  grass.addColorStop(1, seen([88, 140, 64]));
  ctx.fillStyle = grass;
  ctx.fillRect(X, horizon, w, yard - horizon + 1);
  const floor = ctx.createLinearGradient(0, yard, 0, Y + h);
  floor.addColorStop(0, seen([206, 196, 176]));
  floor.addColorStop(1, seen([226, 217, 198]));
  ctx.fillStyle = floor;
  ctx.fillRect(X, yard, w, Y + h - yard);
  ctx.strokeStyle = seen([184, 172, 150]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let d = Math.ceil((base.y - (Y + h)) / (S * K)); base.y - d * S * K > yard; d++) { ctx.moveTo(X, base.y - d * S * K); ctx.lineTo(X + w, base.y - d * S * K); }
  for (let i = -9; i <= 9; i++) { ctx.moveTo(base.x + i * S, yard); ctx.lineTo(base.x + i * S, Y + h); }
  ctx.stroke();

  // ---- Shadows: what one metre of height throws along the picture and towards us
  const kid = { x: base.x - 0.42 * S, y: base.y - 0.2 * S };
  const body = childShape();
  if (u > 0.004) {
    const sx = (-sun.e / u) * right * S, sy = (away(sun) / u) * K * S; // shadow points away from the Sun
    ctx.save();
    ctx.beginPath();
    ctx.rect(X, horizon, w, Y + h - horizon);
    ctx.clip();
    const fall = new Path2D();
    fall.addPath(body, new DOMMatrix([S, 0, -sx, -sy, kid.x, kid.y]));
    const layer = sheet(ctx.canvas.width, ctx.canvas.height), L = layer.getContext('2d');
    L.setTransform(ctx.getTransform());
    L.fillStyle = L.strokeStyle = '#1b2440';
    L.lineJoin = L.lineCap = 'round';
    L.fill(fall);
    L.lineWidth = 0.04 * S; // a body is not flat
    L.stroke(fall);
    L.lineWidth = Math.max(4, 0.05 * S);
    L.beginPath();
    L.moveTo(base.x, base.y);
    L.lineTo(base.x + Math.max(-4000, Math.min(4000, sx)), base.y + sy);
    L.stroke();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 0.3 + 0.26 * Math.min(1, u * 3);
    ctx.drawImage(layer, 0, 0);
    ctx.restore();
    // the ray that passes the top of the stick
    const end = { x: base.x + sx, y: base.y + sy };
    ctx.strokeStyle = 'rgba(253,190,40,0.95)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(place.x + (tip.x - place.x) * Math.min(0.5, (rs * 1.5) / Math.hypot(tip.x - place.x, tip.y - place.y)), place.y + (tip.y - place.y) * Math.min(0.5, (rs * 1.5) / Math.hypot(tip.x - place.x, tip.y - place.y)));
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // ---- A tape on the ground with a mark at each half metre
  const tape = base.y + 0.2 * S;
  ctx.fillStyle = seen([250, 204, 21]);
  ctx.fillRect(X, tape, w, 5);
  ctx.fillStyle = seen([40, 40, 40]);
  ctx.font = '600 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (let i = -8; i <= 8; i++) {
    const x = base.x + (i * S) / 2;
    if (x < X + 12 || x > X + w - 12) continue;
    ctx.fillRect(x - 0.75, tape, 1.5, i % 2 ? 4 : 8);
    if (i % 2 === 0) ctx.fillText(i ? `${Math.abs(i / 2)} m` : '0', x, tape + 20);
  }

  // ---- The child, and the stick in front
  drawChild(ctx, kid, S, seen, city.clothes);
  const wood = ctx.createLinearGradient(base.x - 3, 0, base.x + 3, 0);
  wood.addColorStop(0, seen([176, 124, 66]));
  wood.addColorStop(1, seen([112, 70, 32]));
  ctx.fillStyle = wood;
  ctx.fillRect(base.x - Math.max(2.5, S * 0.028), tip.y, Math.max(5, S * 0.056), S);
  drawHand(ctx, kid, S, seen);

  // ---- East and west
  const ink = u > 0.1 ? '#0b1220' : '#f8fafc';
  ctx.font = '700 12px system-ui, sans-serif';
  const sides = right > 0 ? [T('west', 'barat'), T('east', 'timur')] : [T('east', 'timur'), T('west', 'barat')];
  for (const [i, text] of sides.entries()) {
    ctx.textAlign = i ? 'right' : 'left';
    const x = i ? X + w - 10 : X + 10, y = horizon + 15;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = u > 0.1 ? 'rgba(255,255,255,0.75)' : 'rgba(8,14,34,0.7)';
    const say = i ? `${text} →` : `← ${text}`;
    ctx.strokeText(say, x, y);
    ctx.fillStyle = ink;
    ctx.fillText(say, x, y);
  }
  ctx.textAlign = 'left';
  ctx.restore();
  return { dark: u < 0.2 }; // the sky behind the clock: light letters read better on it
}

let spare = null;
function sheet(w, h) {
  spare ??= document.createElement('canvas');
  spare.width = w; // also empties it
  spare.height = h;
  return spare;
}

// ---- The child: 1.2 m tall, feet at 0, up is minus. Lengths in metres.
function childShape() {
  const p = new Path2D();
  for (const s of [-1, 1]) p.roundRect(s * 0.074 - 0.05, -0.45, 0.1, 0.45, 0.04);
  p.roundRect(-0.15, -0.64, 0.3, 0.27, 0.03);
  p.roundRect(-0.155, -0.95, 0.31, 0.36, [0.09, 0.09, 0.02, 0.02]);
  p.roundRect(-0.235, -0.92, 0.075, 0.35, 0.035);
  p.moveTo(0.1, -0.95); p.lineTo(0.44, -0.74); p.lineTo(0.42, -0.66); p.lineTo(0.1, -0.83); p.closePath();
  p.rect(-0.045, -1.02, 0.09, 0.12);
  p.moveTo(0.125, -1.1); p.ellipse(0, -1.1, 0.125, 0.135, 0, 0, TAU); p.closePath();
  return p;
}

const SKIN = [198, 142, 100];

function drawChild(ctx, at, S, seen, clothes) {
  const [shirt, trousers, extra] = clothes;
  const shape = (color, draw) => { ctx.fillStyle = Array.isArray(color) ? seen(color) : color; ctx.beginPath(); draw(); ctx.fill(); };
  const poly = (...pts) => () => { pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
  ctx.save();
  ctx.translate(at.x, at.y);
  ctx.scale(S, S);
  // legs, socks, shoes
  for (const s of [-1, 1]) {
    shape(SKIN, () => ctx.roundRect(s * 0.072 - 0.04, -0.45, 0.08, 0.42, 0.03));
    shape([244, 244, 240], () => ctx.rect(s * 0.072 - 0.042, -0.17, 0.084, 0.13));
    shape([28, 30, 38], () => ctx.roundRect(s * 0.076 - 0.056, -0.055, 0.112, 0.065, [0.04, 0.04, 0.01, 0.01]));
  }
  shape(trousers, poly([-0.135, -0.62], [0.135, -0.62], [0.155, -0.34], [0.012, -0.34], [0, -0.46], [-0.012, -0.34], [-0.155, -0.34]));
  // the arm at the side
  ctx.lineCap = 'round';
  ctx.strokeStyle = seen(SKIN);
  ctx.lineWidth = 0.055;
  ctx.beginPath(); ctx.moveTo(-0.165, -0.86); ctx.quadraticCurveTo(-0.225, -0.72, -0.2, -0.58); ctx.stroke();
  // shirt with short sleeves, and a shade down one side
  shape(shirt, poly([-0.06, -0.95], [0.06, -0.95], [0.165, -0.905], [0.15, -0.6], [-0.15, -0.6], [-0.165, -0.905]));
  shape(shirt, poly([-0.13, -0.93], [-0.2, -0.87], [-0.215, -0.76], [-0.135, -0.75]));
  shape('rgba(10,20,50,0.1)', poly([-0.06, -0.95], [-0.165, -0.905], [-0.15, -0.6], [-0.06, -0.6]));
  if (extra) { // collar and tie of the school uniform
    shape(extra, poly([-0.02, -0.94], [0.02, -0.94], [0.026, -0.75], [0, -0.7], [-0.026, -0.75]));
  }
  shape(SKIN.map((v) => v - 18), () => ctx.rect(-0.035, -0.985, 0.07, 0.05));
  // head
  shape(SKIN, () => ctx.ellipse(0, -1.08, 0.108, 0.122, 0, 0, TAU));
  shape(SKIN, () => { ctx.arc(-0.108, -1.07, 0.025, 0, TAU); ctx.moveTo(0.133, -1.07); ctx.arc(0.108, -1.07, 0.025, 0, TAU); });
  shape([30, 24, 24], () => { ctx.moveTo(-0.114, -1.07); ctx.quadraticCurveTo(-0.15, -1.23, 0, -1.23); ctx.quadraticCurveTo(0.15, -1.23, 0.114, -1.07); ctx.quadraticCurveTo(0.09, -1.15, 0.03, -1.155); ctx.quadraticCurveTo(-0.06, -1.15, -0.114, -1.07); });
  shape([30, 24, 24], () => { ctx.arc(-0.042, -1.075, 0.0125, 0, TAU); ctx.moveTo(0.055, -1.075); ctx.arc(0.042, -1.075, 0.0125, 0, TAU); });
  ctx.strokeStyle = seen([120, 60, 46]);
  ctx.lineWidth = 0.011;
  ctx.beginPath(); ctx.arc(0, -1.045, 0.036, 0.25, Math.PI - 0.25); ctx.stroke();
  // sleeve of the arm that holds the stick
  shape(shirt, poly([0.1, -0.945], [0.175, -0.91], [0.265, -0.83], [0.215, -0.755], [0.125, -0.8]));
  ctx.restore();
}

function drawHand(ctx, at, S, seen) {
  ctx.save();
  ctx.translate(at.x, at.y);
  ctx.scale(S, S);
  ctx.lineCap = 'round';
  ctx.strokeStyle = seen(SKIN);
  ctx.lineWidth = 0.055;
  ctx.beginPath(); ctx.moveTo(0.235, -0.79); ctx.lineTo(0.405, -0.7); ctx.stroke();
  ctx.fillStyle = seen(SKIN);
  ctx.beginPath(); ctx.arc(0.42, -0.695, 0.042, 0, TAU); ctx.fill();
  ctx.restore();
}
