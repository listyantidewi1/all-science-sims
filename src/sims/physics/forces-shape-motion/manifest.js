export default {
  id: 'forces-shape-motion',
  subject: 'physics',
  title: { en: 'Push, Pull, Squash!', id: 'Dorong, Tarik, Remas!' },
  description: {
    en: 'What can a force do? Press on a drink can, a sponge, a tennis ball and a ball of clay, or pull a spring, and read on the ruler what happens before and after you let go. Then push a ball or a toy car over a table and change the way it moves.',
    id: 'Apa yang dapat dilakukan gaya? Tekan kaleng minuman, spons, bola tenis, dan bola tanah liat, atau tarik pegas, lalu baca di penggaris apa yang terjadi sebelum dan sesudah dilepaskan. Setelah itu dorong bola atau mobil mainan di atas meja dan ubah geraknya.',
  },
  topics: ['forces', 'motion', 'push and pull', 'shape', 'elastic'],
  grade: [3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
