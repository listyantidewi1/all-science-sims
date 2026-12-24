// Long-form text for the sim page aside, kept out of manifest.js.
/** Keeps every number and its unit on one line. */
const keep = (v) => (typeof v === 'string' ? v.replace(/(\d) (?=(?:Hz)(?![A-Za-z]))/g, '$1\u00a0')
  : Array.isArray(v) ? v.map(keep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, keep(x)])) : v);
export default keep({
  objectives: {
    en: [
      'Read the steps of a scale on a keyboard as whole steps and half steps.',
      'Find out what stays the same and what changes when a scale starts on another note.',
      'Work out the frequency of a note from another note.',
      'Compare slendro and pelog, measured on gamelan instruments, with the keys of a piano.',
    ],
    id: [
      'Membaca langkah-langkah tangga nada pada papan tuts sebagai satu nada dan setengah nada.',
      'Menemukan apa yang tetap dan apa yang berubah jika tangga nada dimulai dari nada lain.',
      'Menghitung frekuensi suatu nada dari nada yang lain.',
      'Membandingkan slendro dan pelog, yang diukur pada alat gamelan, dengan tuts piano.',
    ],
  },
  tryThis: {
    en: [
      'Choose C major and press “Play a tune”. Change the scale to natural minor and play the same tune. Which notes of the tune have changed? Point at their keys.',
      'Choose C major, then “My own scale”. Change it until the steps are 1 ½ 1 1 1 ½ 1. How many notes did you have to move, and which name does the sim show for your scale?',
      'Choose the two pelog instruments one after the other. Between which tones are the large steps, and between which are the small ones? What do the two instruments have in common, and what not?',
    ],
    id: [
      'Pilih C mayor dan tekan “Mainkan lagu”. Ganti tangga nadanya menjadi minor asli dan mainkan lagu yang sama. Nada mana pada lagu itu yang berubah? Tunjukkan tutsnya.',
      'Pilih C mayor, lalu “Tangga nadaku sendiri”. Ubahlah sampai langkahnya menjadi 1 ½ 1 1 1 ½ 1. Berapa nada yang harus kamu pindahkan, dan nama apa yang ditampilkan simulasi untuk tangga nadamu?',
      'Pilih kedua alat musik pelog bergantian. Di antara nada mana langkahnya besar, dan di antara nada mana langkahnya kecil? Apa persamaan kedua alat itu, dan apa bedanya?',
    ],
  },
  learn: {
    background: {
      en: [
        'A note is a vibration. The more vibrations in a second, the higher the note sounds. This number is the frequency, and its unit is the hertz (Hz). When the frequency doubles, we hear “the same note, but higher”. This distance is an octave. A piano divides every octave into twelve equal parts, the half steps. Each half step makes the frequency 1.0595 times as large, because this number multiplied by itself twelve times gives 2. Pianos are tuned from the note A4 with 440 Hz. Three half steps higher lies C5: 440 × 1.0595 × 1.0595 × 1.0595 = 523 Hz.',
        'A scale is a choice of notes inside the octave, in order. What gives a scale its sound is the row of steps from one note to the next. One half step leads to the very next key, no matter whether it is black or white. A whole step is two half steps. Between two white keys without a black key in the middle there is only a half step. In a scale with seven notes every letter is used once. For this reason the same black key has two names, for example A♯ and B♭.',
        'The first note is the home of a melody. If you keep the same keys but make another note the home, you get another row of steps. Such scales are called modes. Dorian, Phrygian, Lydian, Mixolydian and Locrian are names from old church music. Many people say that major sounds bright and minor sounds sad. That is a habit of the music around us, not a law.',
        'Slendro and pelog are the two tone systems (laras) of Javanese gamelan. Slendro has five tones in an octave, with steps that are all rather large and almost equal. Pelog has seven, with small and large steps, and a piece mostly uses five of them. Their tones are not wrong piano notes: they are other notes. There is no standard tuning. The maker tunes each set, usually by ear, and so every gamelan has its own sound. The sim shows four instruments that were measured at Indonesian universities. School books often write slendro as do re mi sol la and pelog as do mi fa sol si. That is only the nearest way to write them for a piano.',
        'The sounds here are computed, not recorded. The high notes of a real piano are tuned a little higher than calculated, and the low ones a little lower. In a gamelan the octave is often not exactly twice the frequency either. Sources of the measurements: Sanjaya and Mitrayana (UGM, 2014) and Aisah, Abdullatif and Hartono (Unsoed, 2022) for slendro; Firdaus and Swastika (UNSIQ, 2018) and Mitrayana and Cytasari (UGM, 2014) for pelog.',
      ],
      id: [
        'Nada adalah getaran. Makin banyak getaran dalam satu detik, makin tinggi nadanya. Banyaknya getaran itu disebut frekuensi, dengan satuan hertz (Hz). Jika frekuensinya menjadi dua kali, kita mendengar “nada yang sama, tetapi lebih tinggi”. Jarak ini disebut satu oktaf. Piano membagi setiap oktaf menjadi dua belas bagian yang sama, yaitu setengah nada. Setiap setengah nada membuat frekuensi menjadi 1,0595 kali, karena angka ini jika dikalikan dengan dirinya sendiri sampai dua belas kali menghasilkan 2. Piano berpatokan pada nada A4 dengan 440 Hz. Tiga kali setengah nada lebih tinggi ada C5: 440 × 1,0595 × 1,0595 × 1,0595 = 523 Hz.',
        'Tangga nada adalah pilihan beberapa nada di dalam satu oktaf, disusun berurutan. Yang membentuk bunyi khas tangga nada adalah deretan langkah dari satu nada ke nada berikutnya. Setengah nada membawa kita ke tuts tepat di sebelahnya, baik hitam maupun putih. Satu nada sama dengan dua kali setengah nada. Di antara dua tuts putih yang tidak diselingi tuts hitam, jaraknya hanya setengah nada. Dalam tangga nada dengan tujuh nada, setiap huruf dipakai satu kali. Karena itu satu tuts hitam punya dua nama, misalnya A♯ dan B♭.',
        'Nada pertama adalah rumah bagi sebuah melodi. Jika tutsnya tetap sama tetapi nada lain dijadikan rumah, deretan langkahnya menjadi lain. Tangga nada seperti ini disebut mode. Dorian, Phrygian, Lydian, Mixolydian, dan Locrian adalah nama dari musik gereja kuno. Banyak orang berkata bahwa mayor terdengar cerah dan minor terdengar sedih. Itu kebiasaan dari musik di sekitar kita, bukan hukum.',
        'Slendro dan pelog adalah dua laras gamelan Jawa. Slendro mempunyai lima nada dalam satu oktaf, dengan langkah yang semuanya agak besar dan hampir sama. Pelog mempunyai tujuh nada, dengan langkah kecil dan besar, dan satu lagu biasanya memakai lima di antaranya. Nada-nadanya bukan nada piano yang salah, melainkan nada yang lain. Tidak ada larasan baku. Pembuatnya melaras setiap perangkat, biasanya dengan telinga, sehingga setiap gamelan punya bunyi khas sendiri. Simulasi ini menampilkan empat alat musik yang diukur di perguruan tinggi di Indonesia. Buku sekolah sering menuliskan slendro sebagai do re mi sol la dan pelog sebagai do mi fa sol si. Itu hanya cara terdekat untuk menuliskannya bagi piano.',
        'Bunyi di sini dihitung oleh komputer, bukan rekaman. Nada tinggi pada piano asli dilaras sedikit lebih tinggi daripada hasil hitungan, dan nada rendahnya sedikit lebih rendah. Pada gamelan, oktaf juga sering tidak tepat dua kali frekuensinya. Sumber pengukuran: Sanjaya dan Mitrayana (UGM, 2014) serta Aisah, Abdullatif, dan Hartono (Unsoed, 2022) untuk slendro; Firdaus dan Swastika (UNSIQ, 2018) serta Mitrayana dan Cytasari (UGM, 2014) untuk pelog.',
      ],
    },
    figure: {
      caption: {
        en: 'Two notes during the same hundredth of a second. The lower one, A3, vibrates 220 times in a second, so 2.2 waves fit in. A4 vibrates 440 times in a second, so 4.4 waves fit in. Twice the frequency is one octave.',
        id: 'Dua nada selama seperseratus detik yang sama. Nada yang lebih rendah, A3, bergetar 220 kali dalam satu detik, sehingga muat 2,2 gelombang. A4 bergetar 440 kali dalam satu detik, sehingga muat 4,4 gelombang. Dua kali frekuensi berarti satu oktaf.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), x0 = 16, w = 348;
        const wave = (y, n, c) => `<path d="M${Array.from({ length: 121 }, (_, i) => `${(x0 + (w * i) / 120).toFixed(1)} ${(y - 34 * Math.sin((2 * Math.PI * n * i) / 120)).toFixed(1)}`).join('L')}" fill="none" stroke="${c}" stroke-width="3"/><path d="M${x0} ${y}H${x0 + w}" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/>`;
        const one = (y, n, c) => `<path d="M${x0} ${y - 6}V${y + 6}M${x0} ${y}H${x0 + w / n}M${x0 + w / n} ${y - 6}V${y + 6}" stroke="${c}" stroke-width="2" fill="none"/>`;
        return `
<svg viewBox="0 0 380 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Two waves over one hundredth of a second. A3 with 220 hertz makes 2.2 waves, A4 with 440 hertz makes 4.4 waves.', 'Dua gelombang selama seperseratus detik. A3 dengan 220 hertz membuat 2,2 gelombang, A4 dengan 440 hertz membuat 4,4 gelombang.')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}</style>
  <text x="${x0}" y="22" class="b">A4: 440 Hz</text>
  ${wave(74, 4.4, '#c2571a')}${one(124, 4.4, '#c2571a')}
  <text x="${x0 + w / 4.4 + 10}" y="129">${L('one wave', 'satu gelombang')}</text>
  <text x="${x0}" y="172" class="b">A3: 220 Hz</text>
  ${wave(224, 2.2, '#1d7a8c')}${one(274, 2.2, '#1d7a8c')}
  <text x="${x0 + w / 2.2 + 10}" y="279">${L('one wave', 'satu gelombang')}</text>
  <path d="M${x0} 316H${x0 + w}M${x0} 309v14M${x0 + w} 309v14" stroke="currentColor" stroke-width="1.5"/>
  <text x="190" y="344" text-anchor="middle">${L('one hundredth of a second', 'seperseratus detik')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'One octave higher means twice the frequency. On a piano this distance is cut into twelve equal half steps.',
        'A scale is known by its row of steps, not by the colour of the keys.',
        'Another first note with the same keys gives another scale. These scales are called modes.',
        'The feeling of a tune can change when one or two notes of its scale move by a half step.',
        'Slendro and pelog are tone systems of their own. Each gamelan is tuned for itself, so their tones lie between and beside the piano keys.',
      ],
      id: [
        'Satu oktaf lebih tinggi berarti dua kali frekuensinya. Pada piano, jarak ini dibagi menjadi dua belas bagian yang sama, yaitu setengah nada.',
        'Tangga nada dikenali dari deretan langkahnya, bukan dari warna tutsnya.',
        'Nada pertama yang lain dengan tuts yang sama menghasilkan tangga nada yang lain. Tangga nada seperti ini disebut mode.',
        'Suasana sebuah lagu dapat berubah jika satu atau dua nada dalam tangga nadanya bergeser setengah nada.',
        'Slendro dan pelog adalah laras tersendiri. Setiap gamelan dilaras untuk dirinya sendiri, sehingga nadanya berada di antara atau di samping nada piano.',
      ],
    },
    vocabulary: {
      en: [
        ['Frequency', 'The number of vibrations in one second. Its unit is the hertz (Hz).'],
        ['Octave', 'The distance to the note with twice the frequency.'],
        ['Half step (semitone)', 'The distance from one piano key to the very next one, black or white.'],
        ['Whole step (whole tone)', 'Two half steps.'],
        ['Scale', 'Notes of an octave in order, chosen by a row of steps.'],
        ['Mode', 'A scale that uses the notes of another scale but begins on another one of them.'],
        ['Sharp ♯ and flat ♭', '♯ raises a note by a half step, ♭ lowers it by a half step.'],
        ['Laras', 'The Javanese word for tuning and tone system: slendro or pelog.'],
        ['Saron and gambang', 'Gamelan instruments. The saron has metal bars, in many sets bronze. The gambang has wooden ones.'],
      ],
      id: [
        ['Frekuensi', 'Banyaknya getaran dalam satu detik. Satuannya hertz (Hz).'],
        ['Oktaf', 'Jarak ke nada yang frekuensinya dua kali lipat.'],
        ['Setengah nada', 'Jarak dari satu tuts piano ke tuts tepat di sebelahnya, hitam atau putih.'],
        ['Satu nada', 'Dua kali setengah nada.'],
        ['Tangga nada', 'Nada-nada dalam satu oktaf yang disusun berurutan menurut deretan langkah tertentu.'],
        ['Mode', 'Tangga nada yang memakai nada-nada dari tangga nada lain, tetapi dimulai dari nada yang berbeda.'],
        ['Kres ♯ dan mol ♭', '♯ menaikkan nada setengah nada, ♭ menurunkan nada setengah nada.'],
        ['Laras', 'Susunan nada dan penyetelan dalam gamelan: slendro atau pelog.'],
        ['Saron dan gambang', 'Alat musik gamelan. Bilah saron dari logam, sering dari perunggu. Bilah gambang dari kayu.'],
      ],
    },
    misconceptions: {
      en: [
        ['“Between two white keys there is always a whole step.”', 'Look for the black key. Between E and F and between B and C there is none, so the step is only a half step.'],
        ['“Major is happy and minor is sad.”', 'Often, but not always. Fast dance tunes in minor can be cheerful, and slow songs in major can be sad. Speed, rhythm and words matter too.'],
        ['“C♯ and D♭ are two different keys.”', 'On a piano they are one key with one frequency. The name depends on the scale, so that every letter comes once.'],
        ['“A gamelan is out of tune.”', 'It is tuned with great care, but to slendro or pelog. Compared with a gamelan, the piano would be the one that does not fit.'],
        ['“Slendro is do re mi sol la.”', 'This is a way to write slendro for instruments with piano notes. The slendro steps measured here are all between 1.0 and 1.3, while do re mi sol la has steps of 1 and of 1½.'],
      ],
      id: [
        ['“Jarak antara dua tuts putih selalu satu nada.”', 'Carilah tuts hitamnya. Di antara E dan F serta di antara B dan C tidak ada tuts hitam, jadi jaraknya hanya setengah nada.'],
        ['“Mayor itu gembira dan minor itu sedih.”', 'Sering begitu, tetapi tidak selalu. Musik tari yang cepat dalam minor bisa terdengar riang, dan lagu mayor yang lambat bisa terdengar sedih. Kecepatan, irama, dan lirik juga berpengaruh.'],
        ['“C♯ dan D♭ adalah dua tuts yang berbeda.”', 'Pada piano, keduanya satu tuts dengan satu frekuensi. Namanya bergantung pada tangga nadanya, supaya setiap huruf muncul satu kali.'],
        ['“Gamelan itu sumbang.”', 'Gamelan dilaras dengan sangat teliti, tetapi menurut slendro atau pelog. Jika dibandingkan dengan gamelan, justru pianolah yang tidak cocok.'],
        ['“Slendro sama dengan do re mi sol la.”', 'Itu cara menuliskan slendro untuk alat musik dengan nada piano. Langkah slendro yang diukur di sini semuanya antara 1,0 dan 1,3, sedangkan do re mi sol la mempunyai langkah 1 dan 1½.'],
      ],
    },
    realWorld: {
      en: [
        'Old angklung are tuned to slendro or pelog. In 1938 Daeng Soetigna, a teacher from West Java, made angklung that are tuned to do re mi, so that they could play together with other instruments.',
        'On a guitar every fret is a half step. At the twelfth fret the string is half as long, and it sounds an octave higher.',
        'Because each gamelan is tuned for itself, a bar from one set usually does not fit into another set.',
        'Singers and violinists can sing or play the pitches between the piano keys. That is why they can follow a gamelan, and a piano cannot.',
      ],
      id: [
        'Angklung lama dilaras slendro atau pelog. Pada tahun 1938 Daeng Soetigna, seorang guru dari Jawa Barat, membuat angklung dengan nada do re mi, sehingga dapat dimainkan bersama alat musik lain.',
        'Pada gitar, setiap fret berjarak setengah nada. Di fret kedua belas, senarnya tinggal setengah panjangnya, dan bunyinya satu oktaf lebih tinggi.',
        'Karena setiap gamelan dilaras untuk dirinya sendiri, bilah dari satu perangkat biasanya tidak cocok dipasang di perangkat lain.',
        'Penyanyi dan pemain biola dapat membunyikan nada di antara tuts piano. Karena itu mereka dapat mengikuti gamelan, sedangkan piano tidak.',
      ],
    },
    questions: {
      en: [
        { q: 'The note A4 has 440 Hz. What are the frequencies of A5 and A3? How do you know without the sim?', a: 'A5 has 880 Hz and A3 has 220 Hz. One octave up is times two, one octave down is divided by two.' },
        { q: 'Why does a black key have two names, and how do you choose between them?', a: 'It lies a half step above one white key and a half step below the next one. In a scale of seven notes every letter should come once, so you take the name whose letter is still missing.' },
        { q: 'A band wants to play a pelog piece on a piano and a saron together. What will happen? Suggest a solution.', a: 'Most tones of the saron lie between two keys, so many notes would clash. The band could use instruments that can bend notes, such as voice or violin, set an electronic keyboard to the measured tones, or let piano and saron take turns.' },
      ],
      id: [
        { q: 'Nada A4 mempunyai frekuensi 440 Hz. Berapa frekuensi A5 dan A3? Bagaimana kamu tahu tanpa simulasi?', a: 'A5 880 Hz dan A3 220 Hz. Naik satu oktaf berarti dikali dua, turun satu oktaf berarti dibagi dua.' },
        { q: 'Mengapa satu tuts hitam punya dua nama, dan bagaimana memilihnya?', a: 'Tuts itu terletak setengah nada di atas satu tuts putih dan setengah nada di bawah tuts putih berikutnya. Dalam tangga nada dengan tujuh nada, setiap huruf sebaiknya muncul satu kali, jadi pilih nama dengan huruf yang belum dipakai.' },
        { q: 'Sebuah kelompok musik ingin memainkan lagu pelog dengan piano dan saron bersama-sama. Apa yang akan terjadi? Usulkan jalan keluarnya.', a: 'Sebagian besar nada saron terletak di antara dua tuts, sehingga banyak nada akan bertabrakan. Kelompok itu bisa memakai alat yang nadanya dapat digeser, misalnya suara atau biola, menyetel papan tuts elektronik ke nada hasil pengukuran, atau memainkan piano dan saron bergantian.' },
      ],
    },
    quiz: {
      en: [
        { q: 'In the sim, choose natural minor starting on A and press the key C inside this scale. What frequency does it show?', options: [
          { text: '440.0 Hz', why: 'That is the first note, A4. C is three half steps higher.' },
          { text: '523.3 Hz', why: 'C5 is three half steps above A4: 440 × 1.0595 × 1.0595 × 1.0595 = 523 Hz.', right: true },
          { text: '261.6 Hz', why: 'That is C4, one octave lower. It lies below the first note of this scale.' },
          { text: '880.0 Hz', why: 'That is A5, the last note, with twice the frequency of A4.' },
        ] },
        { q: 'A guitar string sounds with 330 Hz. A finger at the twelfth fret raises it by twelve half steps. Which frequency do you expect?', options: [
          { text: '342 Hz', why: 'A half step does not add 1 Hz. It multiplies the frequency.' },
          { text: '165 Hz', why: 'That would be an octave lower. A shorter string sounds higher.' },
          { text: '660 Hz', why: 'Twelve half steps are one octave, and that doubles the frequency.', right: true },
        ] },
        { q: 'Rani writes a scale of seven notes: F G A A♯ C D E. The keys are right. What should she change?', options: [
          { text: 'She should write B♭ and not A♯, so that every letter comes once.', why: 'A♯ and B♭ are the same key. With B♭ the letters are F G A B C D E.', right: true },
          { text: 'Nothing, because A♯ and B♭ are the same key.', why: 'The sound is the same, but now the letter A comes twice and B is missing. That is hard to read.' },
          { text: 'She should play the white key B.', why: 'That is another note, a half step higher, and gives another scale.' },
        ] },
        { q: 'Dimas plays a saron next to a piano and says: “The saron is out of tune.” What is the best answer?', options: [
          { text: '“Yes, its maker did not measure well.”', why: 'The maker tunes it with care, but not to the piano.' },
          { text: '“The metal has become old, and that is why it fits no longer.”', why: 'Bars can change a little with time, but a new saron does not fit the piano either.' },
          { text: '“You only need to begin on another piano key.”', why: 'The steps are different as well, so no beginning makes all the tones fit.' },
          { text: '“It is tuned to another tone system, together with its own gamelan.”', why: 'Slendro and pelog have other steps than the piano, and each gamelan is tuned for itself.', right: true },
        ] },
      ],
      id: [
        { q: 'Di simulasi, pilih minor asli yang dimulai dari A dan tekan tuts C di dalam tangga nada itu. Berapa frekuensi yang ditampilkan?', options: [
          { text: '440,0 Hz', why: 'Itu nada pertama, A4. C tiga kali setengah nada lebih tinggi.' },
          { text: '523,3 Hz', why: 'C5 tiga kali setengah nada di atas A4: 440 × 1,0595 × 1,0595 × 1,0595 = 523 Hz.', right: true },
          { text: '261,6 Hz', why: 'Itu C4, satu oktaf lebih rendah. Letaknya di bawah nada pertama tangga nada ini.' },
          { text: '880,0 Hz', why: 'Itu A5, nada terakhir, dengan frekuensi dua kali A4.' },
        ] },
        { q: 'Senar gitar berbunyi dengan frekuensi 330 Hz. Jari di fret kedua belas menaikkannya dua belas kali setengah nada. Berapa frekuensinya sekarang?', options: [
          { text: '342 Hz', why: 'Setengah nada tidak menambah 1 Hz. Setengah nada mengalikan frekuensinya.' },
          { text: '165 Hz', why: 'Itu satu oktaf lebih rendah. Senar yang lebih pendek berbunyi lebih tinggi.' },
          { text: '660 Hz', why: 'Dua belas kali setengah nada adalah satu oktaf, dan frekuensinya menjadi dua kali.', right: true },
        ] },
        { q: 'Rani menulis tangga nada dengan tujuh nada: F G A A♯ C D E. Tutsnya sudah benar. Apa yang sebaiknya diubah?', options: [
          { text: 'Tulislah B♭, bukan A♯, supaya setiap huruf muncul satu kali.', why: 'A♯ dan B♭ adalah tuts yang sama. Dengan B♭, hurufnya menjadi F G A B C D E.', right: true },
          { text: 'Tidak ada, karena A♯ dan B♭ tuts yang sama.', why: 'Bunyinya sama, tetapi sekarang huruf A muncul dua kali dan B tidak ada. Itu sulit dibaca.' },
          { text: 'Mainkan tuts putih B.', why: 'Itu nada lain, setengah nada lebih tinggi, dan menghasilkan tangga nada lain.' },
        ] },
        { q: 'Dimas memainkan saron di samping piano dan berkata: “Saronnya sumbang.” Apa jawaban yang paling tepat?', options: [
          { text: '“Ya, pembuatnya kurang teliti mengukur.”', why: 'Pembuatnya melaras dengan teliti, tetapi bukan menurut piano.' },
          { text: '“Logamnya sudah tua, jadi tidak cocok lagi.”', why: 'Nada bilah memang bisa sedikit berubah, tetapi saron baru pun tidak cocok dengan piano.' },
          { text: '“Mulai saja dari tuts piano yang lain.”', why: 'Langkah-langkahnya juga berbeda, jadi dari tuts mana pun tidak semua nadanya cocok.' },
          { text: '“Saron dilaras menurut laras lain, bersama gamelannya sendiri.”', why: 'Langkah slendro dan pelog berbeda dengan langkah piano, dan setiap gamelan dilaras untuk dirinya sendiri.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students explain with two rows of their table that a scale is made by its steps, and that slendro and pelog are tone systems of their own.',
        time: 'One lesson of 40 minutes. For primary classes, use two lessons: major and the other scales first, slendro and pelog in the second.',
        before: ['Try the sound of the device. If there is only one loudspeaker, let the groups play one after the other.', 'Clear up the words whole step and half step on the keys C to E and E to F.', 'If your school has a gamelan, a recorder or an angklung set, keep one instrument ready to compare.'],
        during: ['5 minutes: prediction, written down before anything is played.', '20 minutes: lab in pairs. One student sets and plays, the other reads the steps and records. Then they change places.', '10 minutes: “Try this” 1 with the whole class, then 2 or 3 in pairs.', 'Students who cannot hear well can follow the keys that go down, the arcs of the steps and the frequencies.'],
        after: ['5 minutes: each pair reads its claim with two rows as evidence. Then the quiz.', 'Extra: build C E F G B with “My own scale” (pelog as school books write it) and compare it with the two measured instruments.'],
        answers: [
          'Prediction and lab: the steps of major are always 1 1 ½ 1 1 1 ½. The number of black keys changes: C 0, D 2, E 4, F 1, G 1, A 3, B 5.',
          'White keys only with seven notes: Dorian from D, 1 ½ 1 1 1 ½ 1, and Phrygian from E, ½ 1 1 1 ½ 1 1. (From F Lydian, from G Mixolydian, from A natural minor, from B Locrian.)',
          'Slendro: saron 1.1 1.2 1.2 1.2 1.3, gambang 1.1 1.3 1.3 1.1 1.0. No half steps, and no step of one and a half. Pelog: saron barung 0.6 0.8 1.1 0.6 0.8 0.8 1.3, saron demung 0.9 0.5 1.3 0.8 0.5 0.9 1.2.',
          'Try this 1: E becomes E♭ and A becomes A♭. B becomes B♭ in the scale, but the tune does not use it.',
          'Try this 2: two notes, E to E♭ and B to B♭. The name is Dorian.',
          'Try this 3: in both, the steps from 3 to 4 and from 7 to the high 1 are larger than a whole step. The smallest step is 1 to 2 on the saron barung, but 2 to 3 on the saron demung (0.45, almost the same as 5 to 6 with 0.51; the sim shows 0.5 for both). The demung was measured to about 8 Hz only, so its steps may be off by one or two tenths.',
        ],
        listen: '“The steps change because there are black keys now.” Ask the student to read both rows of steps aloud. The black keys are needed so that the steps can stay as they are.',
        oneDevice: 'Show the sim to the class. Before each start note, students vote with their fingers for the number of black keys. One student records in the table on the board, and the class sings each scale after the sim.',
      },
      id: {
        goal: 'Siswa menjelaskan dengan dua baris tabelnya bahwa tangga nada dibentuk oleh langkah-langkahnya, dan bahwa slendro dan pelog adalah laras tersendiri.',
        time: 'Satu jam pelajaran 40 menit. Untuk SD, pakai dua pertemuan: mayor dan tangga nada lain dulu, slendro dan pelog pada pertemuan kedua.',
        before: ['Coba dulu suara perangkatnya. Jika hanya ada satu pengeras suara, kelompok memainkan bergantian.', 'Jelaskan arti satu nada dan setengah nada dengan tuts C ke E dan E ke F.', 'Jika sekolah punya gamelan, rekorder, atau angklung, siapkan satu alat untuk dibandingkan.'],
        during: ['5 menit: prediksi, ditulis sebelum ada yang dimainkan.', '20 menit: percobaan berpasangan. Satu siswa mengatur dan memainkan, yang lain membaca langkah dan mencatat. Lalu bertukar tugas.', '10 menit: “Coba ini” 1 bersama seluruh kelas, lalu 2 atau 3 berpasangan.', 'Siswa yang sulit mendengar dapat mengikuti tuts yang turun, busur langkah, dan frekuensinya.'],
        after: ['5 menit: setiap pasangan membacakan kesimpulannya dengan dua baris sebagai bukti. Lalu kuis.', 'Tambahan: buat C E F G B dengan “Tangga nadaku sendiri” (pelog seperti ditulis di buku sekolah) dan bandingkan dengan dua alat yang diukur.'],
        answers: [
          'Prediksi dan percobaan: langkah mayor selalu 1 1 ½ 1 1 1 ½. Banyaknya tuts hitam berubah: C 0, D 2, E 4, F 1, G 1, A 3, B 5.',
          'Hanya tuts putih dengan tujuh nada: Dorian dari D, 1 ½ 1 1 1 ½ 1, dan Phrygian dari E, ½ 1 1 1 ½ 1 1. (Dari F Lydian, dari G Mixolydian, dari A minor asli, dari B Locrian.)',
          'Slendro: saron 1,1 1,2 1,2 1,2 1,3, gambang 1,1 1,3 1,3 1,1 1,0. Tidak ada setengah nada dan tidak ada langkah satu setengah nada. Pelog: saron barung 0,6 0,8 1,1 0,6 0,8 0,8 1,3, saron demung 0,9 0,5 1,3 0,8 0,5 0,9 1,2.',
          'Coba ini 1: E menjadi E♭ dan A menjadi A♭. B juga menjadi B♭ dalam tangga nadanya, tetapi lagu ini tidak memakainya.',
          'Coba ini 2: dua nada, E ke E♭ dan B ke B♭. Namanya Dorian.',
          'Coba ini 3: pada keduanya, langkah dari 3 ke 4 dan dari 7 ke 1 tinggi lebih besar dari satu nada. Langkah terkecil pada saron barung dari 1 ke 2, tetapi pada saron demung dari 2 ke 3 (0,45, hampir sama dengan 5 ke 6 yaitu 0,51; simulasi menampilkan 0,5 untuk keduanya). Ketelitian pengukuran demung hanya sekitar 8 Hz, jadi langkahnya bisa meleset satu atau dua persepuluh.',
        ],
        listen: '“Langkahnya berubah karena sekarang ada tuts hitam.” Minta siswa membacakan kedua deretan langkah. Tuts hitam justru diperlukan supaya langkahnya tetap sama.',
        oneDevice: 'Tampilkan simulasi di depan kelas. Sebelum setiap nada awal, siswa menunjukkan tebakan banyaknya tuts hitam dengan jari. Satu siswa mencatat di tabel di papan tulis, dan kelas menyanyikan setiap tangga nada setelah simulasi.',
      },
    },
  },
});
