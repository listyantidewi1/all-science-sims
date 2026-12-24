// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Count the steps (semitones) between the keys of a chord, black keys included.',
      'Find out which steps make a major chord and which make a minor chord.',
      'Use your rule to build a chord on any key, and explain what two notes with the same name have in common.',
    ],
    id: [
      'Menghitung langkah (semiton) di antara tuts sebuah akord, termasuk tuts hitam.',
      'Mencari tahu langkah mana yang membentuk akord mayor dan mana yang membentuk akord minor.',
      'Memakai aturanmu untuk membangun akord dari tuts mana saja, dan menjelaskan persamaan dua nada yang bernama sama.',
    ],
  },
  tryThis: {
    en: [
      'Press C, E and G. Now move all three keys to the right with “1 step right”, four or five times. What changes in the name of the chord, and what stays the same?',
      'Press C, E and G again. Turn it into a minor chord by changing only one key. There is more than one way. How many can you find?',
      'Challenge: press G, B and D. Look for a fourth key above them that turns the chord into G dominant 7. How many steps is it above D?',
    ],
    id: [
      'Tekan C, E, dan G. Geser ketiga tuts ke kanan dengan “1 langkah ke kanan”, empat atau lima kali. Apa yang berubah pada nama akordnya, dan apa yang tetap?',
      'Tekan lagi C, E, dan G. Ubah menjadi akord minor dengan mengganti satu tuts saja. Caranya lebih dari satu. Berapa cara yang bisa kamu temukan?',
      'Tantangan: tekan G, B, dan D. Cari tuts keempat di atasnya yang mengubah akord itu menjadi G dominan 7. Berapa langkah jaraknya dari D?',
    ],
  },

  // "Learn" section: the science and the music behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'When you press a piano key, a small hammer hits a string, and the string shakes the air. The number of vibrations in one second is the frequency. Its unit is the hertz (Hz). More vibrations in a second give a higher note. All over the world the A in the middle of the piano is usually tuned to 440 Hz.',
        'The names of the notes repeat: after G comes A again. From one A to the next there are twelve steps, called semitones, and the frequency exactly doubles. Because each step multiplies the frequency by the same number, that number is about 1.06: multiply by it twelve times and you get 2. Two notes with the same name fit together so well that they almost sound like one.',
        'Three or more different notes at the same time make a chord. The kind of chord depends on the distances between the notes. In a major chord there are 4 steps and then 3 more, counted from the lowest note, the root. In a minor chord there are 3 steps and then 4 more. The white keys do not all lie the same distance apart: between E and F, and between B and C, there is no black key. That is why the same hand shape on the white keys can give different kinds of chords.',
        'In the air all waves add up to one wave. In a major chord the frequencies are almost in the ratio 4 : 5 : 6. The wave of all notes together then repeats after a short time: 4 waves of the lowest note. In a minor chord the ratio is almost 10 : 12 : 15, and the pattern comes back only after 10 waves of the lowest note. You can see this difference in the picture under the piano.',
        'Many people say that major sounds happy and minor sounds sad. That is at least partly learned. Researchers played major and minor music to people in villages in Papua New Guinea. In the village that knew the least Western music, they found no clear sign that major was heard as happier. So there is no wrong answer when you are asked how a chord sounds to you.',
      ],
      id: [
        'Saat kamu menekan tuts piano, sebuah palu kecil memukul senar, dan senar itu menggetarkan udara. Banyaknya getaran dalam satu detik disebut frekuensi, dengan satuan hertz (Hz). Makin banyak getaran per detik, makin tinggi nadanya. Di seluruh dunia, nada A di tengah piano biasanya disetel pada 440 Hz.',
        'Nama nada berulang: setelah G datang A lagi. Dari satu A ke A berikutnya ada dua belas langkah, yang disebut semiton atau setengah nada, dan frekuensinya tepat menjadi dua kali lipat. Setiap langkah mengalikan frekuensi dengan bilangan yang sama, yaitu kira-kira 1,06: kalikan dua belas kali dan hasilnya 2. Dua nada yang bernama sama begitu cocok sehingga hampir terdengar seperti satu nada.',
        'Tiga nada berbeda atau lebih yang berbunyi bersamaan membentuk akord. Jenis akord ditentukan oleh jarak antarnadanya. Pada akord mayor ada 4 langkah lalu 3 langkah lagi, dihitung dari nada terendah, yaitu nada dasar. Pada akord minor ada 3 langkah lalu 4 langkah lagi. Jarak antartuts putih tidak semuanya sama: di antara E dan F, juga di antara B dan C, tidak ada tuts hitam. Karena itu bentuk tangan yang sama di tuts putih bisa menghasilkan jenis akord yang berbeda.',
        'Di udara semua gelombang bergabung menjadi satu gelombang. Pada akord mayor perbandingan frekuensinya hampir 4 : 5 : 6. Pola gelombang gabungannya berulang setelah waktu yang singkat, yaitu 4 gelombang nada terendah. Pada akord minor perbandingannya hampir 10 : 12 : 15, dan polanya baru berulang setelah 10 gelombang nada terendah. Perbedaan ini terlihat pada gambar di bawah piano.',
        'Banyak orang berkata bahwa mayor terdengar gembira dan minor terdengar sedih. Perasaan itu setidaknya sebagian merupakan hasil kebiasaan. Para peneliti memperdengarkan musik mayor dan minor kepada penduduk beberapa desa di Papua Nugini. Di desa yang paling sedikit mengenal musik Barat, tidak ditemukan tanda yang jelas bahwa mayor terdengar lebih gembira. Jadi, tidak ada jawaban yang salah kalau kamu ditanya bagaimana sebuah akord terdengar bagimu.',
      ],
    },
    figure: {
      caption: {
        en: 'From one A to the next A there are twelve steps, black keys included. The frequency doubles: in the same time the higher note makes twice as many waves.',
        id: 'Dari satu A ke A berikutnya ada dua belas langkah, termasuk tuts hitam. Frekuensinya menjadi dua kali lipat: dalam waktu yang sama, nada yang lebih tinggi membuat gelombang dua kali lebih banyak.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en), W = 45, x0 = 10, top = 62, whites = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'A'], black = [1, 3, 4, 6, 7]; // a black key stands left of white key 1, 3, 4, 6, 7
        const spots = []; // the back of every key, from left to right
        whites.forEach((_, i) => { if (black.includes(i)) spots.push(x0 + i * W); spots.push(x0 + (i + 0.5) * W + (black.includes(i) ? 6 : 0) - (black.includes(i + 1) ? 6 : 0)); });
        const hops = spots.slice(1).map((x, i) => `M${spots[i]} ${top - 3}Q${(spots[i] + x) / 2} ${top - 28} ${x} ${top - 3}`).join('');
        const wave = (n, y, colour) => { let d = ''; for (let x = 0; x <= 270; x += 1.5) d += `${x ? 'L' : 'M'}${(100 + x).toFixed(1)} ${(y - 15 * Math.sin((2 * Math.PI * n * x) / 270)).toFixed(1)}`; return `<path d="M100 ${y}h270" stroke="currentColor" stroke-opacity=".3"/><path d="${d}" fill="none" stroke="${colour}" stroke-width="2.5"/>`; };
        return `<svg viewBox="0 0 380 316" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Piano keys from A at 440 hertz to the next A at 880 hertz, with twelve hops between them. Below, the wave of the low note with 4 waves and the wave of the high note with 8 waves in the same time', 'Tuts piano dari A 440 hertz sampai A berikutnya 880 hertz, dengan dua belas lompatan. Di bawahnya gelombang nada rendah dengan 4 gelombang dan nada tinggi dengan 8 gelombang dalam waktu yang sama')}">
  <style>text{font:15.5px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}.k{fill:#1e293b}</style>
  <text x="190" y="20" class="b">${L('12 steps, each × 1.06', '12 langkah, masing-masing × 1,06')}</text>
  <path d="${hops}" fill="none" stroke="#d97706" stroke-width="2.4" stroke-linejoin="round"/>
  ${whites.map((name, i) => `<rect x="${x0 + i * W}" y="${top}" width="${W}" height="104" rx="4" fill="${i === 0 ? '#bfdbfe' : i === 7 ? '#fecdd3' : '#fbfaf6'}" stroke="#475569" stroke-width="1.5"/><text x="${x0 + (i + 0.5) * W}" y="${top + 94}" class="k${i % 7 ? '' : ' b'}">${name}</text>`).join('')}
  ${black.map((i) => `<rect x="${x0 + i * W - 12}" y="${top}" width="24" height="64" rx="3" fill="#1c1c20"/>`).join('')}
  <text x="50" y="${top + 128}" class="b">440 Hz</text><text x="332" y="${top + 128}" class="b">880 Hz</text><text x="191" y="${top + 128}">${L('one octave: × 2', 'satu oktaf: × 2')}</text>
  ${wave(4, 226, '#3b82f6')}${wave(8, 276, '#e11d48')}
  <text x="46" y="231">440 Hz</text><text x="46" y="281">880 Hz</text>
  <text x="235" y="311">${L('the same time', 'waktu yang sama')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'One step (semitone) is the way from a key to the very next key, white or black.',
        'The distances between the notes decide the kind of chord, not the colour of the keys.',
        'Major: 4 steps, then 3. Minor: 3 steps, then 4, counted from the root.',
        'The same steps from another key give the same kind of chord with another name.',
        'Every step multiplies the frequency by about 1.06. Twelve steps, one octave, double it.',
      ],
      id: [
        'Satu langkah (semiton) adalah jarak dari satu tuts ke tuts tepat di sebelahnya, putih atau hitam.',
        'Jenis akord ditentukan oleh jarak antarnada, bukan oleh warna tutsnya.',
        'Mayor: 4 langkah, lalu 3. Minor: 3 langkah, lalu 4, dihitung dari nada dasar.',
        'Langkah yang sama dari tuts lain menghasilkan jenis akord yang sama dengan nama lain.',
        'Setiap langkah mengalikan frekuensi dengan kira-kira 1,06. Dua belas langkah, yaitu satu oktaf, membuatnya dua kali lipat.',
      ],
    },
    vocabulary: {
      en: [
        ['Semitone', 'The smallest step on a piano: from one key to the very next key.'],
        ['Octave', 'Twelve semitones. The upper note has the same name and twice the frequency.'],
        ['Chord', 'Three or more different notes that sound at the same time.'],
        ['Root', 'The note that gives the chord its name, for example C in C major.'],
        ['Major, minor', 'The two most common kinds of chords with three notes. In song books: C for C major, Cm for C minor.'],
        ['Inversion', 'The same chord with another note at the bottom. E, G, C is still C major.'],
        ['Dominant 7', 'A major chord with a fourth note, 10 semitones above the root. In song books: G7.'],
        ['Frequency', 'Vibrations in one second, measured in hertz (Hz).'],
        ['do re mi', 'Another way to name notes. Here do is C. In a song, do can lie on another key: “do = D”.'],
      ],
      id: [
        ['Semiton (setengah nada)', 'Langkah terkecil pada piano: dari satu tuts ke tuts tepat di sebelahnya.'],
        ['Oktaf', 'Dua belas semiton. Nada atasnya bernama sama dan frekuensinya dua kali lipat.'],
        ['Akord', 'Tiga nada berbeda atau lebih yang berbunyi bersamaan. Pemain gitar sering menyebutnya “kunci”.'],
        ['Nada dasar akord (root)', 'Nada yang memberi nama pada akord, misalnya C pada C mayor.'],
        ['Mayor, minor', 'Dua jenis akord tiga nada yang paling sering dipakai. Di buku lagu: C untuk C mayor, Cm untuk C minor.'],
        ['Inversi (pembalikan)', 'Akord yang sama dengan nada lain di posisi terendah. E, G, C tetap C mayor.'],
        ['Dominan 7', 'Akord mayor dengan nada keempat, 10 semiton di atas nada dasarnya. Di buku lagu: G7.'],
        ['Frekuensi', 'Banyaknya getaran dalam satu detik, diukur dalam hertz (Hz).'],
        ['do re mi', 'Cara lain untuk menamai nada. Di sini do = C. Dalam lagu, do bisa berada di tuts lain, misalnya “do = D”.'],
      ],
    },
    misconceptions: {
      en: [
        ['Black keys do not count when you count steps.', 'Every key counts, white or black. From C to D there are two steps, because C♯ lies between them. From E to F there is one.'],
        ['If I move the same hand shape along the white keys, I get the same kind of chord.', 'The white keys do not all lie the same number of steps apart. Move every finger by the same number of steps, then the kind of chord stays the same.'],
        ['Minor chords need black keys.', 'The colour does not matter. A, C, E is a minor chord on white keys only, and D major needs a black key.'],
        ['A minor chord is a major chord played lower or more softly.', 'Only the distances count. In A minor the middle note is one step lower than in A major. The other two notes are the same.'],
      ],
      id: [
        ['Tuts hitam tidak ikut dihitung saat menghitung langkah.', 'Semua tuts dihitung, putih maupun hitam. Dari C ke D ada dua langkah, karena ada C♯ di antaranya. Dari E ke F ada satu langkah.'],
        ['Kalau bentuk tangan yang sama digeser di tuts putih, jenis akordnya tetap.', 'Jarak antartuts putih tidak semuanya sama. Geserlah setiap jari sejauh langkah yang sama, barulah jenis akordnya tetap.'],
        ['Akord minor harus memakai tuts hitam.', 'Warna tuts tidak berpengaruh. A, C, E adalah akord minor yang hanya memakai tuts putih, sedangkan D mayor memerlukan satu tuts hitam.'],
        ['Akord minor adalah akord mayor yang dimainkan lebih rendah atau lebih pelan.', 'Yang menentukan hanya jaraknya. Pada A minor, nada tengahnya satu langkah lebih rendah daripada pada A mayor. Dua nada lainnya sama.'],
      ],
    },
    realWorld: {
      en: [
        'Song books write letters above the words: C, Am, F, G. Each letter is a chord for the guitar or the piano. A small m means minor.',
        'Guitar: from one fret to the next is one semitone. The rules for steps are the same as on the piano.',
        'Angklung: a melody angklung sounds one note. An accompaniment angklung has three or four bamboo tubes with the notes of a whole chord, so one player shakes a chord.',
        'Choir: when three groups sing three different notes of a chord, you hear the chord although nobody sings more than one note.',
        'Gamelan: slendro and pelog have other distances between the notes than a piano. The rules for major and minor do not fit there.',
      ],
      id: [
        'Buku lagu menuliskan huruf di atas lirik: C, Am, F, G. Setiap huruf adalah akord untuk gitar atau piano. Huruf m kecil berarti minor.',
        'Gitar: dari satu fret ke fret berikutnya jaraknya satu semiton. Aturan langkahnya sama seperti pada piano.',
        'Angklung: angklung melodi membunyikan satu nada. Angklung pengiring (akompanimen) mempunyai tiga atau empat tabung bambu dengan nada-nada satu akord, sehingga satu pemain menggetarkan satu akord.',
        'Paduan suara: jika tiga kelompok menyanyikan tiga nada yang berbeda dari satu akord, terdengarlah akord itu, padahal setiap orang hanya menyanyikan satu nada.',
        'Gamelan: jarak nada pada laras slendro dan pelog berbeda dengan piano. Aturan mayor dan minor tidak cocok di sana.',
      ],
    },
    questions: {
      en: [
        { q: 'How do you build a major chord and a minor chord that both start on G? Name the keys.', a: 'G major: 4 steps from G to B, then 3 to D: G, B, D. G minor: 3 steps from G to B♭, then 4 to D: G, B♭, D. Only the middle key is different.' },
        { q: 'The A in the middle has 440 Hz. Which frequency has the A one octave lower, and which has the A♯ one step higher?', a: 'One octave lower: 440 ÷ 2 = 220 Hz. One step higher: 440 × 1.0595 = 466.2 Hz.' },
        { q: 'Somebody plays E, G and C. The sim says C major. Why, although E is the lowest note?', a: 'The three notes have the same names as in C, E, G. The C is only one octave higher. That is an inversion. The chord keeps its name.' },
      ],
      id: [
        { q: 'Bagaimana cara membangun akord mayor dan akord minor yang sama-sama mulai dari G? Sebutkan tutsnya.', a: 'G mayor: 4 langkah dari G ke B, lalu 3 langkah ke D: G, B, D. G minor: 3 langkah dari G ke B♭, lalu 4 langkah ke D: G, B♭, D. Hanya tuts tengahnya yang berbeda.' },
        { q: 'Nada A di tengah berfrekuensi 440 Hz. Berapa frekuensi A yang satu oktaf lebih rendah, dan berapa frekuensi A♯ yang satu langkah lebih tinggi?', a: 'Satu oktaf lebih rendah: 440 ÷ 2 = 220 Hz. Satu langkah lebih tinggi: 440 × 1,0595 = 466,2 Hz.' },
        { q: 'Seseorang memainkan E, G, dan C. Simulasi menyebutnya C mayor. Mengapa, padahal nada terendahnya E?', a: 'Nama ketiga nadanya sama seperti pada C, E, G. Nada C-nya hanya satu oktaf lebih tinggi. Itu disebut inversi. Nama akordnya tetap.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Press C, E and G in the sim. Which frequency has the middle note of this chord?', options: [
          { text: '261.6 Hz', why: 'That is C, the lowest note of the chord.' },
          { text: '329.6 Hz', why: 'That is E. You can read it beside its wave.', right: true },
          { text: '392.0 Hz', why: 'That is G, the highest note of the chord.' },
          { text: '440.0 Hz', why: 'That is A. It does not belong to this chord.' },
        ] },
        { q: 'On a guitar the string sounds one semitone higher with every fret. An open string gives E. On which fret of this string is the middle note of an E major chord?', options: [
          { text: 'Fret 7', why: 'That is B, the top note of the chord: 4 + 3 = 7 semitones.' },
          { text: 'Fret 3', why: 'That is G, the middle note of E minor.' },
          { text: 'Fret 4', why: 'In a major chord the middle note is 4 semitones above the root. Here it is G♯.', right: true },
          { text: 'Fret 12', why: 'Twelve semitones are one octave. You hear E again.' },
        ] },
        { q: 'What is the difference between A major and A minor?', options: [
          { text: 'The middle note is one semitone lower in A minor.', why: 'A, C♯, E becomes A, C, E. The outer notes stay.', right: true },
          { text: 'All three notes are lower in A minor.', why: 'If all notes move by the same number of steps, the kind of chord stays the same.' },
          { text: 'A minor is played more softly.', why: 'How loud you play does not change the kind of chord.' },
          { text: 'A minor needs more black keys.', why: 'It is the other way round: A minor has none, A major has one.' },
        ] },
        { q: 'A note has 300 Hz. Which frequency has the note one octave, that is twelve semitones, higher?', options: [
          { text: '312 Hz', why: 'You do not add 12. Every semitone multiplies the frequency.' },
          { text: '318 Hz', why: 'That is only one semitone higher: 300 × 1.06.' },
          { text: '3600 Hz', why: 'You do not multiply by 12. Each step multiplies by about 1.06, and twelve such steps give 2.' },
          { text: '600 Hz', why: 'One octave doubles the frequency.', right: true },
        ] },
      ],
      id: [
        { q: 'Tekan C, E, dan G di simulasi. Berapa frekuensi nada tengah akord ini?', options: [
          { text: '261,6 Hz', why: 'Itu C, nada terendah akord ini.' },
          { text: '329,6 Hz', why: 'Itu E. Angkanya tertulis di samping gelombangnya.', right: true },
          { text: '392,0 Hz', why: 'Itu G, nada tertinggi akord ini.' },
          { text: '440,0 Hz', why: 'Itu A. Nada itu tidak termasuk akord ini.' },
        ] },
        { q: 'Pada gitar, bunyi senar naik satu semiton di setiap fret. Senar yang tidak ditekan berbunyi E. Di fret berapa pada senar ini letak nada tengah akord E mayor?', options: [
          { text: 'Fret 7', why: 'Itu B, nada teratas akordnya: 4 + 3 = 7 semiton.' },
          { text: 'Fret 3', why: 'Itu G, nada tengah E minor.' },
          { text: 'Fret 4', why: 'Pada akord mayor, nada tengahnya 4 semiton di atas nada dasar. Di sini G♯.', right: true },
          { text: 'Fret 12', why: 'Dua belas semiton adalah satu oktaf. Yang terdengar E lagi.' },
        ] },
        { q: 'Apa perbedaan A mayor dan A minor?', options: [
          { text: 'Nada tengahnya satu semiton lebih rendah pada A minor.', why: 'A, C♯, E menjadi A, C, E. Nada bawah dan atasnya tetap.', right: true },
          { text: 'Ketiga nadanya lebih rendah pada A minor.', why: 'Jika semua nada bergeser sejauh langkah yang sama, jenis akordnya tetap.' },
          { text: 'A minor dimainkan lebih pelan.', why: 'Keras atau pelannya permainan tidak mengubah jenis akord.' },
          { text: 'A minor memerlukan lebih banyak tuts hitam.', why: 'Justru sebaliknya: A minor tidak memakai tuts hitam, A mayor memakai satu.' },
        ] },
        { q: 'Sebuah nada berfrekuensi 300 Hz. Berapa frekuensi nada yang satu oktaf, yaitu dua belas semiton, lebih tinggi?', options: [
          { text: '312 Hz', why: 'Bukan ditambah 12. Setiap semiton mengalikan frekuensinya.' },
          { text: '318 Hz', why: 'Itu baru satu semiton lebih tinggi: 300 × 1,06.' },
          { text: '3600 Hz', why: 'Bukan dikali 12. Setiap langkah mengalikan dengan kira-kira 1,06, dan dua belas langkah seperti itu menghasilkan 2.' },
          { text: '600 Hz', why: 'Satu oktaf membuat frekuensinya dua kali lipat.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students can use the steps in their table to explain when a chord of three notes is major and when it is minor, and they can build one on a new key.',
        time: 'One lesson of 40 minutes: 5 to predict, 25 for the lab, 10 to compare rules. In class 6 (35 minutes) leave out E‑G‑B and A‑C‑E. The tasks and the quiz fit into a second lesson or homework.',
        before: [
          'Try the loudness on your own device first. The sim itself never uses more than about a third of what the device can play. With headphones, start with the volume of the device low.',
          'In a quiet room, switch off “Sound on”. Everything else works without sound.',
          'Agree on names: C D E, or do re mi with do = C. The menu “Names on the keys” has both. White keys always keep the name written on them. Music books use another name in a few rare chords, for example E♯ instead of F.',
        ],
        during: [
          'Let the students count with a finger on the keys before they tick “Show the steps”. The first key is not counted; every hop is.',
          'Students who do not hear, or hear little, compare the wave “together”: for C‑E‑G the pattern comes back after about 15 thousandths of a second, for D‑F‑A only after about 34. They can also feel the chord with a hand on the loudspeaker.',
          'Do not ask whether a chord is happy or sad. Ask: “How does it sound to you?”',
        ],
        after: [
          'Collect the rules on the board and test them on a new root that nobody has tried, for example E♭.',
          'Ask why the white keys give both kinds. Let the students point at the two places without a black key.',
        ],
        answers: [
          'Prediction: no. D‑F‑A is minor.',
          'Lab: C‑E‑G 4 and 3, major. D‑F‑A 3 and 4, minor. E‑G‑B 3 and 4, minor. F‑A‑C 4 and 3, major. G‑B‑D 4 and 3, major. A‑C‑E 3 and 4, minor.',
          'Rule: major is 4 steps, then 3. Minor is 3 steps, then 4. Both have 7 steps from the lowest to the highest key.',
          'Last step: F moves to F♯, D‑F♯‑A, 4 and 3. Right too: F‑A‑C (let D go and press the higher C) and B♭ major (let A go and press B♭). The table wants B♭ as the lowest key, so D‑F‑B♭ can be heard and named, but not recorded.',
          'Task 1: C, D♭, D, E♭, E, F: the letter changes, the chord stays major, and the steps stay 4 and 3.',
          'Task 2: three chords. E to E♭ gives C minor. The low C to the higher B gives E minor. G to A gives A minor, with C as the lowest note.',
          'Task 3: the higher F, 3 steps above D and 10 steps above G.',
        ],
        listen: '“From C to E there are three keys, so three steps.” The student counts the keys in between, or counts C as one. Let the student hop with a finger and count the hops: 4.',
        oneDevice: 'Put 13 sheets of paper on the floor as keys, white and coloured, in the order of a piano from C to C. Three students stand on a chord. One student walks from one to the next and counts the steps aloud. Another presses the same keys in the sim, and the class hears the chord and reads its name.',
      },
      id: {
        goal: 'Siswa dapat memakai langkah di tabelnya untuk menjelaskan kapan akord tiga nada disebut mayor dan kapan minor, dan dapat membangun akord dari tuts yang baru.',
        time: 'Satu jam pelajaran SMP, 40 menit: 5 untuk prediksi, 25 untuk lab, 10 untuk membandingkan aturan. Di kelas 6 (35 menit), E‑G‑B dan A‑C‑E dapat dilewati. Tugas dan kuis cocok untuk jam pelajaran berikutnya atau pekerjaan rumah.',
        before: [
          'Coba dulu kerasnya bunyi di perangkat Anda. Simulasi ini tidak pernah memakai lebih dari kira-kira sepertiga kemampuan perangkat. Dengan headphone, mulailah dengan volume perangkat yang kecil.',
          'Jika ruangan harus tenang, matikan “Bunyi menyala”. Semua bagian lain tetap bekerja tanpa bunyi.',
          'Sepakati nama nadanya: C D E, atau do re mi dengan do = C. Keduanya ada di menu “Nama pada tuts”. Tuts putih selalu memakai nama yang tertulis padanya. Pada beberapa akord yang jarang dipakai, buku musik memakai nama lain, misalnya E♯ untuk F.',
        ],
        during: [
          'Biarkan siswa menghitung dengan jari di atas tuts sebelum mencentang “Tampilkan langkah”. Tuts pertama tidak dihitung; yang dihitung adalah lompatannya.',
          'Siswa yang tidak mendengar atau kurang mendengar membandingkan gelombang “gabungan”: pada C‑E‑G polanya berulang setelah kira-kira 15 per seribu detik, pada D‑F‑A baru setelah kira-kira 34. Mereka juga bisa merasakan akord dengan tangan pada pengeras suara.',
          'Jangan bertanya apakah sebuah akord gembira atau sedih. Tanyakan: “Bagaimana bunyinya menurutmu?”',
        ],
        after: [
          'Kumpulkan aturan siswa di papan tulis dan ujilah pada nada dasar yang belum dicoba, misalnya E♭.',
          'Tanyakan mengapa tuts putih menghasilkan kedua jenis akord. Minta siswa menunjuk dua tempat yang tidak ada tuts hitamnya.',
        ],
        answers: [
          'Prediksi: bukan. D‑F‑A adalah akord minor.',
          'Lab: C‑E‑G 4 dan 3, mayor. D‑F‑A 3 dan 4, minor. E‑G‑B 3 dan 4, minor. F‑A‑C 4 dan 3, mayor. G‑B‑D 4 dan 3, mayor. A‑C‑E 3 dan 4, minor.',
          'Aturan: mayor 4 langkah, lalu 3. Minor 3 langkah, lalu 4. Keduanya berjarak 7 langkah dari tuts terendah ke tuts tertinggi.',
          'Langkah terakhir: F bergeser ke F♯, D‑F♯‑A, 4 dan 3. Yang juga benar: F‑A‑C (lepaskan D dan tekan C yang lebih tinggi) dan B♭ mayor (lepaskan A dan tekan B♭). Tabel meminta B♭ sebagai tuts terendah, jadi D‑F‑B♭ bisa didengar dan diberi nama, tetapi tidak bisa dicatat.',
          'Tugas 1: C, D♭, D, E♭, E, F: hurufnya berubah, akordnya tetap mayor, dan langkahnya tetap 4 dan 3.',
          'Tugas 2: tiga akord. E menjadi E♭ menghasilkan C minor. C rendah menjadi B yang lebih tinggi menghasilkan E minor. G menjadi A menghasilkan A minor, dengan C sebagai nada terendah.',
          'Tugas 3: F yang lebih tinggi, 3 langkah di atas D dan 10 langkah di atas G.',
        ],
        listen: '“Dari C ke E ada tiga tuts, jadi tiga langkah.” Siswa itu menghitung tuts di antaranya, atau menghitung C sebagai satu. Minta ia melompat dengan jari dan menghitung lompatannya: 4.',
        oneDevice: 'Letakkan 13 lembar kertas di lantai sebagai tuts, putih dan berwarna, dengan urutan piano dari C ke C. Tiga siswa berdiri pada sebuah akord. Satu siswa berjalan dari tuts ke tuts dan menghitung langkahnya keras-keras. Siswa lain menekan tuts yang sama di simulasi, lalu kelas mendengar akordnya dan membaca namanya.',
      },
    },
  },
};
