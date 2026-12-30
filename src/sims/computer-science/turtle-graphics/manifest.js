export default {
  id: 'turtle-graphics',
  subject: 'computer-science',
  title: { en: "Turtle Graphics", id: "Grafik Turtle" },
  description: {
    en: 'Write and run Python turtle programs in the browser, line by line or all at once. Every turn is shown with its angle and added up, with the same positions and error messages as real Python. Find the turn that closes a shape, repair a wrong triangle and copy a mystery star.',
    id: 'Tulis dan jalankan program turtle Python di peramban, baris demi baris atau sekaligus. Setiap belokan ditampilkan dengan sudutnya dan dijumlahkan, dengan posisi dan pesan error yang sama seperti Python asli. Temukan belokan yang menutup sebuah bentuk, perbaiki segitiga yang salah, dan tiru bintang misteri.',
  },
  topics: ['programming', 'python', 'loops', 'functions', 'geometry', 'angles', 'turtle graphics'],
  grade: [8, 9, 10, 11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
