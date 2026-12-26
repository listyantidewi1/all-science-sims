export default {
  id: 'balancing-equations',
  subject: 'chemistry',
  title: { en: 'Balancing Chemical Equations', id: 'Penyetaraan Reaksi Kimia' },
  description: {
    en: 'Adjust stoichiometric coefficients to balance six classic reactions. Watch molecules multiply on each side, see per-element balance beams level out, and verify conservation of mass.',
    id: 'Atur koefisien stoikiometri untuk menyetarakan enam reaksi kimia klasik. Lihat jumlah molekul di setiap sisi, amati neraca tiap unsur menjadi seimbang, dan buktikan hukum kekekalan massa.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['stoichiometry', 'reactions'],
  grade: [7, 8, 9, 10],
  load: () => import('./sim.js'),
};
