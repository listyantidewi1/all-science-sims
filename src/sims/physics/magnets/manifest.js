export default {
  id: 'magnets',
  subject: 'physics',
  title: { en: 'Magnets', id: 'Magnet' },
  description: {
    en: 'Slide two bar magnets together, turn them around and see what they do to each other. A ruler shows the gap, and arrows show the force. Then bring sixteen things to a magnet, from a paper clip to a gold ring. Which ones stick?',
    id: 'Dekatkan dua magnet batang, balik magnetnya, dan lihat apa yang terjadi. Penggaris menunjukkan jaraknya, dan anak panah menunjukkan gayanya. Lalu dekatkan enam belas benda ke magnet, dari klip kertas sampai cincin emas. Mana yang menempel?',
  },
  topics: ['magnetism', 'forces', 'materials'],
  grade: [3, 4, 5],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
