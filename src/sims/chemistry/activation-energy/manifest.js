export default {
  id: 'activation-energy',
  subject: 'chemistry',
  title: { en: 'Activation Energy & Catalysis', id: 'Energi Aktivasi & Katalisis' },
  description: {
    en: 'Let two flasks race and time how long it takes until half of the colour is gone. Change temperature, energy barrier, heat of reaction and catalyst one at a time, and work out the barrier of an unknown reaction from a straight line.',
    id: 'Balapkan dua labu dan ukur berapa lama sampai separuh warnanya hilang. Ubah suhu, penghalang energi, kalor reaksi, dan katalis satu per satu, lalu hitung penghalang reaksi misterius dari sebuah garis lurus.',
  },
  details: () => import('./details.js'),
  topics: ['kinetics', 'thermodynamics'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
