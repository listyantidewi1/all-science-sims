export default {
  id: 'hot-spoon-conduction',
  subject: 'physics',
  title: { en: 'Which Spoon Gets Hot?', id: 'Sendok Mana yang Panas?' },
  description: {
    en: 'Five spoons of wood, steel, plastic, aluminium and ceramic stand in the same hot water. A bead sticks to each handle with butter: when the handle gets warm, the butter melts and the bead falls. Time the beads, look at the particles inside a spoon, and find out why some things feel colder than others in the same room.',
    id: 'Lima sendok dari kayu, baja, plastik, aluminium, dan keramik berdiri di air panas yang sama. Di tiap gagang menempel satu manik dengan mentega: kalau gagangnya menghangat, mentega meleleh dan maniknya jatuh. Ukur waktunya, lihat partikel di dalam sendok, dan cari tahu mengapa di ruangan yang sama ada benda yang terasa lebih dingin daripada benda lain.',
  },
  topics: ['heat', 'conduction', 'materials', 'conductors and insulators', 'temperature'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
