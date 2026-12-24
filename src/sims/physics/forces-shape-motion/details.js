// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Say in which ways a force can change the motion of a thing.',
      'Measure in millimetres how a force changes the shape of a thing, and what is left of the change when the force has gone.',
      'Sort things into those that get their old shape back and those that do not, and say what the strength of the force has to do with it.',
    ],
    id: [
      'Menyebutkan dengan cara apa saja gaya dapat mengubah gerak benda.',
      'Mengukur dalam milimeter bagaimana gaya mengubah bentuk benda, dan apa yang tersisa dari perubahan itu setelah gayanya hilang.',
      'Mengelompokkan benda yang kembali ke bentuk semula dan yang tidak, serta menjelaskan pengaruh besar gayanya.',
    ],
  },
  tryThis: {
    en: [
      'Choose “The motion”. Make the ball start to move, turn, go slower, stop and go faster. From which side did the hand push each time?',
      'Choose “The shape” and the spring. Take a new spring before every pull. What is the strongest pull after which it still gets its old length back?',
      'Choose “The motion” again. Bring the ball to rest inside the white ring. How few touches of the hand do you need?',
    ],
    id: [
      'Pilih “Geraknya”. Buat bola mulai bergerak, berbelok, bergerak lebih lambat, berhenti, dan bergerak lebih cepat. Dari sisi mana tangan mendorong setiap kali?',
      'Pilih “Bentuknya” dan pegas. Ambil pegas baru sebelum setiap tarikan. Berapa tarikan terkuat yang masih membuat pegas kembali ke panjang semula?',
      'Pilih “Geraknya” lagi. Buat bola berhenti di dalam lingkaran putih. Berapa sentuhan tangan paling sedikit yang kamu perlukan?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A force is a push or a pull. You cannot see a force, but you can see what it does. It can change how a thing moves, and it can change the shape of a thing. Often it does both at once.',
        'Think of a ball on a table. It lies still until something pushes it. A push in the direction in which it rolls makes it faster. A push against its motion makes it slower, stops it or sends it back. A push from the side makes it turn. When nobody touches the ball, it still gets slower. Friction with the table does that, and friction is a force too.',
        'Now the hand pushes down on a thing. The table holds the thing from below, so it cannot get away. It changes its shape. Some things go back to their old shape when the force has gone. They are elastic, like a rubber band. Other things keep the new shape, like soft clay. We say that they are plastic. Here “plastic” does not mean the material of a bottle.',
        'Elastic things have a limit. If you stretch a spring a little, it goes back. If the pull is too strong, the steel wire is bent for good and the spring stays longer. With a pull that is much stronger still, it breaks. So it depends on the thing and also on how strong the force is.',
        'We measure a force in newtons, in short N. To hold up a bag of 1 kg you need about 10 N. The sim makes things simpler. The tennis ball and the sponge behave about as in real tests. The numbers for the clay, the can and the spring are examples. Your clay, your can and your spring will give other numbers. The wooden block has no weight here. In the motion part the table is much smoother than a real one, so the ball rolls farther. The toy car turns by itself in the direction of its motion. A real one does not turn so easily, because its wheels roll only forwards and backwards.',
      ],
      id: [
        'Gaya adalah dorongan atau tarikan. Gaya tidak dapat dilihat, tetapi akibatnya dapat dilihat. Gaya dapat mengubah gerak benda, dan gaya dapat mengubah bentuk benda. Sering kali keduanya terjadi bersamaan.',
        'Bayangkan sebuah bola di atas meja. Bola itu diam sampai ada yang mendorongnya. Dorongan yang searah dengan geraknya membuat bola lebih cepat. Dorongan yang melawan geraknya membuat bola lebih lambat, berhenti, atau berbalik. Dorongan dari samping membuat bola berbelok. Kalau tidak ada yang menyentuhnya, bola tetap makin lambat. Penyebabnya gesekan dengan meja, dan gesekan juga gaya.',
        'Sekarang tangan menekan benda dari atas. Meja menahan benda itu dari bawah, jadi benda tidak dapat pergi. Bentuknya berubah. Ada benda yang kembali ke bentuk semula setelah gayanya hilang. Benda itu disebut elastis, misalnya karet gelang. Ada juga benda yang tetap pada bentuk barunya, misalnya tanah liat yang lunak. Benda itu disebut plastis. Kata “plastis” di sini tidak berarti terbuat dari plastik.',
        'Benda elastis mempunyai batas. Kalau pegas ditarik sedikit, pegas kembali. Kalau tarikannya terlalu kuat, kawat bajanya bengkok untuk seterusnya dan pegas tetap lebih panjang. Kalau tarikannya jauh lebih kuat lagi, pegas putus. Jadi, hasilnya bergantung pada bendanya dan juga pada besar gayanya.',
        'Gaya diukur dalam satuan newton, disingkat N. Untuk menahan kantong 1 kg, kamu memerlukan gaya kira-kira 10 N. Simulasi ini dibuat lebih sederhana. Bola tenis dan spons berubah kira-kira seperti pada pengujian sungguhan. Angka untuk tanah liat, kaleng, dan pegas hanya contoh. Tanah liat, kaleng, dan pegasmu akan memberi angka yang lain. Balok kayunya dianggap tidak mempunyai berat. Di bagian gerak, mejanya jauh lebih licin daripada meja sungguhan, jadi bola menggelinding lebih jauh. Mobil mainannya langsung berputar ke arah geraknya. Mobil mainan sungguhan tidak semudah itu berbelok, karena rodanya hanya menggelinding ke depan dan ke belakang.',
      ],
    },
    figure: {
      caption: {
        en: 'Top: what a push does to a ball that rolls to the right. Blue is the push, green is the motion before (pale) and after it. Bottom: two things before, during and after a force.',
        id: 'Atas: akibat dorongan pada bola yang menggelinding ke kanan. Biru berarti dorongan, hijau berarti gerak sebelum (pucat) dan sesudahnya. Bawah: dua benda sebelum, saat, dan sesudah diberi gaya.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const arrow = (x0, y0, x1, y1, c, w, o = 1) => { const a = Math.atan2(y1 - y0, x1 - x0), n = Math.hypot(x1 - x0, y1 - y0), h = w * 2.6; return `<path transform="translate(${x0} ${y0}) rotate(${((a * 180) / Math.PI).toFixed(1)})" d="M0 ${-w / 2} H${(n - h).toFixed(1)} V${-w * 1.4} L${n.toFixed(1)} 0 L${(n - h).toFixed(1)} ${w * 1.4} V${w / 2} H0 z" fill="${c}" opacity="${o}"/>`; };
        const B = '#4f46e5', G = '#16a34a', CL = '#a0603f', X = [57, 170, 283];
        const ball = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c5db3e" stroke="#7d8d16"/><path d="M${x - r * 0.9} ${y + r * 0.4} q${r * 0.9} ${-r * 1.2} ${r * 1.7} ${-r * 0.1}" fill="none" stroke="#fff" stroke-width="2.4"/>`;
        const floor = (y) => X.map((x) => `<path d="M${x - 48} ${y} h96" stroke="currentColor" stroke-width="2" opacity=".55"/>`).join('');
        const words = (y, list, c = '') => list.map((w, i) => `<text x="${X[i]}" y="${y}" class="${c}">${w}</text>`).join('');
        return `
<svg viewBox="0 0 340 366" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('A push along the motion makes a ball faster, a push against it makes it slower, a push from the side makes it turn. A sponge gets its old shape back after a force, clay stays flat.', 'Dorongan searah gerak membuat bola lebih cepat, dorongan melawan gerak membuatnya lebih lambat, dorongan dari samping membuatnya berbelok. Spons kembali ke bentuk semula setelah diberi gaya, tanah liat tetap pipih.')}">
  <style>text{font:14.4px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.h{font-weight:700}</style>
  ${words(18, [L('faster', 'lebih cepat'), L('slower', 'lebih lambat'), L('turns', 'berbelok')], 'h')}
  ${X.map((x) => arrow(x - 17, 44, x + 17, 44, G, 5, 0.45)).join('')}
  ${arrow(6, 82, 34, 82, B, 6)}${ball(50, 82)}${arrow(66, 82, 110, 82, G, 5)}
  ${ball(152, 82)}${arrow(168, 82, 186, 82, G, 5)}${arrow(222, 82, 192, 82, B, 6)}
  ${arrow(272, 136, 272, 102, B, 6)}${ball(272, 84)}${arrow(286, 74, 320, 52, G, 5)}
  <path d="M114 6 V136 M227 6 V136 M0 150 H340" stroke="currentColor" opacity=".25"/>
  ${words(172, [L('before', 'sebelum'), L('during', 'saat'), L('after', 'sesudah')], 'h')}
  <rect x="22" y="204" width="70" height="30" rx="4" fill="#ecc33c"/><rect x="134" y="222" width="72" height="12" rx="3" fill="#ecc33c"/>${arrow(170, 184, 170, 220, B, 6)}<rect x="248" y="204" width="70" height="30" rx="4" fill="#ecc33c"/>
  ${floor(235)}
  <text x="170" y="255">${L('A sponge gets its old shape back.', 'Spons kembali ke bentuk semula.')}</text>
  <circle cx="57" cy="314" r="20" fill="${CL}"/><rect x="143" y="312" width="54" height="22" rx="9" fill="${CL}"/>${arrow(170, 274, 170, 310, B, 6)}<rect x="256" y="312" width="54" height="22" rx="9" fill="${CL}"/>
  ${floor(335)}
  <text x="170" y="356">${L('Soft clay keeps its new shape.', 'Tanah liat tetap berbentuk baru.')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A force is a push or a pull.',
        'A force can change the motion of a thing: it can start it, make it faster or slower, turn it or stop it.',
        'A force can change the shape of a thing.',
        'Elastic things go back to their old shape when the force has gone. Plastic things, such as soft clay, keep the new shape.',
        'If the force is too strong, an elastic thing does not go back either. It stays bent or it breaks.',
      ],
      id: [
        'Gaya adalah dorongan atau tarikan.',
        'Gaya dapat mengubah gerak benda: membuatnya mulai bergerak, lebih cepat, lebih lambat, berbelok, atau berhenti.',
        'Gaya dapat mengubah bentuk benda.',
        'Benda elastis kembali ke bentuk semula setelah gayanya hilang. Benda plastis, seperti tanah liat yang lunak, tetap pada bentuk barunya.',
        'Kalau gayanya terlalu kuat, benda elastis pun tidak kembali. Benda itu tetap bengkok atau putus.',
      ],
    },
    vocabulary: {
      en: [
        ['Force', 'A push or a pull.'],
        ['Newton (N)', 'The unit of force. You need about 10 N to hold up 1 kg.'],
        ['Elastic', 'An elastic thing goes back to its old shape when the force has gone.'],
        ['Plastic', 'A plastic thing keeps its new shape when the force has gone.'],
        ['Motion', 'Moving. It has a speed (how fast) and a direction (which way).'],
        ['Friction', 'A force that works against motion where two things touch.'],
      ],
      id: [
        ['Gaya', 'Dorongan atau tarikan.'],
        ['Newton (N)', 'Satuan gaya. Untuk menahan benda 1 kg kamu memerlukan kira-kira 10 N.'],
        ['Elastis', 'Benda elastis kembali ke bentuk semula setelah gayanya hilang.'],
        ['Plastis', 'Benda plastis tetap pada bentuk barunya setelah gayanya hilang.'],
        ['Gerak', 'Berpindah tempat. Gerak mempunyai kecepatan (seberapa cepat) dan arah (ke mana).'],
        ['Gesekan (gaya gesek)', 'Gaya yang melawan gerakan di tempat dua benda bersentuhan.'],
      ],
    },
    misconceptions: {
      en: [
        ['A force always makes a thing move.', 'When you press on clay, it stays in its place and gets flatter. When you push against a wall, nothing moves at all, but you still use a force.'],
        ['A push always makes a thing faster.', 'It depends on the direction. A push against the motion makes the thing slower or stops it.'],
        ['A ball stops because its push is used up.', 'A push is not stored in the ball. The ball stops because another force, friction, slows it down.'],
        ['A spring always goes back.', 'Only if the force was not too strong. After too strong a pull it stays longer.'],
      ],
      id: [
        ['Gaya selalu membuat benda berpindah.', 'Kalau kamu menekan tanah liat, tanah liat tetap di tempatnya dan menjadi lebih pipih. Kalau kamu mendorong tembok, tidak ada yang bergerak, tetapi kamu tetap memberi gaya.'],
        ['Dorongan selalu membuat benda lebih cepat.', 'Itu bergantung pada arahnya. Dorongan yang melawan gerak membuat benda lebih lambat atau berhenti.'],
        ['Bola berhenti karena dorongannya habis.', 'Dorongan tidak tersimpan di dalam bola. Bola berhenti karena gaya lain, yaitu gesekan, memperlambatnya.'],
        ['Pegas selalu kembali.', 'Hanya kalau gayanya tidak terlalu kuat. Setelah ditarik terlalu kuat, pegas tetap lebih panjang.'],
      ],
    },
    realWorld: {
      en: [
        'A goalkeeper catches a fast ball. The hands push against its motion until it stops.',
        'A potter presses soft clay into the shape of a bowl. The bowl keeps its shape because clay is plastic.',
        'The springs under a motorbike seat are pressed together at every bump and go back again.',
        'If you pull the spring out of a ballpoint pen too far, it does not fit into the pen any more.',
      ],
      id: [
        'Penjaga gawang menangkap bola yang cepat. Tangannya mendorong melawan gerak bola sampai bola berhenti.',
        'Perajin gerabah menekan tanah liat yang lunak menjadi mangkuk. Bentuk mangkuk itu bertahan karena tanah liat plastis.',
        'Pegas di bawah jok sepeda motor tertekan setiap kali melewati lubang, lalu kembali lagi.',
        'Kalau pegas bolpoin ditarik terlalu panjang, pegas itu tidak muat lagi di dalam bolpoin.',
      ],
    },
    questions: {
      en: [
        { q: 'A ball rolls straight towards you. You kick it from the side. What does your kick change?', a: 'Its direction, and often its speed too. The ball does not roll towards you any more but turns to the side.' },
        { q: 'Two children press on a sponge and on a lump of clay with the same force. Both get flatter. How can they find out which one is elastic?', a: 'They let go and measure the height again. The thing that has its old height back is elastic.' },
        { q: 'A plastic ruler bends a little when you press on it, and it goes back. Is it a good idea to bend it as far as you can?', a: 'No. Every elastic thing has a limit. With too strong a force the ruler stays bent or it breaks.' },
      ],
      id: [
        { q: 'Sebuah bola menggelinding lurus ke arahmu. Kamu menendangnya dari samping. Apa yang diubah oleh tendanganmu?', a: 'Arahnya, dan sering kali juga kecepatannya. Bola tidak lagi menggelinding ke arahmu, tetapi berbelok ke samping.' },
        { q: 'Dua anak menekan spons dan segumpal tanah liat dengan gaya yang sama. Keduanya menjadi lebih pipih. Bagaimana cara mengetahui mana yang elastis?', a: 'Mereka melepaskan keduanya dan mengukur tingginya lagi. Benda yang kembali ke tinggi semula adalah benda elastis.' },
        { q: 'Penggaris plastik melengkung sedikit saat ditekan, lalu kembali lurus. Apakah sebaiknya kamu melengkungkannya sejauh mungkin?', a: 'Tidak. Setiap benda elastis mempunyai batas. Kalau gayanya terlalu kuat, penggaris tetap bengkok atau patah.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Test it in the sim: take a new spring, pull it with 80 N and stop pulling. How long is the spring then?', options: [
          { text: '60 mm', why: 'That is its length before the pull. After 80 N it does not go back that far.' },
          { text: '90 mm', why: 'Yes. It is 30 mm longer than before. The pull was too strong, and a part of the change stays.', right: true },
          { text: '154 mm', why: 'That is its length while the hand is still pulling.' },
        ] },
        { q: 'A ball rolls quickly to the right. A finger gives it a gentle push to the left. What happens?', options: [
          { text: 'It goes on to the right, but slower.', why: 'Yes. A gentle push against the motion takes away a part of the speed.', right: true },
          { text: 'It goes faster, because every push makes a thing faster.', why: 'The direction matters. This push works against the motion.' },
          { text: 'It turns up or down.', why: 'For that the push has to come from the side.' },
        ] },
        { q: 'Which of these stays changed after you let go?', options: [
          { text: 'a hair band that you stretch a little', why: 'It is elastic and goes back.' },
          { text: 'a mattress on which you sat', why: 'It is elastic. Soon it is as thick as before.' },
          { text: 'dough that you pressed flat', why: 'Yes. Dough keeps the new shape for the most part, as soft clay does.', right: true },
        ] },
        { q: 'You push as hard as you can against a wall. The wall does not move. Is there a force?', options: [
          { text: 'No, because nothing moves.', why: 'A force does not always make a thing move. The wall pushes back just as strongly.' },
          { text: 'Yes, a push is a force, also when nothing moves.', why: 'Yes. You feel it in your arms.', right: true },
          { text: 'Only if the wall is soft.', why: 'You push against a hard wall too, and that push is a force. You just cannot see a change of its shape.' },
        ] },
      ],
      id: [
        { q: 'Coba di simulasi: ambil pegas baru, tarik dengan gaya 80 N, lalu berhenti menarik. Berapa panjang pegas sekarang?', options: [
          { text: '60 mm', why: 'Itu panjangnya sebelum ditarik. Setelah 80 N, pegas tidak kembali sejauh itu.' },
          { text: '90 mm', why: 'Ya. Pegas 30 mm lebih panjang daripada semula. Tarikannya terlalu kuat, dan sebagian perubahannya tetap ada.', right: true },
          { text: '154 mm', why: 'Itu panjangnya saat tangan masih menarik.' },
        ] },
        { q: 'Sebuah bola menggelinding cepat ke kanan. Sebuah jari mendorongnya pelan ke kiri. Apa yang terjadi?', options: [
          { text: 'Bola tetap ke kanan, tetapi lebih lambat.', why: 'Ya. Dorongan pelan yang melawan gerak mengurangi sebagian kecepatannya.', right: true },
          { text: 'Bola lebih cepat, karena setiap dorongan membuat benda lebih cepat.', why: 'Arahnya penting. Dorongan ini melawan gerak bola.' },
          { text: 'Bola berbelok ke atas atau ke bawah.', why: 'Untuk itu dorongannya harus datang dari samping.' },
        ] },
        { q: 'Mana yang tetap berubah setelah kamu lepaskan?', options: [
          { text: 'ikat rambut yang kamu tarik sedikit', why: 'Ikat rambut elastis dan kembali seperti semula.' },
          { text: 'kasur yang kamu duduki', why: 'Kasur elastis. Sebentar kemudian tebalnya sama seperti semula.' },
          { text: 'adonan roti yang kamu tekan sampai pipih', why: 'Ya. Sebagian besar bentuk baru adonan bertahan, seperti pada tanah liat yang lunak.', right: true },
        ] },
        { q: 'Kamu mendorong tembok sekuat tenaga. Tembok tidak bergerak. Apakah ada gaya?', options: [
          { text: 'Tidak, karena tidak ada yang bergerak.', why: 'Gaya tidak selalu membuat benda bergerak. Tembok mendorong balik sama kuatnya.' },
          { text: 'Ya, dorongan adalah gaya, juga ketika tidak ada yang bergerak.', why: 'Ya. Kamu merasakannya di lenganmu.', right: true },
          { text: 'Hanya kalau temboknya lunak.', why: 'Tembok yang keras juga kamu dorong, dan dorongan itu gaya. Hanya saja perubahan bentuknya tidak terlihat.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students describe what a force can do to the motion and to the shape of a thing, and show with their measurements that it depends on the thing and on the strength of the force whether the old shape comes back.',
        time: 'Two lessons of 35 minutes: the lab with “The shape” in the first, “The motion” with Try this 1 and 3 in the second. If you have only one lesson, do the lab.',
        before: ['Put a sponge, a ball of clay, a rubber band and an empty can on a table. Ask: what can you do to them with your hand? Collect the verbs (push, pull, press, squeeze). All of them are forces.', 'Read the prediction aloud. Every child writes the five things in two lists: “same as before” and “stays changed”.'],
        during: ['Lab: 7 rows. The number to look at is “After”. Compare it with “Before”.', 'Press “New can” or “New spring” before the next measurement with the same thing.', 'Motion: ask before each push from which side the hand has to come. “Slow motion” gives more time.'],
        after: ['Compare the two lists with the table. Which guess was wrong, and which number shows it?', 'Ask about the two rows for the spring and the two rows for the can: the same thing, but not the same result. What was different?', 'Try it with real things: a sponge, clay, a rubber band, a ruler. Do not stretch rubber bands towards faces, and do not touch the sharp edges of a crushed can.'],
        answers: ['Prediction, 60 N: the sponge, the tennis ball and the spring are the same as before. The can and the clay stay changed.', 'Lab (before, during, after, in mm). 60 N: can 66, 44, 47; sponge 45, 15, 45; tennis ball 67, 62, 67; clay 60, 41, 41; spring 60, 108, 60. Then spring with 80 N: 60, 154, 90; can with 20 N: 66, 64, 66.', 'Conclusion: a thing gets its old shape back if it is elastic and the force is not too strong for it. The clay did not go back at all. The can and the spring went back after a weak force and not after a strong one.', 'Try this 1: start and faster: push from behind. Slower: a gentle push from the front while it rolls fast. Turn: a push from the side. Stop: the hand holds it from the front.', 'Try this 2: 60 N. After 70 N the spring stays at 75 mm.', 'Try this 3: two touches are enough. Tap beside the ball, on the side away from the ring, so that a strong push sends it straight there. Then “Stop it”. With the arrow buttons three are enough: right, up, “Stop it”. One touch is possible too, but hard: a slanting strong push, so that the ball bounces off the upper edge and friction stops it in the ring.'],
        listen: ['“The clay is weak and the ball is strong.” Ask: did the ball change its shape too? (Yes, by 5 mm. It came back.)', '“Elastic means that you can stretch it.” Clay can be stretched too. Elastic means that it comes back.', '“It stopped by itself.” Ask what touches the ball all the time.'],
        oneDevice: 'Show the sim on the big screen and give every child two cards, “comes back” and “stays changed”. Before the hand lets go, everybody holds up a card. One child reads the ruler aloud and another one writes the table on the board.',
      },
      id: {
        goal: 'Siswa menjelaskan apa yang dapat dilakukan gaya pada gerak dan bentuk benda, dan menunjukkan dengan hasil pengukuran bahwa kembali atau tidaknya bentuk semula bergantung pada bendanya dan pada besar gayanya.',
        time: 'Dua jam pelajaran (2 × 35 menit): lab dengan “Bentuknya” pada jam pertama, “Geraknya” dengan Coba ini 1 dan 3 pada jam kedua. Kalau hanya ada satu jam pelajaran, kerjakan labnya.',
        before: ['Letakkan spons, bola tanah liat, karet gelang, dan kaleng kosong di meja. Tanyakan: apa yang bisa kamu lakukan pada benda-benda ini dengan tanganmu? Kumpulkan kata kerjanya (mendorong, menarik, menekan, meremas). Semuanya adalah gaya.', 'Bacakan pertanyaan prediksi. Setiap anak menulis kelima benda dalam dua daftar: “seperti semula” dan “tetap berubah”.'],
        during: ['Lab: 7 baris. Angka yang penting adalah “Akhir”. Bandingkan dengan “Awal”.', 'Tekan “Kaleng baru” atau “Pegas baru” sebelum mengukur benda yang sama sekali lagi.', 'Gerak: sebelum setiap dorongan, tanyakan dari sisi mana tangan harus datang. “Gerak lambat” memberi lebih banyak waktu.'],
        after: ['Bandingkan kedua daftar dengan tabel. Dugaan mana yang keliru, dan angka mana yang menunjukkannya?', 'Tanyakan tentang dua baris untuk pegas dan dua baris untuk kaleng: bendanya sama, tetapi hasilnya berbeda. Apa yang diubah?', 'Coba dengan benda sungguhan: spons, tanah liat, karet gelang, penggaris. Jangan mengarahkan karet gelang ke wajah, dan jangan menyentuh tepi tajam kaleng yang penyok.'],
        answers: ['Prediksi, 60 N: spons, bola tenis, dan pegas kembali seperti semula. Kaleng dan tanah liat tetap berubah.', 'Lab (awal, saat, akhir, dalam mm). 60 N: kaleng 66, 44, 47; spons 45, 15, 45; bola tenis 67, 62, 67; tanah liat 60, 41, 41; pegas 60, 108, 60. Lalu pegas dengan 80 N: 60, 154, 90; kaleng dengan 20 N: 66, 64, 66.', 'Kesimpulan: sebuah benda kembali ke bentuk semula kalau benda itu elastis dan gayanya tidak terlalu kuat. Tanah liat sama sekali tidak kembali. Kaleng dan pegas kembali setelah gaya yang lemah, tetapi tidak setelah gaya yang kuat.', 'Coba ini 1: mulai bergerak dan lebih cepat: dorong dari belakang. Lebih lambat: dorong pelan dari depan saat bola masih cepat. Berbelok: dorong dari samping. Berhenti: tangan menahannya dari depan.', 'Coba ini 2: 60 N. Setelah 70 N panjang pegas tetap 75 mm.', 'Coba ini 3: dua sentuhan cukup. Ketuk di samping bola, di sisi yang jauh dari lingkaran, supaya dorongan kuat mengirimnya lurus ke sana. Lalu “Hentikan”. Dengan tombol panah, tiga sentuhan cukup: kanan, atas, “Hentikan”. Satu sentuhan juga bisa, tetapi sulit: dorongan kuat yang miring, sehingga bola memantul di tepi atas dan gesekan menghentikannya di dalam lingkaran.'],
        listen: ['“Tanah liat lemah dan bola kuat.” Tanyakan: apakah bentuk bola juga berubah? (Ya, 5 mm. Lalu kembali.)', '“Elastis artinya bisa ditarik.” Tanah liat juga bisa ditarik. Elastis artinya kembali ke bentuk semula.', '“Bolanya berhenti sendiri.” Tanyakan apa yang terus menyentuh bola.'],
        oneDevice: 'Tampilkan simulasinya di layar kelas dan beri setiap anak dua kartu, “kembali” dan “tetap berubah”. Sebelum tangan melepaskan benda, semua mengangkat satu kartu. Satu anak membaca penggaris dengan suara keras dan anak lain menulis tabelnya di papan tulis.',
      },
    },
  },
};
