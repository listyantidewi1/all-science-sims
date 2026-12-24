export default {
  id: 'factors-multiples',
  subject: 'mathematics',
  title: { en: 'Factors and Multiples', id: 'Faktor dan Kelipatan (FPB & KPK)' },
  description: {
    en: 'Lay glazed tiles on a table and find every rectangle that a number can make. Some numbers make many, some only one. Then take two numbers: which number of rows fits both, and after how many tiles do two trains of tiles end at the same place? That is what the GCF and the LCM are about.',
    id: 'Susun ubin di atas meja dan temukan semua persegi panjang yang bisa dibentuk sebuah bilangan. Ada bilangan yang membentuk banyak persegi panjang, ada yang hanya satu. Lalu ambil dua bilangan: jumlah baris mana yang cocok untuk keduanya, dan setelah berapa ubin dua kereta ubin berakhir di tempat yang sama? Itulah arti FPB dan KPK.',
  },
  topics: ['number', 'factors', 'multiples', 'primes'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
