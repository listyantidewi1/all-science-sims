export default {
  id: 'flowchart-runner',
  subject: 'computer-science',
  title: { en: 'Flowchart Runner', id: 'Penjalan Diagram Alir' },
  description: {
    en: 'Choose a flowchart, type your own inputs and let the computer carry it out block by block, or be the computer yourself and give every answer and new value. Count the blocks, find the input that makes a faulty chart go wrong, and discover what a chart without a name calculates.',
    id: 'Pilih diagram alir, ketik masukanmu sendiri dan biarkan komputer menjalankannya blok demi blok, atau jadilah komputernya dan berikan setiap jawaban serta nilai baru. Hitung bloknya, cari masukan yang membuat diagram yang salah keliru, dan temukan apa yang dihitung diagram tanpa nama.',
  },
  topics: ['algorithms', 'flowcharts', 'pseudocode', 'computational thinking'],
  grade: [7, 8, 9, 10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
