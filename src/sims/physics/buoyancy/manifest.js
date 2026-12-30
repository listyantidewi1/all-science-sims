export default {
  id: 'buoyancy',
  subject: 'physics',
  title: { en: 'Buoyancy & Archimedes', id: 'Gaya Apung & Archimedes' },
  description: {
    en: 'Drop blocks of different densities into a tank and watch how deep they float. When a block floats at rest, the displaced fluid weighs as much as the block.',
    id: 'Jatuhkan balok dengan kerapatan berbeda ke dalam tangki dan amati seberapa dalam mereka mengapung. Saat balok mengapung diam, berat fluida yang dipindahkan sama dengan berat balok.',
  },
  details: () => import('./details.js'),
  topics: ['fluids', 'forces'],
  grade: [7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
