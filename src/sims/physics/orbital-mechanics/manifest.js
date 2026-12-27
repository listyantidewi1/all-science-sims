export default {
  id: 'orbital-mechanics',
  subject: 'physics',
  title: { en: 'Orbital Mechanics (Kepler)', id: 'Mekanika Orbit (Kepler)' },
  description: {
    en: 'Launch a planet around a star. Choose the distance, speed and direction, then measure whether it circles, follows an ellipse, falls in or leaves, and how long one turn takes.',
    id: 'Luncurkan planet mengelilingi bintang. Pilih jarak, laju, dan arahnya, lalu ukur apakah planet membentuk lingkaran, elips, jatuh, atau pergi, serta berapa lama satu putarannya.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['gravity', 'orbits'],
  grade: [10, 11, 12],
  load: () => import('./sim.js'),
};
