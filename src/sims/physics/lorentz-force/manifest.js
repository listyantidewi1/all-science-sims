export default {
  id: 'lorentz-force',
  subject: 'physics',
  title: { en: 'Charge in a Magnetic Field', id: 'Gaya Lorentz' },
  description: {
    en: 'Shoot protons, alpha particles, electrons or ions into a magnetic field and see where they land. Measure the distance and the time, find out how heavy an unknown ion is, and separate two kinds of neon. With an extra electric field you can measure an unknown speed.',
    id: 'Tembakkan proton, partikel alfa, elektron, atau ion ke medan magnet dan lihat di mana mereka mendarat. Ukur jarak dan waktunya, temukan seberapa berat ion yang tidak dikenal, dan pisahkan dua jenis neon. Dengan tambahan medan listrik kamu bisa mengukur kelajuan yang tidak diketahui.',
  },
  topics: ['magnetic field', 'Lorentz force', 'circular motion', 'mass spectrometer'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
