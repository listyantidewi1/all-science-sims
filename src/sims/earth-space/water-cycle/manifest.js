export default {
  id: 'water-cycle',
  subject: 'earth-space',
  title: { en: 'Water Cycle', id: 'Siklus Air' },
  description: {
    en: 'A coast with sea, clouds, forest, river and mountain, cut open so that you can also see the ground water. One hundred portions of water are on the move. Make the Sun stronger or weaker, follow a single drop on its way, and count how much water goes up and how much comes down. The water cycle is also called the hydrologic cycle.',
    id: 'Sebuah pantai dengan laut, awan, hutan, sungai, dan gunung, dipotong supaya air tanahnya juga terlihat. Seratus bagian air terus berpindah tempat. Atur kekuatan Matahari, ikuti perjalanan satu tetes, dan hitung berapa banyak air yang naik dan berapa banyak yang turun. Siklus air juga disebut siklus hidrologi.',
  },
  details: () => import('./details.js'),
  topics: ['hydrology', 'climate', 'water', 'weather'],
  grade: [3, 4, 5, 6, 7],
  hasLab: true,
  load: () => import('./sim.js'),
};
