export default {
  id: 'eclipses',
  subject: 'earth-space',
  title: { en: 'Eclipse Geometry', id: 'Geometri Gerhana' },
  description: {
    en: 'Put the Moon in its place and see where its shadow falls. Three pictures belong together: the Sun, the Earth and the Moon from the side, the Earth from space, and what you see in the sky. Then look for the eclipses of a real year.',
    id: 'Atur letak Bulan dan lihat ke mana bayangannya jatuh. Tiga gambar saling melengkapi: Matahari, Bumi, dan Bulan dari samping, Bumi dari luar angkasa, dan apa yang kamu lihat di langit. Lalu carilah gerhana dalam satu tahun sungguhan.',
  },
  details: () => import('./details.js'),
  topics: ['astronomy', 'shadows'],
  grade: [4, 5, 6, 7, 8],
  hasLab: true,
  load: () => import('./sim.js'),
};
