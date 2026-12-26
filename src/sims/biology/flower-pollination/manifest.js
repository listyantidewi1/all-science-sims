export default {
  id: 'flower-pollination',
  subject: 'biology',
  title: { en: 'Flower Parts, Pollination & Seed Dispersal', id: 'Bagian Bunga, Penyerbukan & Penyebaran Biji' },
  description: {
    en: 'Explore a flower’s petals, sepals, stamens, and pistil, animate pollination from pollen tube growth to fruit formation, and test how wind, water, animals, and explosive pods disperse seeds.',
    id: 'Jelajahi mahkota, kelopak, benang sari, dan putik bunga, jalankan animasi penyerbukan dari pertumbuhan buluh serbuk sari hingga pembentukan buah, lalu uji penyebaran biji oleh angin, air, hewan, dan letupan.',
  },
  details: () => import('./details.js'),
  topics: ['plants', 'reproduction', 'adaptation'],
  grade: [4, 5, 6, 7, 8],
  hasLab: true,
  load: () => import('./sim.js'),
};
