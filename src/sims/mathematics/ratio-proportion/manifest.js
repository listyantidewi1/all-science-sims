export default {
  id: 'ratio-proportion',
  subject: 'mathematics',
  title: { en: 'Ratio and Proportion', id: 'Rasio dan Perbandingan' },
  description: {
    en: 'Mix blue and yellow paint, or syrup and water, cup by cup. Put your mixture beside a recipe and see whether they match. Then make more or less of it, fill orders for a given number of cups, and find out which changes keep the mixture and which do not. Bars and a double number line help you to compare.',
    id: 'Campur cat biru dan kuning, atau sirup dan air, gelas demi gelas. Letakkan campuranmu di samping resep dan lihat apakah keduanya cocok. Lalu buat lebih banyak atau lebih sedikit, penuhi pesanan dengan jumlah gelas tertentu, dan selidiki perubahan mana yang menjaga campuran dan mana yang tidak. Batang dan garis bilangan ganda membantumu membandingkan.',
  },
  topics: ['ratio', 'proportion', 'fractions'],
  grade: [6, 7, 8],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
