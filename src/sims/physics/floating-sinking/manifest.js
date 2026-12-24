export default {
  id: 'floating-sinking',
  subject: 'physics',
  title: { en: 'Float or Sink?', id: 'Terapung atau Tenggelam?' },
  description: {
    en: 'Take an object from the shelf, guess whether it will float or sink, and drop it into the tank. There are eleven things to test, from a wooden block and a coin to an egg and a boat made of clay. Read the weight and the size of each one and find the rule. You can also add salt to the water.',
    id: 'Ambil benda dari rak, tebak apakah benda itu terapung atau tenggelam, lalu jatuhkan ke dalam akuarium. Ada sebelas benda yang bisa diuji, dari balok kayu dan koin sampai telur dan perahu dari tanah liat. Baca berat dan ukuran setiap benda, lalu temukan aturannya. Kamu juga bisa menambahkan garam ke dalam air.',
  },
  details: () => import('./details.js'),
  topics: ['density', 'buoyancy', 'materials'],
  grade: [2, 3, 4, 5],
  hasLab: true,
  load: () => import('./sim.js'),
};
