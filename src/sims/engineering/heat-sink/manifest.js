export default {
  id: 'heat-sink',
  subject: 'engineering',
  title: { en: 'Heat Sink Design', id: 'Desain Pendingin Panas' },
  description: {
    en: 'Compare a finned heat sink and liquid cooling. Track a chip warming or cooling toward its predicted steady temperature.',
    id: 'Bandingkan pendingin bersirip dan pendingin cair. Amati suhu cip naik atau turun menuju prediksi suhu tunak.',
  },
  details: () => import('./details.js'),
  topics: ['thermodynamics', 'electronics-cooling'],
  grade: [12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
