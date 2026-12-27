export default {
  id: 'density',
  subject: 'chemistry',
  title: { en: 'Density Lab', id: 'Lab Massa Jenis' },
  description: {
    en: 'Weigh blocks of wood, metal and ice, lower them into water and read how far the water rises. Work out how heavy one cubic centimetre is, name two unknown materials, and predict where each block stops in oil, water and honey. Then add salt to water until an egg floats.',
    id: 'Timbang balok kayu, logam, dan es, masukkan ke air, lalu baca seberapa tinggi airnya naik. Hitung massa satu sentimeter kubiknya, kenali dua bahan misterius, dan ramalkan di mana setiap balok berhenti di minyak, air, dan madu. Lalu tambahkan garam ke air sampai telur terapung.',
  },
  topics: ['density', 'matter', 'measurement'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
