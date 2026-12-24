export default {
  id: 'fractions',
  subject: 'mathematics',
  title: { en: 'Fractions Visualizer', id: 'Visualisator Pecahan' },
  description: {
    en: 'Cut a pizza, a bar of chocolate or a paper strip into equal parts and take some of them. Compare two fractions, find fractions that are the same amount, and add or take away. A number line shows where each fraction lies.',
    id: 'Potong pizza, batang cokelat, atau pita kertas menjadi bagian yang sama besar, lalu ambil beberapa bagian. Bandingkan dua pecahan, cari pecahan yang senilai, lalu tambahkan atau kurangi. Garis bilangan menunjukkan letak setiap pecahan.',
  },
  details: () => import('./details.js'),
  topics: ['arithmetic', 'fractions', 'comparing', 'number line'],
  grade: [3, 4, 5, 6],
  hasLab: true,
  load: () => import('./sim.js'),
};
