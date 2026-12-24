export default {
  id: 'bent-straw-refraction',
  subject: 'physics',
  title: { en: 'The Bent Straw', id: 'Sedotan Bengkok' },
  description: {
    en: 'Pour water into a glass with a straw and look closely at the surface. Has the straw changed, or only what your eye sees? Move the eye, follow the light on its way and measure how deep things seem to be. Then try a bowl with a hidden coin.',
    id: 'Tuang air ke gelas yang berisi sedotan dan amati permukaan airnya. Apakah sedotannya berubah, atau hanya yang terlihat oleh matamu? Pindahkan mata, ikuti jalan cahaya, dan ukur sedalam apa benda tampak. Lalu coba mangkuk dengan koin yang tersembunyi.',
  },
  topics: ['light', 'refraction', 'water', 'vision'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
