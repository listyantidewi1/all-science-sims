export default {
  id: 'collisions-2d', subject: 'physics',
  title: {"en":"Collisions in Two Dimensions","id":"Tumbukan Dua Dimensi"},
  description: {"en":"Aim a disk off-centre and track both velocity components before and after contact.","id":"Arahkan cakram ke sisi cakram lain dan amati dua komponen kecepatan sebelum dan sesudah kontak."},
  details: () => import('./details.js'),
  hasLab: true,
  topics: ["mechanics","momentum","collisions"],
  grade: [10,11,12],
  load: () => import('./sim.js'),
};
