// The five sense organs, cut open. Drawn on a sheet of 460 × 320 units; the numbers belong to the list PARTS in data.js.
export const SHEET = { w: 460, h: 320 };
const NERVE = '#f2c230', NERVE_EDGE = '#a87908', FONT = 'system-ui, -apple-system, Roboto, sans-serif';

// Number: its place, and the place it points at.
const NUMBERS = {
  eye: [[92, 122, 161, 160], [212, 62, 170, 124], [236, 226, 190, 186], [296, 112, 347, 130], [404, 262, 396, 214]],
  ear: [[26, 288, 64, 222], [190, 222, 192, 166], [238, 78, 262, 138], [312, 74, 296, 124], [414, 92, 384, 142], [424, 262, 430, 212]],
  nose: [[66, 214, 136, 184], [398, 176, 338, 172], [122, 62, 214, 82], [404, 108, 376, 62]],
  tongue: [[34, 290, 86, 152], [232, 40, 294, 122], [434, 236, 398, 285]],
  skin: [[34, 48, 34, 104], [152, 36, 101, 54], [270, 190, 257, 146], [352, 40, 336, 108], [436, 142, 412, 196], [352, 226, 372, 280]],
};

function through(ctx, pts, closed = false) {
  const n = pts.length, at = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  ctx.moveTo(...pts[0]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    ctx.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]);
  }
  if (closed) ctx.closePath();
}

export function drawInside(ctx, organ, { time, still, chosen, photo, word, left = 0, right = SHEET.w }) {
  const phase = still ? 0.45 : (time * 0.45) % 1;
  const shape = (pts, fill, stroke, width = 1.5) => { ctx.beginPath(); through(ctx, pts, true); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); } };
  const stroke = (pts, color, width) => { ctx.beginPath(); through(ctx, pts); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); };
  const oval = (x, y, rx, ry, fill, line, width = 1.5, turn = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, turn, 0, 2 * Math.PI); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (line) { ctx.strokeStyle = line; ctx.lineWidth = width; ctx.stroke(); } };
  const shade = (x0, y0, x1, y1, ...colors) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c)); return g; };
  const round = (x, y, r0, r1, ...colors) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c)); return g; };
  const nerve = (pts, width) => { stroke(pts, NERVE_EDGE, width + 2.5); stroke(pts, NERVE, width); if (width > 5) stroke(pts, '#fbe08a', width * 0.3); };
  const along = (pts, u) => { // a place on a chain of straight lines
    const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let s = u * len.reduce((a, b) => a + b, 0), i = 0;
    while (i < len.length - 1 && s > len[i]) s -= len[i++];
    const k = s / len[i];
    return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
  };
  const messages = (pts, n = 3) => { // dark dots with a light heart that run to the brain
    for (let i = 0; i < n; i++) {
      const [x, y] = along(pts, (phase + i / n) % 1);
      oval(x, y, 4.6, 4.6, '#7a1f12'); oval(x, y, 2.4, 2.4, '#fff3c4');
    }
  };

  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.rect(left, 0, right - left, SHEET.h); ctx.clip();
  ctx.fillStyle = '#f3efe6'; ctx.fillRect(left, 0, right - left, SHEET.h);

  if (organ === 'eye') {
    const lid = shade(60, 0, 220, 0, '#d9a27e', '#c98a66');
    shape([[250, -30], [52, -30], [70, 24], [100, 78], [132, 122], [147, 120], [160, 88], [186, 50], [230, 20]], lid, '#9c6243');
    shape([[250, 350], [64, 350], [88, 300], [114, 246], [134, 210], [149, 211], [164, 244], [190, 282], [232, 308]], lid, '#9c6243');
    ctx.strokeStyle = '#1d1512'; ctx.lineWidth = 2;
    for (const [x, y, dx, dy] of [[130, 119, -22, -5], [122, 109, -22, -9], [114, 99, -21, -13], [130, 213, -15, 6], [122, 226, -15, 9]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + dx * 0.6, y + dy * 0.2, x + dx, y + dy); ctx.stroke(); }
    nerve([[344, 190], [386, 208], [520, 255]], 26);
    oval(255, 165, 108, 108, '#fbf8f3', '#b9aca0', 2);
    ctx.beginPath(); ctx.arc(190, 165, 56, (125 * Math.PI) / 180, (235 * Math.PI) / 180); ctx.fillStyle = 'rgba(176,216,236,0.75)'; ctx.fill(); ctx.strokeStyle = '#7fa9bd'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(255, 165, 96, -2.45, 2.45); ctx.closePath(); ctx.fillStyle = round(250, 160, 10, 100, '#f1f8fb', '#dcebf0', '#e8cdbd'); ctx.fill();
    ctx.beginPath(); ctx.arc(255, 165, 99, -2.1, 2.1); ctx.strokeStyle = '#c4572f'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(255, 165, 103.5, -2.1, 2.1); ctx.strokeStyle = '#6f2d20'; ctx.lineWidth = 2.5; ctx.stroke();
    // the light, from one place on the lamp to one place on the retina
    ctx.fillStyle = 'rgba(255,208,40,0.42)';
    ctx.beginPath(); ctx.moveTo(26, 165); ctx.lineTo(136.5, 148); ctx.lineTo(183, 150.5); ctx.lineTo(352, 165); ctx.lineTo(183, 179.5); ctx.lineTo(136.5, 182); ctx.closePath(); ctx.fill();
    ctx.setLineDash([7, 9]); ctx.lineDashOffset = -phase * 64; ctx.strokeStyle = '#c98a00'; ctx.lineWidth = 1.8;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(26, 165); ctx.lineTo(136.5, 165 + 17 * s); ctx.lineTo(183, 165 + 14.5 * s); ctx.lineTo(352, 165); ctx.stroke(); }
    ctx.setLineDash([]);
    oval(24, 165, 30, 30, round(24, 165, 4, 30, 'rgba(255,226,110,0.95)', 'rgba(255,226,110,0)'));
    oval(24, 165, 12, 12, '#ffe57a', '#c98a00'); ctx.fillStyle = '#8b8f96'; ctx.fillRect(17, 176, 14, 11);
    for (const s of [-1, 1]) { stroke([[182, 165 + 34 * s], [175, 165 + 46 * s], [166, 165 + 55 * s]], '#a58f86', 2); stroke([[166, 165 + 55 * s], [164, 165 + 36 * s], [163, 165 + 17 * s]], '#4a2410', 9); stroke([[166, 165 + 52 * s], [164, 165 + 36 * s], [163, 165 + 19 * s]], '#8a4a22', 5); }
    oval(183, 165, 15, 35, shade(168, 0, 198, 0, 'rgba(236,248,255,0.92)', 'rgba(170,206,226,0.85)'), '#6f97ab', 2);
    messages([[354, 168], [358, 194], [392, 210], [462, 236]]);
  } else if (organ === 'ear') {
    ctx.fillStyle = shade(130, 0, 460, 0, '#e0ab88', '#d79d7c'); ctx.beginPath(); ctx.moveTo(122, 0); ctx.bezierCurveTo(150, 90, 140, 210, 128, 320); ctx.lineTo(560, 320); ctx.lineTo(560, 0); ctx.closePath(); ctx.fill();
    shape([[196, 30], [300, 14], [440, 20], [560, 40], [560, 280], [440, 294], [300, 286], [214, 262], [228, 210], [226, 170], [206, 110]], '#f0e4c8', '#c7b184');
    for (let i = 0; i < 46; i++) oval(214 + ((i * 53) % 240), 34 + ((i * 97) % 236), 2 + (i % 3), 1.6 + (i % 2), 'rgba(188,162,110,0.35)');
    shape([[126, 46], [96, 22], [58, 28], [34, 66], [30, 120], [44, 168], [54, 214], [78, 252], [106, 250], [118, 222], [140, 200], [152, 170], [148, 130], [146, 84]], shade(30, 40, 150, 230, '#e6b18e', '#cf9470'), '#99603f', 2);
    stroke([[122, 62], [92, 42], [62, 56], [50, 98], [54, 148], [66, 186]], '#b67a56', 5); stroke([[110, 86], [86, 84], [76, 116], [82, 158], [98, 190]], '#b67a56', 5);
    oval(116, 150, 24, 34, '#a8694a');
    shape([[104, 134], [150, 136], [196, 128], [262, 138], [262, 182], [198, 176], [150, 178], [104, 170]], shade(100, 0, 262, 0, '#8a4f39', '#5c2f24'));
    shape([[262, 134], [276, 104], [312, 98], [336, 124], [338, 184], [318, 212], [282, 206], [262, 184]], '#a9665a', '#7f463c');
    const shake = still ? 0 : Math.sin(time * 30) * 1.5;
    // the sound
    for (let i = 0; i < 4; i++) { const u = (phase + i / 4) % 1, x = 6 + 246 * u, r = x < 104 ? 46 - x * 0.18 : 18; ctx.beginPath(); ctx.arc(x - r * 0.75, 154, r, -0.75, 0.75); ctx.strokeStyle = `rgba(24,86,160,${0.9 - 0.35 * u})`; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.save(); ctx.translate(shake, 0);
    oval(263, 159, 5, 25, '#fbeadb', '#8a3d22', 2, 0.12);
    const bone = (pts, w) => { stroke(pts, '#8d7747', w + 2.5); stroke(pts, '#fbf4df', w); };
    bone([[266, 168], [274, 146], [288, 122]], 7); bone([[290, 122], [306, 128], [308, 156]], 7); bone([[309, 158], [330, 151]], 3); bone([[309, 158], [330, 167]], 3); bone([[331, 149], [331, 169]], 4);
    ctx.restore();
    const spiral = Array.from({ length: 61 }, (_, i) => { const a = Math.PI + (i / 60) * 5.2 * Math.PI, r = 44 - 38 * (i / 60) ** 0.8; return [378 + r * Math.cos(a), 168 + r * 0.92 * Math.sin(a)]; });
    nerve([[380, 186], [404, 204], [540, 228]], 15);
    for (const [w, c] of [[19, '#3f6f8f'], [15.5, '#8fbfda'], [5, 'rgba(255,255,255,0.45)']]) for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.moveTo(...spiral[i]); ctx.lineTo(...spiral[i + 1]); ctx.strokeStyle = c; ctx.lineWidth = w * (1 - 0.55 * (i / 60)); ctx.stroke(); }
    messages([[384, 188], [404, 204], [462, 215]]);
  } else if (organ === 'nose') {
    shape([[205, -40], [176, 24], [178, 66], [150, 112], [114, 156], [116, 176], [146, 186], [148, 200], [138, 214], [160, 224], [146, 236], [150, 256], [140, 284], [160, 330], [560, 360], [560, -60]], shade(110, 0, 460, 0, '#dba27e', '#cf9270'), '#99603f', 2);
    shape([[196, 0], [204, 30], [250, 44], [330, 46], [420, 40], [520, 52], [520, -60], [190, -60]], '#e6b0a8', '#a9655f'); // the brain
    for (const p of [[[216, 8], [246, 22], [276, 6]], [[290, 32], [318, 18], [350, 30]], [[372, 8], [398, 24], [430, 10]]]) stroke(p, '#bd7f78', 2.5);
    shape([[190, 52], [250, 62], [340, 62], [420, 70], [560, 92], [560, 72], [410, 54], [330, 52], [250, 50]], '#f0e4c8', '#c7b184', 1);
    // the hollow of the nose, down to the throat
    shape([[130, 178], [138, 156], [164, 124], [190, 92], [222, 78], [268, 76], [306, 88], [334, 118], [350, 170], [358, 240], [356, 340], [318, 340], [322, 250], [318, 196], [292, 178], [236, 174], [180, 178], [150, 186]], shade(0, 70, 0, 200, '#8d3a33', '#6b2723'), '#7f3a33');
    for (const p of [[[206, 114], [246, 108], [292, 118]], [[188, 138], [240, 134], [300, 144]], [[176, 160], [236, 156], [294, 164]]]) { stroke(p, '#8a332d', 13); stroke(p, '#cf7468', 9); }
    // the mouth
    shape([[152, 224], [196, 208], [252, 200], [300, 206], [326, 232], [330, 300], [328, 340], [210, 340], [176, 262]], '#6b2723');
    shape([[162, 236], [202, 218], [256, 214], [300, 232], [314, 280], [312, 350], [200, 350], [178, 266]], shade(0, 214, 0, 320, '#e58a86', '#b9575a'), '#983f42');
    shape([[196, 218], [204, 202], [222, 198], [234, 208], [230, 220], [212, 224]], '#f3a62c', '#a86208');
    stroke([[214, 80], [244, 75], [286, 80]], '#fff0b8', 6);
    for (let i = 0; i < 7; i++) { nerve([[218 + i * 10, 80], [222 + i * 9, 58]], 1.4); oval(217 + i * 10.4, 82 - Math.abs(3 - i) * -0.4, 3.2, 4, NERVE, NERVE_EDGE, 1); }
    oval(250, 52, 38, 7, NERVE, NERVE_EDGE, 2); nerve([[284, 52], [340, 56], [560, 66]], 9);
    // the smell: from outside, and from the mouth
    const ways = [[[92, 214], [128, 190], [142, 160], [182, 112], [232, 92]], [[222, 200], [286, 206], [334, 214], [338, 150], [300, 102], [262, 90]]];
    for (const way of ways) for (let i = 0; i < 5; i++) { const [x, y] = along(way, (phase * 0.7 + i / 5) % 1); oval(x, y + 2 * Math.sin(i * 2 + phase * 6), 3.4, 3.4, '#ffd76a', '#8a5200', 1); }
    messages([[252, 54], [340, 56], [462, 62]]);
    if (word) { ctx.fillStyle = '#5d2622'; ctx.font = `600 14px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(word, 440, 34); }
  } else if (organ === 'tongue') {
    ctx.save(); ctx.beginPath(); ctx.roundRect(14, 26, 208, 208, 14); ctx.clip();
    if (photo) ctx.drawImage(photo.img, photo.x, photo.y, photo.s, photo.s, 14, 26, 208, 208);
    else { ctx.fillStyle = '#c98a66'; ctx.fillRect(14, 26, 208, 208); oval(118, 118, 78, 50, '#5a1c1a'); shape([[62, 110], [118, 96], [174, 110], [178, 170], [118, 214], [58, 170]], '#e58a86', '#983f42'); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(40,30,25,0.55)'; ctx.lineWidth = 1.4; ctx.strokeRect(100, 158, 16, 16);
    ctx.beginPath(); ctx.moveTo(116, 158); ctx.lineTo(292, 56); ctx.moveTo(116, 174); ctx.lineTo(266, 256); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(336, 164, 116, 0, 2 * Math.PI); ctx.clip();
    ctx.fillStyle = '#fbeee9'; ctx.fillRect(210, 40, 250, 250);
    const flesh = shade(0, 90, 0, 290, '#ee9a94', '#cf6b69'), spike = (x, h) => [[x - 15, 226], [x - 10, 200], [x - 6, 226 - h], [x, 220 - h], [x + 5, 226 - h], [x + 9, 200], [x + 15, 226]];
    // a round bump with taste buds, and pointed bumps without
    shape([[180, 226], ...spike(212, 70), ...spike(246, 84), [276, 238], [298, 234], [306, 206], [300, 180], [280, 164], [273, 140], [283, 116], [306, 103], [336, 99], [366, 103], [389, 116], [399, 140], [392, 164], [372, 180], [366, 206], [374, 234], [396, 238], ...spike(426, 84), ...spike(460, 70), [492, 226], [500, 330], [180, 330]], flesh, '#a8484b', 2.5);
    ctx.restore();
    const buds = [[296, 124, -0.45], [322, 114, -0.14], [350, 114, 0.14], [376, 124, 0.45]];
    for (const [x, y] of buds) nerve([[x, y + 9], [336 + (x - 336) * 0.5, 172], [336, 232]], 2.2);
    nerve([[336, 232], [340, 256], [364, 276], [398, 285], [540, 312]], 8);
    for (const [x, y, turn] of buds) { // like a small bulb with its opening at the surface
      ctx.save(); ctx.translate(x, y); ctx.rotate(turn); oval(0, 0, 10, 13, '#fbd77c', '#94600a', 1.6);
      for (const d of [-4, 0, 4]) { ctx.beginPath(); ctx.moveTo(0, -11); ctx.quadraticCurveTo(d * 1.7, 0, 0, 11); ctx.strokeStyle = '#b67c16'; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(336, 164, 116, 0, 2 * Math.PI); ctx.strokeStyle = '#3f352f'; ctx.lineWidth = 3; ctx.stroke();
    // five shapes for the five tastes: every bud can meet all of them
    for (let i = 0; i < 10; i++) {
      const u = (phase + i * 0.37) % 1, goal = buds[(i * 3) % 4], x = goal[0] + (goal[0] - 336) * 0.25 * (1 - u) + 5 * Math.sin(i * 3), y = 58 + (goal[1] - 74) * u, r = 4.4, c = ['#1f7a8c', '#7a3fa0', '#2f8f3a', '#c2410c', '#1d4ed8'][i % 5];
      ctx.beginPath(); ctx.fillStyle = c;
      if (i % 5 === 0) ctx.arc(x, y, r, 0, 7); else { const n = [0, 3, 4, 5, 6][i % 5]; for (let k = 0; k < n; k++) ctx.lineTo(x + r * 1.15 * Math.cos((k / n) * 2 * Math.PI - Math.PI / 2), y + r * 1.15 * Math.sin((k / n) * 2 * Math.PI - Math.PI / 2)); ctx.closePath(); }
      ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.8; ctx.stroke();
    }
    messages([[336, 234], [340, 256], [364, 276], [398, 285], [462, 298]]);
  } else {
    ctx.fillStyle = '#e4eef2'; ctx.fillRect(left, 0, right - left, 96);
    const dent = (x) => 90 + 9 * Math.exp(-(((x - 212) / 26) ** 2)), wave = (x) => 124 + 5 * Math.sin(x / 9) + 6 * Math.exp(-(((x - 212) / 30) ** 2));
    const layer = (top, bottom, fill) => { ctx.beginPath(); for (let x = left - 8; x <= right + 8; x += 4) ctx.lineTo(x, top(x)); for (let x = right + 8; x >= left - 8; x -= 4) ctx.lineTo(x, bottom(x)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
    layer(() => 228, () => 320, '#f6dc92'); for (let i = 0; i < 42; i++) oval(left + 16 + ((i * 47) % (right - left)), 254 + (i % 3) * 25, 19, 14, 'rgba(255,240,186,0.75)', 'rgba(196,150,60,0.5)', 1);
    layer(wave, (x) => 238 + 4 * Math.sin(x / 23), shade(0, 120, 0, 240, '#f0a894', '#eebba6'));
    layer(dent, wave, shade(0, 90, 0, 130, '#c98a62', '#e2a582')); ctx.beginPath(); for (let x = left - 8; x <= right + 8; x += 4) ctx.lineTo(x, dent(x)); ctx.strokeStyle = '#8f5835'; ctx.lineWidth = 3; ctx.stroke();
    // nerves
    const trunk = [[60, 262], [150, 274], [260, 282], [360, 282], [540, 280]];
    for (const p of [[[112, 214], [130, 240], [150, 274]], [[206, 146], [204, 200], [230, 280]], [[257, 144], [262, 200], [262, 282]], [[322, 112], [330, 160], [336, 210], [332, 282]], [[348, 110], [340, 150], [336, 200]], [[334, 116], [332, 150], [335, 190]]]) nerve(p, 2.4);
    nerve(trunk, 9);
    for (const [x, y] of [[206, 134], [257, 134]]) { oval(x, y, 9, 13, '#fff1c9', NERVE_EDGE, 1.8); for (const d of [-7, -2, 3, 8]) { ctx.beginPath(); ctx.moveTo(x - 7, y + d); ctx.lineTo(x + 7, y + d - 3); ctx.strokeStyle = NERVE_EDGE; ctx.lineWidth = 1.3; ctx.stroke(); } }
    nerve([[172, 246], [186, 262], [198, 277]], 2.4); for (const k of [1, 0.74, 0.48, 0.24]) oval(160, 238, 24 * k, 15 * k, k === 1 ? '#fbe9d2' : null, '#a06a48', 1.5, 0.5);
    // hair
    stroke([[108, 226], [106, 170], [102, 110], [100, 92]], '#b06a4c', 15); stroke([[108, 226], [106, 170], [102, 110], [100, 92]], '#f3cdb6', 10); oval(108, 222, 10, 12, '#b06a4c');
    stroke([[108, 222], [104, 150], [100, 80], [112, 6]], '#241712', 4.5); ctx.beginPath(); ctx.ellipse(107, 196, 13, 5, 0, 0, 2 * Math.PI); ctx.strokeStyle = NERVE_EDGE; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = NERVE; ctx.lineWidth = 2; ctx.stroke();
    // sweat gland
    const duct = [[404, 90], [408, 104], [400, 118], [406, 134], [403, 170], [404, 196]], coil = Array.from({ length: 151 }, (_, i) => { const u = i / 150, a = -Math.PI / 2 + u * 9 * Math.PI, wide = 9 + 13 * Math.sin(Math.PI * (0.12 + 0.76 * u)); return [404 + wide * Math.cos(a), 198 + 36 * u + 7 * Math.sin(a) + 7]; });
    for (const [c, w] of [['#4f7f9c', 7], ['#a9d2e6', 4]]) stroke(duct, c, w);
    for (let i = 0; i < 150; i += 5) for (const [c, w] of [['#4f7f9c', 7.4], ['#a9d2e6', 4.4]]) stroke(coil.slice(Math.max(0, i - (c === '#a9d2e6' ? 3 : 0)), i + 6), c, w); // piece by piece, so that the turns lie on top of each other
    oval(404, 82, 7, 8, 'rgba(130,190,220,0.85)', '#4f86a3', 1.2);
    // something blunt presses on the skin
    ctx.beginPath(); ctx.roundRect(200, -20, 24, 116, 12); ctx.fillStyle = shade(200, 0, 224, 0, '#8f98a3', '#e6eaee', '#7d8691'); ctx.fill(); ctx.strokeStyle = '#59616b'; ctx.lineWidth = 1.4; ctx.stroke();
    messages([[206, 148], [204, 200], [230, 280], [300, 283], [360, 282], [462, 280]], 5);
  }

  NUMBERS[organ].forEach(([x, y, px, py], i) => {
    const on = chosen === i;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, py); ctx.stroke();
    ctx.strokeStyle = '#1b2430'; ctx.lineWidth = 1.7; ctx.stroke();
    oval(px, py, on ? 6 : 3.4, on ? 6 : 3.4, on ? '#fff' : '#1b2430', '#1b2430', 2);
    oval(x, y, on ? 16 : 13, on ? 16 : 13, on ? '#ffd84d' : '#1b2430', on ? '#1b2430' : '#fff', 2);
    ctx.fillStyle = on ? '#1b2430' : '#fff'; ctx.font = `700 ${on ? 18 : 15}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), x, y + (on ? 6.3 : 5.3));
  });
  ctx.restore();
}

/** The number that lies under a place on the sheet, or -1. */
export const numberAt = (organ, x, y, far = 24) => {
  let best = -1, least = far;
  NUMBERS[organ].forEach(([nx, ny], i) => { const d = Math.hypot(x - nx, y - ny); if (d < least) { least = d; best = i; } });
  return best;
};
