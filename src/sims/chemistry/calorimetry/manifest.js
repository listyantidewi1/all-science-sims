export default {
  id: 'calorimetry',
  subject: 'chemistry',
  title: { en: 'Calorimetry', id: 'Kalorimetri' },
  description: {
    en: 'Put hot water, oil or a hot metal block into cool water and read the thermometer until nothing changes any more. Work out how much heat each gram gives off, name an unknown metal, and find out how the cup can spoil your result.',
    id: 'Masukkan air panas, minyak, atau balok logam panas ke air dingin dan baca termometer sampai tidak ada lagi yang berubah. Hitung berapa kalor yang dilepas tiap gram, kenali logam misterius, dan cari tahu bagaimana wadahnya bisa mengacaukan hasilmu.',
  },
  details: () => import('./details.js'),
  topics: ['thermodynamics'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
