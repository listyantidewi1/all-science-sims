export default {
  id: 'clock-time',
  subject: 'mathematics',
  title: { en: 'Tell the Time', id: 'Membaca Jam' },
  description: {
    en: 'A wall clock with two hands, a digital clock and a window. Drag one hand and watch what the other hand, the digital clock, the words and the sky do. Then test yourself: read the clock, or set it to the time that is asked for. With two clocks you can find out how long something takes.',
    id: 'Jam dinding dengan dua jarum, jam digital, dan jendela. Geser satu jarum dan amati apa yang terjadi pada jarum yang lain, jam digital, kata-kata, dan langit. Lalu uji dirimu: baca jamnya, atau atur jam ke waktu yang diminta. Dengan dua jam kamu bisa mencari berapa lama suatu kegiatan berlangsung.',
  },
  topics: ['time', 'measurement', 'duration'],
  grade: [1, 2, 3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
