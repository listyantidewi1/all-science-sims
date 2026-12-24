export default {
  id: 'angles',
  subject: 'mathematics',
  title: { en: 'Angle Explorer', id: 'Jelajah Sudut' },
  description: {
    en: 'An angle on a sheet of paper, and a school protractor with two rows of numbers. Lay it on the angle, choose the right row and read. What do we call an angle of this size, and what if it is larger than the protractor? Then measure the corners of a triangle, or the four angles where two lines cross. What do they have to do with each other?',
    id: 'Sebuah sudut di atas kertas, dan busur derajat sekolah dengan dua baris angka. Letakkan busur itu pada sudutnya, pilih baris yang benar, lalu baca. Disebut apa sudut sebesar itu, dan bagaimana kalau sudutnya lebih besar daripada busur derajat? Lalu ukur sudut-sudut segitiga, atau empat sudut pada dua garis yang berpotongan. Apa hubungannya satu sama lain?',
  },
  topics: ['geometry', 'angles', 'measurement', 'protractor'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
