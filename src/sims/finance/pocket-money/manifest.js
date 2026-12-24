export default {
  id: 'pocket-money',
  subject: 'finance',
  title: { en: 'Pocket Money Planner', id: 'Uang Saku' },
  description: {
    en: 'Every week Sari gets pocket money in notes and coins. Share it out among three glass jars: one to save, one to spend and one to share. Change a big note into smaller ones, make a list of what she pays for each week, and let the weeks go by. How long does it take until there is enough for a football or a school bag?',
    id: 'Setiap minggu Sari mendapat uang saku berupa uang kertas dan koin. Bagi uang itu ke dalam tiga stoples kaca: satu untuk menabung, satu untuk belanja, dan satu untuk berbagi. Tukar uang besar dengan uang kecil, susun daftar yang ia bayar setiap minggu, lalu biarkan minggu demi minggu berjalan. Berapa lama sampai uangnya cukup untuk bola sepak atau tas sekolah?',
  },
  topics: ['money', 'saving', 'needs and wants', 'budgeting'],
  grade: [3, 4, 5],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
