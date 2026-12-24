export default {
  id: 'volcano-types',
  subject: 'earth-space',
  title: { en: 'Volcano Types', id: 'Tipe Gunung Api' },
  description: {
    en: 'Look at six real volcanoes from above and from the side, among them Merapi, Tambora and Toba. The pictures are made from measured heights and satellite pictures. Measure how steep they are with two posts, compare all six at one scale, and then change the magma of a model volcano and let it erupt. Why do volcanoes look so different?',
    id: 'Lihat enam gunung api nyata dari atas dan dari samping, antara lain Merapi, Tambora, dan Toba. Gambarnya dibuat dari hasil pengukuran ketinggian dan citra satelit. Ukur kecuramannya dengan dua patok, bandingkan keenamnya dengan satu skala, lalu ubah magma sebuah model gunung api dan biarkan meletus. Mengapa bentuk gunung api begitu berbeda-beda?',
  },
  details: () => import('./details.js'),
  topics: ['geology', 'volcanology'],
  grade: [6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
