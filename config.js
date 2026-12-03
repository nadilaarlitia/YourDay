// ============================================================================
// EDIT FILE INI UNTUK PERSONALISASI UCAPAN ULANG TAHUN
// Cukup ubah teks di dalam tanda kutip ("...") sesuai keinginanmu.
// ============================================================================

window.BIRTHDAY_CONFIG = {
  // Nama / panggilan dia & kamu
  recipientName: "Kamu",
  senderName: "Dari aku", // Ganti dengan nama/panggilanmu
  age: "", // Opsional: isi angka misal "23", atau biarkan "" jika tidak ingin ditampilkan
  dateLabel: "On Your Special Day",

  // Lagu latar (taruh file MP3/M4A di folder sound/ atau assets/ lalu isi audioFile)
  songTitle: "Raim Laode — Dunia Yang Nanti",
  audioFile: "sound/Dunia Yang Nanti - Raim Laode Lirik Lagu.mp3",

  // Judul & subjudul di amplop pembuka
  envelopeEyebrow: "A little birthday note for you",
  envelopeTitle: "Happy Birthday.",
  envelopeSubtitle:
    "Hari ini hari spesialmu—aku cuma ingin menitipkan sedikit doa baik dan mengingat beberapa kenangan hangat yang pernah ada.",
  openButtonText: "Buka Suratnya",

  // Bagian tiup lilin
  candleTitle: "Make a wish first.",
  candleSubtitle:
    "Pejamkan mata sebentar. Semoga tahun barumu penuh hal baik, ketenangan, dan hal-hal yang bikin kamu tersenyum.",
  candlePrompt: "Ketuk apinya untuk meniup lilin",

  // Isi surat utama (setiap item adalah satu paragraf)
  letterGreeting: "Hai,",
  letterParagraphs: [
    "Happy birthday! Semoga di usia yang baru ini, langkahmu selalu dimudahkan, hatimu selalu tenang, dan kamu selalu dikelilingi hal-hal baik yang kamu pantas dapatkan.",
    "Looking back, aku selalu bersyukur pernah melewati banyak momen seru dan hangat bareng kamu. Semua cerita, tawa, dan hal-hal kecil waktu itu tetap jadi salah satu kenangan terbaik yang pernah aku simpan.",
    "Even though time keeps moving forward, thank you for all the good memories and kindness along the way. Banyak hal baik yang aku pelajari dan aku syukuri selama mengenalmu.",
    "Wishing you a year filled with gentle mornings, genuine smiles, and everything you've been quietly praying for. Selamat bertambah usia—keep shining and take good care of yourself!"
  ],
  letterClosing: "Warmest wishes,",

  // Kartu kenangan (Polaroid) — taruh fotomu di folder "assets/"
  // Lalu isi image dengan nama filenya, contoh: image: "assets/foto1.jpg"
  // Kamu juga bisa menambah kartu ke-4, ke-5, dst. dengan menyalin blok { ... } di bawah.
  memoriesTitle: "Good Memories We Shared",
  memoriesSubtitle: "Ketuk setiap foto untuk membaca catatan kecil di baliknya.",
  memories: [
    {
      tag: "Memory 01",
      title: "Good Old Days",
      caption: "Momen sederhana yang selalu menyenangkan buat diingat.",
      backNote:
        "Salah satu hal yang paling aku syukuri adalah betapa mudahnya kita tertawa bareng waktu itu. Thanks for making those days so memorable.",
      accent: "stars",
      image: "image/WhatsApp Image 2026-12-03 at 13.52.48.jpeg?v=2"
    },
    {
      tag: "Memory 02",
      title: "Little Adventures",
      caption: "Cerita-cerita kecil yang nggak akan pernah aku lupa.",
      backNote:
        "Dari obrolan random sampai hal-hal kecil yang nggak direncanakan, semuanya terasa ringan dan hangat. Glad I got to share those moments with you.",
      accent: "vinyl",
      image: "image/WhatsApp Image 2026-12-03 at 13.52.48 (1).jpeg?v=2"
    },
    {
      tag: "Memory 03",
      title: "Always Rooting For You",
      caption: "Doa baik untuk setiap langkahmu ke depan.",
      backNote:
        "Semoga ke depannya kamu selalu nemu alasan untuk bahagia setiap hari. I'll always be genuinely happy seeing you do well.",
      accent: "moon",
      image: "image/WhatsApp Image 2026-12-03 at 13.52.53.jpeg?v=2"
    }
  ],

  // Tombol Love & tulisan pop-up yang muncul dari bawah
  loveButtonText: "Pencet Love",
  lovePopupText: "habedee amannn, miss you",

  // Pesan singkat tambahan (P.S.) di bagian paling bawah
  psLabel: "Ada satu pesan singkat lagi sebelum ditutup...",
  psRevealText:
    "P.S. Thank you for being a wonderful part of my story. Have the happiest birthday, and stay healthy always!"
};
