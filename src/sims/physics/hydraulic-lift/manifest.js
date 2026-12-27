export default {
  id: 'hydraulic-lift',
  subject: 'physics',
  title: { en: 'Hydraulic Lift', id: 'Dongkrak Hidrolik' },
  description: {
    en: 'Push on a small piston and lift a crate, a motorbike or a car with a large one. Find the smallest force that works, measure how far both pistons move, and discover what you pay for the extra force.',
    id: 'Dorong piston kecil untuk mengangkat peti, sepeda motor, atau mobil dengan piston besar. Cari gaya terkecil yang cukup, ukur seberapa jauh kedua piston bergerak, dan temukan harga dari gaya yang lebih besar itu.',
  },
  topics: ['pressure', "Pascal's law", 'hydraulics', 'work'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
