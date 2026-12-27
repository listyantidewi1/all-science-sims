export default {
  id: 'bohr-atom',
  subject: 'chemistry',
  title: { en: 'Bohr Atom Model', id: 'Model Atom Bohr' },
  description: {
    en: 'Pull electrons off atoms and read how much energy it takes. The measured values rise, drop and jump, and show that electrons sit in shells. Compare the first 36 elements, find the outer electrons, and name an unknown atom.',
    id: 'Lepaskan elektron dari atom dan baca berapa energi yang diperlukan. Nilai hasil pengukuran naik, turun, dan melompat, dan menunjukkan bahwa elektron berada dalam kulit. Bandingkan 36 unsur pertama, temukan elektron terluarnya, dan kenali atom misterius.',
  },
  details: () => import('./details.js'),
  topics: ['atoms', 'electrons'],
  grade: [9, 10, 11],
  hasLab: true,
  load: () => import('./sim.js'),
};
