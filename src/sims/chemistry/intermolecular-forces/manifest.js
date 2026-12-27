export default {
  id: 'intermolecular-forces',
  subject: 'chemistry',
  title: { en: 'Intermolecular Forces and Boiling Points', id: 'Gaya Antarmolekul dan Titik Didih' },
  description: {
    en: 'Heat one mole of a liquid, watch the temperature stop while it boils, and measure the boiling point and the heat that separates the molecules. Compare methane with water, follow HCl, HBr and HI, and tell two liquids with the same formula apart.',
    id: 'Panaskan satu mol zat cair, lihat suhunya berhenti saat mendidih, lalu ukur titik didih dan kalor yang memisahkan molekulnya. Bandingkan metana dengan air, ikuti HCl, HBr, dan HI, dan bedakan dua zat cair dengan rumus yang sama.',
  },
  topics: ['intermolecular-forces', 'hydrogen-bonding', 'boiling-point', 'kinetic-theory'],
  grade: [11],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
