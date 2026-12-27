export default {
  id: 'collisions-1d',
  subject: 'physics',
  title: { en: '1D Collisions', id: 'Tumbukan 1D' },
  description: {
    en: 'Can you predict how two balls move after contact? Vary one setting at a time and compare momentum and kinetic energy.',
    id: 'Bisakah kamu memprediksi gerak dua bola setelah kontak? Ubah satu pengaturan tiap kali lalu bandingkan momentum dan energi kinetik.',
  },
  details: () => import('./details.js'),
  topics: ['mechanics', 'momentum'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
