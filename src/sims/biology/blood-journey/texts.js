/** Blood Journey — the words of the picture. The way of the blood is told only after the student has chosen it. */
export const NEXT = { right: 'lungs', lungs: 'left', left: 'body', body: 'right' };

export const STATION = {
  right: { name: { en: 'Right half of the heart', id: 'Jantung bagian kanan' }, here: { en: 'The drop is in the right half of the heart. It is dark red: it has less oxygen.', id: 'Tetesnya ada di jantung bagian kanan. Warnanya merah gelap: oksigennya lebih sedikit.' } },
  lungs: { name: { en: 'Lungs', id: 'Paru-paru' }, here: { en: 'The drop is in the lungs. It has taken in oxygen from the air and is bright red now.', id: 'Tetesnya ada di paru-paru. Ia mengambil oksigen dari udara dan sekarang berwarna merah terang.' } },
  left: { name: { en: 'Left half of the heart', id: 'Jantung bagian kiri' }, here: { en: 'The drop is in the heart again, now in the left half. It is bright red.', id: 'Tetesnya kembali berada di jantung, sekarang di bagian kiri. Warnanya merah terang.' } },
  body: { name: { en: 'Muscles and organs', id: 'Otot dan organ' }, here: { en: 'The drop is in a muscle. It has given oxygen to the muscle and is dark red now.', id: 'Tetesnya ada di otot. Ia sudah memberikan oksigen kepada otot dan sekarang berwarna merah gelap.' } },
};

/** What is said when a wrong place is chosen: WRONG[here][chosen]. */
const same = { en: 'The drop is already there. It has to move on.', id: 'Tetesnya sudah ada di sana. Ia harus terus mengalir.' };
export const WRONG = {
  right: {
    right: same,
    left: { en: 'There is a wall between the two halves of the heart. The drop cannot go straight through it. Look for the vessel that leaves the right ventricle.', id: 'Di antara kedua bagian jantung ada dinding. Tetesnya tidak bisa langsung menembusnya. Cari pembuluh yang keluar dari bilik kanan.' },
    body: { en: 'The drop has already given away a part of its oxygen. The muscles need blood with much oxygen. What does the drop need first?', id: 'Tetes ini sudah memberikan sebagian oksigennya. Otot memerlukan darah yang banyak oksigennya. Apa yang diperlukan tetes ini lebih dulu?' },
  },
  lungs: {
    lungs: same,
    body: { en: 'No vessel leads straight from the lungs to the muscles. After the narrow vessels of the lungs the blood needs a new push. What gives it that push?', id: 'Tidak ada pembuluh yang langsung dari paru-paru ke otot. Setelah melewati pembuluh paru-paru yang sempit, darah perlu didorong lagi. Apa yang mendorongnya?' },
    right: { en: 'Follow the bright red vessel that leaves the lung. At which half of the heart does it end?', id: 'Ikuti pembuluh merah terang yang keluar dari paru-paru. Di jantung bagian mana ujungnya?' },
  },
  left: {
    left: same,
    lungs: { en: 'The drop has just come from the lungs and is full of oxygen. Look for the thick vessel that leaves the left ventricle and follow it.', id: 'Tetes ini baru datang dari paru-paru dan penuh oksigen. Cari pembuluh tebal yang keluar dari bilik kiri, lalu ikuti.' },
    right: { en: 'The wall between the two halves has no opening. Look for the thick vessel that leaves the left ventricle and follow it.', id: 'Dinding di antara kedua bagian jantung tidak berlubang. Cari pembuluh tebal yang keluar dari bilik kiri, lalu ikuti.' },
  },
  body: {
    body: same,
    lungs: { en: 'No vessel leads straight from the muscles to the lungs. Follow the wide, dark red vessel upwards. Where does it end?', id: 'Tidak ada pembuluh yang langsung dari otot ke paru-paru. Ikuti pembuluh lebar berwarna merah gelap ke atas. Di mana ujungnya?' },
    left: { en: 'Follow the wide, dark red vessel upwards. On which side of the picture does it reach the heart? Remember that the boy looks at you.', id: 'Ikuti pembuluh lebar berwarna merah gelap ke atas. Di sisi gambar yang mana pembuluh itu sampai di jantung? Ingat, anak itu menghadap kepadamu.' },
  },
};

export const ON_THE_WAY = {
  heartR: { en: 'Through the right atrium into the right ventricle. The door between them (a valve) lets the blood go only one way.', id: 'Melalui serambi kanan ke bilik kanan. Pintu di antaranya (katup) hanya membiarkan darah mengalir ke satu arah.' },
  toLungs: { en: 'The right ventricle squeezes and pushes the drop into the lung artery.', id: 'Bilik kanan menguncup dan mendorong tetes ini ke arteri paru-paru.' },
  lungs: { en: 'In the thinnest vessels of the lungs: oxygen goes from the air into the blood, carbon dioxide goes from the blood into the air.', id: 'Di pembuluh tertipis di paru-paru: oksigen masuk dari udara ke darah, karbon dioksida keluar dari darah ke udara.' },
  fromLungs: { en: 'Through a lung vein back to the heart.', id: 'Melalui vena paru-paru kembali ke jantung.' },
  heartL: { en: 'Through the left atrium into the left ventricle. This room has the thickest wall.', id: 'Melalui serambi kiri ke bilik kiri. Ruang ini mempunyai dinding paling tebal.' },
  aorta: { en: 'The left ventricle squeezes and pushes the drop into the aorta, the biggest artery.', id: 'Bilik kiri menguncup dan mendorong tetes ini ke aorta, arteri terbesar.' },
  body: { en: 'In the thinnest vessels of a muscle: the drop gives away oxygen and food and takes carbon dioxide with it.', id: 'Di pembuluh tertipis di dalam otot: tetes ini memberikan oksigen dan sari makanan, lalu membawa karbon dioksida.' },
  veins: { en: 'Slowly through wide veins back to the heart. This is the longest part of the round.', id: 'Perlahan-lahan melalui vena yang lebar kembali ke jantung. Ini bagian terlama dari satu putaran.' },
};

export const ABOUT = {
  right: { name: STATION.right.name, text: { en: 'It is on the left of the picture, because the boy looks at you. The atrium above collects blood, the ventricle below pumps it out. A wall without openings separates it from the other half.', id: 'Letaknya di sebelah kiri gambar karena anak itu menghadap kepadamu. Serambi di atas menampung darah, bilik di bawah memompanya keluar. Dinding tanpa lubang memisahkannya dari bagian yang lain.' } },
  left: { name: STATION.left.name, text: { en: 'It is on the right of the picture, because the boy looks at you. Its ventricle has a much thicker wall than the one in the other half. Why might it need this?', id: 'Letaknya di sebelah kanan gambar karena anak itu menghadap kepadamu. Dinding biliknya jauh lebih tebal daripada dinding bilik di bagian yang lain. Mengapa kira-kira perlu setebal itu?' } },
  lungs: { name: STATION.lungs.name, text: { en: 'The air you breathe in reaches millions of tiny air sacs. Around them lies a net of vessels thinner than a hair. In the picture there are only a few of them.', id: 'Udara yang kamu hirup sampai ke jutaan kantong udara yang sangat kecil. Di sekelilingnya ada jaring pembuluh yang lebih tipis daripada rambut. Di gambar hanya ada beberapa.' } },
  body: { name: STATION.body.name, text: { en: 'The muscle in the picture stands for all parts of the body that need oxygen: muscles, brain, stomach, skin and many more.', id: 'Otot di gambar mewakili semua bagian tubuh yang memerlukan oksigen: otot, otak, lambung, kulit, dan banyak lagi.' } },
  ra: { name: { en: 'Right atrium', id: 'Serambi kanan' }, text: { en: 'It collects the dark red blood that comes back from the body and passes it down into the right ventricle.', id: 'Ruang ini menampung darah merah gelap yang kembali dari tubuh, lalu meneruskannya ke bilik kanan.' } },
  rv: { name: { en: 'Right ventricle', id: 'Bilik kanan' }, text: { en: 'It pumps the blood into the lung artery. The lungs are close, so a thin wall is enough.', id: 'Ruang ini memompa darah ke arteri paru-paru. Paru-paru letaknya dekat, jadi dinding yang tipis sudah cukup.' } },
  la: { name: { en: 'Left atrium', id: 'Serambi kiri' }, text: { en: 'It collects the bright red blood that comes from the lungs and passes it down into the left ventricle.', id: 'Ruang ini menampung darah merah terang yang datang dari paru-paru, lalu meneruskannya ke bilik kiri.' } },
  lv: { name: { en: 'Left ventricle', id: 'Bilik kiri' }, text: { en: 'It pumps the blood into the aorta and through the whole body, down to the toes. For this it needs a thick wall of muscle.', id: 'Ruang ini memompa darah ke aorta dan ke seluruh tubuh, sampai ke jari kaki. Untuk itu ia memerlukan dinding otot yang tebal.' } },
  toLungs: { name: { en: 'Lung artery', id: 'Arteri paru-paru' }, text: { en: 'It leads away from the heart, so it is an artery. The blood in it is dark red: it is on its way to fetch oxygen.', id: 'Pembuluh ini meninggalkan jantung, jadi termasuk arteri (pembuluh nadi). Darah di dalamnya merah gelap: ia sedang menuju tempat mengambil oksigen.' } },
  fromLungs: { name: { en: 'Lung vein', id: 'Vena paru-paru' }, text: { en: 'It leads to the heart, so it is a vein. The blood in it is bright red: it has just taken in oxygen.', id: 'Pembuluh ini menuju jantung, jadi termasuk vena (pembuluh balik). Darah di dalamnya merah terang: ia baru saja mengambil oksigen.' } },
  aorta: { name: { en: 'Aorta', id: 'Aorta' }, text: { en: 'The biggest artery. Its wall is thick and stretches a little with every beat. You feel this push as your pulse at the wrist.', id: 'Arteri terbesar. Dindingnya tebal dan sedikit meregang pada setiap denyut. Dorongan ini kamu rasakan sebagai denyut nadi di pergelangan tangan.' } },
  veins: { name: { en: 'Big vein (vena cava)', id: 'Vena besar (vena kava)' }, text: { en: 'It brings the blood of the whole body back to the heart. Veins are wide and their walls are thin. The blood flows slowly here and does not pulse.', id: 'Pembuluh ini membawa darah dari seluruh tubuh kembali ke jantung. Vena itu lebar dan dindingnya tipis. Di sini darah mengalir perlahan dan tidak berdenyut.' } },
};
