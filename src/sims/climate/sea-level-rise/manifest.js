export default {
  id: 'sea-level-rise',
  subject: 'climate',
  title: { en: 'Sea Level Rise', id: 'Kenaikan Permukaan Laut' },
  description: {
    en: 'Raise the water line on a fictional coast. Compare a flat delta with mountains and read the percentage of the original land below each height.',
    id: 'Naikkan muka laut di pantai rekaan. Bandingkan delta datar dengan daerah pegunungan dan baca persentase daratan semula di bawah setiap ketinggian.',
  },
  details: () => import('./details.js'),
  topics: ['climate', 'geography'],
  grade: [7, 8, 9, 10],
  load: () => import('./sim.js'),
};
