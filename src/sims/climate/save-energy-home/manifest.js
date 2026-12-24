export default {
  id: 'save-energy-home',
  subject: 'climate',
  title: { en: 'Energy Saver House', id: 'Rumah Hemat Energi' },
  description: {
    en: 'Look into a house that is cut open and follow its electricity for one day. Choose a thing, set how many hours it is used, and watch two meters: the power at this moment in watts, and the energy since the morning in kilowatt-hours. The bill is worked out in rupiah with the price of PLN. Then try LED bulbs, pull the plug of the television, put solar panels on the roof, and make a plan for a smaller bill.',
    id: 'Lihat ke dalam rumah yang dibelah dan ikuti pemakaian listriknya selama satu hari. Pilih sebuah benda, atur berapa jam benda itu dipakai, dan perhatikan dua meteran: daya pada saat ini dalam watt, dan energi sejak pagi dalam kilowatt-jam. Tagihannya dihitung dalam rupiah dengan harga PLN. Lalu coba lampu LED, cabut steker televisi, pasang panel surya di atap, dan buat rencana supaya tagihannya lebih kecil.',
  },
  topics: ['energy saving', 'electricity', 'solar energy', 'renewable energy'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
