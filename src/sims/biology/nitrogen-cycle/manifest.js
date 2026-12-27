export default {
  id: 'nitrogen-cycle',
  subject: 'biology',
  title: { en: 'Nitrogen Cycle', id: 'Siklus Nitrogen' },
  description: {
    en: 'Manage one hectare for twenty years and see where its nitrogen goes: into the harvest, into the river or back to the air. Compare fertiliser with beans, put the soil under water, find out how much fertiliser field X gets, and follow 100 marked atoms from dead leaves to an animal.',
    id: 'Kelola satu hektare selama dua puluh tahun dan lihat ke mana nitrogennya pergi: ke panen, ke sungai, atau kembali ke udara. Bandingkan pupuk dengan kacang-kacangan, genangi tanahnya, temukan berapa pupuk yang diterima lahan X, dan ikuti 100 atom bertanda dari daun mati sampai ke hewan.',
  },
  topics: ['nitrogen cycle', 'biogeochemical cycle', 'ecosystem', 'eutrophication', 'fertiliser', 'nitrogen fixation'],
  grade: [10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
