export default {
  id: 'five-senses',
  subject: 'biology',
  title: { en: 'My Five Senses', id: 'Pancaindraku' },
  description: {
    en: 'A mango, a bell, a feather, a cup of coffee: ask the eyes, ears, nose, tongue and skin about them and follow the messages to the brain. Hold the nose closed and taste again. Then find out how close two points can be on your skin before they feel like one.',
    id: 'Mangga, lonceng, bulu ayam, secangkir kopi: tanyakan pada mata, telinga, hidung, lidah, dan kulit, lalu ikuti pesannya ke otak. Tutup hidungnya dan cicipi lagi. Lalu cari tahu seberapa dekat dua titik di kulitmu sampai rasanya seperti satu.',
  },
  topics: ['senses', 'human body', 'sense organs'],
  grade: [3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
