// Pure solid geometry measurements and cube net layouts (DOM-free).
const PI = Math.PI;

export function defaultFmt(v) {
  if (!Number.isFinite(v)) return '0';
  return Math.abs(v - Math.round(v)) < 1e-9
    ? String(Math.round(v))
    : v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

// Opposite face pairs for cube nets: 0 = Top/Bottom, 1 = Front/Back, 2 = Left/Right.
export const CUBE_FACE_INFO = {
  bottom: { pair: 0, label: { en: 'Bottom', id: 'Alas' } },
  top: { pair: 0, label: { en: 'Top', id: 'Atas' } },
  front: { pair: 1, label: { en: 'Front', id: 'Depan' } },
  back: { pair: 1, label: { en: 'Back', id: 'Belakang' } },
  left: { pair: 2, label: { en: 'Left', id: 'Kiri' } },
  right: { pair: 2, label: { en: 'Right', id: 'Kanan' } },
};

// Four valid cube net patterns (verified by 3-D orthogonal folding around Bottom at origin).
export const CUBE_NETS = {
  cross: [
    { col: 1, row: 0, face: 'back' },
    { col: 0, row: 1, face: 'left' },
    { col: 1, row: 1, face: 'bottom' },
    { col: 2, row: 1, face: 'right' },
    { col: 1, row: 2, face: 'front' },
    { col: 1, row: 3, face: 'top' },
  ],
  't-shape': [
    { col: 0, row: 0, face: 'left' },
    { col: 1, row: 0, face: 'back' },
    { col: 2, row: 0, face: 'right' },
    { col: 1, row: 1, face: 'bottom' },
    { col: 1, row: 2, face: 'front' },
    { col: 1, row: 3, face: 'top' },
  ],
  'z-shape': [
    { col: 0, row: 0, face: 'left' },
    { col: 1, row: 0, face: 'back' },
    { col: 1, row: 1, face: 'bottom' },
    { col: 2, row: 1, face: 'right' },
    { col: 2, row: 2, face: 'front' },
    { col: 3, row: 2, face: 'top' },
  ],
  'l-shape': [
    { col: 0, row: 0, face: 'back' },
    { col: 0, row: 1, face: 'left' },
    { col: 1, row: 1, face: 'bottom' },
    { col: 2, row: 1, face: 'right' },
    { col: 1, row: 2, face: 'front' },
    { col: 1, row: 3, face: 'top' },
  ],
};

// Volume, surface area, diagonals (cube & box), and printable formula steps for each solid.
export function measure(solid, p = {}, fmt = defaultFmt) {
  const l = Number(p.l) || 0;
  const w = Number(p.w) || 0;
  const h = Number(p.h) || 0;
  const r = Number(p.r) || 0;
  const s = Number(p.s) || 0;
  const b = Number(p.b) || 0;
  const t = Number(p.t) || 0;

  switch (solid) {
    case 'cube': {
      const dFace = s * Math.SQRT2;
      const dSpace = s * Math.sqrt(3);
      return {
        V: s * s * s,
        A: 6 * s * s,
        dFace,
        dSpace,
        vSteps: ['V = s³', `= ${fmt(s)}³`],
        aSteps: ['A = 6 s²', `= 6 × ${fmt(s)}² = 6 × ${fmt(s * s)}`],
        faces: [['s²', s * s, 6]],
      };
    }
    case 'box': {
      const dFace = Math.hypot(l, w);
      const dSpace = Math.hypot(l, w, h);
      return {
        V: l * w * h,
        A: 2 * (l * w + l * h + w * h),
        dFace,
        dSpace,
        vSteps: ['V = l × w × h', `= ${fmt(l)} × ${fmt(w)} × ${fmt(h)}`],
        aSteps: ['A = 2(lw + lh + wh)', `= 2(${fmt(l * w)} + ${fmt(l * h)} + ${fmt(w * h)})`],
        faces: [['l×w', l * w, 2], ['l×h', l * h, 2], ['w×h', w * h, 2]],
      };
    }
    case 'tprism': {
      const c = Math.hypot(b / 2, t);
      return {
        V: 0.5 * b * t * l,
        A: b * t + (b + 2 * c) * l,
        c,
        vSteps: ['V = ½ × b × t × L', `= ½ × ${fmt(b)} × ${fmt(t)} × ${fmt(l)}`],
        aSteps: ['A = 2(½bt) + (b + 2c)L,  c = √((b/2)² + t²)', `= ${fmt(b * t)} + (${fmt(b)} + 2 × ${fmt(c)}) × ${fmt(l)}`],
        faces: [['½bt', 0.5 * b * t, 2], ['b×L', b * l, 1], ['c×L', c * l, 2]],
      };
    }
    case 'cylinder':
      return {
        V: PI * r * r * h,
        A: 2 * PI * r * r + 2 * PI * r * h,
        vSteps: ['V = π r² h', `= π × ${fmt(r)}² × ${fmt(h)}`],
        aSteps: ['A = 2πr² + 2πrh', `= ${fmt(2 * PI * r * r)} + ${fmt(2 * PI * r * h)}`],
        faces: [['πr²', PI * r * r, 2], ['2πr×h', 2 * PI * r * h, 1]],
      };
    case 'sphere':
      return {
        V: (4 / 3) * PI * r ** 3,
        A: 4 * PI * r * r,
        vSteps: ['V = 4⁄3 π r³', `= 4⁄3 × π × ${fmt(r)}³`],
        aSteps: ['A = 4 π r²', `= 4 × π × ${fmt(r)}²`],
        faces: [],
      };
    case 'pyramid': {
      const sl = Math.hypot(h, s / 2);
      return {
        V: (s * s * h) / 3,
        A: s * s + 2 * s * sl,
        sl,
        vSteps: ['V = ⅓ × s² × h', `= ⅓ × ${fmt(s)}² × ${fmt(h)}`],
        aSteps: ['A = s² + 4(½ s ℓ),  ℓ = √(h² + (s/2)²)', `= ${fmt(s * s)} + 4 × ½ × ${fmt(s)} × ${fmt(sl)}`],
        faces: [['s²', s * s, 1], ['½sℓ', 0.5 * s * sl, 4]],
      };
    }
    case 'cone': {
      const sl = Math.hypot(h, r);
      return {
        V: (PI * r * r * h) / 3,
        A: PI * r * r + PI * r * sl,
        sl,
        vSteps: ['V = ⅓ π r² h', `= ⅓ × π × ${fmt(r)}² × ${fmt(h)}`],
        aSteps: ['A = πr² + πrℓ,  ℓ = √(h² + r²)', `= ${fmt(PI * r * r)} + π × ${fmt(r)} × ${fmt(sl)}`],
        faces: [['πr²', PI * r * r, 1], ['πrℓ', PI * r * sl, 1]],
      };
    }
    default:
      return { V: 0, A: 0, vSteps: [], aSteps: [], faces: [] };
  }
}
