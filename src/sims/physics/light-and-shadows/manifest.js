export default {
  id: 'light-and-shadows',
  subject: 'physics',
  title: { en: 'Light and Shadows', id: 'Cahaya dan Bayangan' },
  description: {
    en: 'A lamp, a flat toy on a stick and a wall in a dark room. Move the lamp or the toy, make the lamp wider, or choose a toy of card, frosted plastic or clear plastic. The shadow on the wall is worked out from the real distances, and you can measure how tall it is and how sharp its edge is.',
    id: 'Sebuah lampu, mainan pipih pada tongkat, dan dinding di ruangan gelap. Pindahkan lampu atau mainannya, buat lampunya lebih lebar, atau pilih mainan dari karton, plastik buram, atau plastik bening. Bayangan di dinding dihitung dari jarak yang sebenarnya. Kamu bisa mengukur tingginya dan melihat seberapa tajam tepinya.',
  },
  topics: ['light', 'shadows', 'materials'],
  grade: [2, 3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
