export default {
  id: 'greenhouse',
  subject: 'earth-space',
  title: { en: 'Greenhouse Effect', id: 'Efek Rumah Kaca' },
  description: {
    en: 'Give a planet sunlight, clouds and CO₂ and follow its temperature for twenty years. Compare the energy that is absorbed with the infrared that leaves, find out what each doubling of CO₂ does, and work out how much of it is in an unknown atmosphere.',
    id: 'Beri sebuah planet sinar Matahari, awan, dan CO₂ lalu ikuti suhunya selama dua puluh tahun. Bandingkan energi yang diserap dengan inframerah yang keluar, cari tahu pengaruh setiap penggandaan CO₂, dan tentukan berapa banyak CO₂ dalam atmosfer yang tidak diketahui.',
  },
  details: () => import('./details.js'),
  topics: ['climate', 'radiation'],
  grade: [7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
