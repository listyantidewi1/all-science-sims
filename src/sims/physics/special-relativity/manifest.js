export default {
  id: 'special-relativity',
  subject: 'physics',
  title: { en: 'Time Dilation and Length Contraction', id: 'Dilatasi Waktu dan Kontraksi Panjang' },
  description: {
    en: 'Compare a clock on a fast ship with clocks on the ground, let a rod fly through a light gate and work out how long it is, and count muons that fall from 10 km up. Measure how time and length change close to the speed of light.',
    id: 'Bandingkan jam di pesawat cepat dengan jam di tanah, biarkan sebuah batang terbang melewati gerbang cahaya dan hitung panjangnya, serta hitung muon yang jatuh dari ketinggian 10 km. Ukur bagaimana waktu dan panjang berubah di dekat laju cahaya.',
  },
  topics: ['special relativity', 'time dilation', 'length contraction', 'Lorentz factor'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
