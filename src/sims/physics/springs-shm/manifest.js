export default {
  id: 'springs-shm',
  subject: 'physics',
  title: { en: 'Springs & Simple Harmonic Motion', id: 'Pegas & Gerak Harmonik Sederhana' },
  description: {
    en: 'Pull a mass down on a spring, let it go and time its swings. Change the mass, the stiffness, the pull and the damping, and find out which of them set the time of one swing.',
    id: 'Tarik beban pada pegas ke bawah, lepaskan, lalu ukur waktu getarannya. Ubah massa, kekakuan, tarikan, dan redaman, lalu cari tahu mana yang menentukan waktu satu getaran.',
  },
  details: () => import('./details.js'),
  topics: ['oscillation', 'spring'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
