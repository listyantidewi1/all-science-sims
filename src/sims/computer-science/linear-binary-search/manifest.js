export default {
  id: 'linear-binary-search',
  subject: 'computer-science',
  title: { en: 'Linear vs Binary Search', id: 'Pencarian Linear vs Biner' },
  description: {
    en: 'Two real Python programs look for the same card in a row. Linear search goes card by card, binary search looks in the middle and throws half away. Step through both, count the comparisons as the row grows, see binary search fail on unsorted cards, and find out how the hidden Search X works.',
    id: 'Dua program Python sungguhan mencari kartu yang sama dalam satu deretan. Pencarian linear memeriksa kartu demi kartu, pencarian biner melihat bagian tengah dan membuang separuhnya. Jalankan keduanya langkah demi langkah, hitung perbandingannya saat deretannya bertambah panjang, lihat pencarian biner gagal pada kartu tidak urut, dan cari tahu cara kerja Pencarian X yang tersembunyi.',
  },
  topics: ['algorithms', 'searching', 'efficiency', 'python', 'pseudocode'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
