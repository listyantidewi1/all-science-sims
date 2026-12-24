export default {
  id: 'earth-rotation-revolution',
  subject: 'earth-space',
  title: { en: 'Spinning and Orbiting Earth', id: 'Rotasi dan Revolusi Bumi' },
  description: {
    en: 'The Earth turns on its axis and travels around the Sun at the same time. Choose a date and an hour, look from the side or from above the north, and see where it is light. Run one day or one lap on the stopwatch, and find out what makes summer and winter.',
    id: 'Bumi berputar pada porosnya sambil mengelilingi Matahari. Pilih tanggal dan jam, lihat dari samping atau dari atas utara, lalu amati bagian mana yang terang. Jalankan satu hari atau satu keliling dengan stopwatch, dan cari tahu penyebab musim panas dan musim dingin.',
  },
  topics: ['solar system', 'rotation', 'revolution', 'day and night', 'year', 'seasons', 'leap year'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
