export default {
  id: 'energy-skate-park',
  subject: 'physics',
  title: { en: 'Energy Roller Coaster', id: 'Roller Coaster Energi' },
  description: {
    en: 'A skater rolls down a ramp without pushing. Choose the start height, put a speed gate anywhere on the way down, and find out what decides the speed. Mass? The shape of the ramp? Gravity? Then switch on friction and follow the energy that seems to disappear.',
    id: 'Seorang pemain papan luncur menuruni lintasan tanpa mendorong. Pilih ketinggian awal, pasang gerbang kelajuan di mana saja pada jalur turun, dan temukan apa yang menentukan kelajuannya. Massa? Bentuk lintasan? Gravitasi? Lalu nyalakan gesekan dan ikuti energi yang seolah-olah hilang.',
  },
  topics: ['energy', 'work', 'conservation of energy', 'friction'],
  grade: [8, 9, 10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
