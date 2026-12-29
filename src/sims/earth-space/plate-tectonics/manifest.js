export default {
  id: 'plate-tectonics',
  subject: 'earth-space',
  title: { en: 'Plate Tectonics', id: 'Tektonik Lempeng' },
  description: {
    en: 'Compare a sinking plate and a spreading ridge in cross-section. Switch to a map to see a river shift along a transform fault.',
    id: 'Bandingkan penampang lempeng yang menunjam dan punggung laut tempat lempeng saling menjauh. Beralihlah ke peta untuk melihat sungai bergeser di sepanjang sesar transform.',
  },
  details: () => import('./details.js'),
  topics: ['tectonics', 'earth'],
  grade: [7, 8, 9, 10],
  load: () => import('./sim.js'),
};
