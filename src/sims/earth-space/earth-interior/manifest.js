export default {
  id: 'earth-interior',
  subject: 'earth-space',
  title: { en: "Earth's Interior", id: 'Bagian Dalam Bumi' },
  description: {
    en: 'The Earth with a piece cut out, drawn to scale. Send a probe from the ground down to the centre, 6,371 km deep. Read the layer, the temperature, the pressure and the melting point on the way, and look closely at the thin crust under land, ocean and mountains. What is solid down there, and what is liquid?',
    id: 'Bumi yang dipotong sebagian dan digambar sesuai skala. Turunkan alat ukur dari permukaan sampai ke pusat, sedalam 6.371 km. Baca lapisan, suhu, tekanan, dan titik lelehnya, dan lihat dari dekat kerak yang tipis di bawah daratan, samudra, dan gunung. Apa yang padat di bawah sana, dan apa yang cair?',
  },
  details: () => import('./details.js'),
  topics: ['geology', 'planetary'],
  grade: [6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
