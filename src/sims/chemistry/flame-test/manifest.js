export default {
  id: 'flame-test',
  subject: 'chemistry',
  title: { en: 'Flame Test & Metal Ions', id: 'Uji Nyala Api & Ion Logam' },
  description: {
    en: 'Dip a clean nichrome wire into metal chloride salts (Li⁺, Na⁺, K⁺, Ca²⁺, Sr²⁺, Ba²⁺, Cu²⁺) and hold it in a roaring Bunsen flame. View dominant emission lines, filter out Na⁺ glare with cobalt-blue glass, and identify three mystery salts.',
    id: 'Celupkan kawat nikrom bersih ke larutan garam logam klorida (Li⁺, Na⁺, K⁺, Ca²⁺, Sr²⁺, Ba²⁺, Cu²⁺) lalu panaskan pada nyala api Bunsen. Amati garis emisi dominan, saring cahaya kuning Na⁺ dengan kaca biru kobalt, dan identifikasi tiga garam misteri.',
  },
  details: () => import('./details.js'),
  topics: ['spectroscopy', 'ions', 'alkali-metals', 'lab-tests'],
  grade: [8, 9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
