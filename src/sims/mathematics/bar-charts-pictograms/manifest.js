export default {
  id: 'bar-charts-pictograms',
  subject: 'mathematics',
  title: { en: 'Picture Graphs and Bar Charts', id: 'Diagram Gambar dan Batang' },
  description: {
    en: 'A crate full of mixed fruit. Sort it by tapping, and three pictures of the same data grow together: tally marks, a picture graph and a bar chart. Change the key of the picture graph and the scale of the bar chart, and find out how to read them. You can also ask your own class and show the answers in the same graphs.',
    id: 'Sebuah peti berisi buah yang tercampur. Pilah buahnya dengan mengetuk, dan tiga gambaran dari data yang sama tumbuh bersama: turus, diagram gambar, dan diagram batang. Ubah keterangan diagram gambar dan skala diagram batang, lalu cari tahu cara membacanya. Kamu juga dapat menanyai teman sekelasmu dan menampilkan jawabannya pada diagram yang sama.',
  },
  topics: ['data', 'statistics', 'graphs'],
  grade: [1, 2, 3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
