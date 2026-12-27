export default {
  id: 'digit-span',
  subject: 'cognitive-science',
  title: { en: 'Digit Span (Working Memory)', id: 'Digit Span (Memori Kerja)' },
  description: {
    en: 'Recall a sequence of digits in the same order or in reverse. Compare your attempts at the same length and speed. This activity cannot measure your ability from a single score.',
    id: 'Ingat deretan angka sesuai urutan atau dari belakang. Bandingkan percobaan kamu dengan panjang dan kecepatan yang sama. Satu skor tidak bisa menentukan kemampuanmu.',
  },
  details: () => import('./details.js'),
  topics: ['memory', 'working-memory'],
  grade: [8, 9, 10, 11, 12],
  load: () => import('./sim.js'),
};
