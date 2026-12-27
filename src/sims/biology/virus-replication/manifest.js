export default {
  id: 'virus-replication',
  subject: 'biology',
  title: { en: 'Virus Replication', id: 'Replikasi Virus' },
  description: {
    en: 'Count viruses inside and outside infected bacteria, minute by minute. See how phage T4 is copied, built and set free, find out which step each of four substances stops, wake a sleeping phage with UV light, measure phage X, and watch a tube full of bacteria become clear.',
    id: 'Hitung virus di dalam dan di luar bakteri yang terinfeksi, menit demi menit. Lihat bagaimana fag T4 disalin, dirakit, dan dilepaskan, temukan tahap yang dihentikan oleh empat zat, bangunkan fag yang tidur dengan sinar UV, ukur fag X, dan amati setabung bakteri menjadi jernih.',
  },
  topics: ['virus', 'bacteriophage', 'lytic cycle', 'lysogenic cycle', 'antiviral'],
  grade: [10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
