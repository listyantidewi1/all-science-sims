export default {
  id: 'ecosystem',
  subject: 'biology',
  title: { en: 'Predator-Prey Ecosystem', id: 'Ekosistem Pemangsa-Mangsa' },
  description: {
    en: 'A meadow with grass, rabbits and foxes. Rabbits eat grass, foxes eat rabbits, and all of them have young. Change the rules and watch in the graph how the numbers of animals depend on each other.',
    id: 'Padang dengan rumput, kelinci, dan rubah. Kelinci memakan rumput, rubah memakan kelinci, dan semuanya beranak. Ubah aturannya, lalu amati di grafik bagaimana jumlah hewan saling bergantung.',
  },
  details: () => import('./details.js'),
  topics: ['ecology', 'agent-based'],
  grade: [6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
