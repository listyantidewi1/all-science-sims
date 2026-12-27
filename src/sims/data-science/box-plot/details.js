// Long-form text for the sim page aside, kept out of manifest.js.
export default {
  objectives: {
    en: [
      'Find the median and the quartiles of a set of data, and draw a box plot from them.',
      'Read a box plot: what does each of its four parts say about the data?',
      'Compare two groups with their box plots.',
      'Use the 1.5 × IQR rule to look for outliers, and judge what to do with them.',
    ],
    id: [
      'Menentukan median dan kuartil suatu data, lalu menggambar diagram kotak garisnya.',
      'Membaca diagram kotak garis: apa yang dikatakan setiap bagiannya tentang data?',
      'Membandingkan dua kelompok dengan diagram kotak garisnya.',
      'Memakai aturan 1,5 × IQR untuk mencari pencilan dan mempertimbangkan apa yang perlu dilakukan dengannya.',
    ],
  },
  tryThis: {
    en: [
      'Choose "Heights, class 5" and go to step 5. Keep this box plot, then choose "Heights, class 8". What do the two box plots tell you about the classes? Is anyone in class 5 taller than the median of class 8?',
      'In "Heights, class 8", choose the tallest pupil and set the height to 190 cm. Which of the five values of the box plot change, and which stay the same? What happens in step 6?',
      'Type numbers of your own that make a box plot without whiskers. How do you do that?',
    ],
    id: [
      'Pilih "Tinggi badan, kelas 5" dan buka langkah 5. Simpan diagram ini, lalu pilih "Tinggi badan, kelas 8". Apa yang ditunjukkan kedua diagram itu tentang kedua kelas? Adakah siswa kelas 5 yang lebih tinggi daripada median kelas 8?',
      'Pada "Tinggi badan, kelas 8", pilih siswa yang paling tinggi dan ubah tinggi badannya menjadi 190 cm. Dari lima nilai pada diagram, mana yang berubah dan mana yang tetap? Apa yang terjadi pada langkah 6?',
      'Ketik angkamu sendiri yang menghasilkan diagram kotak garis tanpa kumis. Bagaimana caranya?',
    ],
  },

  learn: {
    background: {
      en: [
        'A long list of numbers is hard to take in. A box plot replaces it by five numbers. First put the values in order. The median is the middle value. At least half the values are at or below it and at least half are at or above it. For 2, 3, 3, 3, 8 the median is 3. Only 8 is strictly above it. With an even number of values, two of them stand in the middle, and the median lies halfway between them. Then find the middle of the lower half, the lower quartile Q1, and the middle of the upper half, the upper quartile Q3. Together with the smallest and the largest value these are the five numbers.',
        'The box goes from Q1 to Q3, with a line at the median. The whiskers go from the box to the smallest and the largest value. So a box plot has four parts, and each part holds about a quarter of the data. The box holds the middle half. A long part does not mean that there are more values in it. It means that they lie further apart: they are more spread out. Where the values crowd together, the part is short.',
        'The length of the box is the interquartile range, IQR = Q3 − Q1. It shows how far the middle half of the data is spread, and a single very large or very small value hardly changes it. The IQR also helps to find values that lie far from the others. The usual rule puts a fence 1.5 × IQR below Q1 and another one 1.5 × IQR above Q3. A value beyond a fence is called an outlier. It is drawn as a point of its own, and the whisker ends at the last value inside the fence. The number 1.5 is an agreement, not a law of nature. The American statistician John Tukey proposed this kind of plot in the 1970s.',
        'An outlier is not always a mistake. Somebody may have typed a wrong number, but the value may also be true and interesting. So look first where it comes from. And remember that a box plot hides things: it does not show how many values there are, nor whether they form two separate groups. That is why it helps to look at the single dots as well.',
        'There is more than one way to find quartiles. Here the quartiles are the medians of the two halves, and with an odd number of values the median belongs to neither half. Calculators and spreadsheets may give slightly different quartiles. In step 5 the whiskers go to the smallest and the largest value, as in many school books; in step 6 they stop at the fences. The pupils and their numbers in this sim are invented.',
      ],
      id: [
        'Daftar angka yang panjang sulit dipahami. Diagram kotak garis menggantinya dengan lima angka. Mula-mula urutkan datanya. Median adalah nilai tengah. Sedikitnya separuh data bernilai kurang dari atau sama dengan median dan sedikitnya separuh bernilai lebih dari atau sama dengan median. Untuk data 2, 3, 3, 3, 8 mediannya 3. Hanya 8 yang lebih besar dari median. Jika banyaknya data genap, ada dua nilai di tengah, dan median terletak tepat di antara keduanya. Lalu cari nilai tengah bagian bawah, yaitu kuartil bawah Q1, dan nilai tengah bagian atas, yaitu kuartil atas Q3. Bersama nilai terkecil dan terbesar, itulah kelima angkanya.',
        'Kotaknya terbentang dari Q1 sampai Q3, dengan garis di median. Kumisnya dari kotak ke nilai terkecil dan nilai terbesar. Jadi, diagram kotak garis mempunyai empat bagian, dan setiap bagian memuat kira-kira seperempat data. Kotaknya memuat separuh data yang di tengah. Bagian yang panjang tidak berarti datanya lebih banyak. Artinya, nilai-nilai di situ berjauhan: datanya lebih menyebar. Di tempat nilai-nilainya berdekatan, bagiannya pendek.',
        'Panjang kotak disebut jangkauan interkuartil, IQR = Q3 − Q1. Ukuran ini menunjukkan seberapa menyebar separuh data yang di tengah, dan satu nilai yang sangat besar atau sangat kecil hampir tidak mengubahnya. IQR juga membantu mencari nilai yang jauh dari nilai lain. Menurut aturan yang lazim, ada pagar pada jarak 1,5 × IQR di bawah Q1 dan pagar lain 1,5 × IQR di atas Q3. Nilai di luar pagar disebut pencilan. Pencilan digambar sebagai titik tersendiri, dan kumisnya berakhir di nilai terakhir di dalam pagar. Angka 1,5 adalah kesepakatan, bukan hukum alam. Ahli statistika Amerika John Tukey mengusulkan diagram semacam ini pada tahun 1970-an.',
        'Pencilan tidak selalu berarti kesalahan. Mungkin ada yang salah ketik, tetapi mungkin juga nilainya benar dan menarik. Jadi, periksa dulu dari mana asalnya. Ingat juga bahwa diagram kotak garis menyembunyikan beberapa hal: diagram ini tidak menunjukkan banyaknya data, dan tidak menunjukkan apakah datanya terbagi menjadi dua kelompok. Karena itu, ada baiknya titik-titiknya juga dilihat.',
        'Ada beberapa cara menentukan kuartil. Di sini kuartil adalah median dari kedua bagian data, dan jika banyaknya data ganjil, median tidak ikut dalam kedua bagian itu. Kalkulator dan lembar sebar bisa memberikan kuartil yang sedikit berbeda. Pada langkah 5 kumisnya sampai ke nilai terkecil dan terbesar, seperti di banyak buku pelajaran; pada langkah 6 kumisnya dibatasi pagar. Siswa dan angka dalam simulasi ini adalah rekaan.',
      ],
    },
    figure: {
      caption: {
        en: 'Eleven values, first in a row and then on the number line. In the row all four parts are equally wide, two values each. On the number line the parts have different lengths, because the values on the right lie further apart.',
        id: 'Sebelas nilai, mula-mula dalam barisan, lalu pada garis bilangan. Dalam barisan keempat bagiannya sama lebar, masing-masing dua nilai. Pada garis bilangan panjangnya berbeda, karena nilai-nilai di sebelah kanan lebih berjauhan.',
      },
      svg: (lang) => {
        const L = (en, id) => (lang === 'id' ? id : en);
        const data = [2, 4, 5, 6, 8, 9, 12, 15, 19, 24, 30], C = ['#60a5fa', '#34d399', '#fbbf24', '#c084fc'];
        const card = (i) => 35 + i * 30, X = (v) => 24 + v * 10.8, five = [[0, 2], [2, 5], [5, 9], [8, 19], [10, 30]];
        const cards = data.map((v, i) => { const key = [2, 5, 8].includes(i); return `<rect x="${card(i) - 13}" y="32" width="26" height="25" rx="4" fill="${key ? 'currentColor' : 'none'}" stroke="currentColor" stroke-opacity=".6"/>${key ? `<text x="${card(i)}" y="50" class="b" style="fill:var(--color-bg,#fff)">${v}</text>` : `<text x="${card(i)}" y="50">${v}</text>`}`; }).join('');
        const bars = [[0, 1], [3, 4], [6, 7], [9, 10]].map(([a, b], k) => `<rect x="${card(a) - 13}" y="62" width="${card(b) - card(a) + 26}" height="6" rx="3" fill="${C[k]}"/>`).join('');
        const ends = [2, 5, 9, 19, 30], y = 176, h = 40;
        const links = five.map(([i, v]) => `<path d="M${card(i)} 72 C${card(i)} 110 ${X(v)} 110 ${X(v)} ${v === 2 || v === 30 ? y + 8 : y - 2}" stroke="currentColor" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>`).join('');
        const lengths = ends.slice(1).map((b, k) => `<text x="${(X(ends[k]) + X(b)) / 2}" y="${y + h + 20}">${b - ends[k]}</text>`).join('');
        return `
<svg viewBox="0 0 370 306" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Eleven ordered values on cards, joined by lines with a box plot on a number line from 0 to 30', 'Sebelas nilai terurut pada kartu, dihubungkan dengan garis ke diagram kotak garis pada garis bilangan dari 0 sampai 30')}">
  <style>text{font:15px system-ui,sans-serif;fill:currentColor;text-anchor:middle}.b{font-weight:700}</style>
  <text x="${card(2)}" y="22" class="b">Q1</text><text x="${card(5)}" y="22" class="b">Median</text><text x="${card(8)}" y="22" class="b">Q3</text>
  ${cards}${bars}${links}
  <path d="M${X(2)} ${y + h / 2} H${X(5)}" stroke="${C[0]}" stroke-width="5"/><path d="M${X(19)} ${y + h / 2} H${X(30)}" stroke="${C[3]}" stroke-width="5"/>
  <path d="M${X(2)} ${y + 9} V${y + h - 9} M${X(30)} ${y + 9} V${y + h - 9}" stroke="currentColor" stroke-width="2.4"/>
  <rect x="${X(5)}" y="${y}" width="${X(9) - X(5)}" height="${h}" fill="${C[1]}"/><rect x="${X(9)}" y="${y}" width="${X(19) - X(9)}" height="${h}" fill="${C[2]}"/>
  <rect x="${X(5)}" y="${y}" width="${X(19) - X(5)}" height="${h}" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M${X(9)} ${y} V${y + h}" stroke="#1e293b" stroke-width="4"/>
  ${lengths}
  <path d="M14 ${y + 98} H360" stroke="currentColor" stroke-width="1.6"/>
  ${[0, 10, 20, 30].map((v) => `<path d="M${X(v)} ${y + 93} V${y + 104}" stroke="currentColor" stroke-width="1.6"/><text x="${X(v)}" y="${y + 121}">${v}</text>`).join('')}
  <text x="185" y="${y + h + 38}">${L('length of each part', 'panjang setiap bagian')}</text>
</svg>`;
      },
    },
    keyIdeas: {
      en: [
        'Order the data first. The median is the middle value; Q1 and Q3 are the middles of the lower and the upper half.',
        'A box plot shows five numbers: the smallest value, Q1, the median, Q3 and the largest value.',
        'The box holds the middle half of the data. Each of the four parts holds about a quarter.',
        'A longer part means more spread, not more data.',
        'IQR = Q3 − Q1. A value more than 1.5 × IQR away from the box is called an outlier. Check it before you leave it out.',
        'A box plot hides how many values there are and whether they form separate groups.',
      ],
      id: [
        'Urutkan data lebih dulu. Median adalah nilai tengah; Q1 dan Q3 adalah nilai tengah bagian bawah dan bagian atas.',
        'Diagram kotak garis menunjukkan lima angka: nilai terkecil, Q1, median, Q3, dan nilai terbesar.',
        'Kotaknya memuat separuh data yang di tengah. Setiap bagian dari keempat bagiannya memuat kira-kira seperempat data.',
        'Bagian yang lebih panjang berarti datanya lebih menyebar, bukan lebih banyak.',
        'IQR = Q3 − Q1. Nilai yang jaraknya lebih dari 1,5 × IQR dari kotak disebut pencilan. Periksa dulu sebelum membuangnya.',
        'Diagram kotak garis tidak menunjukkan banyaknya data dan tidak menunjukkan apakah datanya terbagi menjadi beberapa kelompok.',
      ],
    },
    vocabulary: {
      en: [
        ['Median', 'The value in the middle of the ordered data.'],
        ['Quartiles', 'Three values that cut the ordered data into four parts with equally many values: Q1, the median (Q2) and Q3.'],
        ['Range', 'The largest value minus the smallest value.'],
        ['Interquartile range (IQR)', 'Q3 − Q1, the length of the box.'],
        ['Whisker', 'The line from the box to the smallest or the largest value, or to the last value inside the fence.'],
        ['Fence', 'A border 1.5 × IQR away from the box.'],
        ['Outlier', 'A value beyond a fence.'],
        ['Spread', 'How far apart the values lie.'],
      ],
      id: [
        ['Median', 'Nilai yang di tengah setelah data diurutkan.'],
        ['Kuartil', 'Tiga nilai yang membagi data terurut menjadi empat bagian yang sama banyak: Q1, median (Q2), dan Q3.'],
        ['Jangkauan', 'Nilai terbesar dikurangi nilai terkecil.'],
        ['Jangkauan interkuartil (IQR)', 'Q3 − Q1, yaitu panjang kotak. Disebut juga hamparan atau jangkauan antarkuartil.'],
        ['Kumis', 'Garis dari kotak ke nilai terkecil atau terbesar, atau ke nilai terakhir di dalam pagar.'],
        ['Pagar', 'Batas yang berjarak 1,5 × IQR dari kotak.'],
        ['Pencilan', 'Nilai di luar pagar.'],
        ['Sebaran', 'Seberapa berjauhan nilai-nilai suatu data.'],
      ],
    },
    misconceptions: {
      en: [
        ['A longer part of the box plot holds more data.', 'Every part holds about a quarter of the data. In a long part the values are only further apart.'],
        ['The line in the box is the average.', 'It is the median, the value in the middle. The average (mean) can lie somewhere else, above all when a few values are very large or very small.'],
        ['The median lies in the middle of the box.', 'Only when the values on both sides of it are spread equally. In "Time to school" it lies far to the left.'],
        ['An outlier is a mistake and must be left out.', 'The rule only says that the value lies far from the others. Check it first. A slow runner may have fallen, and that did happen.'],
      ],
      id: [
        ['Bagian diagram yang lebih panjang memuat data lebih banyak.', 'Setiap bagian memuat kira-kira seperempat data. Di bagian yang panjang, nilai-nilainya hanya lebih berjauhan.'],
        ['Garis di dalam kotak adalah rata-rata.', 'Garis itu adalah median, nilai yang di tengah. Rata-rata bisa terletak di tempat lain, terutama jika ada beberapa nilai yang sangat besar atau sangat kecil.'],
        ['Median selalu di tengah kotak.', 'Hanya jika nilai di kedua sisinya sama menyebar. Pada "Waktu ke sekolah" median terletak jauh di kiri.'],
        ['Pencilan adalah kesalahan dan harus dibuang.', 'Aturan itu hanya mengatakan bahwa nilainya jauh dari nilai lain. Periksa dulu. Pelari yang lambat mungkin jatuh, dan itu memang terjadi.'],
      ],
    },
    realWorld: {
      en: [
        'A teacher draws the box plots of two classes above each other. The medians show which class scored higher, the boxes show which class lies closer together.',
        'Some growth charts for children have a line for the lower and for the upper quartile. About a quarter of all children of that age are shorter than the lower line.',
        'A bus company looks at the box plot of its delays: a long whisker on the right means that some buses come very late.',
        'Weather services compare the daily rainfall of different months with box plots. A day with extreme rain stands out as a point of its own.',
      ],
      id: [
        'Seorang guru menggambar diagram kotak garis dua kelas berdampingan. Mediannya menunjukkan kelas mana yang nilainya lebih tinggi, kotaknya menunjukkan kelas mana yang nilainya lebih berdekatan.',
        'Pada beberapa grafik pertumbuhan anak ada garis untuk kuartil bawah dan kuartil atas. Kira-kira seperempat dari semua anak seusia itu lebih pendek daripada garis bawah.',
        'Perusahaan bus melihat diagram kotak garis dari keterlambatan busnya: kumis yang panjang di kanan berarti ada bus yang datang sangat terlambat.',
        'Badan cuaca membandingkan curah hujan harian pada bulan-bulan yang berbeda dengan diagram kotak garis. Hari dengan hujan ekstrem tampak sebagai titik tersendiri.',
      ],
    },
    questions: {
      en: [
        { q: 'Find the five numbers for 3, 5, 6, 8, 9, 11, 12, 15, 20. Is 20 an outlier?', a: 'There are 9 values, so the median is the 5th: 9. Lower half 3, 5, 6, 8: Q1 = (5 + 6) ÷ 2 = 5.5. Upper half 11, 12, 15, 20: Q3 = (12 + 15) ÷ 2 = 13.5. The smallest value is 3, the largest 20. IQR = 13.5 − 5.5 = 8, so the upper fence lies at 13.5 + 12 = 25.5. The value 20 lies inside, so it is no outlier. You can type the numbers into the sim to check this.' },
        { q: 'Look at "Heights, a sports club". What can you see in the row of pupils that the box plot does not show?', a: 'There are two groups: seven small children of up to 124 cm and eight big ones from 156 cm. Nobody has a height in between. The box plot shows one wide box from 118 to 164 cm, as if there were heights everywhere in it.' },
        { q: 'Why does the median hardly change when one value becomes very large, while the mean does change?', a: 'For the median only the place in the row counts. The largest value stays in the last place, however large it is. For the mean all values are added, so a very large value pulls it up.' },
      ],
      id: [
        { q: 'Tentukan lima angka untuk 3, 5, 6, 8, 9, 11, 12, 15, 20. Apakah 20 pencilan?', a: 'Ada 9 data, jadi median adalah data ke-5, yaitu 9. Bagian bawah 3, 5, 6, 8: Q1 = (5 + 6) : 2 = 5,5. Bagian atas 11, 12, 15, 20: Q3 = (12 + 15) : 2 = 13,5. Nilai terkecilnya 3, terbesarnya 20. IQR = 13,5 − 5,5 = 8, jadi pagar atas di 13,5 + 12 = 25,5. Nilai 20 masih di dalam pagar, jadi bukan pencilan. Kamu dapat memeriksanya dengan mengetik angka ini di simulasi.' },
        { q: 'Lihat "Tinggi badan, klub olahraga". Apa yang terlihat pada barisan siswa, tetapi tidak terlihat pada diagram kotak garis?', a: 'Ada dua kelompok: tujuh anak kecil yang tingginya paling besar 124 cm dan delapan anak besar mulai dari 156 cm. Tidak ada yang tingginya di antara itu. Diagramnya menampilkan satu kotak lebar dari 118 sampai 164 cm, seolah-olah ada siswa di setiap tinggi badan itu.' },
        { q: 'Mengapa median hampir tidak berubah jika satu nilai menjadi sangat besar, sedangkan rata-rata berubah?', a: 'Untuk median, yang penting hanya urutannya. Nilai terbesar tetap di urutan terakhir, sebesar apa pun nilainya. Untuk rata-rata, semua nilai dijumlahkan, sehingga satu nilai yang sangat besar menarik rata-rata ke atas.' },
      ],
    },
    quiz: {
      en: [
        { q: 'Choose "50 m run". What is the median of the twelve times?', options: [
          { text: '8.7 s', why: 'That is the 6th time. With twelve values two stand in the middle, so the 7th counts as well.' },
          { text: '8.8 s', why: 'Right. The 6th and the 7th time are 8.7 s and 8.9 s, and 8.8 s lies halfway between them.', right: true },
          { text: '9.0 s', why: 'That is the mean, rounded. The one slow run pulls it up.' },
        ] },
        { q: 'A box plot shows how long people waited at a clinic. The right half of the box is three times as long as the left half. What does that mean?', options: [
          { text: 'Three times as many people are in the right half.', why: 'The length measures a difference in waiting times. It cannot tell you how many people had the same waiting time.' },
          { text: 'Most people waited longer than the median.', why: 'At most half can wait longer than the median. Try 2, 3, 3, 3, 6 minutes. The median is 3. Only 6 is greater than 3.' },
          { text: 'Somebody made a mistake with the clock.', why: 'Boxes like this are common. Waiting times often have a long side.' },
          { text: 'In the right half the waiting times lie further apart.', why: 'Right. The gap from the median to Q3 is three times the gap from Q1 to the median.', right: true },
        ] },
        { q: 'Nine players scored 4, 5, 7, 8, 10, 11, 13, 14 and 20 points. What is Q1, by the way of this sim?', options: [
          { text: '6 points', why: 'Right. The median 10 is left out. The lower half is 4, 5, 7, 8, and its middle is (5 + 7) ÷ 2 = 6.', right: true },
          { text: '7 points', why: 'You get this when you count the median 10 as part of the lower half.' },
          { text: '8 points', why: 'This is a quarter of the way from 4 to 20 on the number line. For quartiles you count values, not distances.' },
        ] },
        { q: 'In a list of heights, 85 cm is marked as an outlier. It belongs to a class of 13-year-olds. What should you do first?', options: [
          { text: 'Delete it, because outliers are always wrong.', why: 'The rule only says that the value lies far from the others.' },
          { text: 'Find out where the number comes from.', why: 'Right. Perhaps somebody measured while sitting or typed a wrong digit. When the value is true, it stays.', right: true },
          { text: 'Make the fences wider until it is no longer an outlier.', why: 'Then you change the rule until the result suits you. The strange number is still there.' },
        ] },
      ],
      id: [
        { q: 'Pilih "Lari 50 m". Berapa median kedua belas waktu itu?', options: [
          { text: '8,7 detik', why: 'Itu waktu ke-6. Dengan dua belas data ada dua nilai di tengah, jadi data ke-7 juga ikut dihitung.' },
          { text: '8,8 detik', why: 'Benar. Waktu ke-6 dan ke-7 adalah 8,7 detik dan 8,9 detik, dan 8,8 detik terletak tepat di antaranya.', right: true },
          { text: '9,0 detik', why: 'Itu rata-ratanya setelah dibulatkan. Satu pelari yang lambat menariknya ke atas.' },
        ] },
        { q: 'Sebuah diagram kotak garis menunjukkan lama orang menunggu di klinik. Separuh kanan kotaknya tiga kali lebih panjang daripada separuh kirinya. Apa artinya?', options: [
          { text: 'Di separuh kanan ada tiga kali lebih banyak orang.', why: 'Panjang bagian kotak menunjukkan selisih waktu tunggu. Dari panjangnya saja kamu tidak bisa tahu berapa orang yang menunggu sama lama.' },
          { text: 'Sebagian besar orang menunggu lebih lama daripada median.', why: 'Paling banyak separuh orang menunggu lebih lama daripada median. Coba data 2, 3, 3, 3, 6 menit. Mediannya 3. Hanya 6 yang lebih besar dari 3.' },
          { text: 'Ada yang salah membaca jam.', why: 'Kotak seperti ini biasa. Waktu tunggu sering mempunyai satu sisi yang panjang.' },
          { text: 'Di separuh kanan, lama menunggunya lebih berjauhan.', why: 'Benar. Jarak dari median ke Q3 tiga kali jarak dari Q1 ke median.', right: true },
        ] },
        { q: 'Sembilan pemain mendapat 4, 5, 7, 8, 10, 11, 13, 14, dan 20 poin. Berapa Q1 menurut cara simulasi ini?', options: [
          { text: '6 poin', why: 'Benar. Median 10 tidak diikutkan. Bagian bawahnya 4, 5, 7, 8, dan nilai tengahnya (5 + 7) : 2 = 6.', right: true },
          { text: '7 poin', why: 'Kamu mendapat ini jika median 10 ikut dihitung dalam bagian bawah.' },
          { text: '8 poin', why: 'Ini seperempat jarak dari 4 ke 20 pada garis bilangan. Untuk kuartil, yang dihitung adalah banyaknya data, bukan jaraknya.' },
        ] },
        { q: 'Dalam daftar tinggi badan siswa berumur 13 tahun, 85 cm ditandai sebagai pencilan. Apa yang sebaiknya kamu lakukan lebih dulu?', options: [
          { text: 'Menghapusnya, karena pencilan selalu salah.', why: 'Aturan itu hanya mengatakan bahwa nilainya jauh dari nilai lain.' },
          { text: 'Mencari tahu dari mana angka itu berasal.', why: 'Benar. Mungkin ada yang diukur sambil duduk atau ada angka yang salah ketik. Jika nilainya memang benar, nilai itu tetap dipakai.', right: true },
          { text: 'Menggeser pagar sampai nilai itu bukan pencilan lagi.', why: 'Dengan begitu kamu mengubah aturan sampai hasilnya cocok. Angka yang aneh itu tetap ada.' },
        ] },
      ],
    },
    teacher: {
      en: {
        goal: 'Students read a box plot correctly: each part holds about a quarter of the data, and its length shows how far the values are spread.',
        time: 'One lesson of 35 to 40 minutes for steps 1 to 5 and the lab. Fences, "Try this" and the quiz fit into a second lesson.',
        before: [
          'Let 11 or 15 students stand in a row by height. Who stands in the middle? Who stands in the middle of each half?',
          'Let each student write the prediction. Do not say yet who is right.',
        ],
        during: [
          'Go through steps 1 to 5 together with "Heights, class 8". Before each step ask what will come next.',
          'Then pairs do the lab: one presses the parts, the other compares the colours in the row with the colours in the box plot.',
          'Ask while they work: where do the pupils stand close together on the number line, and where not?',
        ],
        after: 'Collect the sentences from the conclusion. Then draw a box plot with one very long part on the board and ask what the data could be.',
        answers: [
          'Lab, "Time to school": the parts are 3, 4, 12 and 16 min long, with 3 pupils in each. "Heights, class 8": 8, 6, 5 and 11 cm, again 3 pupils in each. The other three of the 15 stand exactly on Q1, the median and Q3.',
          'Conclusion: a long part tells that the values lie far apart. It does not tell that there are more pupils in it.',
          'Task 1: the box of class 5 (132 to 143 cm) lies completely to the left of the box of class 8 (149 to 160 cm). The boxes are equally long, 11 cm. One pupil of class 5, with 158 cm, is taller than the median of class 8, 155 cm.',
          'Task 2: only the largest value changes, from 171 to 190 cm. Q1, the median and Q3 stay at 149, 155 and 160 cm. The mean rises from 154.9 to 156.2 cm. In step 6 the fence stands at 176.5 cm, so 190 cm is an outlier and the whisker ends at 166 cm.',
          'Task 3: Q1 must be equal to the smallest value and Q3 to the largest. With 5 to 7 numbers it is enough that the smallest two are equal and the largest two are equal, for example 2 2 4 6 6. With more numbers, more of them must be equal: with 15 numbers four at each end.',
          'The other sets: "50 m run" has 12 values, median 8.8 s, Q1 = 8.25 s, Q3 = 9.4 s, and 12.4 s is an outlier. With the place (n + 1) ÷ 4, which some books use, Q1 would be 8.175 s and Q3 9.45 s; for the sets with 15 values both ways give the same. "Heights, a sports club" has two groups that the box plot hides.',
        ],
        listen: '"The box is longer here, so there are more pupils." Let the student press this part and count the pupils in the row. Also "The line is the average." Compare the median and the mean below the picture.',
        oneDevice: 'Project the sim. Before you press a part, everyone shows with fingers how many pupils will be in it. Then one student counts them on the screen. Two students write the table on the board.',
      },
      id: {
        goal: 'Siswa membaca diagram kotak garis dengan benar: setiap bagian memuat kira-kira seperempat data, dan panjangnya menunjukkan seberapa menyebar nilainya.',
        time: 'Satu jam pelajaran (35 sampai 40 menit) untuk langkah 1 sampai 5 dan lab. Pagar, "Coba ini", dan "Uji dirimu" cukup untuk satu jam pelajaran lagi.',
        before: [
          'Minta 11 atau 15 siswa berbaris menurut tinggi badan. Siapa yang berdiri di tengah? Siapa yang berdiri di tengah setiap separuh barisan?',
          'Minta setiap siswa menulis prediksi. Jangan dulu mengatakan siapa yang benar.',
        ],
        during: [
          'Ikuti langkah 1 sampai 5 bersama-sama dengan "Tinggi badan, kelas 8". Sebelum setiap langkah, tanyakan apa yang akan muncul.',
          'Lalu siswa mengerjakan lab berpasangan: satu menekan tombol bagian, satu membandingkan warna di barisan dengan warna di diagram.',
          'Tanyakan saat mereka bekerja: di mana titik-titik pada garis bilangan berdekatan, dan di mana berjauhan?',
        ],
        after: 'Kumpulkan kalimat simpulan siswa. Lalu gambarlah di papan tulis diagram kotak garis dengan satu bagian yang sangat panjang, dan tanyakan data apa yang mungkin menghasilkannya.',
        answers: [
          'Lab, "Waktu ke sekolah": panjang bagiannya 3, 4, 12, dan 16 menit, masing-masing dengan 3 siswa. "Tinggi badan, kelas 8": 8, 6, 5, dan 11 cm, juga masing-masing 3 siswa. Tiga siswa lain dari 15 siswa itu tepat di Q1, median, dan Q3.',
          'Simpulan: bagian yang panjang menunjukkan bahwa nilainya berjauhan. Panjangnya tidak menunjukkan bahwa siswanya lebih banyak.',
          'Tugas 1: kotak kelas 5 (132 sampai 143 cm) seluruhnya di sebelah kiri kotak kelas 8 (149 sampai 160 cm). Kedua kotak sama panjang, 11 cm. Satu siswa kelas 5, dengan tinggi 158 cm, lebih tinggi daripada median kelas 8, yaitu 155 cm.',
          'Tugas 2: hanya nilai terbesar yang berubah, dari 171 menjadi 190 cm. Q1, median, dan Q3 tetap 149, 155, dan 160 cm. Rata-ratanya naik dari 154,9 menjadi 156,2 cm. Pada langkah 6 pagarnya di 176,5 cm, jadi 190 cm adalah pencilan dan kumisnya berakhir di 166 cm.',
          'Tugas 3: Q1 harus sama dengan nilai terkecil dan Q3 sama dengan nilai terbesar. Dengan 5 sampai 7 angka, cukup jika dua angka terkecil sama dan dua angka terbesar sama, misalnya 2 2 4 6 6. Jika angkanya lebih banyak, makin banyak pula angka yang harus sama: dengan 15 angka, empat di setiap ujung.',
          'Data lain: "Lari 50 m" memuat 12 data, median 8,8 detik, Q1 = 8,25 detik, Q3 = 9,4 detik, dan 12,4 detik adalah pencilan. Dengan letak data ke-(n + 1) : 4, yang dipakai di beberapa buku, Q1 menjadi 8,175 detik dan Q3 9,45 detik; untuk data yang banyaknya 15 kedua cara memberikan hasil yang sama. "Tinggi badan, klub olahraga" terbagi menjadi dua kelompok yang tidak terlihat pada diagram.',
        ],
        listen: '"Kotaknya lebih panjang di sini, jadi siswanya lebih banyak." Minta siswa menekan bagian itu dan menghitung siswa di barisan. Juga "Garis itu rata-rata." Bandingkan median dan rata-rata di bawah gambar.',
        oneDevice: 'Tampilkan simulasi dengan proyektor. Sebelum tombol bagian ditekan, semua siswa menunjukkan dengan jari berapa siswa yang ada di bagian itu. Lalu satu siswa menghitungnya di layar. Dua siswa menulis tabel di papan tulis.',
      },
    },
  },
};
