export default {
  id: 'stellar-parallax',
  subject: 'earth-space',
  title: { en: 'Stellar Parallax', id: 'Paralaks Bintang' },
  description: {
    "en": "Measure a star’s position six months apart. Estimate its distance, then separate an annual wobble from steady motion.",
    "id": "Ukur posisi bintang berselang enam bulan. Taksir jaraknya, lalu pisahkan goyangan tahunan dari gerak tetap."
  },
  details: () => import('./details.js'),
  topics: ['astronomy', 'distance'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
