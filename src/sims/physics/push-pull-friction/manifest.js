export default {
  id: 'push-pull-friction',
  subject: 'physics',
  title: { en: 'Push the Car: Friction', id: 'Dorong Mobil: Gesekan' },
  description: {
    en: 'Give a toy car a small, medium or big push, or let it go from a ramp. Then read on the measuring strip how many centimetres it goes. Try it on carpet, tiles, sand and wood, hold the wheels with tape, and see what happens on a made-up floor without friction.',
    id: 'Beri mobil mainan dorongan kecil, sedang, atau besar, atau lepaskan mobil dari papan miring. Lalu baca di pita ukur berapa sentimeter mobil bergerak. Coba di karpet, ubin, pasir, dan kayu, tahan rodanya dengan selotip, dan lihat apa yang terjadi di lantai khayalan tanpa gesekan.',
  },
  details: () => import('./details.js'),
  topics: ['forces', 'friction', 'motion'],
  grade: [2, 3, 4, 5],
  hasLab: true,
  load: () => import('./sim.js'),
};
