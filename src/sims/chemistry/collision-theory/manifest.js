export default {
  id: 'collision-theory',
  subject: 'chemistry',
  title: { en: 'Collision Theory & Reaction Rates', id: 'Teori Tumbukan & Laju Reaksi' },
  description: {
    en: 'Watch two kinds of particles collide and count how many pairs react. Change temperature, numbers and energy barrier, compare the share of successful collisions, and find the hidden barrier of reaction X.',
    id: 'Amati dua jenis partikel bertumbukan dan hitung berapa pasangan yang bereaksi. Ubah suhu, jumlah partikel, dan penghalang energi, bandingkan bagian tumbukan yang berhasil, dan cari penghalang tersembunyi reaksi X.',
  },
  details: () => import('./details.js'),
  topics: ['kinetics', 'reactions'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
