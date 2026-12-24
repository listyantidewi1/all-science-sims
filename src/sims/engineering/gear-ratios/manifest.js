export default {
  id: 'gear-ratios',
  subject: 'engineering',
  title: { en: 'Gear Train Ratios', id: 'Rasio Roda Gigi' },
  description: {
    en: 'A motor, three gears and a rope lift a load. Choose how many teeth each gear has. Then find out which way each gear turns, how many turns the motor needs, and how heavy a load it can lift.',
    id: 'Sebuah motor, tiga roda gigi, dan seutas tali mengangkat beban. Pilih jumlah gigi setiap roda gigi. Lalu cari tahu ke arah mana setiap roda gigi berputar, berapa putaran yang diperlukan motor, dan seberapa berat beban yang masih bisa diangkatnya.',
  },
  details: () => import('./details.js'),
  topics: ['mechanics', 'machines'],
  grade: [6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
