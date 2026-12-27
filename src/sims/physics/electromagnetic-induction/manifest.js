export default {
  id: 'electromagnetic-induction',
  subject: 'physics',
  title: { en: 'Moving Magnet, Flowing Current', id: 'Induksi Elektromagnetik' },
  description: {
    en: 'Push a magnet into a coil and watch the needle. When does a voltage appear, and when does it stop? Change the speed, the turns, the magnet and the pole in front, and record the two peaks to find the rules of Faraday and Lenz yourself.',
    id: 'Dorong magnet ke dalam kumparan dan amati jarumnya. Kapan tegangan muncul, dan kapan berhenti? Ubah kelajuan, jumlah lilitan, magnet, dan kutub di depannya, lalu catat kedua puncaknya untuk menemukan sendiri hukum Faraday dan Lenz.',
  },
  topics: ['electromagnetism', 'induction', 'magnetism'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
