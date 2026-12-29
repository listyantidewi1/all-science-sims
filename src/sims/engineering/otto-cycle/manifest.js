export default {
  id: 'otto-cycle',
  subject: 'engineering',
  title: { en: 'Otto Cycle (4-stroke engine)', id: 'Siklus Otto (mesin 4-tak)' },
  description: {
    en: 'Follow the piston through four strokes and track the red point on a pressure–volume diagram. Explore how compression changes ideal efficiency.',
    id: 'Ikuti gerak piston selama empat langkah dan amati titik merah pada diagram tekanan–volume. Selidiki pengaruh kompresi terhadap efisiensi ideal.',
  },
  details: () => import('./details.js'),
  topics: ['thermodynamics', 'engines'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
