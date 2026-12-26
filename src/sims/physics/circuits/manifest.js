export default {
  id: 'circuits',
  subject: 'physics',
  title: { en: 'Series & Parallel Circuits', id: 'Rangkaian Seri & Paralel' },
  description: {
    en: 'Three light bulbs, a battery, and three switches you can flip. Wire them in series or in parallel, adjust each bulb\'s resistance and the battery voltage, and watch how total resistance, current, voltage, and power respond when you change a setting or open a switch.',
    id: 'Tiga bohlam, sebuah baterai, dan tiga sakelar yang bisa kamu buka atau tutup. Susun secara seri atau paralel, atur hambatan tiap bohlam dan tegangan baterai, lalu amati bagaimana hambatan total, arus, tegangan, dan daya berubah saat kamu mengubah pengaturan atau membuka sakelar.',
  },
  details: () => import('./details.js'),
  topics: ['electronics', 'circuits'],
  grade: [8, 9, 10, 11],
  hasLab: true,
  load: () => import('./sim.js'),
};
