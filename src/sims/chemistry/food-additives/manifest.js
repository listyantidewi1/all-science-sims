export default {
  id: 'food-additives',
  subject: 'chemistry',
  title: { en: 'Food Label Detective', id: 'Detektif Label Makanan' },
  description: {
    en: 'Read the ingredient lists of nine snacks and drinks like a detective. Decide which ingredients are food, which are additives from nature and which come from a factory. Then add up the sugar, salt, caffeine and sweetener of a whole day and compare them with what is recommended for your body mass.',
    id: 'Baca daftar bahan sembilan camilan dan minuman seperti seorang detektif. Putuskan mana yang bahan makanan, mana zat aditif dari alam, dan mana yang buatan pabrik. Lalu jumlahkan gula, garam, kafein, dan pemanis dalam sehari dan bandingkan dengan anjuran untuk massa tubuhmu.',
  },
  topics: ['food additives', 'addictive substances', 'health'],
  grade: [8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
