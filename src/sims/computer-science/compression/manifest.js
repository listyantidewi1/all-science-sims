export default {
  id: 'compression',
  subject: 'computer-science',
  title: { en: 'RLE & Huffman Compression', id: 'Kompresi RLE & Huffman' },
  description: {
    en: 'Type any short message or pick a preset to build a live Huffman binary prefix tree and compare 8-bit ASCII, Run-Length Encoding (RLE), Huffman payload bits, and the Shannon entropy limit.',
    id: 'Ketik pesan singkat apa saja atau pilih preset untuk membangun pohon biner prefiks Huffman secara langsung dan membandingkan ASCII 8-bit, Run-Length Encoding (RLE), bit Huffman, serta batas entropi Shannon.',
  },
  details: () => import('./details.js'),
  topics: ['algorithms', 'compression', 'trees', 'information-theory'],
  grade: [8, 9, 10, 11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
