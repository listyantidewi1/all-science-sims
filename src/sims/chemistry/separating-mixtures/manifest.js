export default {
  id: 'separating-mixtures',
  subject: 'chemistry',
  title: { en: 'Separating Mixtures', id: 'Memisahkan Campuran' },
  description: {
    en: 'Get sand, salt, iron, alcohol and dyes back out of their mixtures. Choose up to three steps, such as filtering, evaporating, distilling or using a magnet, and check with a balance what ended up where. Find out why filter paper stops sand but not salt.',
    id: 'Dapatkan kembali pasir, garam, besi, alkohol, dan zat warna dari campurannya. Pilih sampai tiga langkah, seperti menyaring, menguapkan, menyuling, atau memakai magnet, lalu periksa dengan timbangan apa yang berakhir di mana. Cari tahu mengapa kertas saring menahan pasir tetapi tidak garam.',
  },
  topics: ['mixtures', 'separation-techniques'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
