export default {
  id: 'day-and-night',
  subject: 'earth-space',
  title: { en: 'Day and Night', id: 'Siang dan Malam' },
  description: {
    en: 'Turn the Earth in the light of the Sun, and look at it from the side or from above the North Pole. Beside it, under the same Sun, a child holds a stick of one metre in a school yard. Choose the time and one of five cities, read their clocks, and measure the shadow of the stick.',
    id: 'Putar Bumi dalam cahaya Matahari, lalu lihat dari samping atau dari atas Kutub Utara. Di sebelahnya, di bawah Matahari yang sama, seorang anak memegang tongkat satu meter di halaman sekolah. Pilih waktu dan salah satu dari lima kota, baca jamnya, dan ukur bayangan tongkat itu.',
  },
  topics: ['earth-rotation', 'day-night', 'shadows'],
  grade: [2, 3, 4, 5],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
