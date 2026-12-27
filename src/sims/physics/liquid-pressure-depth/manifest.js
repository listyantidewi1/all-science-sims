export default {
  id: 'liquid-pressure-depth',
  subject: 'physics',
  title: { en: 'Pressure and Depth', id: 'Tekanan Hidrostatis' },
  description: {
    en: "Compare three jets from a bottle. Does the fastest jet land farthest? Move a probe and a diver to see how depth and liquid type affect two pressure readings.",
    id: "Bandingkan tiga pancaran dari botol. Apakah pancaran tercepat jatuh paling jauh? Geser sensor dan penyelam untuk menyelidiki pengaruh kedalaman dan jenis zat cair pada dua nilai tekanan.",
  },
  topics: ['pressure', 'fluids', 'density', 'depth'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
