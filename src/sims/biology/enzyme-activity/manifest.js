export default {
  id: 'enzyme-activity',
  subject: 'biology',
  title: { en: 'Enzyme Activity', id: 'Aktivitas Enzim' },
  description: {
    en: 'Let enzymes from the stomach, the intestine and saliva digest cloudy food in a test tube. Find the best temperature after one minute and after ten, see what ice and boiling do to an enzyme, find out where enzyme X comes from, and discover which of two inhibitors can be beaten.',
    id: 'Biarkan enzim dari lambung, usus, dan air liur mencerna makanan keruh di tabung reaksi. Temukan suhu terbaik setelah satu menit dan setelah sepuluh menit, lihat pengaruh es dan perebusan, cari tahu asal enzim X, dan temukan inhibitor mana yang dapat dikalahkan.',
  },
  details: () => import('./details.js'),
  topics: ['enzymes', 'biochemistry'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
