export default {
  id: 'double-pendulum',
  subject: 'physics',
  title: { en: 'Double Pendulum (Chaos)', id: 'Bandul Ganda (Kekacauan)' },
  description: {
    en: 'Two pendulums joined end to end. Let two almost equal copies go, watch the distance between them on a graph, and measure how long the motion can be predicted.',
    id: 'Dua bandul yang disambung ujung ke ujung. Lepaskan dua salinan yang hampir sama, amati jarak keduanya pada grafik, dan ukur berapa lama geraknya bisa diprediksi.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['chaos', 'mechanics'],
  grade: [10, 11, 12, 13],
  load: () => import('./sim.js'),
};
