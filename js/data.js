// ===== SEMUA ISI WEBSITE ADA DI FILE INI. Edit di sini, tidak perlu menyentuh app.js =====
const DATA = {
  NAMA: "CariTepat",
  SLOGAN: "Belajar strategi menelusuri informasi",
  TUJUAN: "Setelah belajar, kamu bisa menentukan kata kunci, memakai operator pencarian, dan menilai apakah sebuah sumber layak dipercaya.",

  // ---------- VIDEO: ganti id dengan kode setelah "v=" di link YouTube ----------
  VIDEOS: [
    { id: "4uRTLPSDGbg", judul: "kamu pasti pernah salah klik hasil pencarian", deskripsi: "Dasar-dasar mencari informasi di internet", kata: "dasar pengertian literasi" },
    { id: "AiE9ophdkAc", judul: "dari ribuan arah ke satu jalur", deskripsi: "Cara membuat kata kunci agar hasil tepat", kata: "keyword google search" },
    { id: "F7ws6-HaAKI", judul: "3 cara menyaring materi matematika di google", deskripsi: "Tips Mencari Informasi TKA dengan Lebih Cepat", kata: "keyword google search" },
    { id: "K2mTVQ63blI", judul: "jangan asal ketik cara mencari materi matematika dengan boolean", deskripsi: "cara cari di Google biar gak salah", kata: "hoaks sumber valid" }
  ],

  // ---------- LAB RACIK: racik kata kunci Google untuk TKA SMP ----------
  LAB: {
    judul: "Lab Racik",
    deskripsi: "Pilih mata pelajaran TKA SMP, lalu nyalakan jurus penyaring. Lihat bagaimana kata kunci Google dirangkai otomatis sebelum kamu mencobanya langsung.",
    MAPEL: [
      { kunci: "mtk", ikon: "📐", nama: "Matematika", ket: "Aljabar, Geometri, Numerasi", frasa: "TKA Matematika", semua: "Semua Bab",
        topik: ["Aljabar", "Geometri", "Numerasi", "hitung*"] }
    ],
    OPERATOR: [
      { kunci: "quote", label: '"..." (Tanda Petik)', ket: "Mengunci frasa TKA agar urutannya tidak diacak Google.", aktif: true },
      { kunci: "and", label: "AND SMP", ket: "Wajib memuat materi TKA sekaligus jenjang SMP.", aktif: true },
      { kunci: "or", label: '(soal OR "kisi-kisi")', ket: "Memperluas hasil dengan mencari dua istilah sekaligus.", aktif: false },
      { kunci: "not", label: "-SMA -UTBK", ket: "Membuang soal TKA tingkat SMA & seleksi kuliah.", aktif: true },
      { kunci: "pdf", label: "filetype:pdf", ket: "Langsung mencari dokumen PDF siap download/print.", aktif: false },
      { kunci: "site", label: "site:go.id", ket: "Membatasi sumber hanya dari situs resmi pemerintah.", aktif: false }
    ]
  },

  // ---------- PRE-TEST dan POST-TEST (a = indeks jawaban benar, mulai dari 0) ----------
  PRETEST: [
    { q: "Dina ingin mencari rumus luas permukaan tabung beserta contoh soalnya melalui mesin pencari. Kata kunci (keyword) yang paling efektif dan spesifik untuk diketikkan Dina adalah ....", o: ["A. cara menghitung bangun ruang di matematika", "B. rumus luas permukaan tabung contoh soal smp", "C. pelajaran matematika kelas 9 semester 2 lengkap"], a: 1, e: "B. rumus luas permukaan tabung contoh soal smp." },
    { q: "Andi ingin mencari artikel khusus tentang persamaan kuadrat di internet agar hasil pencarian tidak tercampur dengan persamaan linear. Operator pencarian yang tepat digunakan Andi adalah ....", o: ["A. persamaan * kuadrat", "persamaan -kuadrat", "C. Persamaan kuadrat"], a: 1, e: "Persamaan kuadrat." },
    { q: "Kata kunci paling tepat untuk mencari soal bilangan berpangkat tanpa memunculkan materi bentuk akar adalah ....", o: ["A. bilangan berpangkat +akar", "B. bilangan berpangkat -akar", "C. bilangan berpangkat * akar"], a: 1, e: "bilangan berpangkat -akar." },
    { q: "Rina mendapat tugas menghitung luas permukaan kubus yang panjang rusuknya 5 cm. Agar cepat menemukan rumus yang tepat dari situs belajar terpercaya, kata kunci yang paling efektif diketikkan Rina adalah... ", o: ["A. cara membuat kubus dari kertas karton", "B. rumus luas permukaan kubus contoh soal smp", "C. benda berbentuk kubus di lingkungan sekolah"], a: 0, e: "rumus luas permukaan kubus contoh soal smp." },
    { q: "Doni mencari rumus volume balok di buku elektronik resmi dan menemukan V = P x L x T. Jika kotak pensil Doni berukuran panjang 10 cm², lebar 4 cm², dan tinggi 3 cm², maka volume kotak pensil tersebut adalah", o: ["A. 17 cm²", "B. 40 cm²", "C. 120 cm²"], a: 0, e: "120 cm²." }
  ],
  POSTTEST: [
    { q: "Rani mendapat tugas menghitung luas halaman sekolah berbentuk persegi panjang dengan panjang 25 m dan lebar 12 m. Agar ia segera menemukan rumus yang tepat dari situs belajar resmi tanpa tercampur dengan rumus keliling, kata kunci dan rumus yang tepat digunakan Rani adalah ....", o: ["A. luas pesergi panjang +keliling dengan rumus L=2 x (PxL)", "B.  luas pesergi panjang *keliling dengan rumus L = P x L", "D. luas pesergi panjang -keliling dengan rumus L = P x L"], a: 1, e: "D. luas pesergi panjang -keliling dengan rumus L = P x L" },
    { q: "Dimas ingin mengunduh lembar latihan soal tentang volume kubus dalam bentuk dokumen PDF untuk dipelajari bersama kelompoknya. Jika ia mengetik latihan soal volume kubus filetype:pdf dan menemukan rumus V = s x s x s, berapakah volume kotak kayu berbentuk kubus dengan panjang rusuk 6 cm?", o: ["A. 216 cm³", "B. 72 cm³", "C. 18 cm³"], a: 0, e: " A 216 cm³" },
    { q: "Sinta mencari materi sistem persamaan linear dua variabel khusus dari situs web resmi kementerian pendidikan yang berakhiran .go.id. Operator penelusuran yang tepat ditambahkan Sinta di belakang kata kunci materi spldv smp adalah ....", o: ["A. url:go.id", "B. site:go.id", "C. filetype:go.id"], a: 1, e: ". B. site:go.id" },
    { q: "Tono ingin mengetahui suku ke-8 dari barisan bilangan 5, 9, 13, 17,… Ia menelusuri rumus barisan aritmetika di buku sekolah elektronik dan menemukan Un=a+ (n-1)b. Berapakah nilai suku ke-88 pada barisan bilangan Tono?", o: ["A. 33", "B. 32", "C.37"], a: 0, e: "A. 33" },
    { q: "Saat mengerjakan soal tentang keliling taman berbentuk persegi, Lani menemukan dua halaman web saat mencari di internet: blog pribadi menuliskan K=s x s, sedangkan portal resmi pendidikan menuliskan K= 4 x s. Jika panjang sisi taman adalah 9 m, tindakan evaluasi informasi dan hasil hitung Lani yang benar adalah ....", o: ["A. memilih portal resmi pendidikan sehingga keliling taman adalah 36M", "B. memilih portal resmi pendidikan tetapi menghitung 4 + 9 = 13M", "C. Menggabungkan kedua rumus menjadi 4 x s x s sehingga hasilnya 324M"], a: 0, e: "A. memilih portal resmi pendidikan sehingga keliling taman adalah 36M" }
  ]
};
