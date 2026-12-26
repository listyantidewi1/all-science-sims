export default {
  id: 'fractions-decimals-percents',
  subject: 'mathematics',
  title: { en: 'Fractions, Decimals & Percentages', id: 'Pecahan, Desimal & Persen' },
  description: {
    en: 'See the exact same number as a fraction bar, a 100-square percentage grid, and a point on the 0-to-1 number line. Discover equivalent fractions, benchmark halves, and repeating decimals.',
    id: 'Lihat satu bilangan yang sama dalam bentuk batang pecahan, kotak 100 persen, dan titik pada garis bilangan 0 sampai 1. Temukan pecahan senilai, patokan setengah, dan desimal berulang.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['fractions', 'decimals', 'percentages', 'arithmetic'],
  grade: [4, 5, 6],
  load: () => import('./sim.js'),
};
