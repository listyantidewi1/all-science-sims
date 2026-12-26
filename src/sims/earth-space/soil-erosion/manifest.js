export default {
  id: 'soil-erosion',
  subject: 'earth-space',
  title: { en: 'Soil Erosion & Terracing', id: 'Erosi Tanah & Terasering' },
  description: {
    en: 'Run a rainstorm across a hillside to compare bare soil, down-slope furrows, contour planting, terraced slopes (terasering), and dense forest. Track surface runoff, water infiltration, mud turbidity, and topsoil loss.',
    id: 'Jalankan hujan deras di lereng bukit untuk membandingkan tanah gundul, bajak searah lereng, tanam kontur, terasering, dan hutan lebat. Pantau limpasan permukaan, resapan air, kekeruhan lumpur, dan hilangnya lapisan tanah subur.',
  },
  details: () => import('./details.js'),
  topics: ['erosion', 'landforms', 'sustainability', 'water-cycle'],
  grade: [5, 6, 7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
