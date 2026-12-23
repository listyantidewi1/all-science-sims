export default {
  id: 'fm-synthesis',
  subject: 'music',
  title: { en: 'FM Synthesis', id: 'Sintesis FM' },
  description: {
    en: 'Modulate a carrier oscillator\'s frequency with another oscillator (the modulator). Tiny modulation depth changes the tone colour only slightly; large depth produces rich brass-like and bass timbres, or metallic, bell-like ones, depending on the frequency ratio — the secret of the Yamaha DX7. Watch the waveform shift as you sweep the modulator-to-carrier frequency ratio.',
    id: 'Modulasi frekuensi osilator pembawa dengan osilator lain (modulator). Kedalaman modulasi kecil hanya sedikit mengubah warna suara; kedalaman besar menghasilkan timbre kaya seperti alat tiup logam dan bass, atau timbre logam seperti bel, tergantung rasio frekuensinya — rahasia Yamaha DX7. Amati gelombang berubah saat Anda menggeser rasio frekuensi modulator-pembawa.',
  },
  details: () => import('./details.js'),
  topics: ['acoustics', 'synthesis'],
  grade: [11, 12, 13],
  load: () => import('./sim.js'),
};
