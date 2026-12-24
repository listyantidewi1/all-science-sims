export default {
  id: 'moon-phases',
  subject: 'earth-space',
  title: { en: 'Moon Phases', id: 'Fase Bulan' },
  description: {
    en: 'Move the Moon round the Earth, day by day. One picture looks down on its path in the light of the Sun, the other shows the Moon in the sky. Compare what people see on the same day in Jakarta, near the Equator, in London and in Sydney.',
    id: 'Gerakkan Bulan mengelilingi Bumi, hari demi hari. Satu gambar menunjukkan jalurnya dari atas dalam cahaya Matahari, gambar lain menunjukkan Bulan di langit. Bandingkan apa yang dilihat orang pada hari yang sama di Jakarta, dekat khatulistiwa, di London, dan di Sydney.',
  },
  details: () => import('./details.js'),
  topics: ['astronomy', 'moon'],
  grade: [3, 4, 5, 6, 7],
  hasLab: true,
  load: () => import('./sim.js'),
};
