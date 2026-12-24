export default {
  id: 'blood-journey',
  subject: 'biology',
  title: { en: 'Blood Journey', id: 'Perjalanan Darah' },
  description: {
    en: 'Look into a beating heart and travel with a drop of blood. At every stop you choose where it goes next. Then count the pulse of a boy who sits, walks and runs, and measure how long one round through the body takes.',
    id: 'Lihat ke dalam jantung yang berdenyut dan ikuti perjalanan setetes darah. Di setiap perhentian kamu memilih ke mana ia pergi selanjutnya. Lalu hitung denyut nadi seorang anak yang duduk, berjalan, dan berlari, dan ukur berapa lama satu putaran di dalam tubuh.',
  },
  topics: ['circulatory system', 'heart', 'human body', 'oxygen'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
