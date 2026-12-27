export default {
  id: 'beer-lambert',
  subject: 'chemistry',
  title: { en: 'Beer-Lambert Spectroscopy', id: 'Spektroskopi Beer-Lambert' },
  description: {
    en: 'Send light through coloured solutions and read how much gets through. Find the best wavelength, change concentration and path, and see why chemists use absorbance. Then measure how much blue dye is in a sports drink.',
    id: 'Lewatkan cahaya melalui larutan berwarna dan baca berapa yang lolos. Cari panjang gelombang terbaik, ubah konsentrasi dan lintasan, dan lihat mengapa kimiawan memakai absorbansi. Lalu ukur berapa pewarna biru dalam minuman olahraga.',
  },
  details: () => import('./details.js'),
  topics: ['spectroscopy', 'analytical'],
  grade: [12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
