export default {
  id: 'carbon-footprint',
  subject: 'climate',
  title: { en: 'Carbon Footprint Calculator', id: 'Kalkulator Jejak Karbon' },
  description: {
    en: 'Add up the greenhouse gases of one year: rides, electricity and cooking gas at home, food, clothes and a phone. The sum behind every bar is shown, and the gas of the whole year stands as a column on a badminton court, to scale beside a coconut palm. Then try one change at a time and measure how many kilograms it saves in a year.',
    id: 'Jumlahkan gas rumah kaca selama satu tahun: perjalanan, listrik dan gas elpiji di rumah, makanan, baju, dan ponsel. Hitungan di balik setiap batang ditampilkan, dan gas selama setahun berdiri sebagai tiang di atas lapangan bulu tangkis, dengan skala yang sama seperti pohon kelapa di sampingnya. Lalu coba satu perubahan demi satu perubahan dan ukur berapa kilogram yang dihemat dalam setahun.',
  },
  details: () => import('./details.js'),
  topics: ['climate', 'lifestyle'],
  grade: [6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
