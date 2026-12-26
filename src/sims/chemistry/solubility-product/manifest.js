export default {
  id: 'solubility-product',
  subject: 'chemistry',
  title: { en: 'Solubility Product (Ksp) & Precipitation', id: 'Hasil Kali Kelarutan (Ksp) & Pengendapan' },
  description: {
    en: 'Mix cation and anion concentrations for five sparingly soluble salts at 25 °C. Compare the ion product Q against Ksp to trigger precipitation and test how adding a common ion suppresses molar solubility.',
    id: 'Campurkan konsentrasi kation dan anion untuk lima garam sukar larut pada 25 °C. Bandingkan hasil kali ion Q terhadap Ksp untuk memicu pengendapan dan uji bagaimana penambahan ion senama menekan kelarutan molar.',
  },
  details: () => import('./details.js'),
  topics: ['equilibrium', 'solubility', 'precipitation'],
  grade: [11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
