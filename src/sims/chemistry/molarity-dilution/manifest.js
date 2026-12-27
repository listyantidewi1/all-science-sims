export default {
  id: 'molarity-dilution',
  subject: 'chemistry',
  title: { en: 'Molarity and Dilution', id: 'Molaritas dan Pengenceran' },
  description: {
    en: 'Weigh a solute, fill a flask to the mark and measure how strong the solution is. Dilute it with a pipette and a second flask, and use dilution to find the strength of an unlabelled bottle that is too strong for the meter.',
    id: 'Timbang zat terlarut, isi labu sampai tanda, dan ukur seberapa pekat larutannya. Encerkan dengan pipet dan labu kedua, lalu pakai pengenceran untuk menemukan kepekatan botol tanpa label yang terlalu pekat bagi alat ukur.',
  },
  topics: ['solutions', 'stoichiometry', 'concentration'],
  grade: [10, 11],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
