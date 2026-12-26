export default {
  id: 'kirchhoff-laws', subject: 'physics',
  title: {"en":"Kirchhoff’s Laws & Internal Resistance","id":"Hukum Kirchhoff dan Hambatan Dalam"},
  description: {"en":"Wire a virtual voltmeter across parts of a two-loop circuit and compare three current readings.","id":"Pasang voltmeter virtual pada rangkaian dua loop dan bandingkan tiga pembacaan arus."},
  details: () => import('./details.js'),
  hasLab: true,
  topics: ["electricity","circuits"],
  grade: [10,11,12],
  load: () => import('./sim.js'),
};
