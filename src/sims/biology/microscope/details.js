// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Find a specimen with the 4× lens, focus it, and change up to a stronger lens step by step.',
      'Work out the total magnification: eyepiece × objective.',
      'Explain why a stronger lens shows a smaller and darker part of the slide.',
      'Estimate the real size of a cell from the width of the view.',
    ],
    id: [
      'Menemukan spesimen dengan lensa 4×, memfokuskannya, lalu naik ke lensa yang lebih kuat setahap demi setahap.',
      'Menghitung perbesaran total: okuler × objektif.',
      'Menjelaskan mengapa lensa yang lebih kuat memperlihatkan bagian preparat yang lebih kecil dan lebih gelap.',
      'Memperkirakan ukuran sel sebenarnya dari lebar bidang pandang.',
    ],
  },
  tryThis: {
    en: [
      'Look at the letter e. Which way up is it in the eyepiece? Which way does it go when the slide moves to the right?',
      'Pond water: centre the amoeba with the 4× lens, then change up to the 40× lens. Is it still in view? What if you do not centre it first?',
      'Blood: find a white blood cell with the 10× lens, then look at it with the 100× lens. What does it have inside that the red cells do not?',
      'Turn the fine knob by the same amount with the 4× lens and with the 40× lens. Where does the picture blur more?',
    ],
    id: [
      'Amati huruf e. Bagaimana arahnya di okuler? Ke mana huruf itu bergerak saat preparat digeser ke kanan?',
      'Air kolam: tengahkan amuba dengan lensa 4×, lalu naik ke lensa 40×. Apakah masih terlihat? Bagaimana jika tidak kamu tengahkan dulu?',
      'Darah: cari sel darah putih dengan lensa 10×, lalu amati dengan lensa 100×. Apa yang ada di dalamnya, tetapi tidak ada di sel darah merah?',
      'Putar pengatur halus sama banyak dengan lensa 4× dan dengan lensa 40×. Di mana gambarnya lebih kabur?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'A compound microscope uses two lenses, one after the other. The objective lens sits just above the specimen and makes an enlarged image of it; the eyepiece (also called the ocular) then enlarges that image again for your eye. The two enlargements multiply: a 10× eyepiece with a 40× objective gives 10 × 40 = 400×. Light shines up from below through the specimen, so specimens must be very thin, and most are stained with dyes so that their parts show up against the bright background.',
        'In the sim you choose a slide and an objective (4×, 10×, 40× or 100×) and look through a 10× eyepiece. Start with the 4× lens: its view is the widest, 3.75 mm across, so things are easy to find. Turn the coarse knob until the picture is nearly sharp, finish with the fine knob, and move the slide until the part you want is in the middle. Then change up one lens at a time. The view gets narrower (1.5 mm with the 10× lens, 0.375 mm with the 40× lens, 0.15 mm with the 100× lens), so anything off centre disappears. It also gets darker with the 40× and 100× lenses, so turn up the light. At high power a tiny turn of the knob blurs the picture, because the depth of field is very shallow: use only the fine knob there.',
        'The slides are real photographs taken through microscopes, except for the letter e, which a computer drew. Everything is shown at its true size, to within about ten per cent, so you can measure it with the ruler, in micrometres (µm): 1 mm = 1,000 µm. Some things are simpler than on a real microscope. The onion skin, blood smear, adipose tissue, bacteria smear and low-power muscle views repeat one or two photographs, so the same cells come back. A photograph is flat: turning the knob blurs all of it at once, while in a real specimen one layer after another comes into focus. The living things stand still. Most views with the 100× lens are enlarged from photographs taken with a weaker lens, so they show less detail than a real 100× lens. With a real microscope, also put a drop of immersion oil between the 100× lens and the slide.',
      ],
      id: [
        'Mikroskop majemuk memakai dua lensa secara berurutan. Lensa objektif berada tepat di atas spesimen dan membuat bayangan yang diperbesar; lensa okuler (lensa mata) kemudian memperbesar bayangan itu lagi untuk matamu. Kedua perbesaran itu dikalikan: okuler 10× dengan objektif 40× menghasilkan 10 × 40 = 400×. Cahaya datang dari bawah menembus spesimen, sehingga spesimen harus sangat tipis, dan kebanyakan diwarnai dengan zat pewarna agar bagian-bagiannya tampak jelas di latar yang terang.',
        'Dalam simulasi kamu memilih preparat dan lensa objektif (4×, 10×, 40×, atau 100×), lalu melihat melalui okuler 10×. Mulailah dengan lensa 4×: bidang pandangnya paling lebar, 3,75 mm, sehingga benda mudah ditemukan. Putar pengatur kasar (makrometer) sampai gambar hampir tajam, selesaikan dengan pengatur halus (mikrometer), lalu geser preparat sampai bagian yang kamu inginkan berada di tengah. Setelah itu naikkan lensa satu per satu. Bidang pandang menyempit (1,5 mm dengan lensa 10×, 0,375 mm dengan lensa 40×, 0,15 mm dengan lensa 100×), sehingga benda yang tidak di tengah akan hilang. Gambar juga menjadi lebih gelap dengan lensa 40× dan 100×, jadi tambah cahayanya. Pada perbesaran tinggi putaran kecil saja sudah mengaburkan gambar, karena kedalaman fokusnya sangat dangkal: di sana pakai pengatur halus saja.',
        'Preparat di sini adalah foto sungguhan yang diambil melalui mikroskop, kecuali huruf e yang digambar komputer. Semuanya ditampilkan dengan ukuran sebenarnya, dengan ketelitian sekitar sepuluh persen, sehingga bisa kamu ukur dengan penggaris, dalam mikrometer (µm): 1 mm = 1.000 µm. Beberapa hal lebih sederhana daripada mikroskop sungguhan. Epidermis bawang, apusan darah, jaringan lemak, apusan bakteri, dan tampilan otot perbesaran rendah mengulang satu atau dua foto, jadi sel yang sama muncul berulang. Foto itu datar: memutar pengatur fokus mengaburkan semuanya sekaligus, sedangkan pada spesimen sungguhan lapisan demi lapisan menjadi fokus bergantian. Makhluk hidupnya diam. Sebagian besar tampilan dengan lensa 100× diperbesar dari foto yang diambil dengan lensa lebih lemah, jadi detailnya lebih sedikit daripada lensa 100× sungguhan. Pada mikroskop sungguhan, teteskan juga minyak imersi di antara lensa 100× dan preparat.',
      ],
    },
    figure: {
      caption: {
        en: 'Light passes up through the thin specimen into the objective, which forms an enlarged image; the eyepiece enlarges that image again. The two magnifications multiply. The circles show the field of view and its width on the slide: at ten times the magnification you see only what lies inside the small red ring.',
        id: 'Cahaya naik menembus spesimen tipis ke lensa objektif, yang membentuk bayangan diperbesar; lensa okuler memperbesar bayangan itu lagi. Kedua perbesaran dikalikan. Lingkaran menunjukkan bidang pandang dan lebarnya pada preparat: pada perbesaran sepuluh kali lebih besar kamu hanya melihat yang ada di dalam cincin merah kecil.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        return `
<svg viewBox="0 0 400 344" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Light path through a compound microscope', 'Jalur cahaya dalam mikroskop majemuk')}">
  <style>text{font:13px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}.s{font-size:12px;opacity:.85}.m{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.5}.ray{stroke:#f59e0b;stroke-width:1.5;fill:none;opacity:.9}</style>
  <rect x="80" y="206" width="80" height="12" rx="3" fill="#f59e0b" opacity=".6"/>
  <text x="120" y="234" text-anchor="middle" class="s">${L('light source', 'sumber cahaya')}</text>
  <path d="M100 206 L112 176 M140 206 L128 176" class="ray"/>
  <rect x="70" y="170" width="100" height="6" fill="currentColor" opacity=".35"/>
  <rect x="108" y="166" width="24" height="4" fill="#10b981"/>
  <text x="178" y="176" class="s">${L('thin specimen on slide', 'spesimen tipis di kaca preparat')}</text>
  <ellipse cx="120" cy="136" rx="26" ry="8" fill="#3b82f6" opacity=".45" stroke="#3b82f6"/>
  <text x="178" y="140" class="b" fill="#3b82f6">${L('objective, for example 40×', 'objektif, misalnya 40×')}</text>
  <path d="M112 166 L100 136 L92 92 M128 166 L140 136 L148 92" class="ray"/>
  <line x1="92" y1="92" x2="148" y2="92" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3 2"/>
  <text x="178" y="96" class="s">${L('first enlarged image', 'bayangan pertama (diperbesar)')}</text>
  <ellipse cx="120" cy="56" rx="26" ry="8" fill="#8b5cf6" opacity=".45" stroke="#8b5cf6"/>
  <text x="178" y="60" class="b" fill="#8b5cf6">${L('eyepiece 10×', 'okuler 10×')}</text>
  <path d="M92 92 L110 56 L118 26 M148 92 L130 56 L122 26" class="ray"/>
  <path d="M104 22 Q120 10 136 22 Q120 32 104 22" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="120" cy="22" r="4" fill="currentColor"/>
  <text x="178" y="26" class="s">${L('the eye sees the final image', 'mata melihat bayangan akhir')}</text>
  <rect x="6" y="250" width="158" height="66" rx="6" class="m"/>
  <text x="85" y="269" text-anchor="middle" class="b">${L('total magnification', 'perbesaran total')}</text>
  <text x="85" y="287" text-anchor="middle">= ${L('eyepiece × objective', 'okuler × objektif')}</text>
  <text x="85" y="305" text-anchor="middle" fill="#10b981" class="b">10 × 40 = 400×</text>
  <circle cx="228" cy="272" r="28" class="m"/>
  <g fill="#10b981"><circle cx="228" cy="272" r="1.8"/><circle cx="217" cy="261" r="1.8"/><circle cx="241" cy="262" r="1.8"/><circle cx="214" cy="281" r="1.8"/><circle cx="237" cy="286" r="1.8"/><circle cx="226" cy="253" r="1.8"/><circle cx="225" cy="292" r="1.8"/><circle cx="248" cy="275" r="1.8"/><circle cx="207" cy="270" r="1.8"/></g>
  <circle cx="228" cy="272" r="2.8" fill="none" stroke="#ef4444" stroke-width="1.2"/>
  <path d="M230.5 270.5 L324 248 M230.5 273.5 L324 296" stroke="#ef4444" stroke-width=".8" stroke-dasharray="3 2" fill="none"/>
  <circle cx="338" cy="272" r="28" fill="none" stroke="#ef4444" stroke-width="1.2"/>
  <circle cx="338" cy="272" r="18" fill="#10b981" opacity=".8"/>
  <text x="228" y="317" text-anchor="middle" class="s">total 40×</text>
  <text x="228" y="333" text-anchor="middle" class="s">3${L('.', ',')}75 mm</text>
  <text x="338" y="317" text-anchor="middle" class="s">total 400×</text>
  <text x="338" y="333" text-anchor="middle" class="s">0${L('.', ',')}375 mm</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Total magnification is the eyepiece magnification multiplied by the objective magnification.',
        'Always find and centre the specimen at low power first, then switch to higher power.',
        'Higher magnification shows a smaller area (narrower field of view) and needs more careful focusing (shallower depth of field).',
        'Magnification makes things look bigger; resolution is how fine the detail is, and a light microscope has a limit of about 0.2 micrometres.',
        'Specimens must be thin and are often stained so light can pass through and the parts stand out.',
      ],
      id: [
        'Perbesaran total adalah perbesaran okuler dikalikan perbesaran objektif.',
        'Selalu temukan dan tengahkan spesimen pada perbesaran rendah dulu, baru pindah ke perbesaran lebih tinggi.',
        'Perbesaran lebih tinggi memperlihatkan area lebih kecil (bidang pandang lebih sempit) dan menuntut pemfokusan lebih hati-hati (kedalaman fokus lebih dangkal).',
        'Perbesaran membuat benda tampak lebih besar; resolusi adalah sehalus apa detail yang terlihat, dan mikroskop cahaya punya batas sekitar 0,2 mikrometer.',
        'Spesimen harus tipis dan sering diwarnai agar cahaya bisa menembus dan bagian-bagiannya tampak jelas.',
      ],
    },
    vocabulary: {
      en: [
        ['Objective lens', 'The lens closest to the specimen; microscopes carry several (4×, 10×, 40×, 100×) on a rotating nosepiece.'],
        ['Eyepiece (ocular)', 'The lens you look through, usually 10×.'],
        ['Total magnification', 'How many times larger the image appears: eyepiece × objective.'],
        ['Field of view', 'The circular area of the specimen you can see at once; it gets smaller as magnification increases.'],
        ['Depth of field', 'How much thickness of the specimen is in focus at the same time; it gets shallower at high power.'],
        ['Focus', 'Adjusting the distance between specimen and objective until the image is sharp; coarse for big moves, fine for small ones.'],
        ['Stain', 'A dye added to a specimen so that cell parts show up more clearly.'],
        ['Micrometre (µm)', 'A unit of length: one thousandth of a millimetre (1 mm = 1,000 µm). Cells are measured in micrometres.'],
        ['Resolution', 'The smallest detail a microscope can show as separate; about 0.2 micrometres for light microscopes.'],
      ],
      id: [
        ['Lensa objektif', 'Lensa yang paling dekat dengan spesimen; mikroskop membawa beberapa (4×, 10×, 40×, 100×) pada revolver yang bisa diputar.'],
        ['Lensa okuler', 'Lensa tempat kamu mengintip, biasanya 10×.'],
        ['Perbesaran total', 'Berapa kali lebih besar bayangan tampak: okuler × objektif.'],
        ['Bidang pandang', 'Area lingkaran spesimen yang terlihat sekaligus; semakin kecil saat perbesaran bertambah.'],
        ['Kedalaman fokus', 'Seberapa tebal bagian spesimen yang fokus pada saat yang sama; semakin dangkal pada perbesaran tinggi.'],
        ['Fokus', 'Mengatur jarak spesimen dan objektif sampai bayangan tajam; kasar untuk gerakan besar, halus untuk gerakan kecil.'],
        ['Pewarna', 'Zat warna yang ditambahkan ke spesimen agar bagian sel tampak lebih jelas.'],
        ['Mikrometer (µm)', 'Satuan panjang: seperseribu milimeter (1 mm = 1.000 µm). Pada mikroskop, “mikrometer” juga nama pengatur fokus halus; itu dua hal yang berbeda.'],
        ['Resolusi', 'Detail terkecil yang bisa ditampilkan mikroskop secara terpisah; sekitar 0,2 mikrometer untuk mikroskop cahaya.'],
      ],
    },
    misconceptions: {
      en: [
        ['Higher magnification is always better.', 'At high power you see a tiny area, the image is dimmer and it is harder to focus. Start low to find the specimen; go high only to study a detail you have already centred.'],
        ['Magnification and resolution are the same thing.', 'Magnification only enlarges. If two dots are closer than the microscope can resolve, enlarging them just gives one bigger blurry dot. That is why electron microscopes, not stronger lenses, are needed for viruses.'],
        ['You can see anything if you magnify enough.', 'Light microscopes cannot resolve detail finer than about 0.2 micrometres. Bacteria are visible, but viruses and most cell membranes are not.'],
        ['The microscope image is just the specimen made bigger, the same way round.', 'A compound microscope flips the image: it appears upside down and the wrong way round. Move the slide left and the image moves right. Try it with the letter e and compare the eyepiece with the slide on the stage.'],
      ],
      id: [
        ['Perbesaran lebih tinggi selalu lebih baik.', 'Pada perbesaran tinggi kamu hanya melihat area kecil, gambarnya lebih redup, dan lebih sulit difokuskan. Mulailah dari perbesaran rendah untuk menemukan spesimen; naik ke perbesaran tinggi hanya untuk mengamati detail yang sudah kamu tengahkan.'],
        ['Perbesaran dan resolusi adalah hal yang sama.', 'Perbesaran hanya memperbesar. Jika dua titik lebih dekat daripada yang bisa dipisahkan mikroskop, memperbesarnya hanya menghasilkan satu titik kabur yang lebih besar. Itulah sebabnya virus memerlukan mikroskop elektron, bukan lensa yang lebih kuat.'],
        ['Apa pun bisa terlihat asal perbesarannya cukup.', 'Mikroskop cahaya tidak bisa memisahkan detail yang lebih halus dari sekitar 0,2 mikrometer. Bakteri terlihat, tetapi virus dan sebagian besar membran sel tidak.'],
        ['Bayangan mikroskop hanyalah spesimen yang diperbesar dengan arah yang sama.', 'Mikroskop majemuk membalik bayangan: bayangan tampak terbalik atas-bawah dan kiri-kanan. Geser preparat ke kiri, bayangan bergerak ke kanan. Coba dengan huruf e, lalu bandingkan yang tampak di okuler dengan preparat di meja mikroskop.'],
      ],
    },
    realWorld: {
      en: [
        'Laboratory technicians diagnose malaria by looking for the parasite inside red blood cells on a stained blood smear at 1000× with an oil-immersion objective.',
        'Water quality scientists check pond and tap water under the microscope for algae, protists and other microorganisms.',
        'Robert Hooke used an early microscope to describe the tiny compartments in cork in 1665 and gave them the name "cells".',
        'Pathologists examine thin, stained slices of tissue to tell healthy cells from cancer cells.',
      ],
      id: [
        'Petugas laboratorium mendiagnosis malaria dengan mencari parasit di dalam sel darah merah pada apusan darah yang diwarnai, pada perbesaran 1000× dengan objektif minyak imersi.',
        'Ilmuwan kualitas air memeriksa air kolam dan air keran di bawah mikroskop untuk mencari alga, protista, dan mikroorganisme lain.',
        'Robert Hooke memakai mikroskop awal untuk menggambarkan ruang-ruang kecil pada gabus pada 1665 dan menamainya "sel".',
        'Ahli patologi memeriksa irisan jaringan tipis yang diwarnai untuk membedakan sel sehat dari sel kanker.',
      ],
    },
    questions: {
      en: [
        { q: 'You are using the 10× eyepiece and switch from the 4× to the 40× objective. What is the total magnification before and after?', a: 'Before: 10 × 4 = 40×. After: 10 × 40 = 400×. The total went up ten times, so the area you can see shrank a lot, which is why you centre the specimen first.' },
        { q: 'At a total magnification of 400× a cheek cell appears about 20 mm wide in the image. Roughly how wide is the real cell?', a: 'Real size = image size ÷ magnification = 20 mm ÷ 400 = 0.05 mm, which is 50 micrometres. That is a typical size for a cheek cell.' },
        { q: 'Why does a small turn of the fine focus knob blur the image with the 100× lens, but not with the 4× lens?', a: 'Depth of field gets shallower as magnification rises: only a very thin layer is in focus at once. A small turn moves the specimen out of that layer with the 100× lens but not with the 4× lens. That is why a microscope has a fine knob for tiny movements.' },
      ],
      id: [
        { q: 'Kamu memakai okuler 10× dan berpindah dari objektif 4× ke 40×. Berapa perbesaran total sebelum dan sesudahnya?', a: 'Sebelum: 10 × 4 = 40×. Sesudah: 10 × 40 = 400×. Totalnya naik sepuluh kali, sehingga area yang terlihat menyusut banyak; karena itu spesimen ditengahkan dulu.' },
        { q: 'Pada perbesaran total 400× sebuah sel pipi tampak selebar sekitar 20 mm pada bayangan. Berapa kira-kira lebar sel sesungguhnya?', a: 'Ukuran nyata = ukuran bayangan ÷ perbesaran = 20 mm ÷ 400 = 0,05 mm, yaitu 50 mikrometer. Itu ukuran yang wajar untuk sel pipi.' },
        { q: 'Mengapa putaran kecil pengatur halus mengaburkan bayangan dengan lensa 100×, tetapi tidak dengan lensa 4×?', a: 'Kedalaman fokus semakin dangkal saat perbesaran naik: hanya lapisan yang sangat tipis yang fokus sekaligus. Putaran kecil sudah menggeser spesimen keluar dari lapisan itu dengan lensa 100×, tetapi tidak dengan lensa 4×. Itulah sebabnya mikroskop punya pengatur halus untuk gerakan yang sangat kecil.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Choose the 40× lens and read the width of the view. A student counts 10 cells side by side across it. How wide is one cell?', options: [
          { text: 'About 37.5 µm', right: true, why: 'The view is 375 µm wide and holds 10 cells: 375 ÷ 10 = 37.5 µm.' },
          { text: 'About 375 µm', why: 'That is the width of the whole view, not of one cell. Share it among the 10 cells.' },
          { text: 'About 3,750 µm', why: 'That is 375 × 10. Ten cells share the view, so divide.' },
        ] },
        { q: 'You see an amoeba at the left edge of the view. Which way do you move the slide to bring it to the middle?', options: [
          { text: 'To the right, because the amoeba has to go to the right', why: 'The microscope turns the picture round: when the slide goes right, the picture goes left, and the amoeba leaves the view.' },
          { text: 'To the left', right: true, why: 'The picture moves the other way than the slide. When the slide goes left, the amoeba goes right, to the middle.' },
          { text: 'It does not matter, a stronger lens will show it', why: 'A stronger lens shows only the middle of the view. Something at the edge disappears.' },
        ] },
        { q: 'A friend sees a hair sharp at the edge of the view with the 4× lens, changes straight to the 40× lens and finds nothing. What is the best explanation?', options: [
          { text: 'A hair is too small for a 40× lens', why: 'A stronger lens shows smaller things, and a hair was already visible with the weak lens.' },
          { text: 'The hair lies outside the new view, which is ten times narrower', right: true, why: 'The view shrinks from 3.75 mm to 0.375 mm. First centre the hair, then change the lens.' },
          { text: 'The slide moved when the lens was changed', why: 'It need not have moved at all: the view itself became ten times narrower, so the edge is no longer in it.' },
        ] },
        { q: 'Why does the picture get darker when you change from the 10× lens to the 100× lens and leave the lamp as it is?', options: [
          { text: 'The lamp gives less light', why: 'The lamp did not change. Look at what the lens does with the light.' },
          { text: 'The specimen gets thicker', why: 'The specimen is the same; only the lens changed.' },
          { text: 'The light from a much smaller spot is spread over the whole picture', right: true, why: 'The view is ten times narrower, so far less light comes from it, and it has to fill a picture of the same size.' },
        ] },
      ],
      id: [
        { q: 'Pilih lensa 40× dan baca lebar bidang pandangnya. Seorang siswa menghitung 10 sel berdampingan dari tepi ke tepi. Berapa lebar satu sel?', options: [
          { text: 'Sekitar 37,5 µm', right: true, why: 'Lebar bidang pandang 375 µm dan berisi 10 sel: 375 ÷ 10 = 37,5 µm.' },
          { text: 'Sekitar 375 µm', why: 'Itu lebar seluruh bidang pandang, bukan lebar satu sel. Bagilah untuk 10 sel.' },
          { text: 'Sekitar 3.750 µm', why: 'Itu hasil 375 × 10. Sepuluh sel berbagi satu bidang pandang, jadi harus dibagi.' },
        ] },
        { q: 'Kamu melihat amuba di tepi kiri bidang pandang. Ke mana preparat harus digeser agar amuba berada di tengah?', options: [
          { text: 'Ke kanan, karena amubanya harus ke kanan', why: 'Mikroskop membalik bayangan: saat preparat ke kanan, bayangan ke kiri, dan amuba malah keluar dari bidang pandang.' },
          { text: 'Ke kiri', right: true, why: 'Bayangan bergerak berlawanan arah dengan preparat. Saat preparat ke kiri, amuba bergerak ke kanan, ke tengah.' },
          { text: 'Tidak penting, lensa yang lebih kuat pasti memperlihatkannya', why: 'Lensa yang lebih kuat hanya memperlihatkan bagian tengah. Benda di tepi akan hilang.' },
        ] },
        { q: 'Temanmu melihat sehelai rambut dengan tajam di tepi bidang pandang lensa 4×, langsung pindah ke lensa 40×, lalu tidak menemukan apa-apa. Apa penjelasan yang paling tepat?', options: [
          { text: 'Rambut terlalu kecil untuk lensa 40×', why: 'Lensa yang lebih kuat justru memperlihatkan benda yang lebih kecil, dan rambut itu sudah terlihat dengan lensa lemah.' },
          { text: 'Rambut itu berada di luar bidang pandang yang baru, yang sepuluh kali lebih sempit', right: true, why: 'Bidang pandang menyempit dari 3,75 mm menjadi 0,375 mm. Tengahkan dulu rambutnya, baru ganti lensa.' },
          { text: 'Preparatnya bergeser saat lensa diganti', why: 'Preparat tidak perlu bergeser: bidang pandangnya sendiri menjadi sepuluh kali lebih sempit, sehingga bagian tepi tidak lagi terlihat.' },
        ] },
        { q: 'Mengapa gambar menjadi lebih gelap saat kamu pindah dari lensa 10× ke lensa 100× tanpa mengubah lampunya?', options: [
          { text: 'Lampunya memberi lebih sedikit cahaya', why: 'Lampunya tidak berubah. Pikirkan apa yang dilakukan lensa terhadap cahaya itu.' },
          { text: 'Spesimennya menjadi lebih tebal', why: 'Spesimennya tetap sama; hanya lensanya yang diganti.' },
          { text: 'Cahaya dari bagian yang jauh lebih kecil disebar ke seluruh gambar', right: true, why: 'Bidang pandangnya sepuluh kali lebih sempit, jadi cahaya yang datang dari sana jauh lebih sedikit, padahal harus memenuhi gambar yang sama besar.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students find a specimen with the weakest lens, focus and centre it, change up lens by lens, and estimate the size of a cell from the width of the view.',
        time: 'One lesson of 40 minutes: 5 before, 25 with the sim, 10 after.',
        before: [
          'Show a real microscope, or a picture of one, and name the eyepiece, the objectives, the stage and the two focus knobs.',
          'Remind the class that 1 mm = 1,000 µm. Let everyone write the lab prediction down.',
        ],
        during: [
          'Start with the letter e: students describe what is odd about it before anyone explains it.',
          'Then the onion skin and the lab. Ask pairs: “What will happen to the part at the edge when you change the lens?”',
          'Fast pairs look for a white cell in the blood or for the amoeba in the pond water.',
        ],
        after: [
          'Collect the cell widths on the board. Why do they differ? (Cells differ, and counting half cells is a choice.)',
          'If you have real microscopes, students now do the same steps with a real onion skin. The sim prepares for that; it does not replace it.',
        ],
        answers: [
          'Prediction: an onion cell in this slide is narrower than a hair, about 30 to 45 µm on its narrow side. Along its length it is several times longer.',
          'Letter e: it stands on its head and is turned left to right; when the slide goes right, the picture goes left.',
          'Amoeba: it stays in view only if it was in the middle, because the view goes from 3.75 mm to 0.375 mm.',
          'White blood cell: it has a dark purple nucleus, often in lobes; human red cells have none.',
          'Fine knob: with the 40× lens the picture blurs far sooner. The sharp layer is about 1.3 µm thick, against about 54 µm with the 4× lens.',
        ],
        listen: '“The strongest lens is the best one.” Ask what the student can still see of the whole specimen with it, and how it was found in the first place.',
        oneDevice: 'Project the sim. Students take turns as the “hands” at the device; the class gives the orders (left, right, coarse, fine) and has to think in mirror image. Everyone counts the cells on the projection and writes them on the printed worksheet.',
      },
      id: {
        goal: 'Siswa menemukan spesimen dengan lensa terlemah, memfokuskan dan menengahkannya, menaikkan lensa satu per satu, lalu memperkirakan ukuran sel dari lebar bidang pandang.',
        time: 'Satu pertemuan 40 menit: 5 menit sebelum, 25 menit dengan simulasi, 10 menit sesudahnya.',
        before: [
          'Tunjukkan mikroskop sungguhan atau gambarnya, lalu sebutkan okuler, objektif, meja preparat, dan kedua pengatur fokus.',
          'Ingatkan bahwa 1 mm = 1.000 µm. Minta semua siswa menuliskan prediksi lab.',
        ],
        during: [
          'Mulailah dengan huruf e: siswa menggambarkan apa yang aneh sebelum ada yang menjelaskan.',
          'Lanjutkan dengan epidermis bawang dan labnya. Tanyakan pada tiap pasangan: “Apa yang terjadi pada bagian di tepi saat lensa diganti?”',
          'Pasangan yang cepat selesai mencari sel darah putih pada apusan darah atau amuba pada air kolam.',
        ],
        after: [
          'Kumpulkan hasil lebar sel di papan tulis. Mengapa berbeda-beda? (Ukuran sel memang beragam, dan sel yang terpotong bisa dihitung atau tidak.)',
          'Jika ada mikroskop sungguhan, siswa kini melakukan langkah yang sama dengan epidermis bawang sungguhan. Simulasi ini mempersiapkan kegiatan itu, bukan menggantikannya.',
        ],
        answers: [
          'Prediksi: sel bawang pada preparat ini lebih sempit daripada rambut, sekitar 30 sampai 45 µm pada sisi sempitnya. Panjangnya beberapa kali lipat.',
          'Huruf e: terbalik atas-bawah dan kiri-kanan; saat preparat digeser ke kanan, bayangan bergerak ke kiri.',
          'Amuba: tetap terlihat hanya jika tadi berada di tengah, karena bidang pandang menyempit dari 3,75 mm menjadi 0,375 mm.',
          'Sel darah putih: punya inti berwarna ungu tua, sering berlobus; sel darah merah manusia tidak punya inti.',
          'Pengatur halus: dengan lensa 40× gambar jauh lebih cepat kabur. Lapisan yang tajam tebalnya hanya sekitar 1,3 µm, dibandingkan sekitar 54 µm dengan lensa 4×.',
        ],
        listen: '“Lensa yang paling kuat adalah yang terbaik.” Tanyakan seberapa banyak bagian spesimen yang masih terlihat dengan lensa itu, dan bagaimana tadi spesimennya ditemukan.',
        oneDevice: 'Proyeksikan simulasinya. Siswa bergantian menjadi “tangan” di perangkat; kelas memberi perintah (kiri, kanan, kasar, halus) dan harus berpikir terbalik. Semua siswa menghitung sel pada proyeksi dan mencatatnya di lembar kerja cetak.',
      },
    },
  },
};
