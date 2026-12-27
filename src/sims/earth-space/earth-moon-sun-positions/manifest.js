export default {
  id: 'earth-moon-sun-positions',
  subject: 'earth-space',
  title: { en: 'Earth, Moon and Sun', id: 'Bumi, Bulan, dan Matahari' },
  description: {
    "en": "Move the Moon, turn its orbit and measure how much of its disc is lit. Can two new Moons give different eclipse alignments?",
    "id": "Geser Bulan, putar orbitnya dan ukur bagian cakram yang terang. Bisakah kamu menemukan dua posisi bulan baru dengan kondisi gerhana berbeda?"
  },
  topics: ['moon phases', 'tides', 'eclipses', 'seasons', 'earth-moon-sun system'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
