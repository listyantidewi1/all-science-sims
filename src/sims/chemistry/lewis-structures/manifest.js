export default {
  id: 'lewis-structures',
  subject: 'chemistry',
  title: { en: 'Lewis Structure Builder', id: 'Pembangun Struktur Lewis' },
  description: {
    en: 'Add up the valence electrons, then draw bonds and lone pairs until everything fits. Only then do you see what was measured for the real molecule: its angle and bond length. Find out what lone pairs do to the shape, and which element hides in XF₃.',
    id: 'Jumlahkan elektron valensinya, lalu gambar ikatan dan pasangan bebas sampai semuanya cocok. Baru setelah itu terlihat hasil pengukuran molekul sungguhan: sudut dan panjang ikatannya. Cari tahu pengaruh pasangan bebas pada bentuk molekul, dan unsur apa yang tersembunyi dalam XF₃.',
  },
  topics: ['bonding', 'lewis-structures', 'octet-rule', 'vsepr'],
  grade: [11],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
