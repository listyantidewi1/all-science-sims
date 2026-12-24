export default {
  id: 'multiplication-arrays',
  subject: 'mathematics',
  title: { en: 'Multiplication Arrays', id: 'Larik Perkalian' },
  description: {
    en: 'Put eggs, seedlings or cookies in rows and columns and count them row by row. What happens to the groups and to the total when you turn the tray? Cut the tray into two easier parts, share things equally into rows, and look for all rectangles that one number can make.',
    id: 'Susun telur, bibit, atau kue dalam baris dan kolom, lalu hitung baris demi baris. Apa yang terjadi dengan kelompok dan jumlahnya kalau raknya diputar? Potong menjadi dua bagian yang lebih mudah, bagi benda sama banyak ke dalam baris, dan cari semua persegi panjang yang bisa dibuat dari satu bilangan.',
  },
  topics: ['multiplication', 'division', 'factors'],
  grade: [3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
