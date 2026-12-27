export default {
  id: 'titration',
  subject: 'chemistry',
  title: { en: 'Acid-Base Titration', id: 'Titrasi Asam-Basa' },
  description: {
    en: 'Add sodium hydroxide to an acid drop by drop and follow the pH with a meter or an indicator. Compare a strong and a weak acid, measure how much acid is in vinegar, and name an unknown acid from its curve.',
    id: 'Tambahkan natrium hidroksida ke asam tetes demi tetes dan ikuti pH-nya dengan pH meter atau indikator. Bandingkan asam kuat dan asam lemah, ukur kandungan asam dalam cuka, dan kenali asam misterius dari kurvanya.',
  },
  details: () => import('./details.js'),
  topics: ['acids', 'bases', 'titration'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
