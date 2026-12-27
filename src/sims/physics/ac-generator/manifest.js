export default {
  id: 'ac-generator',
  subject: 'physics',
  title: { en: 'AC Generator', id: 'Generator Arus Bolak-balik' },
  description: {
    en: 'Turn a coil between two magnets and follow the voltage through two turns. Read it at any angle, compare the peak with the reading of an AC voltmeter, and find out what makes the voltage larger. Then exchange the slip rings for a split ring.',
    id: 'Putar kumparan di antara dua magnet dan ikuti tegangannya selama dua putaran. Baca tegangan pada sudut mana pun, bandingkan puncaknya dengan bacaan voltmeter AC, dan temukan apa yang memperbesar tegangan. Lalu ganti cincin geser dengan cincin belah.',
  },
  topics: ['electromagnetic induction', 'Faraday\'s law', 'alternating current', 'generator'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
