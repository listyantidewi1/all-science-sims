export default {
  id: 'stroop-test',
  subject: 'psychology',
  title: { en: 'Stroop Test', id: 'Tes Stroop' },
  description: {
    en: 'Choose the ink colour of each word. Compare your response times and errors when word and ink agree and when they differ.',
    id: 'Pilih warna tinta setiap kata. Bandingkan waktu reaksi dan kesalahanmu saat kata dan tinta sesuai dan saat keduanya berbeda.',
  },
  details: () => import('./details.js'),
  topics: ['attention', 'cognitive-control'],
  grade: [8, 9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
