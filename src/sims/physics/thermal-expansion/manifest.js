export default {
  id: 'thermal-expansion',
  subject: 'physics',
  title: { en: 'Thermal Expansion', id: 'Pemuaian' },
  description: {
    en: 'Heat a rail and measure the gap that is left. Find the temperature at which a metal ball gets stuck in a ring, and watch a strip of two metals bend until it switches off a heater. From your own readings you can work out how much each metal expands, and name an unknown one.',
    id: 'Panaskan rel dan ukur celah yang tersisa. Cari suhu saat bola logam tersangkut di cincin, dan amati keping dua logam melengkung sampai mematikan pemanas. Dari bacaanmu sendiri kamu bisa menghitung seberapa besar tiap logam memuai, dan mengenali logam yang tidak dikenal.',
  },
  topics: ['heat', 'thermal expansion', 'temperature'],
  grade: [7],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
