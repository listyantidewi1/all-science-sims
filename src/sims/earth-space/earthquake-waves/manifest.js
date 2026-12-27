export default {
  id: 'earthquake-waves',
  subject: 'earth-space',
  title: { en: 'Earthquake Waves', id: 'Gelombang Gempa' },
  description: {
    en: 'Place an earthquake and see when its P and S waves reach three stations. Mark both arrivals on the seismograms, find out how many kilometres each second stands for, and then locate three mystery quakes, one of them deep below the ground.',
    id: 'Letakkan sebuah gempa dan lihat kapan gelombang P dan S-nya mencapai tiga stasiun. Tandai kedua kedatangan pada seismogram, cari tahu berapa kilometer untuk setiap sekon, lalu temukan letak tiga gempa misteri, salah satunya jauh di bawah tanah.',
  },
  topics: ['earthquakes', 'seismic-waves', 'geology'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
