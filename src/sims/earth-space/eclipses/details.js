// Long-form text for the sim page aside. Kept out of manifest.js so the
// home page does not download every sim's objectives up front.
export default {
  objectives: {
    en: [
      'Show with the Sun, the Earth and the Moon how a solar eclipse and a lunar eclipse come about.',
      'Tell the umbra (full shadow) from the penumbra (half shadow) and say what people see in each of them.',
      'Measure how high the Moon may pass for an eclipse, and compare that with its real path.',
    ],
    id: [
      'Menunjukkan dengan Matahari, Bumi, dan Bulan bagaimana gerhana matahari dan gerhana bulan terjadi.',
      'Membedakan umbra (bayangan inti) dan penumbra (bayangan samar) serta menyebutkan apa yang dilihat orang di dalamnya.',
      'Mengukur setinggi apa Bulan boleh lewat agar terjadi gerhana, lalu membandingkannya dengan jalur Bulan yang sebenarnya.',
    ],
  },
  tryThis: {
    en: [
      'Drag the Moon until its shadow falls on the Earth. Then make a total, a ring-shaped and a partial solar eclipse. What did you change each time?',
      'Press New Moon and set height 0 and distance 360,000 km. Now walk away from the best place with "You stand". At which distance is less than half of the Sun covered for the first time? At which distance do you see nothing of the eclipse any more?',
      'Choose the year 2028. Press all dates at New Moon, then all dates at Full Moon. How many eclipses do you find? What is different in the months without an eclipse?',
    ],
    id: [
      'Seret Bulan sampai bayangannya jatuh ke Bumi. Lalu buatlah gerhana matahari total, cincin, dan sebagian. Apa yang kamu ubah setiap kali?',
      'Tekan Bulan baru, atur tinggi 0 dan jarak 360.000 km. Sekarang menjauhlah dari tempat terbaik dengan "Kamu berdiri". Mulai jarak berapa Matahari tertutup kurang dari separuh? Mulai jarak berapa gerhananya tidak terlihat lagi?',
      'Pilih tahun 2028. Tekan semua tanggal pada Bulan baru, lalu semua tanggal pada Purnama. Berapa gerhana yang kamu temukan? Apa yang berbeda pada bulan-bulan tanpa gerhana?',
    ],
  },

  // "Learn" section: the science behind the sim, for students and teachers.
  learn: {
    background: {
      en: [
        'An eclipse is a play of shadows. The Sun shines on the Earth and on the Moon, and behind each of them there is a shadow. The Sun is a large ball, not a small point. So each shadow has two parts. In the umbra (full shadow) the whole Sun is hidden. In the penumbra (half shadow) only a part of the Sun is hidden, and it is only a little darker. The umbra gets narrower and ends in a tip. The penumbra gets wider.',
        'Solar eclipse: at new Moon the Moon stands between the Sun and the Earth. If its shadow falls on the Earth, people there see the Moon in front of the Sun. Those in the umbra see the Sun fully covered (total). Those in the penumbra see a Sun with a bite taken out (partial). The umbra of the Moon is about 374,000 km long. The Moon is between 357,000 and 407,000 km away. So sometimes the tip ends before the Earth. Then the Moon looks a little too small, and a ring of the Sun stays visible.',
        'Lunar eclipse: at full Moon the Earth stands between the Sun and the Moon. If the Moon goes through the shadow of the Earth, it gets dark. The umbra of the Earth is more than twice as wide as the Moon, so the whole Moon fits in. It does not disappear: the air of the Earth bends a little sunlight into the shadow and lets mostly red light through. Everybody who has night can see it.',
        'The path of the Moon is tilted by about 5° against the path of the Earth round the Sun. That looks like little, but the Moon is far away. At new and full Moon it can stand up to about 36,000 km above or below the line, almost three times the width of the Earth. There is an eclipse only when the Moon crosses this line close to new or full Moon. The dates in the simulation are real: they are worked out from the motion of the Moon, and the eclipses agree with the lists of NASA.',
        'Some things are simpler here than in the world. The Moon is drawn much too near the Earth, and the Sun much too near and too small. For the few hours of an eclipse the Moon moves in a straight line at one speed. In space nobody can see a shadow; the picture from the side shows it so that you can follow it. The shadow of the Earth is drawn 1% wider because of the air. When you set the Moon yourself, the Earth stands as on a day in March when it is noon in Indonesia. "The best place" is the place where most of the Sun is hidden. Dates are in world time (UTC); in Indonesia it is 7 to 9 hours later, so it can already be the next day.',
      ],
      id: [
        'Gerhana adalah permainan bayangan. Matahari menyinari Bumi dan Bulan, dan di belakang masing-masing ada bayangan. Matahari adalah bola besar, bukan titik kecil. Karena itu, setiap bayangan punya dua bagian. Di umbra (bayangan inti), seluruh Matahari tertutup. Di penumbra (bayangan samar), hanya sebagian Matahari yang tertutup, jadi hanya sedikit lebih gelap. Umbra makin sempit dan berakhir di sebuah ujung. Penumbra makin lebar.',
        'Gerhana matahari: saat bulan baru, Bulan berada di antara Matahari dan Bumi. Jika bayangannya jatuh ke Bumi, orang di sana melihat Bulan di depan Matahari. Orang di dalam umbra melihat Matahari tertutup seluruhnya (total). Orang di dalam penumbra melihat Matahari seperti tergigit (sebagian). Panjang umbra Bulan sekitar 374.000 km. Jarak Bulan antara 357.000 dan 407.000 km. Jadi, kadang ujung umbra berakhir sebelum mencapai Bumi. Saat itu Bulan tampak sedikit terlalu kecil, dan cincin Matahari tetap terlihat.',
        'Gerhana bulan: saat purnama, Bumi berada di antara Matahari dan Bulan. Jika Bulan melewati bayangan Bumi, Bulan menjadi gelap. Lebar umbra Bumi lebih dari dua kali lebar Bulan, jadi seluruh Bulan muat di dalamnya. Bulan tidak menghilang: udara Bumi membelokkan sedikit cahaya Matahari ke dalam bayangan dan terutama meneruskan cahaya merah. Semua orang yang sedang mengalami malam dapat melihatnya.',
        'Jalur Bulan miring sekitar 5° terhadap jalur Bumi mengelilingi Matahari. Kelihatannya kecil, tetapi Bulan jauh. Saat bulan baru dan purnama, Bulan bisa berada sampai sekitar 36.000 km di atas atau di bawah garis, hampir tiga kali lebar Bumi. Gerhana hanya terjadi jika Bulan melintasi garis itu di sekitar bulan baru atau purnama. Tanggal di simulasi ini sungguhan: dihitung dari gerak Bulan, dan gerhananya cocok dengan daftar NASA.',
        'Beberapa hal di sini lebih sederhana daripada kenyataannya. Bulan digambar terlalu dekat dengan Bumi, dan Matahari terlalu dekat dan terlalu kecil. Selama beberapa jam gerhana, Bulan bergerak lurus dengan kecepatan tetap. Di luar angkasa, bayangan tidak bisa dilihat; gambar dari samping menunjukkannya supaya kamu bisa mengikutinya. Bayangan Bumi digambar 1% lebih lebar karena ada udara. Jika kamu mengatur Bulan sendiri, letak Bumi seperti pada satu hari di bulan Maret ketika di Indonesia tengah hari. "Tempat terbaik" adalah tempat yang mataharinya paling banyak tertutup. Tanggal memakai waktu dunia (UTC); di Indonesia 7 sampai 9 jam lebih lambat, jadi bisa sudah hari berikutnya.',
      ],
    },
    figure: {
      caption: {
        en: 'Light from the top and from the bottom edge of the Sun draws the two shadows. What you see depends on where you stand. Not to scale.',
        id: 'Cahaya dari tepi atas dan tepi bawah Matahari membentuk kedua bayangan. Apa yang kamu lihat bergantung pada tempat kamu berdiri. Tidak sesuai skala.',
      },
      svg: (lang) => { // calculated: the rays touch the edges of the Sun and of the Moon
        const L = (en, id) => (lang === 'id' ? id : en);
        const child = (y) => `<g transform="translate(231 ${y})" fill="none" stroke="#f97316" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="-9" r="3.6" fill="#f97316" stroke="none"/><path d="M0 -5V3M0 3L-4 10M0 3L4 10M-6 1L0 -3L6 1"/></g>`;
        const sees = (n, y, dx, a, b) => `<defs><clipPath id="ec${n}"><circle cx="263" cy="${y}" r="16"/></clipPath></defs><circle cx="263" cy="${y}" r="20" fill="#0b1433"/><circle cx="263" cy="${y}" r="16" fill="#fbbf24"/>${dx == null ? '' : `<circle cx="${263 + dx}" cy="${y - Math.abs(dx) * 0.6}" r="17" fill="#0b1433" clip-path="url(#ec${n})"/>`}<text x="286" y="${y - 3}" class="b">${a}</text><text x="286" y="${y + 15}">${b}</text>`;
        return `
<svg viewBox="0 0 380 256" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Three people behind the Moon: in the umbra, in the penumbra and outside the shadow', 'Tiga orang di belakang Bulan: di umbra, di penumbra, dan di luar bayangan')}">
  <style>text{font:500 15.2px system-ui,sans-serif;fill:currentColor}.b{font-weight:700}</style>
  <polygon points="123.2,87.1 212,23.3 212,186.7 123.2,122.9" fill="currentColor" opacity=".16"/>
  <polygon points="138.8,83.2 212,92.4 212,117.6 138.8,126.8" fill="currentColor" opacity=".6"/>
  <g fill="none" stroke="#f59e0b" stroke-width="1.5"><path d="M44.2 71.3L212 92.4"/><path d="M44.2 138.7L212 117.6"/><g stroke-dasharray="5 4"><path d="M59.8 132.6L212 23.3"/><path d="M59.8 77.4L212 186.7"/></g></g>
  <circle cx="40" cy="105" r="34" fill="#f59e0b"/>
  <circle cx="136" cy="105" r="22" fill="#94a3b8" stroke="currentColor" stroke-opacity=".5"/>
  <path d="M212 6V250" stroke="#3b82f6" stroke-width="5" stroke-linecap="round"/>
  <text x="40" y="160" text-anchor="middle" class="b">${L('Sun', 'Matahari')}</text>
  <text x="124" y="166" text-anchor="middle" class="b">${L('Moon', 'Bulan')}</text>
  <text x="202" y="246" text-anchor="end" class="b" style="fill:#3b82f6">${L('Earth', 'Bumi')}</text>
  ${child(105)}${child(160)}${child(222)}
  <g stroke="currentColor" stroke-opacity=".5" stroke-dasharray="2 4"><path d="M239 105H242"/><path d="M239 160H242"/><path d="M239 222H242"/></g>
  ${sees(1, 105, 0, 'umbra', 'total')}
  ${sees(2, 160, -14, 'penumbra', L('partial', 'sebagian'))}
  ${sees(3, 222, null, L('in the light', 'di luar'), L('no eclipse', 'tidak ada'))}
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Solar eclipse: the Moon stands between the Sun and the Earth, and its shadow falls on the Earth. This can only happen at new Moon.',
        'Lunar eclipse: the Earth stands between the Sun and the Moon, and the Moon goes through the shadow of the Earth. This can only happen at full Moon.',
        'In the umbra the whole Sun is hidden, in the penumbra only a part of it.',
        'If the Moon is too far away, its umbra ends before the Earth and a ring of the Sun stays visible.',
        'The path of the Moon is tilted by about 5°. So the shadow mostly passes above or below, and there is no eclipse.',
        'Never look at the Sun without real eclipse glasses.',
      ],
      id: [
        'Gerhana matahari: Bulan berada di antara Matahari dan Bumi, dan bayangannya jatuh ke Bumi. Ini hanya bisa terjadi saat bulan baru.',
        'Gerhana bulan: Bumi berada di antara Matahari dan Bulan, dan Bulan melewati bayangan Bumi. Ini hanya bisa terjadi saat purnama.',
        'Di umbra, seluruh Matahari tertutup. Di penumbra, hanya sebagian.',
        'Jika Bulan terlalu jauh, umbranya berakhir sebelum mencapai Bumi dan cincin Matahari tetap terlihat.',
        'Jalur Bulan miring sekitar 5°. Karena itu, bayangan biasanya lewat di atas atau di bawah, dan tidak ada gerhana.',
        'Jangan pernah menatap Matahari tanpa kacamata gerhana yang asli.',
      ],
    },
    vocabulary: {
      en: [
        ['Umbra', 'The dark middle of a shadow. From there the whole Sun is hidden.'],
        ['Penumbra', 'The lighter outer part of a shadow. From there only a part of the Sun is hidden.'],
        ['New Moon', 'The Moon stands on the side of the Sun. We look at its dark half.'],
        ['Full Moon', 'The Moon stands on the side away from the Sun. We look at its lit half.'],
        ['Total eclipse', 'The Sun is hidden completely, or the whole Moon is in the umbra of the Earth.'],
        ['Partial eclipse', 'Only a part of the Sun is hidden, or only a part of the Moon is in the umbra.'],
        ['Ring-shaped (annular) eclipse', 'The Moon stands in front of the Sun but looks too small to hide it. A ring stays visible.'],
        ['Penumbral lunar eclipse', 'The Moon goes only through the penumbra of the Earth and gets a little darker.'],
        ['Corona', 'Thin, hot gas around the Sun. We see it only when the Sun is hidden completely.'],
      ],
      id: [
        ['Umbra (bayangan inti)', 'Bagian tengah bayangan yang gelap. Dari sana seluruh Matahari tertutup.'],
        ['Penumbra (bayangan samar)', 'Bagian luar bayangan yang lebih terang. Dari sana hanya sebagian Matahari yang tertutup.'],
        ['Bulan baru', 'Bulan berada di sisi yang sama dengan Matahari. Kita melihat separuhnya yang gelap.'],
        ['Purnama', 'Bulan berada di sisi yang membelakangi Matahari. Kita melihat separuhnya yang terang.'],
        ['Gerhana total', 'Matahari tertutup seluruhnya, atau seluruh Bulan berada di umbra Bumi.'],
        ['Gerhana sebagian', 'Hanya sebagian Matahari yang tertutup, atau hanya sebagian Bulan yang berada di umbra.'],
        ['Gerhana cincin', 'Bulan berada di depan Matahari, tetapi tampak terlalu kecil untuk menutupinya. Cincin Matahari tetap terlihat.'],
        ['Gerhana bulan penumbra', 'Bulan hanya melewati penumbra Bumi dan menjadi sedikit lebih gelap.'],
        ['Korona', 'Gas tipis dan panas di sekeliling Matahari. Kita melihatnya hanya saat Matahari tertutup seluruhnya.'],
      ],
    },
    misconceptions: {
      en: [
        ['A lunar eclipse is the same as a new Moon.', 'At new Moon we look at the dark half of the Moon; no shadow of the Earth is there. A lunar eclipse happens at full Moon, when the Moon goes through the shadow of the Earth.'],
        ['There must be an eclipse every month.', 'The path of the Moon is tilted. In most months the Moon passes above or below the line from the Sun to the Earth. Try the dates of a year in the simulation.'],
        ['When there is a solar eclipse, the whole Earth gets dark.', 'The umbra on the Earth is usually less than 300 km wide. In the wide penumbra it stays day, and outside it nobody notices anything.'],
        ['The Moon disappears during a total lunar eclipse.', 'It mostly turns dark red. A little sunlight reaches it through the air of the Earth.'],
      ],
      id: [
        ['Gerhana bulan sama dengan bulan baru.', 'Saat bulan baru, kita melihat separuh Bulan yang gelap; tidak ada bayangan Bumi di sana. Gerhana bulan terjadi saat purnama, ketika Bulan melewati bayangan Bumi.'],
        ['Seharusnya ada gerhana setiap bulan.', 'Jalur Bulan miring. Pada kebanyakan bulan, Bulan lewat di atas atau di bawah garis dari Matahari ke Bumi. Cobalah tanggal-tanggal dalam satu tahun di simulasi.'],
        ['Saat gerhana matahari, seluruh Bumi menjadi gelap.', 'Lebar umbra di Bumi biasanya kurang dari 300 km. Di penumbra yang luas tetap siang, dan di luarnya tidak ada yang berubah.'],
        ['Bulan menghilang saat gerhana bulan total.', 'Bulan biasanya menjadi merah gelap. Sedikit cahaya Matahari sampai ke Bulan lewat udara Bumi.'],
      ],
    },
    realWorld: {
      en: [
        'On 9 March 2016 the umbra of the Moon crossed Indonesia from Sumatra to North Maluku. In the rest of the country people saw a partial eclipse.',
        'On 31 December 2028 there is a total lunar eclipse. Its middle is at about 23:52 in Jakarta, so you can see it in Indonesia on New Year\'s Eve, if the sky is clear.',
        'On 21 May 2031 a ring-shaped solar eclipse crosses Indonesia, among other places Kalimantan and Sulawesi.',
        'Eclipse glasses let through much less light than sunglasses. A safe way without glasses: make a small hole in a card and look at the picture of the Sun on the ground, with your back to the Sun.',
        'A total solar eclipse is rare at one and the same place: hundreds of years can pass between two of them. A total lunar eclipse you can see every few years, because everybody on the night side sees it.',
      ],
      id: [
        'Pada 9 Maret 2016, umbra Bulan melintasi Indonesia dari Sumatra sampai Maluku Utara. Di daerah lain di Indonesia, orang melihat gerhana sebagian.',
        'Pada 31 Desember 2028 terjadi gerhana bulan total. Puncaknya sekitar pukul 23.52 WIB, jadi kamu bisa melihatnya di Indonesia pada malam tahun baru, jika langit cerah.',
        'Pada 21 Mei 2031 gerhana matahari cincin melintasi Indonesia, antara lain Kalimantan dan Sulawesi.',
        'Kacamata gerhana meneruskan cahaya jauh lebih sedikit daripada kacamata hitam biasa. Cara aman tanpa kacamata: buatlah lubang kecil pada karton, lalu lihat gambar Matahari di tanah sambil membelakangi Matahari.',
        'Gerhana matahari total jarang terjadi di tempat yang sama: selangnya bisa ratusan tahun. Gerhana bulan total bisa kamu lihat setiap beberapa tahun, karena semua orang di sisi malam melihatnya.',
      ],
    },
    questions: {
      en: [
        { q: 'Why can so many people see a lunar eclipse, but only a few a total solar eclipse?', a: 'In a lunar eclipse the Moon itself gets dark, and everybody who has night can see the Moon. In a solar eclipse you must stand in the small umbra of the Moon. In the simulation it is about 190 km wide at a distance of 360,000 km, and the Earth is about 12,700 km wide.' },
        { q: 'Set New Moon and height 0. Make the distance larger, step by step. At which distance does the total eclipse turn into a ring-shaped one? Why?', a: 'Between 379,000 and 380,000 km. The umbra of the Moon is about 374,000 km long, measured from the middle of the Moon. The nearest ground lies about 6,400 km nearer than the middle of the Earth. If the Moon is farther away than the two together, the tip does not reach the ground.' },
        { q: 'At new Moon there is an eclipse up to almost 10,000 km height, although the Earth reaches only 6,400 km up from its middle. Why?', a: 'The penumbra is wide: at the Earth it reaches about 3,400 to 3,600 km to each side. 6,400 km and 3,500 km make about 9,900 km.' },
      ],
      id: [
        { q: 'Mengapa gerhana bulan bisa dilihat begitu banyak orang, tetapi gerhana matahari total hanya sedikit orang?', a: 'Saat gerhana bulan, Bulan sendiri yang menjadi gelap, dan semua orang yang mengalami malam bisa melihat Bulan. Saat gerhana matahari, kamu harus berdiri di umbra Bulan yang kecil. Di simulasi, lebarnya sekitar 190 km pada jarak 360.000 km, sedangkan lebar Bumi sekitar 12.700 km.' },
        { q: 'Atur Bulan baru dan tinggi 0. Perbesar jaraknya sedikit demi sedikit. Pada jarak berapa gerhana total berubah menjadi gerhana cincin? Mengapa?', a: 'Antara 379.000 dan 380.000 km. Panjang umbra Bulan sekitar 374.000 km, diukur dari pusat Bulan. Permukaan Bumi yang terdekat sekitar 6.400 km lebih dekat daripada pusat Bumi. Jika Bulan lebih jauh daripada jumlah keduanya, ujung umbra tidak sampai ke permukaan Bumi.' },
        { q: 'Saat bulan baru, masih ada gerhana sampai tinggi hampir 10.000 km, padahal dari pusatnya Bumi hanya setinggi 6.400 km. Mengapa?', a: 'Penumbra itu lebar: di Bumi, penumbra menjangkau sekitar 3.400 sampai 3.600 km ke setiap sisi. 6.400 km ditambah 3.500 km sama dengan sekitar 9.900 km.' },
      ],
    },
    quiz: {
      en: [
        { q: 'It is full Moon, and the Moon slowly turns dark red. What is going on?', options: [
          { text: 'The Moon goes behind the Sun.', why: 'The Moon goes round the Earth. It is never behind the Sun; that is almost 400 times farther away.' },
          { text: 'Clouds on the Moon hide its light.', why: 'The Moon has no air and no clouds.' },
          { text: 'The Moon goes through the shadow of the Earth.', why: 'Right. The Earth stands between the Sun and the Moon. Only a little red light still gets there.', right: true },
        ] },
        { q: 'On 21 May 2031 the shadow of the Moon crosses Indonesia. Look at this date in the simulation (New Moon, year 2031). What do people in the middle of the shadow see?', options: [
          { text: 'A ring of the Sun around the dark Moon', why: 'Right. The Moon is 400,200 km away. Its umbra ends before it reaches the Earth.', right: true },
          { text: 'The Sun is covered completely', why: 'For that the Moon would have to be nearer. Look at the picture "What you see".' },
          { text: 'Nothing special, there is no eclipse', why: 'The Moon passes only 1,300 km below the line. Its shadow does hit the Earth.' },
        ] },
        { q: 'Why is there not a solar eclipse at every new Moon?', options: [
          { text: 'At most new Moons the Moon is on the other side of the Earth.', why: 'Then it would be full Moon. At new Moon it is always on the side of the Sun.' },
          { text: 'Mostly the shadow of the Moon passes above or below the Earth.', why: 'Right. The path of the Moon is tilted by about 5°.', right: true },
          { text: 'The shadow of the Moon is mostly too short to touch the Earth.', why: 'The umbra is too short quite often, but the penumbra is long enough. Then there would still be a ring-shaped or partial eclipse.' },
          { text: 'The Moon makes its own light, so it often has no shadow.', why: 'The Moon makes no light. It always has a shadow behind it.' },
        ] },
        { q: 'Rina in Surabaya sees that the Moon hides about half of the Sun. At the same moment her uncle in another town says on the phone: "Here it is dark, the Sun is completely covered." Who stands where?', options: [
          { text: 'Rina stands in the umbra, her uncle in the penumbra.', why: 'The other way round: in the umbra the whole Sun is hidden.' },
          { text: 'Both stand in the umbra, but Rina has better glasses.', why: 'Glasses do not change what the Moon hides. It depends on the place.' },
          { text: 'It is night at her uncle\'s place.', why: 'Then he could not see the Sun at all, with or without an eclipse.' },
          { text: 'Rina stands in the penumbra, her uncle in the umbra.', why: 'Right. They see the same eclipse from two parts of the shadow.', right: true },
        ] },
      ],
      id: [
        { q: 'Malam ini purnama, dan Bulan perlahan menjadi merah gelap. Apa yang terjadi?', options: [
          { text: 'Bulan pergi ke belakang Matahari.', why: 'Bulan mengelilingi Bumi. Bulan tidak pernah berada di belakang Matahari, yang hampir 400 kali lebih jauh.' },
          { text: 'Awan di Bulan menutupi cahayanya.', why: 'Bulan tidak punya udara dan awan.' },
          { text: 'Bulan melewati bayangan Bumi.', why: 'Benar. Bumi berada di antara Matahari dan Bulan. Hanya sedikit cahaya merah yang masih sampai ke sana.', right: true },
        ] },
        { q: 'Pada 21 Mei 2031, bayangan Bulan melintasi Indonesia. Lihat tanggal ini di simulasi (Bulan baru, tahun 2031). Apa yang dilihat orang di tengah bayangan?', options: [
          { text: 'Cincin Matahari di sekeliling Bulan yang gelap', why: 'Benar. Jarak Bulan 400.200 km. Umbranya berakhir sebelum mencapai Bumi.', right: true },
          { text: 'Matahari tertutup seluruhnya', why: 'Untuk itu Bulan harus lebih dekat. Lihat gambar "Yang kamu lihat".' },
          { text: 'Tidak ada yang istimewa, tidak ada gerhana', why: 'Bulan lewat hanya 1.300 km di bawah garis. Bayangannya mengenai Bumi.' },
        ] },
        { q: 'Mengapa tidak ada gerhana matahari pada setiap bulan baru?', options: [
          { text: 'Pada kebanyakan bulan baru, Bulan berada di sisi lain Bumi.', why: 'Kalau begitu, itu purnama. Saat bulan baru, Bulan selalu berada di sisi Matahari.' },
          { text: 'Bayangan Bulan biasanya lewat di atas atau di bawah Bumi.', why: 'Benar. Jalur Bulan miring sekitar 5°.', right: true },
          { text: 'Bayangan Bulan biasanya terlalu pendek untuk menyentuh Bumi.', why: 'Umbranya memang cukup sering terlalu pendek, tetapi penumbranya cukup panjang. Jadi, tetap ada gerhana cincin atau sebagian.' },
          { text: 'Bulan bercahaya sendiri, jadi sering tidak punya bayangan.', why: 'Bulan tidak menghasilkan cahaya. Di belakangnya selalu ada bayangan.' },
        ] },
        { q: 'Rina di Surabaya melihat Bulan menutupi sekitar separuh Matahari. Pada saat yang sama, pamannya di kota lain berkata lewat telepon: "Di sini gelap, Matahari tertutup seluruhnya." Siapa berdiri di mana?', options: [
          { text: 'Rina berdiri di umbra, pamannya di penumbra.', why: 'Terbalik: di umbra seluruh Matahari tertutup.' },
          { text: 'Keduanya berdiri di umbra, tetapi kacamata Rina lebih bagus.', why: 'Kacamata tidak mengubah apa yang ditutupi Bulan. Yang menentukan adalah tempatnya.' },
          { text: 'Di tempat pamannya sedang malam.', why: 'Kalau begitu, ia tidak bisa melihat Matahari sama sekali, ada gerhana atau tidak.' },
          { text: 'Rina berdiri di penumbra, pamannya di umbra.', why: 'Benar. Mereka melihat gerhana yang sama dari dua bagian bayangan.', right: true },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students explain both kinds of eclipse with the shadows of the Moon and the Earth, and use their measurements to say why there is not one every month.',
        time: 'Two lessons of 35 minutes. Lesson 1: prediction and lab. Lesson 2: the walk through the shadow and the calendar ("Try this" 2 and 3), then the quiz. For grades 4 and 5, steps 1, 2 and 4 of the lab are enough.',
        before: [
          'Ask who has seen an eclipse, and collect ideas about what covered what. Do not correct them yet.',
          'Darken the room. Hold a ball in front of a lamp and let students find the dark and the grey part of its shadow on the wall.',
          'Say it clearly: nobody looks at the Sun without real eclipse glasses (marked ISO 12312-2), also not for a short moment. Let everyone write the prediction.',
        ],
        during: [
          'Let students point at the Moon in the picture from the side, at its shadow on the Earth, and at what a person sees. All three pictures show the same moment.',
          'Lab: ask before each step what stays the same. Let students read the line under the picture before they record.',
          'Calendar: one half of the class takes the new Moons of 2028, the other half the full Moons. Put the results together on the board.',
        ],
        after: [
          'Let students draw both eclipses with the three balls in the right order, and mark umbra and penumbra.',
          'Tilt a hoop around a globe and let a small ball run along it. Where may the Sun stand so that the three are in one line?',
        ],
        answers: [
          'Prediction: at 8,000 km the penumbra still touches the Earth. The limit is between 9,000 km (partial, 13% hidden) and 10,000 km (none), because the penumbra reaches about 3,400 km beyond the middle of the shadow.',
          'Lab, New Moon, 360,000 km: height 0: total, 100%. 4,000 km: total, 100%. 8,000 km: partial, 43%. 12,000 km: none, 0%. The greatest height with an eclipse is 9,000 km: partial, 13%.',
          'Height 0: at 380,000 km ring, 99%; at 400,000 km ring, 90%.',
          'Full Moon, 360,000 km: height 0: total, 100%. 4,000 km: partial, 75%. 8,000 km: faint, 0% in the umbra. 12,000 km: none.',
          'Conclusion: at new Moon and at full Moon the limit is a little below 10,000 km. The Moon can stand up to about 36,000 km high, so the shadow mostly misses.',
          'Try this 1: total: height near 0 and the Moon near (up to 379,000 km). Ring: the Moon farther away. Partial: height about 7,000 to 9,000 km above or below.',
          'Try this 2: from 1,500 km on less than half is hidden (49%). At 3,500 km it is 1%, from 3,600 km on nothing.',
          'Try this 3: new Moon: 2 of 12 (26 January ring, 22 July total). Full Moon: 3 of 13 (12 January partial, 6 July partial, 31 December total). In the other months the height is more than 10,000 km.',
        ],
        listen: '"During a lunar eclipse the Moon is between the Sun and the Earth." Ask: on which side would the Moon then be lit, and could you see it at night? Let the student put the Moon in its place in the simulation.',
        oneDevice: 'Show the simulation on one screen. Cover the picture "What you see" with paper. The class draws what the person sees, then take the paper away. For the calendar, students call out "hit" or "miss" from the height before you read the result.',
      },
      id: {
        goal: 'Siswa menjelaskan kedua jenis gerhana dengan bayangan Bulan dan Bumi, serta memakai hasil pengukurannya untuk menjelaskan mengapa gerhana tidak terjadi setiap bulan.',
        time: 'Dua pelajaran, masing-masing 35 menit. Pelajaran 1: prediksi dan lab. Pelajaran 2: berjalan di dalam bayangan dan kalender ("Coba ini" 2 dan 3), lalu kuis. Untuk kelas 4 dan 5, langkah 1, 2, dan 4 dari lab sudah cukup.',
        before: [
          'Tanyakan siapa yang pernah melihat gerhana, dan kumpulkan pendapat tentang apa yang menutupi apa. Jangan dikoreksi dulu.',
          'Gelapkan ruangan. Pegang bola di depan lampu dan minta siswa mencari bagian bayangan yang gelap dan yang samar di dinding.',
          'Tegaskan: tidak ada yang boleh menatap Matahari tanpa kacamata gerhana yang asli (bertanda ISO 12312-2), sebentar pun tidak. Minta semua siswa menulis prediksi.',
        ],
        during: [
          'Minta siswa menunjuk Bulan pada gambar dari samping, bayangannya di Bumi, dan apa yang dilihat orang di sana. Ketiga gambar menunjukkan saat yang sama.',
          'Lab: sebelum setiap langkah, tanyakan apa yang tetap sama. Minta siswa membaca kalimat di bawah gambar sebelum mencatat.',
          'Kalender: separuh kelas memeriksa bulan baru tahun 2028, separuh lagi memeriksa purnama. Gabungkan hasilnya di papan tulis.',
        ],
        after: [
          'Minta siswa menggambar kedua gerhana dengan tiga bola dalam urutan yang benar, lalu menandai umbra dan penumbra.',
          'Miringkan simpai (hulahup) di sekeliling globe dan jalankan bola kecil di sepanjang simpai. Di mana Matahari boleh berada agar ketiganya segaris?',
        ],
        answers: [
          'Prediksi: pada 8.000 km, penumbra masih menyentuh Bumi. Batasnya antara 9.000 km (sebagian, tertutup 13%) dan 10.000 km (tidak ada), karena penumbra menjangkau sekitar 3.400 km dari tengah bayangan.',
          'Lab, Bulan baru, 360.000 km: tinggi 0: total, 100%. 4.000 km: total, 100%. 8.000 km: sebagian, 43%. 12.000 km: tidak ada, 0%. Tinggi terbesar yang masih ada gerhananya 9.000 km: sebagian, 13%.',
          'Tinggi 0: pada 380.000 km cincin, 99%; pada 400.000 km cincin, 90%.',
          'Purnama, 360.000 km: tinggi 0: total, 100%. 4.000 km: sebagian, 75%. 8.000 km: samar, 0% di dalam umbra. 12.000 km: tidak ada.',
          'Kesimpulan: saat bulan baru dan saat purnama, batasnya sedikit di bawah 10.000 km. Bulan bisa berada sampai sekitar 36.000 km tingginya, jadi bayangannya biasanya meleset.',
          'Coba ini 1: total: tinggi mendekati 0 dan Bulan dekat (sampai 379.000 km). Cincin: Bulan lebih jauh. Sebagian: tinggi sekitar 7.000 sampai 9.000 km di atas atau di bawah garis.',
          'Coba ini 2: mulai 1.500 km, yang tertutup kurang dari separuh (49%). Pada 3.500 km tinggal 1%, dan mulai 3.600 km tidak ada lagi.',
          'Coba ini 3: bulan baru: 2 dari 12 (26 Januari cincin, 22 Juli total). Purnama: 3 dari 13 (12 Januari sebagian, 6 Juli sebagian, 31 Desember total). Pada bulan yang lain, tingginya lebih dari 10.000 km.',
        ],
        listen: '"Saat gerhana bulan, Bulan berada di antara Matahari dan Bumi." Tanyakan: kalau begitu, sisi Bulan yang mana yang terang, dan apakah Bulan bisa terlihat pada malam hari? Minta siswa meletakkan Bulan di tempatnya di simulasi.',
        oneDevice: 'Tampilkan simulasi di satu layar. Tutup gambar "Yang kamu lihat" dengan kertas. Kelas menggambar apa yang dilihat orang itu, lalu kertas diangkat. Untuk kalender, siswa menebak "kena" atau "meleset" dari tingginya sebelum hasilnya dibacakan.',
      },
    },
  },
};
