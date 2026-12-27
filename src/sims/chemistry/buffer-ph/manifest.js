export default {
  id: 'buffer-ph',
  subject: 'chemistry',
  title: { en: 'Buffer pH (Henderson-Hasselbalch)', id: 'pH Penyangga (Henderson-Hasselbalch)' },
  description: {
    en: 'Add the same acid or base to pure water and to a buffer and compare the two pH meters. Find out when the buffer breaks down, what makes it stronger, and how to get the pKa of an unknown acid from one measurement.',
    id: 'Tambahkan asam atau basa yang sama ke air murni dan ke larutan penyangga, lalu bandingkan kedua pH meter. Cari tahu kapan penyangga runtuh, apa yang membuatnya lebih kuat, dan cara memperoleh pKa asam misterius dari satu pengukuran.',
  },
  details: () => import('./details.js'),
  topics: ['acids', 'buffers'],
  grade: [12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
