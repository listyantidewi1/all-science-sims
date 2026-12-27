export default {
  id: 'beat-frequencies',
  subject: 'music',
  title: { en: 'Beat Frequencies', id: 'Frekuensi Layangan' },
  description: {
    en: 'Combine two pure tones. What happens to the wave as you tune one tone past the other? Explore the graph or listen.',
    id: 'Gabungkan dua nada murni. Apa yang terjadi pada gelombang saat kamu mengubah frekuensi satu nada melewati frekuensi nada lainnya? Amati grafiknya atau dengarkan.',
  },
  details: () => import('./details.js'),
  topics: ['acoustics', 'waves'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
