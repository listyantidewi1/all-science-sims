export default {
  id: 'circular-motion',
  subject: 'physics',
  title: { en: 'Uniform Circular Motion', id: 'Gerak Melingkar Beraturan' },
  description: {
    en: 'Whirl a mass on a string and observe its perpendicular velocity and inward centripetal force vectors. Cut the string at any moment to see it fly straight along the tangent — not outward.',
    id: 'Putar sebuah benda yang terikat tali dan amati vektor kecepatan singgung serta gaya sentripetal ke pusat. Putus tali kapan saja untuk melihat benda meluncur lurus searah garis singgung — bukan terlempar ke luar.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['mechanics', 'forces', 'circular-motion'],
  grade: [10, 11, 12],
  load: () => import('./sim.js'),
};
