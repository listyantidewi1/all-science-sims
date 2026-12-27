export default {
  id: 'measurement-units',
  subject: 'physics',
  title: { en: 'Measure It!', id: 'Ukur!' },
  description: {
    en: 'Read a ruler, a vernier caliper and a dial balance yourself. Type your reading, and the sim tells you whether it is right and how uncertain it is. Find out which instrument gives the most digits, and what happens to them when you change the unit.',
    id: 'Baca sendiri mistar, jangka sorong, dan neraca jarum. Ketik bacaanmu, dan simulasi memberi tahu apakah bacaan itu benar dan seberapa besar ketidakpastiannya. Temukan alat mana yang memberi digit paling banyak, dan apa yang terjadi pada digit itu saat satuannya diubah.',
  },
  topics: ['measurement', 'units', 'uncertainty'],
  grade: [7],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
