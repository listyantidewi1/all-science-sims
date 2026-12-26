export default {
  id: 'plant-transpiration',
  subject: 'biology',
  title: { en: 'Plant Transpiration & Stomata', id: 'Transpirasi Tumbuhan & Stomata' },
  description: {
    en: 'Measure water uptake on a virtual bubble potometer while watching guard cells open and close a stomatal pore in response to light, humidity, wind, temperature, and soil water.',
    id: 'Ukur penyerapan air pada potometer gelembung virtual sambil mengamati sel penjaga membuka dan menutup stomata sebagai respons terhadap cahaya, kelembapan, angin, suhu, dan air tanah.',
  },
  details: () => import('./details.js'),
  topics: ['plants', 'transpiration', 'stomata', 'homeostasis'],
  grade: [8, 9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
