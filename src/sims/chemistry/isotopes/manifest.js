export default {
  id: 'isotopes',
  subject: 'chemistry',
  title: { en: 'Isotopes & Weighted Atomic Mass', id: 'Isotop & Massa Atom Relatif' },
  description: {
    en: 'Compare two natural isotopes of chlorine, boron, carbon, copper, or bromine. Slide the abundance mix and watch the balance fulcrum and mass spectrum explain why atomic masses on the periodic table are decimals.',
    id: 'Bandingkan dua isotop alami klorin, boron, karbon, tembaga, atau bromin. Geser kelimpahan isotopnya dan amati titik keseimbangan serta spektrum massa untuk memahami mengapa massa atom di tabel periodik berupa bilangan desimal.',
  },
  details: () => import('./details.js'),
  topics: ['atoms', 'isotopes', 'periodic-table'],
  grade: [8, 9, 10, 11],
  hasLab: true,
  load: () => import('./sim.js'),
};
