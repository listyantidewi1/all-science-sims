export default {
  id: 'microscope',
  subject: 'biology',
  title: { en: 'Microscope Simulator', id: 'Simulator Mikroskop' },
  description: {
    en: 'Look at real photographs through a virtual compound microscope. Choose one of seven slides (letter e, onion skin, clover stem, blood, Paramecium, cheek cells or pond water), move the slide, change the objective lens, and set the coarse focus, the fine focus and the light. Everything has its true size, so you can measure cells with the ruler.',
    id: 'Amati foto sungguhan melalui mikroskop majemuk virtual. Pilih satu dari tujuh preparat (huruf e, epidermis bawang bombai, batang semanggi, darah, Paramecium, sel pipi, atau air kolam), geser preparatnya, ganti lensa objektif, lalu atur fokus kasar, fokus halus, dan cahaya. Semuanya berukuran sebenarnya, jadi kamu bisa mengukur sel dengan penggaris.',
  },
  details: () => import('./details.js'),
  topics: ['cell-biology', 'lab-skills'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
