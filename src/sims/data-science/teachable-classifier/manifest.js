export default {
  id: 'teachable-classifier',
  subject: 'data-science',
  title: { en: 'Teach the Machine', id: 'Ajari Mesinnya' },
  description: {
    en: 'A small machine gets only two numbers for each fruit: its length and its colour. You give it examples and tell it which is an apple and which is a mango. For a new fruit it looks for the nearest example and gives the same name. Choose the examples, test the machine with ten new fruits and find out when it goes wrong.',
    id: 'Sebuah mesin kecil hanya mendapat dua angka untuk setiap buah: panjang dan warnanya. Kamu memberinya contoh dan menyebutkan mana apel dan mana mangga. Untuk buah baru, mesin mencari contoh terdekat dan memberikan nama yang sama. Pilih contohnya, uji mesinnya dengan sepuluh buah baru, dan cari tahu kapan jawabannya salah.',
  },
  topics: ['machine learning', 'classification', 'nearest neighbour', 'pattern recognition', 'training data', 'bias'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
