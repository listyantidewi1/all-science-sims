export default {
  id: 'hardy-weinberg',
  subject: 'biology',
  title: { en: 'Hardy-Weinberg Equilibrium', id: 'Kesetimbangan Hardy-Weinberg' },
  description: {
    en: 'Count alleles, predict genotypes with p², 2pq and q², and compare with real people. Watch chance empty ten small islands of one allele, and use counts from Nigeria to find out why the sickle cell allele stays where there is malaria.',
    id: 'Hitung alel, ramalkan genotipe dengan p², 2pq, dan q², lalu bandingkan dengan orang sungguhan. Lihat kebetulan menghilangkan satu alel di sepuluh pulau kecil, dan pakai penghitungan dari Nigeria untuk mencari tahu mengapa alel sel sabit bertahan di tempat yang ada malaria.',
  },
  details: () => import('./details.js'),
  topics: ['genetics', 'evolution'],
  grade: [12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
