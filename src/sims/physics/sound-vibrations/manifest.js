export default {
  id: 'sound-vibrations',
  subject: 'physics',
  title: { en: 'Sound is Vibration', id: 'Bunyi adalah Getaran' },
  description: {
    en: 'Pluck a guitar string, hit a drum, tap a tuning fork or strike a gong. See in slow motion how it shakes, what the air does and what arrives at the ear. What makes a sound louder, and what makes it higher? And what happens under a glass dome without air?',
    id: 'Petik senar gitar, pukul drum, ketuk garpu tala, atau pukul gong. Lihat dalam gerak lambat bagaimana benda itu bergetar, apa yang terjadi pada udara, dan apa yang sampai ke telinga. Apa yang membuat bunyi lebih keras, dan apa yang membuatnya lebih tinggi? Lalu apa yang terjadi di bawah kubah kaca tanpa udara?',
  },
  topics: ['sound', 'vibration', 'loudness', 'pitch', 'waves'],
  grade: [3, 4, 5],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
