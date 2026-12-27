export default {
  id: 'pressure-solids',
  subject: 'physics',
  title: { en: 'Pressure: Pins and Snowshoes', id: 'Tekanan Zat Padat' },
  description: {
    en: 'Press a weight into soft ground through a pin, a heel, a shoe or a snowshoe and read how deep it sinks. Change the force and the area, and find the one number that decides the depth.',
    id: 'Tekan beban ke tanah lunak melalui jarum, hak sepatu, sepatu, atau sepatu salju, lalu baca seberapa dalam tenggelamnya. Ubah gaya dan luasnya, lalu temukan satu bilangan yang menentukan kedalamannya.',
  },
  topics: ['pressure', 'force', 'area'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
