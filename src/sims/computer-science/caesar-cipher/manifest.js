export default {
  id: 'caesar-cipher',
  subject: 'computer-science',
  title: { en: 'Caesar Cipher', id: 'Sandi Caesar' },
  description: {
    en: 'Turn a cipher wheel to lock a message with a secret key, and unlock it again. Then be the spy: crack secret texts without the key, with the wheel, a list or a bar chart of the letters.',
    id: 'Putar roda sandi untuk mengunci pesan dengan kunci rahasia, lalu buka kembali. Setelah itu jadilah mata-mata: pecahkan teks rahasia tanpa kunci, dengan roda, daftar, atau diagram batang huruf.',
  },
  details: () => import('./details.js'),
  topics: ['cryptography', 'security'],
  hasLab: true,
  grade: [5, 6, 7, 8, 9],
  load: () => import('./sim.js'),
};
