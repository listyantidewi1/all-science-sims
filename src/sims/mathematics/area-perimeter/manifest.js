export default {
  id: 'area-perimeter',
  subject: 'mathematics',
  title: { en: 'Area and Perimeter', id: 'Luas dan Keliling' },
  description: {
    en: 'Lay out a school garden in squares of one metre, or a mosaic of small tiles in centimetres. Count the squares inside, then walk along the edge and count again. Cut out a corner, make a triangle, and look for shapes that have the same area or the same perimeter.',
    id: 'Atur kebun sekolah dengan persegi berukuran satu meter, atau mozaik ubin kecil dalam sentimeter. Hitung persegi di dalamnya, lalu berjalanlah di tepinya dan hitung lagi. Potong satu sudutnya, buat segitiga, dan carilah bangun yang luasnya sama atau kelilingnya sama.',
  },
  topics: ['geometry', 'measurement', 'area', 'perimeter'],
  grade: [4, 5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
