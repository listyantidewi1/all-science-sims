export default {
  id: 'barter-vs-money',
  subject: 'social-science',
  title: { en: 'Barter vs Money (Village Market)', id: 'Barter vs Uang (Pasar Desa)' },
  description: {
    en: 'Visit five village market stalls to trade rice, fish, pottery, cloth, and fruit. Experience the double coincidence of wants in Barter mode, get stuck in a barter deadlock, and see how Money solves every trade in two quick steps.',
    id: 'Kunjungi lima kios pasar desa untuk menukar beras, ikan, gerabah, kain, dan buah. Rasakan susahnya kecocokan ganda pada mode Barter, temukan kondisi barter buntu, lalu lihat bagaimana Uang menyelesaikan transaksi hanya dalam dua langkah.',
  },
  details: () => import('./details.js'),
  topics: ['economics', 'money', 'history', 'trade'],
  grade: [3, 4, 5, 6],
  hasLab: true,
  load: () => import('./sim.js'),
};
