export default {
  id: 'fermentation',
  subject: 'biology',
  title: { en: 'Fermentation Lab', id: 'Lab Fermentasi' },
  description: {
    en: 'Let yeast fill a balloon with gas and find the temperature it likes best. Find out how much gas one gram of sugar gives, and use it to check the label of juice X. Then make yoghurt and tempe and see that every microbe has a best temperature of its own.',
    id: 'Biarkan ragi mengisi balon dengan gas dan temukan suhu yang paling disukainya. Cari tahu berapa gas yang berasal dari satu gram gula, lalu pakai untuk memeriksa label jus X. Kemudian buat yoghurt dan tempe dan lihat bahwa setiap mikroba memiliki suhu terbaiknya sendiri.',
  },
  topics: ['biotechnology', 'microorganisms', 'respiration'],
  grade: [9, 10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
