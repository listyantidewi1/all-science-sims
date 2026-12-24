export default {
  id: 'place-value-blocks',
  subject: 'mathematics',
  title: { en: 'Place Value Blocks', id: 'Balok Nilai Tempat' },
  description: {
    en: 'Build numbers up to 9,999 with wooden blocks on a mat. A small cube is a one, a rod is a ten, a square is a hundred and a big cube is a thousand. When there are too many blocks in one place, trade ten of them for one bigger block. You can also trade a big block for ten smaller ones. Find out what the digit 0 does in a number, build a number that you get in words, and compare two numbers.',
    id: 'Susun bilangan sampai 9.999 dengan balok kayu di atas alas. Kubus kecil adalah satuan, batang adalah puluhan, lempeng persegi adalah ratusan, dan kubus besar adalah ribuan. Jika balok di satu tempat terlalu banyak, tukar sepuluh balok dengan satu balok yang lebih besar. Kamu juga bisa menukar satu balok besar dengan sepuluh balok yang lebih kecil. Cari tahu kegunaan angka 0 dalam sebuah bilangan, susun bilangan yang disebut dengan kata-kata, dan bandingkan dua bilangan.',
  },
  topics: ['place value', 'number sense', 'comparing numbers'],
  grade: [1, 2, 3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
