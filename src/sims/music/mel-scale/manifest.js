export default {
  id: 'mel-scale',
  subject: 'music',
  title: { en: 'Pitch Perception (Mel Scale)', id: 'Persepsi Nada (Skala Mel)' },
  description: {
    en: 'Does doubling a frequency always sound like an equally big step? On the mel scale, built from listening tests, going from 100 to 200 Hz and going from 5000 to 10000 Hz are steps of very different size. Human pitch perception is logarithmic at the high end — the mel scale captures this. Drag the slider linearly in mels and hear how the perceived "step size" stays constant even as the actual Hz grows nonlinearly.',
    id: 'Apakah menggandakan frekuensi selalu terdengar sebagai langkah yang sama besar? Pada skala mel, yang disusun dari uji pendengaran, langkah dari 100 ke 200 Hz dan langkah dari 5000 ke 10000 Hz sangat berbeda besarnya. Persepsi nada manusia bersifat logaritmik di nada tinggi — skala mel menangkap hal ini. Geser slider linear dalam mel dan dengar bagaimana "ukuran langkah" yang dirasakan tetap konstan meski Hz tumbuh tak-linear.',
  },
  details: () => import('./details.js'),
  topics: ['acoustics', 'psychoacoustics'],
  grade: [11, 12, 13],
  load: () => import('./sim.js'),
};
