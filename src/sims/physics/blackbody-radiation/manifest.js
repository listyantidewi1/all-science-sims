export default {
  id: 'blackbody-radiation',
  subject: 'physics',
  title: { en: 'Blackbody Radiation', id: 'Radiasi Benda Hitam' },
  description: {
    en: 'Heat an oven and move a detector through its light to find where it shines most. Discover how the peak and the power change with temperature, compare a light bulb with the Sun through a filter for visible light, and find out how hot an unknown star is.',
    id: 'Panaskan tungku dan geser detektor di sepanjang cahayanya untuk menemukan di mana pancarannya paling kuat. Temukan bagaimana puncak dan dayanya berubah dengan suhu, bandingkan lampu pijar dengan Matahari lewat filter cahaya tampak, dan cari tahu seberapa panas bintang tak dikenal.',
  },
  topics: ['quantum physics', 'thermal radiation', 'Planck law', 'Wien law', 'Stefan–Boltzmann law'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
