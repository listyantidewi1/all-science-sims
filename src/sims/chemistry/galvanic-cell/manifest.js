export default {
  id: 'galvanic-cell',
  subject: 'chemistry',
  title: { en: 'Galvanic Cell (Battery)', id: 'Sel Galvanik (Baterai)' },
  description: {
    en: 'Put two metals into their solutions and measure the voltage. Rank the metals, predict pairs you have not measured, let a small motor run and weigh the strips, and name an unknown metal.',
    id: 'Celupkan dua logam ke larutannya masing-masing dan ukur tegangannya. Urutkan logamnya, ramalkan pasangan yang belum kamu ukur, jalankan motor kecil lalu timbang lempengnya, dan kenali logam misterius.',
  },
  details: () => import('./details.js'),
  topics: ['electrochemistry', 'redox'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
