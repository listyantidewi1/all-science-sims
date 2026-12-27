import { mirror, REACH } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, ink, grid, faint, rose } from '../../../lib/experiment.js';

const TYPES = { concave: L('Concave (hollow side to the light)', 'Cekung (sisi cekung ke arah cahaya)'), convex: L('Convex (bulging side to the light)', 'Cembung (sisi cembung ke arah cahaya)') };
const LEFT = 620, RIGHT = 270; // cm shown in front of the mirror and behind it

const layout = (w, h) => ({ x: (cm) => ((LEFT - cm) / (LEFT + RIGHT)) * w, cm: (x) => LEFT - (x / w) * (LEFT + RIGHT), axis: h * 0.5, tall: (h * 0.4) / 160 });

function draw({ ctx, w, h, line, arrow, dot, label }, s, r) {
  const { x, axis, tall } = layout(w, h), Y = (cm) => axis - cm * tall, X0 = x(0);
  ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
  line([[0, axis], [w, axis]], grid, 1.5);
  for (const [cm, name] of [[r.focal, 'F'], [2 * r.focal, 'C']]) if (cm < LEFT && cm > -RIGHT) { dot(x(cm), axis, 4, gold); label(name, x(cm), axis + 17, gold, 'center', 15); }

  // Rays from the tip: parallel to the axis, along the line through F, and to the middle of the mirror.
  const tip = [x(s.object), Y(s.height)], hits = [[s.height, gold], [0, blue]];
  const viaF = s.object === r.focal ? null : (-s.height * r.focal) / (s.object - r.focal);
  if (viaF !== null && Math.abs(viaF) < 170) hits.push([viaF, '#c4b5fd']);
  const at = (cm, hit) => hit + (r.image === null ? (-s.height / r.focal) * cm : ((r.tall - hit) / r.image) * cm); // height of the reflected ray cm in front
  for (const [hit, color] of hits) {
    line([tip, [X0, Y(hit)]], color, 1.6);
    line([[X0, Y(hit)], [0, Y(at(LEFT, hit))]], color, 1.6);
    if (r.image !== null && !r.real) line([[X0, Y(hit)], [x(r.image), Y(r.tall)]], color, 1.2, [4, 5]);
  }

  // The bend of the mirror is only a sign of its type: the rays turn at the straight line, as in the textbook picture.
  const bend = s.type === 'concave' ? -16 : 16, high = h * 0.4;
  ctx.beginPath(); ctx.moveTo(X0 + bend, axis - high); ctx.quadraticCurveTo(X0 - bend, axis, X0 + bend, axis + high);
  ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.stroke();
  line([[X0, axis - high], [X0, axis + high]], faint, 1, [3, 4]);

  arrow(tip[0], axis, ...tip, rose, 4);
  dot(tip[0], tip[1], 5, rose);
  label(T('object', 'benda'), tip[0], axis + 34, rose, 'center', 14);
  if (r.image !== null && !r.real) {
    ctx.globalAlpha = 0.75; arrow(x(r.image), axis, x(r.image), Y(r.tall), mint, 4); ctx.globalAlpha = 1;
    if (x(r.image) < w) label(T('image', 'bayangan'), x(r.image), axis + 52, mint, 'center', 14);
  }
  const sx = x(s.screen);
  line([[sx, axis - high], [sx, axis + high]], r.sharp ? mint : ink, 3);
  label(T('screen', 'layar'), sx, axis + high + 14, r.sharp ? mint : ink, 'center', 14);
  if (r.sharp) arrow(sx, axis, sx, Y(r.tall), mint, 5);
  else {
    const middle = Y(at(s.screen, 0)), spread = Math.max(4, r.spot * tall);
    ctx.globalAlpha = 0.45; ctx.fillStyle = mint; 
    const from = Math.max(axis - high, middle - spread / 2), to = Math.min(axis + high, middle + spread / 2);
    if (to > from) ctx.fillRect(sx - 4, from, 8, to - from);
    ctx.globalAlpha = 1;
  }
  const unit = (w * 100) / (LEFT + RIGHT);
  line([[w - 12 - unit, h - 14], [w - 12, h - 14]], faint, 3);
  label('100 cm', w - 12, h - 28, faint, 'right', 13);
}

const kind = (r) => (r.real ? T('real, upside down', 'nyata, terbalik') : T('virtual, upright', 'maya, tegak'));

export function mount(root) {
  return experiment(root, {
    id: 'mirrors', model: mirror, draw,
    fields: [
      { ...choice('type', L('Mirror type', 'Jenis cermin'), TYPES), paramKey: 'mirror-type' },
      { ...range('f', L('Focal length (cm)', 'Jarak fokus (cm)'), 30, 250, 1, 80, 'cm'), paramKey: 'focal-length-f-px' },
      { ...range('object', L('Object distance (cm)', 'Jarak benda (cm)'), 20, 500, 1, 240, 'cm'), paramKey: 'object-distance-d-o-px' },
      { ...range('height', L('Object height (cm)', 'Tinggi benda (cm)'), 10, 150, 1, 40, 'cm'), paramKey: 'object-height-px' },
      range('screen', L('Screen distance (cm)', 'Jarak layar (cm)'), 10, REACH, 1, 320, 'cm'),
    ],
    drag: {
      handle: (s, r, w, h) => { const g = layout(w, h); return { x: g.x(s.object), y: g.axis - s.height * g.tall, label: T('Tip of the object', 'Ujung benda') }; },
      move: (x, y, s, w, h) => { const g = layout(w, h); return { object: Math.round(g.cm(x)), height: Math.round((g.axis - y) / g.tall) }; },
    },
    describe: (s, r) => [
      [T('Object', 'Benda') + ': ' + s.object + ' cm · ' + T('screen', 'layar') + ': ' + s.screen + ' cm', ink],
      r.sharp ? [T('Sharp image on the screen', 'Bayangan tajam di layar') + ': ' + fmt(Math.abs(r.tall), 0) + ' cm, ' + T('upside down', 'terbalik'), mint]
        : [T('The screen is blurred: each point is a spot of', 'Layar tampak kabur: setiap titik menjadi bercak') + ' ' + fmt(r.spot, 1) + ' cm', gold],
      ...(r.image === null ? [[T('The reflected rays run parallel and never meet.', 'Sinar pantul sejajar dan tidak pernah bertemu.'), rose]]
        : r.real ? [] : [[T('Looking into the mirror you see an upright image', 'Jika melihat ke cermin, tampak bayangan tegak') + ' ' + fmt(-r.image, 0) + ' ' + T('cm behind it,', 'cm di belakangnya,') + ' ' + fmt(r.tall, 0) + ' ' + T('cm tall', 'cm tingginya'), rose]]),
    ],
    note: L('Drag the tip of the object. Move the screen to catch the image. Heights are drawn larger than distances so that you can see them. The rays turn at the dashed line, which is accurate only close to the axis.',
      'Seret ujung benda. Geser layar untuk menangkap bayangan. Tinggi digambar lebih besar daripada jarak supaya terlihat. Sinar berbelok di garis putus-putus, dan itu hanya tepat di dekat sumbu.'),
    lab: {
      title: L('Catch the image on a screen', 'Tangkap bayangan di layar'),
      predict: L('You move the object towards a concave mirror. Where does the sharp image go: closer to the mirror or further away? Does it become larger or smaller? Is there always an image on the screen?',
        'Kamu mendekatkan benda ke cermin cekung. Ke mana bayangan tajamnya bergerak: mendekati cermin atau menjauh? Apakah menjadi lebih besar atau lebih kecil? Apakah selalu ada bayangan di layar?'),
      procedure: [
        L('Use a concave mirror of 80 cm and an object of 40 cm at 240 cm. Move the screen until the image is sharp, then record.', 'Gunakan cermin cekung 80 cm dan benda setinggi 40 cm pada 240 cm. Geser layar sampai bayangan tajam, lalu catat.'),
        L('Repeat with the object at 160, 120 and 100 cm.', 'Ulangi dengan benda pada 160, 120, dan 100 cm.'),
        L('Move the object to 60 cm. Try every place for the screen, then record what you see.', 'Pindahkan benda ke 60 cm. Coba semua tempat layar, lalu catat apa yang kamu lihat.'),
        L('Change to a convex mirror. Record at 240 cm and at 60 cm.', 'Ganti dengan cermin cembung. Catat pada 240 cm dan 60 cm.'),
      ],
      columns: [
        { key: 'type', label: L('Mirror', 'Cermin') }, column('f', L('Focal length (cm)', 'Jarak fokus (cm)'), 0), column('object', L('Object distance (cm)', 'Jarak benda (cm)'), 0), column('height', L('Object height (cm)', 'Tinggi benda (cm)'), 0),
        column('screen', L('Screen, sharp (cm)', 'Layar, tajam (cm)'), 0), column('behind', L('Seen behind mirror (cm)', 'Tampak di belakang (cm)'), 0), column('tall', L('Image height (cm)', 'Tinggi bayangan (cm)'), 0), { key: 'kind', label: L('Image', 'Bayangan') },
      ],
      graph: { x: 'object', y: 'tall' },
      measure(s, r) {
        if (r.image === null) throw new Error(T('The rays never meet here', 'Sinar tidak bertemu di sini'));
        if (r.real && r.image > REACH) throw new Error(T('The image is beyond the screen’s reach', 'Bayangan di luar jangkauan layar'));
        if (r.real && !r.sharp) throw new Error(T('Move the screen until it is sharp', 'Geser layar sampai tajam'));
        return { type: s.type === 'concave' ? T('concave', 'cekung') : T('convex', 'cembung'), f: s.f, object: s.object, height: s.height, screen: r.real ? s.screen : null, behind: r.real ? null : -r.image, tall: Math.abs(r.tall), kind: kind(r) };
      },
      conclude: L('Test 1/object distance + 1/screen distance = 1/focal length with two of your rows. Then explain why no screen can catch the image when the object is at 60 cm.',
        'Uji 1/jarak benda + 1/jarak layar = 1/jarak fokus dengan dua barismu. Lalu jelaskan mengapa tidak ada layar yang bisa menangkap bayangan saat benda pada 60 cm.'),
    },
  });
}
