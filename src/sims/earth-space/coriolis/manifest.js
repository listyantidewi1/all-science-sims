export default {
  id: 'coriolis',
  subject: 'earth-space',
  title: { en: 'Coriolis Effect', id: 'Efek Coriolis' },
  description: {
    en: 'Throw a ball from the centre of a rotating disk at a target on the rim. Compare the same throw from the disk and from the room.',
    id: 'Lempar bola dari pusat piringan berputar menuju sasaran di tepi. Bandingkan lemparan yang sama dari piringan dan dari ruangan.',
  },
  details: () => import('./details.js'),
  topics: ['rotating-frames', 'meteorology'],
  grade: [9, 10, 11, 12],
  load: () => import('./sim.js'),
};
