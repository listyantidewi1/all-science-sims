export default {
  id: 'rotational-dynamics', subject: 'physics',
  title: {"en":"Rotational Dynamics & Moment of Inertia","id":"Dinamika Rotasi dan Momen Inersia"},
  description: {"en":"Race a sphere, a cylinder and a ring, then change the spacing of two spinning masses.","id":"Adu cepat bola, silinder dan cincin, lalu ubah jarak dua massa yang berputar."},
  details: () => import('./details.js'),
  hasLab: true,
  topics: ["mechanics","rotation","energy"],
  grade: [11,12],
  load: () => import('./sim.js'),
};
