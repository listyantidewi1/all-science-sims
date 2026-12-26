export default {
  id: 'neural-network',
  subject: 'computer-science',
  title: { en: 'Neural Network Playground', id: 'Jaringan Saraf Tiruan (XOR & Pola)' },
  description: {
    en: 'Train a real browser neural network live with backpropagation on XOR, Circle, and linear datasets. Change hidden neurons and activation functions to watch the 2D decision boundary, weights, and loss curve evolve.',
    id: 'Latih jaringan saraf tiruan secara langsung dengan backpropagation pada pola XOR, Lingkaran, dan garis lurus. Ubah jumlah neuron tersembunyi serta fungsi aktivasi untuk melihat batas keputusan 2D, bobot, dan kurva galat berubah.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['ai', 'machine-learning', 'neural-networks'],
  grade: [10, 11, 12, 13],
  load: () => import('./sim.js'),
};
