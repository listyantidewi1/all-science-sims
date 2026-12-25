export default {
  id: 'ph-indicator',
  subject: 'chemistry',
  title: { en: 'pH Indicator Lab', id: 'Lab Indikator pH' },
  description: {
    en: 'Test five lab indicators and natural red cabbage juice across solutions from pH 0 to 14, including everyday liquids from lemon juice to bleach. Compare their colour changes alongside [H⁺] and [OH⁻] ion concentrations.',
    id: 'Uji lima indikator laboratorium dan ekstrak alami kubis ungu pada larutan dari pH 0 sampai 14, termasuk cairan sehari-hari dari air lemon sampai pemutih. Bandingkan perubahan warnanya bersama konsentrasi ion [H⁺] dan [OH⁻].',
  },
  details: () => import('./details.js'),
  topics: ['acids', 'bases', 'indicators', 'pH'],
  grade: [7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
