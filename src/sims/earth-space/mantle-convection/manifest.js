export default {
  id: 'mantle-convection',
  subject: 'earth-space',
  title: { en: 'Mantle Convection', id: 'Konveksi Mantel' },
  description: {
    en: 'Paint hot and cold patches in a slice of solid mantle. Follow the arrows to see where rock rises, spreads and sinks over geological time.',
    id: 'Sapukan panas dan dingin pada penampang mantel padat. Ikuti panah untuk melihat tempat batuan naik, menyebar, dan turun dalam rentang waktu geologis.',
  },
  details: () => import('./details.js'),
  topics: ['geophysics', 'convection'],
  grade: [8, 9, 10, 11],
  load: () => import('./sim.js'),
};
