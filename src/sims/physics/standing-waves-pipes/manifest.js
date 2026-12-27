export default {
  id: 'standing-waves-pipes',
  subject: 'physics',
  title: { en: 'Standing Waves in Pipes and Strings', id: 'Gelombang Stasioner pada Pipa dan Dawai' },
  description: {
    en: 'Raise the frequency of a loudspeaker in front of a pipe and listen for the notes that make it sing. Compare open and closed pipes, see how the air moves inside, measure the speed of sound in an unknown gas, and find out what tension does to the note of a string.',
    id: 'Naikkan frekuensi pengeras suara di depan pipa dan cari nada-nada yang membuatnya berbunyi nyaring. Bandingkan pipa terbuka dan tertutup, lihat bagaimana udara bergerak di dalamnya, ukur cepat rambat bunyi dalam gas tak dikenal, dan temukan pengaruh tegangan pada nada dawai.',
  },
  topics: ['sound', 'standing waves', 'resonance', 'harmonics'],
  grade: [11],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
