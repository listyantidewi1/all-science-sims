export default {
  id: 'membrane-transport',
  subject: 'biology',
  title: { en: 'Active and Passive Transport', id: 'Transpor Aktif dan Pasif' },
  description: {
    en: 'Put a cell into solutions of oxygen, glucose and two unknown substances and measure how fast they go in and out. Find the substance that needs ATP, count the ions that the sodium-potassium pump moves with one ATP, and see what happens to a cell when a poison stops its energy.',
    id: 'Masukkan sel ke dalam larutan oksigen, glukosa, dan dua zat yang tidak dikenal, lalu ukur seberapa cepat zat itu masuk dan keluar. Temukan zat yang membutuhkan ATP, hitung ion yang dipindahkan pompa natrium-kalium dengan satu ATP, dan lihat apa yang terjadi pada sel ketika racun menghentikan energinya.',
  },
  topics: ['cell membrane', 'diffusion', 'facilitated diffusion', 'active transport', 'sodium-potassium pump', 'endocytosis'],
  grade: [11],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
