// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Tell a fixed wheel from a moving wheel, and count the pieces of rope that hold the load.',
      'Measure how your pull changes when more pieces of rope hold the load.',
      'Measure how much rope you must pull each time to lift the load to the same mark.',
      'Compare the work that you do with the work done on the load (grade 8 and up).',
    ],
    id: [
      'Membedakan katrol tetap dan katrol bergerak, lalu menghitung bagian tali yang menahan beban.',
      'Mengukur bagaimana gaya tarikmu berubah ketika lebih banyak bagian tali menahan beban.',
      'Mengukur berapa panjang tali yang harus kamu tarik setiap kali untuk mengangkat beban ke tanda yang sama.',
      'Membandingkan usaha yang kamu lakukan dengan usaha pada beban (kelas 8 ke atas).',
    ],
  },
  tryThis: {
    en: [
      'Choose “1 moving wheel, pull up”, 60 kg and no friction. There is only one wheel. Count the pieces of rope that pull the crate upwards, and guess what the scale will show. Then test it.',
      'When you pull a rope down, you cannot pull harder than your own weight, or you lift yourself. Imagine that your weight is 392 N (40 kg). The crate is 100 kg, and there is no friction. Which choices let you lift it by pulling down?',
      'Set friction to “Rusty wheels” and choose “3 at the top + 3 moving”. What is the heaviest crate that you can lift with a pull of at most 300 N? How heavy can it be without friction?',
    ],
    id: [
      'Pilih “1 roda bergerak, tarik ke atas”, 60 kg, dan tanpa gesekan. Rodanya hanya satu. Hitung bagian tali yang menarik peti ke atas, lalu tebak angka pada timbangan. Setelah itu, ujilah.',
      'Saat menarik tali ke bawah, kamu tidak bisa menarik lebih kuat daripada beratmu sendiri, karena tubuhmu akan terangkat. Bayangkan beratmu 392 N (40 kg). Massa peti 100 kg dan tidak ada gesekan. Pilihan mana yang membuatmu bisa mengangkatnya dengan menarik ke bawah?',
      'Atur gesekan ke “Roda berkarat” dan pilih “3 di atas + 3 bergerak”. Berapa massa peti terberat yang bisa kamu angkat dengan gaya tarik paling besar 300 N? Berapa jika tidak ada gesekan?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A pulley is a wheel with a groove, and a rope runs in the groove. A wheel that hangs on the ceiling stays where it is. It is called a fixed pulley. It turns your pull around: you pull down, and the load goes up. That is useful, because you can stand on the floor and let your own weight help. But you still pull as hard as if you lifted the load without the wheel.',
        'A moving pulley hangs in the rope and goes up together with the load. Look at the right half of the diagram: two pieces of rope go up from the wheel, and both hold the load. Each piece carries half of the weight. Your hand holds the end of this same rope, so you pull with half of the weight only. If four pieces of rope hold the load, each carries a quarter. So the rule is: pull = weight of the load ÷ number of rope pieces that hold it. This number is called the mechanical advantage. The piece that you pull down does not count, because it does not pull the load up.',
        'There is a price. To lift the load by 1 metre, every piece of rope that holds it must become 1 metre shorter. With four pieces you must pull 4 metres of rope. A quarter of the force, but four times the way.',
        'Force times distance is called work, and it is measured in joules (J). Without friction, the work that you do is just as large as the work done on the load. Pulleys do not give you energy for free. They let you do the same job with a small force over a long way.',
        'Real wheels rub on their axles. With friction, the rope loses a part of its pull at every wheel, and the pieces of rope no longer carry the same. You must pull harder, and a part of your work turns into heat. In this simulation a good wheel takes 5% of the pull and a rusty one 10%. Real wheels differ. The simulation also leaves out the weight of the wheels, the hook and the rope, and the rope does not stretch. In real life the moving wheels must be lifted too.',
      ],
      id: [
        'Katrol adalah roda beralur, dan tali berjalan di dalam alur itu. Roda yang tergantung di langit-langit tetap di tempatnya. Namanya katrol tetap. Katrol ini membalik arah tarikanmu: kamu menarik ke bawah, dan bebannya naik. Ini berguna, karena kamu bisa berdiri di lantai dan dibantu oleh berat badanmu sendiri. Tetapi kamu tetap harus menarik sekuat saat mengangkat beban itu tanpa roda.',
        'Katrol bergerak tergantung pada tali dan ikut naik bersama beban. Dalam buku lain namanya katrol bebas. Lihat bagian kanan diagram: ada dua bagian tali yang naik dari roda itu, dan keduanya menahan beban. Setiap bagian menanggung setengah dari berat beban. Tanganmu memegang ujung tali yang sama, jadi kamu cukup menarik dengan setengah dari berat beban. Jika empat bagian tali menahan beban, setiap bagian menanggung seperempatnya. Jadi aturannya: gaya tarik = berat beban ÷ jumlah bagian tali yang menahannya. Jumlah ini disebut keuntungan mekanis. Bagian tali yang kamu tarik ke bawah tidak dihitung, karena bagian itu tidak menarik beban ke atas.',
        'Ada harganya. Untuk mengangkat beban 1 meter, setiap bagian tali yang menahannya harus menjadi 1 meter lebih pendek. Dengan empat bagian, kamu harus menarik 4 meter tali. Gayanya seperempat, tetapi jaraknya empat kali.',
        'Gaya dikali jarak disebut usaha, dan diukur dalam joule (J). Tanpa gesekan, usaha yang kamu lakukan sama besar dengan usaha pada beban. Katrol tidak memberi energi gratis. Katrol membuatmu bisa menyelesaikan pekerjaan yang sama dengan gaya kecil dan jarak yang panjang.',
        'Roda sungguhan bergesekan dengan porosnya. Dengan gesekan, tarikan tali berkurang di setiap roda, dan bagian-bagian tali tidak lagi menanggung beban yang sama. Kamu harus menarik lebih kuat, dan sebagian usahamu berubah menjadi panas. Dalam simulasi ini roda yang bagus mengurangi tarikan 5% dan roda yang berkarat 10%. Roda sungguhan berbeda-beda. Simulasi ini juga mengabaikan berat roda, kait, dan tali, dan talinya tidak bisa mulur. Dalam kenyataan, roda yang bergerak juga harus ikut diangkat.',
      ],
    },
    figure: {
      caption: {
        en: 'Left: a wheel at the top only turns the pull around. One piece of rope holds the load. Right: a wheel on the load hangs on two pieces of rope, and each carries half. Blue: the weight of the load. Green: what each piece of rope carries. Red: your pull. A longer arrow is a larger force.',
        id: 'Kiri: roda di atas hanya membalik arah tarikan. Satu bagian tali menahan beban. Kanan: roda pada beban tergantung pada dua bagian tali, dan masing-masing menanggung setengahnya. Biru: berat beban. Hijau: yang ditanggung setiap bagian tali. Merah: tarikanmu. Panah yang lebih panjang berarti gaya yang lebih besar.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const NEWTON = 0.35; // units of the drawing for 1 newton: 200 N and 100 N
        const arrow = (x, y, n, up, cls) => { const s = up ? -1 : 1, e = y + s * n * NEWTON; return `<path class="${cls}" d="M${x} ${y}V${e - s * 9}" style="fill:none;stroke-width:5"/><path class="${cls}" d="M${x} ${e}l-7 ${-s * 11}h14z" style="stroke:none"/>`; };
        const wheel = (x, y) => `<circle cx="${x}" cy="${y}" r="22" class="w"/><circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/>`;
        return `
<svg viewBox="0 0 380 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two drawings. Left: a load of 200 newtons on a rope over one fixed wheel, the pull is 200 newtons. Right: the same load on a moving wheel, two pieces of rope carry 100 newtons each, the pull is 100 newtons', 'Dua gambar. Kiri: beban 200 newton pada tali yang melewati satu katrol tetap, gaya tariknya 200 newton. Kanan: beban yang sama pada katrol bergerak, dua bagian tali menanggung masing-masing 100 newton, gaya tariknya 100 newton')}">
  <style>text{font:15.5px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.r{fill:none;stroke:#b0803a;stroke-width:4}.w{fill:#94a3b8;fill-opacity:.35;stroke:currentColor;stroke-width:2}.box{fill:#b98a54;stroke:#6b4a22;stroke-width:1.5}.y{fill:#dc2626;stroke:#dc2626}.g{fill:#15803d;stroke:#15803d}.c{fill:#2563eb;stroke:#2563eb}</style>
  <path d="M20 30H170M210 30H360" stroke="currentColor" stroke-width="5"/>
  <text x="95" y="18" text-anchor="middle" class="b">${L('fixed wheel', 'katrol tetap')}</text>
  <text x="285" y="18" text-anchor="middle" class="b">${L('with a moving wheel', 'dengan katrol bergerak')}</text>
  <path d="M95 30V62" class="w"/><path d="M71 206V62A24 24 0 0 1 119 62V160" class="r"/>${wheel(95, 62)}
  <rect x="49" y="206" width="44" height="34" rx="2" class="box"/>
  ${arrow(71, 196, 200, true, 'g')}${arrow(71, 242, 200, false, 'c')}${arrow(119, 160, 200, false, 'y')}
  <text x="61" y="165" text-anchor="end">200 N</text><text x="83" y="296">200 N</text><text x="129" y="200">200 N</text>
  <path d="M324 30V62" class="w"/><path d="M252 30V152A24 24 0 0 0 300 152V62A24 24 0 0 1 348 62V160" class="r"/>${wheel(324, 62)}${wheel(276, 152)}
  <path d="M276 174V206" class="w"/><rect x="254" y="206" width="44" height="34" rx="2" class="box"/>
  ${arrow(252, 142, 100, true, 'g')}${arrow(300, 142, 100, true, 'g')}${arrow(276, 242, 200, false, 'c')}${arrow(348, 160, 100, false, 'y')}
  <text x="242" y="132" text-anchor="end">100 N</text><text x="288" y="296">200 N</text><text x="348" y="212" text-anchor="middle">100 N</text><text x="325.5" y="135" text-anchor="middle">100 N</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'A fixed wheel changes the direction of your pull, not its size.',
        'A moving wheel goes up with the load. It hangs on two pieces of rope, so each piece carries less.',
        'Without friction: pull = weight of the load ÷ number of rope pieces that hold it.',
        'With twice as many pieces of rope you pull half as hard, but you pull twice as much rope.',
        'Without friction, your work is as large as the work done on the load. With friction it is larger.',
      ],
      id: [
        'Katrol tetap mengubah arah tarikanmu, bukan besarnya.',
        'Katrol bergerak ikut naik bersama beban. Katrol ini tergantung pada dua bagian tali, jadi setiap bagian menanggung lebih sedikit.',
        'Tanpa gesekan: gaya tarik = berat beban ÷ jumlah bagian tali yang menahannya.',
        'Dengan bagian tali dua kali lebih banyak, gaya tarikmu setengahnya, tetapi tali yang kamu tarik dua kali lebih panjang.',
        'Tanpa gesekan, usahamu sama besar dengan usaha pada beban. Dengan gesekan, usahamu lebih besar.',
      ],
    },
    vocabulary: {
      en: [
        ['Pulley', 'A wheel with a groove for a rope.'],
        ['Fixed pulley', 'A pulley that hangs on something that does not move, such as a beam.'],
        ['Moving pulley', 'A pulley that hangs in the rope and goes up together with the load.'],
        ['Load', 'The thing that you lift. Here it is the crate.'],
        ['Effort', 'Another name for your pull on the rope. It is measured in newtons.'],
        ['Newton (N)', 'The unit of force. You need about 9.8 N to hold up 1 kg.'],
        ['Mechanical advantage', 'How many times the weight of the load is larger than your pull. Without friction it is the number of rope pieces that hold the load.'],
        ['Work', 'Force times distance. It is measured in joules (J). 1 J is 1 N times 1 m.'],
        ['Block and tackle', 'Several fixed and moving pulleys with one long rope.'],
      ],
      id: [
        ['Katrol', 'Roda beralur yang dilewati tali.'],
        ['Katrol tetap', 'Katrol yang tergantung pada benda yang tidak bergerak, misalnya balok.'],
        ['Katrol bergerak', 'Katrol yang tergantung pada tali dan ikut naik bersama beban. Nama lainnya katrol bebas.'],
        ['Beban', 'Benda yang kamu angkat. Di sini bebannya adalah peti.'],
        ['Kuasa', 'Nama lain untuk gaya tarikmu pada tali. Satuannya newton.'],
        ['Newton (N)', 'Satuan gaya. Untuk menahan 1 kg diperlukan kira-kira 9,8 N.'],
        ['Keuntungan mekanis', 'Berapa kali berat beban lebih besar daripada gaya tarikmu. Tanpa gesekan, nilainya sama dengan jumlah bagian tali yang menahan beban.'],
        ['Usaha', 'Gaya dikali jarak. Satuannya joule (J). 1 J sama dengan 1 N dikali 1 m.'],
        ['Katrol majemuk', 'Beberapa katrol tetap dan katrol bergerak dengan satu tali panjang. Nama lainnya takal.'],
      ],
    },
    misconceptions: {
      en: [
        ['Every extra wheel makes the load easier to lift.', 'Only pieces of rope that pull the load up help. With “2 wheels at the top” you pull as hard as with one wheel, and one moving wheel alone already halves the pull.'],
        ['A pulley saves work.', 'It saves force, not work. You pull less hard but over a longer way. With friction you even do more work than without a pulley.'],
        ['The rope that I pull down also holds the load.', 'It pulls your hand up and the wheel down. It does not pull the load up, so it does not count.'],
        ['The rope pulls harder on the crate than on my hand.', 'Without friction, the rope pulls equally hard everywhere. The crate gets a larger force because several pieces of the rope pull it at the same time.'],
      ],
      id: [
        ['Setiap roda tambahan membuat beban lebih mudah diangkat.', 'Yang membantu hanya bagian tali yang menarik beban ke atas. Dengan “2 roda di atas” kamu menarik sekuat dengan satu roda, dan satu katrol bergerak saja sudah membuat gaya tarik menjadi setengahnya.'],
        ['Katrol menghemat usaha.', 'Katrol menghemat gaya, bukan usaha. Tarikanmu lebih ringan, tetapi jaraknya lebih panjang. Dengan gesekan, usahamu malah lebih besar daripada tanpa katrol.'],
        ['Tali yang kutarik ke bawah juga menahan beban.', 'Tali itu menarik tanganmu ke atas dan rodanya ke bawah. Bagian itu tidak menarik beban ke atas, jadi tidak dihitung.'],
        ['Tali menarik peti lebih kuat daripada menarik tanganku.', 'Tanpa gesekan, tarikan tali sama kuat di semua tempat. Peti mendapat gaya yang lebih besar karena beberapa bagian tali menariknya bersama-sama.'],
      ],
    },
    realWorld: {
      en: [
        'Over many old wells hangs one fixed wheel. You pull the rope down, and the bucket comes up.',
        'At the top of a flagpole there is a small fixed wheel. Without it, someone would have to climb the pole.',
        'The hook of a building crane often hangs on several pieces of steel rope. The motor then needs less force, but the hook moves more slowly than the rope.',
        'Sailors use pulleys with several wheels to pull in a large sail by hand.',
        'Never stand under a load that hangs on a rope, not even for a moment.',
      ],
      id: [
        'Di atas banyak sumur timba tergantung satu katrol tetap. Kamu menarik tali ke bawah, dan embernya naik.',
        'Di puncak tiang bendera ada katrol tetap yang kecil. Tanpa katrol itu, harus ada orang yang memanjat tiangnya.',
        'Kait derek bangunan sering tergantung pada beberapa bagian kabel baja. Motornya cukup memakai gaya yang lebih kecil, tetapi kaitnya bergerak lebih lambat daripada kabelnya.',
        'Pelaut memakai katrol dengan beberapa roda untuk menarik layar besar dengan tangan.',
        'Jangan pernah berdiri di bawah beban yang tergantung pada tali, walaupun hanya sebentar.',
      ],
    },
    questions: {
      en: [
        { q: 'You lift a load of 80 kg (weight 784 N) with 4 pieces of rope that hold it. How hard do you pull without friction? How much rope do you pull to lift it by 0.25 m?', a: '784 N ÷ 4 = 196 N. Each of the 4 pieces must become 0.25 m shorter, so you pull 4 × 0.25 m = 1 m of rope.' },
        { q: 'With one moving wheel you pull 2 m of rope, but the load rises by 1 m only. Where did the other metre go?', a: 'The wheel hangs on two pieces of rope. For the wheel to rise by 1 m, both pieces must become 1 m shorter. Together that is the 2 m that you pulled.' },
        { q: 'With friction, the pieces of rope do not all carry the same. Switch on “Forces on the crate” with rusty wheels. Which piece carries the most, and why?', a: 'The piece next to the rope that you pull. The rope loses a part of its pull at every wheel, so the piece that is furthest from your hand carries the least.' },
      ],
      id: [
        { q: 'Kamu mengangkat beban 80 kg (beratnya 784 N) dengan 4 bagian tali yang menahannya. Berapa gaya tarikmu tanpa gesekan? Berapa panjang tali yang kamu tarik untuk mengangkatnya 0,25 m?', a: '784 N ÷ 4 = 196 N. Keempat bagian tali masing-masing harus menjadi 0,25 m lebih pendek, jadi kamu menarik 4 × 0,25 m = 1 m tali.' },
        { q: 'Dengan satu katrol bergerak, kamu menarik 2 m tali, tetapi bebannya hanya naik 1 m. Ke mana satu meter yang lain?', a: 'Katrol itu tergantung pada dua bagian tali. Supaya katrol naik 1 m, kedua bagian harus menjadi 1 m lebih pendek. Jumlahnya 2 m, yaitu tali yang kamu tarik.' },
        { q: 'Dengan gesekan, bagian-bagian tali tidak menanggung beban yang sama. Nyalakan “Gaya pada peti” dengan roda berkarat. Bagian mana yang menanggung paling banyak, dan mengapa?', a: 'Bagian yang paling dekat dengan tali yang kamu tarik. Tarikan tali berkurang di setiap roda, jadi bagian yang paling jauh dari tanganmu menanggung paling sedikit.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, set the crate to 120 kg and friction to “None”. Choose “2 at the top + 1 moving” and pull. What does the scale show?', options: [
          { text: '1,176 N', why: 'That is the whole weight of the crate. You would need it with one wheel at the top.' },
          { text: '294 N', why: 'That is the weight divided by 4. The rope that you pull down does not hold the crate, so do not count it.' },
          { text: '392 N', why: 'Three pieces of rope hold the crate, so each carries a third of 1,176 N.', right: true },
          { text: '588 N', why: 'That is the weight divided by 2. Look again: a third piece of rope is tied to the orange bar.' },
        ] },
        { q: 'A builder pulls 6 m of rope, and a bucket of sand rises by 2 m. How many pieces of rope hold the bucket?', options: [
          { text: '3', why: 'Each piece became 2 m shorter, and 3 × 2 m = 6 m.', right: true },
          { text: '2', why: 'With 2 pieces, 4 m of rope would be enough for 2 m.' },
          { text: '6', why: 'With 6 pieces, 6 m of rope would lift the bucket by 1 m only.' },
          { text: '12', why: 'Do not multiply. Ask how often the 2 m fit into the 6 m.' },
        ] },
        { q: 'At a well, the bucket hangs on a rope over one fixed wheel. The wheel does not make the pull smaller. Why is it still useful?', options: [
          { text: 'It gives you extra energy.', why: 'A wheel has no energy to give. All the work comes from you.' },
          { text: 'You can pull down, and your own weight helps you.', why: 'The wheel turns the pull around. Pulling down is easier for your body than pulling up.', right: true },
          { text: 'You need less rope.', why: 'You need more rope with the wheel, because it goes up and comes down again.' },
        ] },
        { q: 'With 5 pieces of rope you pull with a fifth of the force. A friend says: “So I do only a fifth of the work.” What do you answer?', options: [
          { text: 'Right, less force always means less work.', why: 'Work is force times distance. The distance has changed too.' },
          { text: 'No, you do five times the work.', why: 'You pull five times as much rope, but with a fifth of the force.' },
          { text: 'Right, but only with rusty wheels.', why: 'Friction makes your work larger, not smaller.' },
          { text: 'No, you pull five times as much rope, so the work is the same without friction.', why: 'A fifth of the force times five times the way gives the same work. With friction it is even more.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, atur peti ke 120 kg dan gesekan ke “Tidak ada”. Pilih “2 di atas + 1 bergerak”, lalu tarik. Berapa yang ditunjukkan timbangan?', options: [
          { text: '1.176 N', why: 'Itu seluruh berat peti. Gaya sebesar itu diperlukan jika hanya ada satu roda di atas.' },
          { text: '294 N', why: 'Itu berat dibagi 4. Tali yang kamu tarik ke bawah tidak menahan peti, jadi jangan dihitung.' },
          { text: '392 N', why: 'Tiga bagian tali menahan peti, jadi masing-masing menanggung sepertiga dari 1.176 N.', right: true },
          { text: '588 N', why: 'Itu berat dibagi 2. Lihat lagi: ada bagian tali ketiga yang diikat pada batang oranye.' },
        ] },
        { q: 'Seorang tukang bangunan menarik 6 m tali, dan seember pasir naik 2 m. Berapa bagian tali yang menahan ember itu?', options: [
          { text: '3', why: 'Setiap bagian menjadi 2 m lebih pendek, dan 3 × 2 m = 6 m.', right: true },
          { text: '2', why: 'Dengan 2 bagian, 4 m tali sudah cukup untuk naik 2 m.' },
          { text: '6', why: 'Dengan 6 bagian, 6 m tali hanya mengangkat ember 1 m.' },
          { text: '12', why: 'Jangan dikalikan. Hitung berapa kali 2 m termuat dalam 6 m.' },
        ] },
        { q: 'Di sumur, ember tergantung pada tali yang melewati satu katrol tetap. Katrol itu tidak membuat gaya tarik lebih kecil. Mengapa tetap berguna?', options: [
          { text: 'Katrol memberimu energi tambahan.', why: 'Roda tidak punya energi untuk diberikan. Semua usaha berasal dari kamu.' },
          { text: 'Kamu bisa menarik ke bawah, dan berat badanmu ikut membantu.', why: 'Katrol membalik arah tarikan. Menarik ke bawah lebih mudah bagi tubuh daripada menarik ke atas.', right: true },
          { text: 'Tali yang diperlukan lebih pendek.', why: 'Dengan katrol talinya malah lebih panjang, karena harus naik lalu turun lagi.' },
        ] },
        { q: 'Dengan 5 bagian tali, gaya tarikmu seperlimanya. Temanmu berkata: “Jadi usahaku juga hanya seperlimanya.” Apa jawabanmu?', options: [
          { text: 'Benar, gaya yang lebih kecil selalu berarti usaha yang lebih kecil.', why: 'Usaha adalah gaya dikali jarak. Jaraknya juga berubah.' },
          { text: 'Tidak, usahamu lima kali lebih besar.', why: 'Tali yang kamu tarik lima kali lebih panjang, tetapi gayanya hanya seperlimanya.' },
          { text: 'Benar, tetapi hanya dengan roda berkarat.', why: 'Gesekan membuat usahamu lebih besar, bukan lebih kecil.' },
          { text: 'Tidak, tali yang kamu tarik lima kali lebih panjang, jadi usahanya sama jika tidak ada gesekan.', why: 'Seperlima gaya dikali lima kali jarak menghasilkan usaha yang sama. Dengan gesekan malah lebih besar.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can show with their own numbers how the pull and the length of rope depend on the number of rope pieces that hold the load.',
        time: '40 minutes: 5 to predict, 20 for the lab, 10 for the tasks, 5 to talk. For a lesson of 35 minutes with grades 5 and 6, leave out step 4 of the lab and task 3.',
        before: [
          'Let everyone write down the prediction. Many expect that a wheel at the top already makes the crate lighter, or that nothing changes but the pull.',
          'If you have a spring scale, a string and a small wheel or a smooth broomstick, let one student lift a full bag directly and then over the broomstick.',
          'Show how to count: only pieces of rope that go up from the crate or from its wheels.',
        ],
        during: [
          'Ask at every new choice: “How many pieces of rope pull the crate up?” Let students count before they pull.',
          'Point to the two rulers. They have the same scale, so the red and the blue part can be compared by eye.',
          'For grades 8 and 9, switch on “Work in joules” after the lab. The two rectangles have the same area without friction.',
          '“Forces on the crate” helps to check the counting: one green arrow for each piece that holds the crate.',
        ],
        after: [
          'Go back to the predictions. What did the wheels change, and what stayed the same?',
          'Ask where students have seen pulleys: a well, a flagpole, a crane, a building site.',
        ],
        answers: [
          'Prediction: both change. With 6 wheels you pull with a sixth of the force, but you pull six times as much rope.',
          'Lab with 60 kg (588 N): 1 piece of rope 588.0 N and 0.50 m, 2 pieces 294.0 N and 1.00 m, 3 pieces 196.0 N and 1.50 m, 4 pieces 147.0 N and 2.00 m, 5 pieces 117.6 N and 2.50 m, 6 pieces 98.0 N and 3.00 m.',
          'Step 3: “2 wheels at the top” gives 588.0 N and 0.50 m, the same as one wheel. Only one piece of rope holds the crate.',
          'Step 4: pull times rope is 294 in every row. That is the work in joules: 588 N × 0.5 m.',
          'Task 1: 2 pieces of rope hold the crate, so the scale shows 294.0 N. With one wheel you can halve the pull, but you must pull up.',
          'Task 2: all choices with 3 or more pieces of rope: 2 + 1 (326.7 N), 2 + 2 (245.0 N), 3 + 2 (196.0 N) and 3 + 3 (163.3 N). With 2 pieces you would need 490.0 N.',
          'Task 3: with rusty wheels 120 kg (278.9 N), because 130 kg needs 302.1 N. Without friction 180 kg (294.0 N), because 190 kg needs 310.3 N.',
        ],
        listen: '“More wheels, less force.” Ask the student to compare “1 at the top + 1 moving” with “2 wheels at the top”. Both have two wheels.',
        oneDevice: 'Project the sim. For each choice the class shows with fingers how many pieces of rope hold the crate. One student pulls, another reads the scale, and everyone fills in the printed table.',
      },
      id: {
        goal: 'Siswa dapat menunjukkan dengan angkanya sendiri bagaimana gaya tarik dan panjang tali bergantung pada jumlah bagian tali yang menahan beban.',
        time: '40 menit: 5 untuk prediksi, 20 untuk lab, 10 untuk tugas, 5 untuk diskusi. Untuk satu jam pelajaran 35 menit di kelas 5 dan 6, lewati langkah 4 pada lab dan tugas 3.',
        before: [
          'Minta semua siswa menulis prediksi. Banyak yang mengira roda di atas saja sudah membuat peti lebih ringan, atau hanya gaya tariknya yang berubah.',
          'Jika ada neraca pegas, tali, dan roda kecil atau gagang sapu yang licin, minta seorang siswa mengangkat tas penuh secara langsung, lalu lewat gagang sapu.',
          'Tunjukkan cara menghitung: hanya bagian tali yang naik dari peti atau dari roda pada peti.',
        ],
        during: [
          'Setiap kali katrolnya diganti, tanyakan: “Berapa bagian tali yang menarik peti ke atas?” Minta siswa menghitung sebelum menarik.',
          'Tunjuk kedua penggaris. Skalanya sama, jadi bagian merah dan biru bisa langsung dibandingkan.',
          'Untuk kelas 8 dan 9, nyalakan “Usaha dalam joule” setelah lab. Tanpa gesekan, luas kedua persegi panjangnya sama.',
          '“Gaya pada peti” membantu memeriksa hitungan: ada satu panah hijau untuk setiap bagian tali yang menahan peti.',
        ],
        after: [
          'Kembali ke prediksi. Apa yang diubah oleh roda-roda itu, dan apa yang tetap sama?',
          'Tanyakan di mana siswa pernah melihat katrol: sumur, tiang bendera, derek, tempat pembangunan rumah.',
        ],
        answers: [
          'Prediksi: keduanya berubah. Dengan 6 roda gaya tariknya seperenam, tetapi tali yang ditarik enam kali lebih panjang.',
          'Lab dengan 60 kg (588 N): 1 bagian tali 588,0 N dan 0,50 m, 2 bagian 294,0 N dan 1,00 m, 3 bagian 196,0 N dan 1,50 m, 4 bagian 147,0 N dan 2,00 m, 5 bagian 117,6 N dan 2,50 m, 6 bagian 98,0 N dan 3,00 m.',
          'Langkah 3: “2 roda di atas” menghasilkan 588,0 N dan 0,50 m, sama seperti satu roda. Hanya satu bagian tali yang menahan peti.',
          'Langkah 4: gaya tarik dikali panjang tali selalu 294 di setiap baris. Itu usaha dalam joule: 588 N × 0,5 m.',
          'Tugas 1: 2 bagian tali menahan peti, jadi timbangan menunjukkan 294,0 N. Dengan satu roda gaya tarik bisa menjadi setengahnya, tetapi kamu harus menarik ke atas.',
          'Tugas 2: semua pilihan dengan 3 bagian tali atau lebih: 2 + 1 (326,7 N), 2 + 2 (245,0 N), 3 + 2 (196,0 N), dan 3 + 3 (163,3 N). Dengan 2 bagian diperlukan 490,0 N.',
          'Tugas 3: dengan roda berkarat 120 kg (278,9 N), karena 130 kg memerlukan 302,1 N. Tanpa gesekan 180 kg (294,0 N), karena 190 kg memerlukan 310,3 N.',
        ],
        listen: '“Makin banyak roda, makin kecil gayanya.” Minta siswa membandingkan “1 di atas + 1 bergerak” dengan “2 roda di atas”. Keduanya punya dua roda.',
        oneDevice: 'Tampilkan simulasi dengan proyektor. Untuk setiap pilihan, kelas menunjukkan dengan jari berapa bagian tali yang menahan peti. Satu siswa menarik, satu siswa membaca timbangan, dan semua mengisi tabel yang sudah dicetak.',
      },
    },
  },
};
