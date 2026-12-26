export default {
  id: 'ecological-succession',
  subject: 'biology',
  title: { en: 'Ecological Succession', id: 'Suksesi Ekologis' },
  description: {
    en: 'Compare primary succession on a bare volcanic island (like Anak Krakatau) with secondary succession after a forest fire across 200 years. Track soil depth, canopy cover, and biodiversity from lichens to climax forest.',
    id: 'Bandingkan suksesi primer di pulau vulkanik gersang (seperti Anak Krakatau) dengan suksesi sekunder pasca kebakaran hutan selama 200 tahun. Pantau kedalaman tanah, tutupan kanopi, dan keanekaragaman hayati dari lumut kerak hingga hutan klimaks.',
  },
  details: () => import('./details.js'),
  topics: ['ecology', 'ecosystems', 'biodiversity'],
  grade: [7, 8, 9, 10, 11],
  hasLab: true,
  load: () => import('./sim.js'),
};
