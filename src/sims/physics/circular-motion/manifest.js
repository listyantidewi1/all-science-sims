export default {
  id: 'circular-motion',
  subject: 'physics',
  title: { en: 'Uniform Circular Motion', id: 'Gerak Melingkar Beraturan' },
  description: {
    en: 'Compare a puck’s speed, orbit radius and inward force. Predict its path before cutting the string.',
    id: 'Bandingkan laju benda, jari-jari lintasan, dan gaya ke pusat. Perkirakan lintasannya sebelum kamu memutus tali.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['mechanics', 'forces', 'circular-motion'],
  grade: [10, 11, 12],
  load: () => import('./sim.js'),
};
