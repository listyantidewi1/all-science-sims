export default {
  id: 'scales-modes',
  subject: 'music',
  title: { en: 'Scales & Modes', id: 'Tangga Nada & Mode' },
  description: {
    en: 'A piano keyboard on which you can place scales: major, minor, the modes, pentatonic, blues or your own. See and hear every step from note to note, read the frequency of each note, and play the same tune in another scale. Then lay the measured tones of slendro and pelog from Javanese gamelan instruments beside the piano keys.',
    id: 'Papan tuts piano untuk menempatkan tangga nada: mayor, minor, mode, pentatonik, blues, atau buatanmu sendiri. Lihat dan dengarkan setiap langkah dari nada ke nada, baca frekuensi setiap nada, dan mainkan lagu yang sama dengan tangga nada lain. Lalu bandingkan nada slendro dan pelog hasil pengukuran dari gamelan Jawa dengan tuts piano.',
  },
  details: () => import('./details.js'),
  topics: ['harmony', 'theory'],
  grade: [6, 7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
