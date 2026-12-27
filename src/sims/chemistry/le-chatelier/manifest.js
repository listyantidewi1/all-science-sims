export default {
  id: 'le-chatelier',
  subject: 'chemistry',
  title: { en: "Le Chatelier's Principle", id: 'Asas Le Chatelier' },
  description: {
    en: 'Disturb a gas mixture that is in balance: push the piston, warm it, or add something. Record the amounts before and after, watch brown gas darken and fade, and find out what an unknown reaction does.',
    id: 'Ganggu campuran gas yang setimbang: dorong piston, hangatkan, atau tambahkan sesuatu. Catat kadarnya sebelum dan sesudah, amati gas cokelat menggelap dan memudar, dan cari tahu apa yang dilakukan reaksi misterius.',
  },
  details: () => import('./details.js'),
  topics: ['equilibrium', 'kinetics'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
