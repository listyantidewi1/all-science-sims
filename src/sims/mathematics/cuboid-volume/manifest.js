export default {
  id: 'cuboid-volume',
  subject: 'mathematics',
  title: { en: 'Fill the Box', id: 'Isi Kotak' },
  description: {
    en: 'Choose the length, width and height of a glass box and fill it with wooden cubes, row by row and layer by layer. Look behind the cubes in front, see the box from every side, and compare it with a litre jug. Then take 24 cubes and find all the boxes that they fill.',
    id: 'Pilih panjang, lebar, dan tinggi sebuah kotak kaca, lalu isi dengan kubus kayu, baris demi baris dan lapis demi lapis. Lihat kubus yang tersembunyi, amati kotak dari depan, dari samping, dan dari atas, dan bandingkan dengan gelas ukur satu liter. Lalu ambil 24 kubus dan temukan semua kotak yang terisi pas.',
  },
  topics: ['geometry', 'measurement', 'volume'],
  grade: [3, 4, 5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
