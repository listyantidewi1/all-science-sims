export default {
  id: 'number-line',
  subject: 'mathematics',
  title: { en: 'Number Line Jumps', id: 'Lompat Garis Bilangan' },
  description: {
    en: 'Put a frog on a wooden number line and let it jump to the right or to the left, 1 or 10 marks at a time. Guess where it will land, or bring it to a flag with as few jumps as you can. Choose a line from 0 to 10, from 0 to 20 or from 0 to 100.',
    id: 'Taruh katak di garis bilangan kayu, lalu buat katak melompat ke kanan atau ke kiri, 1 atau 10 garis setiap kali. Tebak di mana katak akan mendarat, atau bawa katak ke bendera dengan lompatan sesedikit mungkin. Pilih garis dari 0 sampai 10, 0 sampai 20, atau 0 sampai 100.',
  },
  topics: ['arithmetic', 'number sense', 'place value'],
  grade: [1, 2, 3],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
