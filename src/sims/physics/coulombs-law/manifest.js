export default {
  id: 'coulombs-law',
  subject: 'physics',
  title: { en: "Coulomb's Law", id: 'Hukum Coulomb' },
  description: {
    en: 'Set the size and the sign of two charges, drag one of them and measure the force. Find out how the force changes with the distance, and use it to find an unknown charge. Then add a third charge and see how two forces make one.',
    id: 'Atur besar dan tanda dua muatan, seret salah satunya, dan ukur gayanya. Temukan bagaimana gaya berubah terhadap jarak, dan gunakan itu untuk menemukan muatan yang tidak diketahui. Lalu tambahkan muatan ketiga dan lihat bagaimana dua gaya menjadi satu.',
  },
  topics: ['electrostatics', 'Coulomb force', 'inverse-square law', 'vectors'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
