export default {
  id: 'box-plot',
  subject: 'data-science',
  title: { en: 'Box Plot & 5-Number Summary', id: 'Diagram Kotak Garis & Ringkasan 5 Angka' },
  description: {
    en: 'Pupils line up by height, and step by step their row turns into a box plot: the median, the quartiles, the whiskers and the fences for outliers. Look into each part of the box plot, move a single value, compare two classes, or type your own numbers.',
    id: 'Siswa berbaris menurut tinggi badan, dan langkah demi langkah barisan itu menjadi diagram kotak garis: median, kuartil, kumis, dan pagar untuk pencilan. Amati setiap bagian diagram, geser satu nilai, bandingkan dua kelas, atau ketik angkamu sendiri.',
  },
  details: () => import('./details.js'),
  topics: ['statistics', 'data-viz', 'median', 'quartiles', 'IQR', 'outliers', 'boxplot', 'plot kotak'],
  grade: [6, 7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
