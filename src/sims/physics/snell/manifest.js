export default {
  id: 'snell',
  subject: 'physics',
  title: { en: "Snell's Law (Refraction)", id: 'Hukum Snell (Pembiasan)' },
  description: {
    en: 'Send a light ray from one material into another and measure how it bends. Look for the rule behind the angles, use it to identify an unknown block, and find out when light cannot get out at all.',
    id: 'Kirim sinar cahaya dari satu bahan ke bahan lain dan ukur pembelokannya. Temukan aturan di balik sudut-sudutnya, gunakan untuk mengenali balok misterius, dan cari tahu kapan cahaya sama sekali tidak bisa keluar.',
  },
  details: () => import('./details.js'),
  topics: ['optics', 'refraction'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
