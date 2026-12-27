export default {
  id: 'lever-classes',
  subject: 'physics',
  title: { en: 'Levers: Tools and the Body', id: 'Tuas: Alat dan Tubuh' },
  description: {
    en: 'Lift a load with a crowbar, a wheelbarrow, a fishing rod or your own forearm. Move the effort along the bar, find the smallest one that works, and see which levers save force and which ones cost force.',
    id: 'Angkat beban dengan linggis, gerobak dorong, joran pancing, atau lengan bawahmu sendiri. Pindahkan kuasa di sepanjang batang, cari kuasa terkecil yang cukup, dan lihat tuas mana yang menghemat gaya dan mana yang membutuhkan gaya lebih.',
  },
  topics: ['simple machines', 'levers', 'torque', 'human body'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
