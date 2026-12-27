export default {
  id: 'diffraction',
  subject: 'physics',
  title: { en: 'Diffraction & Interference', id: 'Difraksi & Interferensi' },
  description: {
    en: 'Send light through one or more narrow slits and search the screen with a light meter for the dark and bright places. Find out what the slit width does, and what the distance between slits does.',
    id: 'Lewatkan cahaya melalui satu atau beberapa celah sempit, lalu cari tempat gelap dan terang di layar dengan pengukur cahaya. Cari tahu apa pengaruh lebar celah dan jarak antarcelah.',
  },
  details: () => import('./details.js'),
  topics: ['waves', 'optics'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
