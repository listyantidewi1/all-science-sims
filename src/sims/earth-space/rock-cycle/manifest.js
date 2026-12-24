export default {
  id: 'rock-cycle',
  subject: 'earth-space',
  title: { en: 'Rock Cycle', id: 'Siklus Batuan' },
  description: {
    en: 'Take a piece of rock and move it through the Earth’s crust: down where it is hot, up to the rain, or into the sea. Let millions of years pass and watch what it becomes.',
    id: 'Ambil sepotong batu dan pindahkan di dalam kerak Bumi: ke bawah yang panas, ke atas yang kena hujan, atau ke laut. Biarkan jutaan tahun berlalu dan amati batunya menjadi apa.',
  },
  details: () => import('./details.js'),
  topics: ['geology'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
