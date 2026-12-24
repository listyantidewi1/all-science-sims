export default {
  id: 'outliers',
  subject: 'data-science',
  title: { en: 'Outlier Effects', id: 'Pengaruh Pencilan' },
  description: {
    en: 'Friends compare their pocket money in stacks of coins. Give one of them far more than the others and see what the mean and the median do. Then find out whether a strange number is a mistake.',
    id: 'Beberapa teman membandingkan uang saku mereka dalam tumpukan koin. Beri satu teman jauh lebih banyak daripada yang lain dan amati rata-rata dan mediannya. Lalu selidiki apakah angka yang aneh itu salah.',
  },
  details: () => import('./details.js'),
  topics: ['statistics', 'robustness'],
  grade: [6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
