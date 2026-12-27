export default {
  id: 'newtons-cradle',
  subject: 'physics',
  title: { en: "Newton's Cradle", id: 'Ayunan Newton' },
  description: {
    en: 'Lift one or more steel balls at the end of a row and let go. Measure how many balls leave on the other side, how fast they move, and what happens to momentum and energy.',
    id: 'Angkat satu atau beberapa bola baja di ujung deretan lalu lepaskan. Ukur berapa bola yang keluar di sisi lain, seberapa cepat geraknya, serta apa yang terjadi pada momentum dan energi.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['momentum', 'collisions'],
  grade: [7, 8, 9, 10],
  load: () => import('./sim.js'),
};
