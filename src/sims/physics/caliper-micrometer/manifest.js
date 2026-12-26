export default {
  id: 'caliper-micrometer',
  subject: 'physics',
  title: { en: 'Vernier Caliper & Micrometer', id: 'Jangka Sorong & Mikrometer Sekrup' },
  description: {
    en: 'Clamp everyday objects and mystery cylinders in a virtual Vernier Caliper (0.05 mm) and Micrometer Screw Gauge (0.01 mm). Read the magnified main and vernier/thimble scales step by step, then hide the readout to test yourself.',
    id: 'Jepit benda sehari-hari dan silinder misteri pada Jangka Sorong (0,05 mm) dan Mikrometer Sekrup (0,01 mm) virtual. Baca skala utama dan skala nonius/putar yang diperbesar langkah demi langkah, lalu sembunyikan hasil untuk berlatih mandiri.',
  },
  details: () => import('./details.js'),
  topics: ['measurement', 'precision', 'instruments', 'uncertainty'],
  grade: [7, 8, 9, 10, 11],
  hasLab: true,
  load: () => import('./sim.js'),
};
