export default {
  id: 'doppler',
  subject: 'physics',
  title: { en: 'Doppler Effect', id: 'Efek Doppler' },
  description: {
    en: 'A source drives past a listener and sends out sound crests on the way. Watch the circles crowd together in front and spread out behind, and time the crests that arrive to find the pitch the listener hears.',
    id: 'Sumber bunyi melaju melewati pendengar sambil mengirim puncak gelombang. Amati lingkaran yang merapat di depan dan merenggang di belakang, lalu gunakan waktu tibanya puncak untuk menemukan frekuensi yang didengar.',
  },
  details: () => import('./details.js'),
  topics: ['waves', 'sound'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
