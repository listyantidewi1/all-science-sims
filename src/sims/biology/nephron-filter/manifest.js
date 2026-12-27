export default {
  id: 'nephron-filter',
  subject: 'biology',
  title: { en: 'The Kidney Filter', id: 'Penyaring Ginjal' },
  description: {
    en: 'Travel with a probe through the kidney, from the blood through the filter to the urine, and measure water, glucose, protein and urea on the way. Compare a hot day with much drinking, find out from which blood sugar on glucose appears in the urine, and find the fault in patient X, who is always thirsty.',
    id: 'Ikuti alat ukur melewati ginjal, dari darah melalui penyaring sampai ke urine, dan ukur air, glukosa, protein, serta urea di sepanjang jalan. Bandingkan hari panas dengan banyak minum, temukan mulai gula darah berapa glukosa muncul dalam urine, dan cari gangguan pada pasien X yang selalu haus.',
  },
  topics: ['excretory system', 'kidney', 'nephron', 'osmoregulation', 'homeostasis', 'diabetes'],
  grade: [8, 9, 10, 11],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
