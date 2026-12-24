export default {
  id: 'optical-illusions',
  subject: 'cognitive-science',
  title: { en: 'Optical Illusions Gallery', id: 'Galeri Ilusi Optik' },
  description: {
    en: 'Six famous figures: Müller-Lyer, Ponzo, café wall, Ebbinghaus, Hering and the checker shadow. Look first and decide, then measure with a ruler or a strip of paper. After that, set a figure by eye until it looks right to you, and find out how far off you were.',
    id: 'Enam gambar terkenal: Müller-Lyer, Ponzo, dinding kafe, Ebbinghaus, Hering, dan bayangan papan catur. Lihat dulu dan putuskan, lalu ukur dengan penggaris atau potongan kertas. Setelah itu, atur sendiri sebuah gambar sampai tampak tepat bagimu, dan cari tahu seberapa jauh kamu meleset.',
  },
  details: () => import('./details.js'),
  topics: ['perception', 'visual-processing'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
