export default {
  id: 'image-convolution',
  subject: 'computer-science',
  title: { en: 'Image Convolution & Filters', id: 'Konvolusi Citra & Filter' },
  description: {
    en: 'Slide a 3×3 convolution kernel across a 10×10 grayscale image to blur, sharpen, emboss, or detect horizontal and vertical edges. Inspect all nine multiply-accumulate terms at any pixel and see how photo filters and CNN feature maps work.',
    id: 'Geser kernel konvolusi 3×3 melintasi citra skala abu-abu 10×10 untuk mengaburkan, mempertajam, memberi efek embos, atau mendeteksi tepi horizontal dan vertikal. Amati kesembilan hasil kali-jumlah pada piksel mana saja dan pahami cara kerja filter foto serta peta fitur CNN.',
  },
  details: () => import('./details.js'),
  topics: ['images', 'algorithms', 'ai', 'computer-vision'],
  grade: [8, 9, 10, 11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
