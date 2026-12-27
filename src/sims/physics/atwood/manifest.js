export default {
  id: 'atwood',
  subject: 'physics',
  title: { en: 'Atwood Machine', id: 'Mesin Atwood' },
  description: {
    en: 'Two masses hang on one string over a pulley. Let them go, time the fall and read the force in the string. Find out what the difference and the total of the masses do to the motion.',
    id: 'Dua massa tergantung pada satu tali yang melewati katrol. Lepaskan, ukur waktu jatuhnya, dan baca gaya pada tali. Cari tahu pengaruh selisih dan jumlah massa terhadap gerak.',
  },
  details: () => import('./details.js'),
  topics: ['mechanics', 'forces'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
