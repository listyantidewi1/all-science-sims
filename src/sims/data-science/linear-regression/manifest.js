export default {
  id: 'linear-regression',
  subject: 'data-science',
  title: { en: 'Linear Regression Playground', id: 'Lab Regresi Linear' },
  description: {
    en: 'Enter or drag data points. Adjust slope and intercept, then compare your line with the least-squares line.',
    id: 'Masukkan atau geser titik data. Atur kemiringan dan titik potong, lalu bandingkan garismu dengan garis kuadrat terkecil.',
  },
  details: () => import('./details.js'),
  topics: ['statistics', 'regression'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
