export default {
  id: 'bernoulli',
  subject: 'physics',
  title: { en: "Bernoulli's Principle", id: 'Prinsip Bernoulli' },
  description: {
    en: 'Water flows through a pipe with a narrow part, and three gauges show the pressure. Change the narrow part and the flow, and measure how speed and pressure are linked.',
    id: 'Air mengalir melalui pipa yang memiliki bagian sempit, dan tiga alat ukur menunjukkan tekanannya. Ubah bagian sempit dan alirannya, lalu ukur hubungan kelajuan dan tekanan.',
  },
  details: () => import('./details.js'),
  topics: ['fluid-dynamics'],
  grade: [10, 11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
