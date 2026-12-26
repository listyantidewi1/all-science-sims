export default {
  id: 'thermodynamic-processes', subject: 'physics',
  title: {"en":"Thermodynamic Processes on a P–V Diagram","id":"Proses Termodinamika pada Diagram P–V"},
  description: {"en":"Move a piston along four ideal gas paths and compare heat, work and internal energy.","id":"Gerakkan piston pada empat lintasan gas ideal dan bandingkan kalor, usaha serta energi dalam."},
  details: () => import('./details.js'),
  hasLab: true,
  topics: ["heat","energy","thermodynamics"],
  grade: [11],
  load: () => import('./sim.js'),
};
