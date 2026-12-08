// ===== SEMUA ISI WEBSITE ADA DI FILE INI. Edit di sini, tidak perlu menyentuh app.js =====
const DATA = {
  NAMA: "CariTepat",
  SLOGAN: "Belajar strategi menelusuri informasi",
  TUJUAN: "Setelah belajar, kamu bisa menentukan kata kunci, memakai operator pencarian, dan menilai apakah sebuah sumber layak dipercaya.",

  // ---------- VIDEO: ganti id dengan kode setelah "v=" di link YouTube ----------
  VIDEOS: [
    { id: "spkuG5JQMBM", judul: "3 Kata Ajaib Google Cari Soal TKA", deskripsi: "Dasar-dasar mencari informasi di internet", kata: "dasar pengertian literasi" },
    { id: "VAy2_gp91qQ", judul: "Tanda Petik dan Pemenggalan Kata", deskripsi: "Cara membuat kata kunci agar hasil tepat", kata: "keyword google search" },
    { id: "nzAViSW75ek", judul: "4 Strategi Penelusuran Informasi", deskripsi: "Tips Mencari Informasi TKA dengan Lebih Cepat", kata: "keyword google search" },
    { id: "Qr6ypCKSRAE", judul: "kisi-kisi TKA matematika terbaru", deskripsi: "cara cari di Google biar gak salah", kata: "hoaks sumber valid" }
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
    { q: "Dina ingin mencari rumus luas permukaan tabung beserta contoh soalnya melalui mesin pencari. Kata kunci (keyword) yang paling efektif dan spesifik untuk diketikkan Dina adalah ....", o: ["A. cara menghitung bangun ruang di matematika", "B. rumus luas permukaan tabung contoh soal smp", "C. pelajaran matematika kelas 9 semester 2 lengkap"], a: 1, e: "Pertanyaan yang jelas mengarahkan pilihan kata kunci." },
    { q: "Andi ingin mencari artikel khusus tentang persamaan kuadrat di internet agar hasil pencarian tidak tercampur dengan persamaan linear. Operator pencarian yang tepat digunakan Andi adalah ....", o: ["A. persamaan * kuadrat", "persamaan -kuadrat", "C. Persamaan kuadrat"], a: 1, e: "Kata kunci yang spesifik menghasilkan pencarian yang lebih tepat." },
    { q: "Kata kunci paling tepat untuk mencari soal bilangan berpangkat tanpa memunculkan materi bentuk akar adalah ....", o: ["A. bilangan berpangkat +akar", "B. bilangan berpangkat -akar", "C. bilangan berpangkat * akar"], a: 1, e: "Tanda kutip mencari kata sesuai urutan yang ditulis." },
    { q: "Rina mendapat tugas menghitung luas permukaan kubus yang panjang rusuknya 5 cm. Agar cepat menemukan rumus yang tepat dari situs belajar terpercaya, kata kunci yang paling efektif diketikkan Rina adalah... ", o: ["A. cara membuat kubus dari kertas karton", "B. rumus luas permukaan kubus contoh soal smp", "C. benda berbentuk kubus di lingkungan sekolah"], a: 0, e: "Penulis dan tanggal membuat sumber bisa dilacak." },
    { q: "Doni mencari rumus volume balok di buku elektronik resmi dan menemukan V = P x L x T. Jika kotak pensil Doni berukuran panjang 10 cm, lebar 4 cm, dan tinggi 3 cm, maka volume kotak pensil tersebut adalah", o: ["A. 17 cm", "B. 40 cm", "C. 120 cm"], a: 0, e: "Tanda minus membuang hasil yang memuat kata tersebut." }
  ],
  POSTTEST: [
    { q: "Kamu ingin tahu cara kerja vaksin. Kata kunci yang paling tepat adalah...", o: ["vaksin", "cara kerja vaksin", "vaksin dokter"], a: 1, e: "Kata kunci mencerminkan pertanyaan yang ingin dijawab." },
    { q: "Operator site:go.id berfungsi untuk...", o: ["Membatasi hasil pada situs pemerintah", "Mencari lokasi", "Menerjemahkan halaman"], a: 0, e: "site: membatasi hasil pada situs atau domain tertentu." },
    { q: "Kamu menemukan berita mengejutkan tanpa penulis dan sumber. Sebaiknya...", o: ["Langsung membagikannya", "Mengeceknya di sumber lain yang terpercaya", "Membaca komentarnya saja"], a: 1, e: "Informasi perlu dicek silang sebelum dipercaya atau dibagikan." },
    { q: "Operator filetype:pdf menghasilkan...", o: ["Hasil berupa dokumen PDF", "Penghapusan berkas PDF", "Unduhan semua berkas"], a: 0, e: "filetype: membatasi jenis berkas yang muncul." },
    { q: "Hasil pencarian terlalu banyak dan tidak relevan. Sebaiknya...", o: ["Menambah kata kunci yang lebih spesifik", "Menutup browser", "Memakai kata yang lebih umum"], a: 0, e: "Kata kunci lebih spesifik mempersempit hasil." }
  ]
};
