export default {
  id: 'stoichiometry',
  subject: 'chemistry',
  title: { en: 'Stoichiometry & Limiting Reagent', id: 'Stoikiometri & Pereaksi Pembatas' },
  description: {
    en: 'Burn metals and methane in a closed jar and weigh what is left and what is made. Find out how much oxygen each fuel needs, turn grams into moles, and work out the molar mass of an unknown metal.',
    id: 'Bakar logam dan metana di wadah tertutup, lalu timbang yang tersisa dan yang terbentuk. Cari tahu berapa oksigen yang diperlukan tiap bahan, ubah gram menjadi mol, dan hitung massa molar logam misterius.',
  },
  details: () => import('./details.js'),
  topics: ['stoichiometry'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
