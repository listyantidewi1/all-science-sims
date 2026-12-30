export default {
  id: 'pixels-rgb',
  subject: 'computer-science',
  title: { en: 'Pixels and Colour', id: 'Piksel dan Warna' },
  description: {
    en: 'Mix red, green and blue light until your colour matches an unknown one. Paint a small picture and find the rule for its file size as you change the number of pixels and the bits for each pixel. Then turn a row of 192 bits back into a picture by finding its width.',
    id: 'Campur cahaya merah, hijau dan biru sampai warnamu sama dengan warna yang tidak diketahui. Lukis gambar kecil dan temukan aturan ukuran berkasnya saat kamu mengubah jumlah piksel dan bit setiap piksel. Lalu ubah deretan 192 bit kembali menjadi gambar dengan menemukan lebarnya.',
  },
  topics: ['data representation', 'binary', 'images', 'colour'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
