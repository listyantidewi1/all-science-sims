// The village, the directions, the way on foot and the needle, without any drawing.
// One square of the map is 1 cm on the paper and 100 m in the village. Squares count from the north-west corner.
export const SIZE = 8, METRES = 100;
export const PLACES = {
  home: { x: 1, y: 1, name: { en: 'Home', id: 'Rumah' }, the: { en: 'home', id: 'rumah' }, at: { en: 'at home', id: 'di rumah' } },
  school: { x: 6, y: 1, name: { en: 'School', id: 'Sekolah' }, the: { en: 'the school', id: 'sekolah' }, at: { en: 'at the school', id: 'di sekolah' } },
  market: { x: 3, y: 4, name: { en: 'Market', id: 'Pasar' }, the: { en: 'the market', id: 'pasar' }, at: { en: 'at the market', id: 'di pasar' } },
  mosque: { x: 6, y: 5, name: { en: 'Mosque', id: 'Masjid' }, the: { en: 'the mosque', id: 'masjid' }, at: { en: 'at the mosque', id: 'di masjid' } },
  lighthouse: { x: 1, y: 6, name: { en: 'Lighthouse', id: 'Mercusuar' }, the: { en: 'the lighthouse', id: 'mercusuar' }, at: { en: 'at the lighthouse', id: 'di mercusuar' } },
};
export const EIGHT = [
  { name: { en: 'north', id: 'utara' }, short: { en: 'N', id: 'U' } },
  { name: { en: 'north-east', id: 'timur laut' }, short: { en: 'NE', id: 'TL' } },
  { name: { en: 'east', id: 'timur' }, short: { en: 'E', id: 'T' } },
  { name: { en: 'south-east', id: 'tenggara' }, short: { en: 'SE', id: 'TG' } },
  { name: { en: 'south', id: 'selatan' }, short: { en: 'S', id: 'S' } },
  { name: { en: 'south-west', id: 'barat daya' }, short: { en: 'SW', id: 'BD' } },
  { name: { en: 'west', id: 'barat' }, short: { en: 'W', id: 'B' } },
  { name: { en: 'north-west', id: 'barat laut' }, short: { en: 'NW', id: 'BL' } },
];
/** What lies around the village, in the north, east, south and west. */
export const AROUND = [
  { name: { en: 'hill', id: 'bukit' }, far: 5.6 },
  { name: { en: 'rice fields', id: 'sawah' }, far: 6.3 },
  { name: { en: 'sea', id: 'laut' }, far: 5.3 },
  { name: { en: 'forest', id: 'hutan' }, far: 6.3 },
];
export const WAYS = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };

const RIVER = 4, BRIDGE = 3, SEA = 7;
/** What a step to this square meets: 'edge', 'sea', 'river' or nothing. */
export function blocked(x, y) {
  if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return 'edge';
  if (y >= SEA) return 'sea';
  return x === RIVER && y !== BRIDGE ? 'river' : '';
}

export const turn360 = (deg) => ((deg % 360) + 360) % 360;
/** From −180 to 180: how far `a` lies clockwise from `b`. */
export const apart = (a, b) => turn360(a - b + 180) - 180;
/** Direction from a to b: degrees from north, clockwise. */
export const bearing = (a, b) => turn360((Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI);
/** Distance on the paper in cm. */
export const paper = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
export const eighth = (deg) => Math.round(turn360(deg) / 45) % 8;

/** The fewest squares from a to b on foot (breadth-first search). */
export function fewest(a, b) {
  const seen = new Set([`${a.x} ${a.y}`]);
  let edge = [[a.x, a.y]];
  for (let n = 0; edge.length; n++) {
    const next = [];
    for (const [x, y] of edge) {
      if (x === b.x && y === b.y) return n;
      for (const [dx, dy] of Object.values(WAYS)) {
        const key = `${x + dx} ${y + dy}`;
        if (!blocked(x + dx, y + dy) && !seen.has(key)) { seen.add(key); next.push([x + dx, y + dy]); }
      }
    }
    edge = next;
  }
  return -1;
}

// The needle turns into the sum of the Earth's field and the field of the magnet, both in the plane of the map.
const EARTH = 38; // microtesla: the horizontal part of the Earth's field on Java
const MAGNET = 3000; // microtesla × cm³: a small fridge magnet of 0.03 A m²
/**
 * Field at the compass. All angles clockwise from the top of the picture, all lengths in cm.
 * `magnet` is { x, y, angle }, seen from the compass; `angle` is where its north pole points.
 */
export function field(north, magnet) {
  const rad = (d) => (d * Math.PI) / 180;
  let bx = EARTH * Math.sin(rad(north)), by = -EARTH * Math.cos(rad(north));
  if (magnet) {
    const rx = -magnet.x, ry = -magnet.y, r = Math.max(0.5, Math.hypot(rx, ry)), ux = rx / r, uy = ry / r;
    const mx = Math.sin(rad(magnet.angle)), my = -Math.cos(rad(magnet.angle)), along = 3 * (mx * ux + my * uy), k = MAGNET / r ** 3;
    bx += k * (along * ux - mx); by += k * (along * uy - my);
  }
  return { angle: turn360((Math.atan2(bx, -by) * 180) / Math.PI), strength: Math.hypot(bx, by) / EARTH };
}
