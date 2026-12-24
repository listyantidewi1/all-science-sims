export default {
  id: 'dissolving',
  subject: 'chemistry',
  title: { en: 'Dissolve It!', id: 'Larutkan!' },
  description: {
    en: 'A glass of water on a kitchen scale, and a shelf with sugar, salt, sand, flour and oil. Which of them dissolve? What does the scale show when you cannot see the sugar any more? Take finer sugar, stir, or warm the water, and time each test. Then keep adding: how much sugar can the water hold?',
    id: 'Segelas air di atas timbangan dapur, dan rak berisi gula, garam, pasir, tepung, dan minyak. Mana yang larut? Apa yang ditunjukkan timbangan saat gulanya tidak terlihat lagi? Pakai gula yang lebih halus, aduk, atau hangatkan airnya, dan ukur waktunya. Lalu terus tambahkan: berapa banyak gula yang bisa ditampung air?',
  },
  topics: ['mixtures', 'solutions', 'dissolving', 'solubility', 'fair test'],
  grade: [4, 5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
