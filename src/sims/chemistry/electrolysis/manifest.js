export default {
  id: 'electrolysis',
  subject: 'chemistry',
  title: { en: 'Electrolysis of Water', id: 'Elektrolisis Air' },
  description: {
    en: 'Pass a current through water, read how much gas collects at each pole and test it with a burning stick. Then coat a plate with copper or silver, count electrons for each atom, and name an unknown metal from what the plate gains.',
    id: 'Alirkan arus melalui air, baca berapa gas yang terkumpul di tiap kutub, dan uji dengan lidi menyala. Lalu lapisi pelat dengan tembaga atau perak, hitung elektron untuk tiap atom, dan kenali logam misterius dari pertambahan massa pelat.',
  },
  details: () => import('./details.js'),
  topics: ['electrochemistry'],
  grade: [10, 11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
