export default {
  id: 'seesaw-lever',
  subject: 'physics',
  title: { en: 'Seesaw Balance', id: 'Jungkat-jungkit' },
  description: {
    en: 'A seesaw on a playground and six people of different weight. Choose who sits on the left and who sits on the right, and at which mark. Then let go of the board and see what it does. Find places where the board stays level, and look for the rule behind it.',
    id: 'Sebuah jungkat-jungkit di taman bermain dan enam orang dengan berat yang berbeda. Pilih siapa yang duduk di kiri dan siapa yang duduk di kanan, dan di tanda berapa. Lalu lepaskan papannya dan lihat apa yang terjadi. Temukan tempat duduk yang membuat papan tetap mendatar, dan cari aturannya.',
  },
  topics: ['forces', 'levers', 'balance', 'simple machines'],
  grade: [3, 4, 5],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
