export default {
  id: 'rlc-resonance',
  subject: 'physics',
  title: { en: 'RLC Circuit Resonance', id: 'Resonansi Rangkaian RLC' },
  description: {
    en: 'A resistor, a coil and a capacitor in one circuit with an AC source. Change the frequency, read the ammeter, and find the one frequency at which the current is largest. This is how a radio picks out a station.',
    id: 'Resistor, kumparan, dan kapasitor dalam satu rangkaian dengan sumber AC. Ubah frekuensinya, baca amperemeter, dan temukan satu frekuensi dengan arus terbesar. Begitulah radio memilih satu stasiun.',
  },
  details: () => import('./details.js'),
  topics: ['ac-circuits', 'resonance'],
  grade: [12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
