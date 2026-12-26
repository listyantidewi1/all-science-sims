export default {
  id: 'optical-instruments', subject: 'physics',
  title: {"en":"Optical Instruments","id":"Alat Optik"},
  description: {"en":"Trace rays through a magnifier, microscope and telescope and change the focal lengths.","id":"Telusuri sinar pada lup, mikroskop dan teropong bintang sambil mengubah jarak fokus."},
  details: () => import('./details.js'),
  hasLab: true,
  topics: ["light","optics","lenses"],
  grade: [11],
  load: () => import('./sim.js'),
};
