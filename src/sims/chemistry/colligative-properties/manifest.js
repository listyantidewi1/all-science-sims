export default {
  id: 'colligative-properties',
  subject: 'chemistry',
  title: { en: 'Colligative Properties', id: 'Sifat Koligatif Larutan' },
  description: {
    en: 'Dissolve sugar, antifreeze or salts in a kilogram of water, then cool it until ice forms, boil it, or press against osmosis. Find out what really counts, the mass, the kind or the number of particles, and weigh the molecules of an unknown substance with a thermometer.',
    id: 'Larutkan gula, antibeku, atau garam dalam satu kilogram air, lalu dinginkan sampai terbentuk es, didihkan, atau tekan melawan osmosis. Cari tahu apa yang sebenarnya menentukan, massa, jenis, atau jumlah partikel, dan timbang molekul zat misterius dengan termometer.',
  },
  topics: ['solutions', 'colligative properties', 'phase changes'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
