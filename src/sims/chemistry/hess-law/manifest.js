export default {
  id: 'hess-law',
  subject: 'chemistry',
  title: { en: "Enthalpy Diagrams and Hess's Law", id: 'Diagram Entalpi dan Hukum Hess' },
  description: {
    en: 'Some heats of reaction cannot be measured directly. Combine steps that can, turn them round or use them several times, watch the energy levels go up and down, and find the missing heat.',
    id: 'Ada kalor reaksi yang tidak bisa diukur langsung. Gabungkan langkah yang bisa diukur, balik atau pakai beberapa kali, amati tingkat energinya naik turun, dan temukan kalor yang dicari.',
  },
  topics: ['thermochemistry', 'enthalpy', 'energy'],
  grade: [11],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
