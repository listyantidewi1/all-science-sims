export default {
  id: 'static-electricity',
  subject: 'physics',
  title: { en: 'Static Electricity', id: 'Listrik Statis' },
  description: {
    en: 'Rub a balloon with wool or a glass rod with silk and test what it does. Measure the leaves of an electroscope, find out which of three hanging balls is positive, negative or neutral, and charge a metal sphere without touching it.',
    id: 'Gosok balon dengan wol atau batang kaca dengan sutra dan uji pengaruhnya. Ukur daun elektroskop, temukan mana dari tiga bola gantung yang positif, negatif, atau netral, dan beri muatan pada bola logam tanpa menyentuhnya.',
  },
  topics: ['electrostatics', 'charge', 'forces'],
  grade: [9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
