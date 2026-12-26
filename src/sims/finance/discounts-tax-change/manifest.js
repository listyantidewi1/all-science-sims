export default {
  id: 'discounts-tax-change',
  subject: 'finance',
  title: { en: 'Discounts, Tax & Change', id: 'Diskon, Pajak & Kembalian' },
  description: {
    en: 'Ring up everyday school items in Rupiah or Dollars. Apply a percentage discount and sales tax (such as 11% PPN), test whether applying discount before tax changes the final bill, and count exact banknotes and coins for change.',
    id: 'Hitung belanja perlengkapan sekolah dalam Rupiah atau Dolar. Terapkan diskon persen dan pajak pertambahan nilai (seperti PPN 11%), uji apakah urutan diskon dan pajak mengubah total akhir, serta hitung lembar uang dan koin kembalian secara tepat.',
  },
  details: () => import('./details.js'),
  topics: ['money', 'percentages', 'financial-literacy'],
  grade: [4, 5, 6, 7],
  hasLab: true,
  load: () => import('./sim.js'),
};
