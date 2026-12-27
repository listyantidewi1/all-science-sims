export default {
  id: 'radioactive-decay',
  subject: 'chemistry',
  title: { en: 'Radioactive Decay & Half-Life', id: 'Peluruhan Radioaktif & Waktu Paruh' },
  description: {
    en: 'Follow unstable nuclei through time. Compare the counts from several random samples with the expected decay curve.',
    id: 'Amati inti yang belum meluruh dari waktu ke waktu. Bandingkan jumlahnya pada beberapa sampel acak dengan kurva peluruhan teoretis.',
  },
  details: () => import('./details.js'),
  topics: ['nuclear', 'kinetics'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
