export default {
  id: 'hurricane',
  subject: 'earth-space',
  title: { en: 'Hurricane Formation', id: 'Pembentukan Badai Tropis' },
  description: {
    en: 'Change ocean temperature, latitude and wind shear. Follow the surface winds and see when this model produces an organised tropical cyclone.',
    id: 'Ubah suhu laut, lintang, dan geseran angin. Ikuti arah angin permukaan dan amati kapan siklon tropis terbentuk dalam model ini.',
  },
  details: () => import('./details.js'),
  topics: ['meteorology', 'climate'],
  grade: [8, 9, 10, 11],
  load: () => import('./sim.js'),
};
