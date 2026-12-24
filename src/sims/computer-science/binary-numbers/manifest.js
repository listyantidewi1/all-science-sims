export default {
  id: 'binary-numbers',
  subject: 'computer-science',
  title: { en: 'Binary Numbers', id: 'Bilangan Biner' },
  description: {
    en: 'A wooden board with lamps and switches. Every lamp is worth a number, and the lamps that are on are added up. Switch lamps on and off, let the board count, make a number in a puzzle, and find out how many numbers a few lamps can show. This is how a computer writes numbers with only 0 and 1.',
    id: 'Papan kayu dengan lampu dan sakelar. Setiap lampu punya nilai, dan nilai lampu yang menyala dijumlahkan. Nyalakan dan matikan lampu, biarkan papan menghitung, buat bilangan dalam teka-teki, dan cari tahu berapa banyak bilangan yang dapat ditunjukkan beberapa lampu. Begitulah cara komputer menulis bilangan hanya dengan 0 dan 1.',
  },
  details: () => import('./details.js'),
  topics: ['number-systems'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
