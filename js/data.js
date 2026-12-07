window.JEJAK_DATA = (() => {
  const FLIPBOOK_URL = "https://heyzine.com/flip-book/e16775daa5.html";
  const GENIALLY_QUIZ_URL = "https://view.genially.com/6b067da41899462eb5ba0ab0";
  const SOURCE_TUGU =
    "https://damkar.bulelengkab.go.id/informasi/detail/artikel/84_asal-usul-tugu-singa-ambara-rasa-buleleng";
  const SOURCE_PELABUHAN =
    "https://dlh.bulelengkab.go.id/informasi/detail/artikel/sejarah-perkembangan-pelabuhan-buleleng-40";
  const SOURCE_GEDONG =
    "https://disbudpar.bulelengkab.go.id/informasi/detail/artikel/83-sejarah-gedong-kirtya";

  const categories = ["Semua", "Monumen", "Pelabuhan", "Budaya", "Bangunan", "Religi"];

  const places = [
    {
      id: "tugu",
      name: "Tugu Singa Ambara Raja",
      category: "Monumen",
      location: "Pusat Kota Singaraja",
      image: "img/tugu.webp",
      imageAlt: "Patung singa bersayap berwarna emas di atas tugu putih",
      position: "50% 29%",
      summary: "Singa bersayap di pusat kota yang menjadi lambang identitas Singaraja.",
      story:
        "Tugu ini dikenal sebagai penanda titik nol Singaraja. Patung singa bersayap di puncaknya menggambarkan identitas kota melalui bentuk yang mudah dikenali. Letaknya berdekatan dengan Kantor Bupati Buleleng, sehingga kedua tempat ini bisa diamati dalam satu kunjungan.",
      observation:
        "Perhatikan bentuk sayap, warna patung, dan letaknya di tengah kota. Mengapa sebuah kota memilih lambang tertentu untuk mewakili identitasnya?",
      source: {
        name: "Dinas Pemadam Kebakaran Kabupaten Buleleng",
        url: SOURCE_TUGU,
      },
      page: 10,
    },
    {
      id: "pelabuhan",
      name: "Eks Pelabuhan Buleleng",
      category: "Pelabuhan",
      location: "Kampung Bugis, Singaraja",
      image: "img/pelabuhan.webp",
      imageAlt: "Bangunan beratap merah dan dermaga di kawasan Eks Pelabuhan Buleleng",
      position: "50% 53%",
      summary:
        "Bekas pintu masuk Bali Utara yang dahulu menghubungkan Singaraja dengan kota-kota pelabuhan lain.",
      story:
        "Pelabuhan Buleleng pernah menjadi simpul perdagangan, penumpang, dan hasil bumi. Kapal menghubungkan Bali Utara dengan kota-kota seperti Ampenan dan Kupang. Kawasan ini membantu menjelaskan mengapa Singaraja pernah menjadi pusat kegiatan pemerintahan dan ekonomi.",
      observation:
        "Amati hubungan dermaga, jalan, dan bangunan di sekitarnya. Jejak apa yang masih menunjukkan fungsi pelabuhan dahulu?",
      source: {
        name: "Dinas Lingkungan Hidup Kabupaten Buleleng",
        url: SOURCE_PELABUHAN,
      },
      page: 14,
    },
    {
      id: "gedong",
      name: "Gedong Kirtya",
      category: "Budaya",
      location: "Jalan Veteran, Singaraja",
      image: "img/gedong.webp",
      imageAlt: "Papan nama Gedong Kirtya di bawah atap genteng",
      position: "50% 50%",
      summary:
        "Tempat pelestarian lontar yang menyimpan pengetahuan, sastra, dan tradisi Bali.",
      story:
        "Gedong Kirtya tumbuh dari upaya menghimpun dan merawat naskah lontar. Lembaga ini dibuka untuk umum pada 1928. Koleksinya menunjukkan bahwa sejarah tidak hanya tersimpan dalam monumen, tetapi juga dalam catatan tentang sastra, agama, dan pengetahuan sehari-hari.",
      observation:
        "Jika kamu boleh meneliti satu naskah lontar, topik apa yang ingin kamu ketahui? Mengapa bahan dan cara penyimpanannya penting?",
      source: {
        name: "Dinas Kebudayaan Kabupaten Buleleng",
        url: SOURCE_GEDONG,
      },
      page: 13,
    },
    {
      id: "kantor-bupati",
      name: "Kantor Bupati Buleleng",
      category: "Bangunan",
      location: "Jalan Pahlawan No. 1, Singaraja",
      image: "img/kantor-bupati.webp",
      imageAlt: "Papan nama Kantor Bupati Buleleng di Jalan Pahlawan",
      position: "50% 50%",
      summary: "Pusat pemerintahan Buleleng di dekat Tugu Singa Ambara Raja.",
      story:
        "Kantor Bupati Buleleng merupakan bagian dari lanskap pusat pemerintahan kota. Dalam flipbook, bangunan ini dikenalkan melalui perpaduan bentuk bangunan bernuansa kolonial dan ornamen Bali. Karena masih digunakan sebagai kantor, pengamatan dapat dimulai dari ruang publik di sekitarnya.",
      observation:
        "Bandingkan bentuk atap, pagar, serta ornamen dengan bangunan di sekitarnya. Bagian mana yang memberi petunjuk tentang fungsi bangunan?",
      source: {
        name: "Flipbook Jejak Sunda Kecil, halaman 11",
        url: FLIPBOOK_URL,
      },
      page: 11,
    },
    {
      id: "gereja",
      name: "Gereja Santo Paulus",
      category: "Religi",
      location: "Singaraja, Buleleng",
      image: "img/gereja.webp",
      imageAlt: "Tampak depan Gereja Katolik Paroki Santo Paulus di Singaraja",
      position: "50% 32%",
      summary:
        "Gereja Katolik yang memperlihatkan salah satu sisi keberagaman masyarakat Singaraja.",
      story:
        "Gereja Santo Paulus memperluas cara kita membaca sejarah Singaraja: selain pusat pemerintahan dan perdagangan, kota ini juga menjadi ruang hidup bagi berbagai komunitas keagamaan. Bangunan ibadah memberi petunjuk tentang bagaimana komunitas hadir dan berkembang di kota.",
      observation:
        "Sebutkan dua ciri arsitektur yang terlihat dari luar. Jika berkunjung, hormati waktu ibadah dan tanyakan izin sebelum memotret.",
      source: {
        name: "Flipbook Jejak Sunda Kecil, halaman 12",
        url: FLIPBOOK_URL,
      },
      page: 12,
    },
    {
      id: "puri",
      name: "Puri Gede Singaraja",
      category: "Budaya",
      location: "Singaraja, Buleleng",
      image: "img/puri.webp",
      imageAlt: "Gerbang Puri Gede Singaraja dengan ukiran dan bata merah",
      position: "50% 47%",
      summary: "Peninggalan yang membantu mengenal jejak Kerajaan Buleleng di Singaraja.",
      story:
        "Puri Gede Singaraja diperkenalkan dalam flipbook sebagai peninggalan Kerajaan Buleleng. Gerbang, ragam hias, dan tata ruang puri mengajak kita melihat jejak pemerintahan kerajaan, bukan hanya peninggalan dari masa kolonial.",
      observation:
        "Bandingkan gerbang puri dengan pintu masuk Gedong Kirtya. Apa yang dapat dan tidak dapat kamu simpulkan hanya dari bentuk arsitekturnya?",
      source: {
        name: "Flipbook Jejak Sunda Kecil, halaman 13",
        url: FLIPBOOK_URL,
      },
      page: 13,
    },
    {
      id: "rumah-residen",
      name: "Rumah Residen Sunda Kecil",
      category: "Bangunan",
      location: "Singaraja, Buleleng",
      image: "img/rumah-residen.webp",
      imageAlt: "Fasad Rumah Residen dengan teras lengkung dan atap genteng",
      position: "50% 50%",
      summary:
        "Bekas kediaman residen yang memperlihatkan perubahan fungsi bangunan bersejarah.",
      story:
        "Flipbook mengenalkan rumah ini sebagai bekas kediaman residen dari masa kolonial, ketika Singaraja berperan sebagai pusat pemerintahan. Materi juga memperkenalkannya dengan nama Waroeng Sunda Kecil, sebuah contoh bagaimana bangunan lama dapat digunakan kembali tanpa menghilangkan seluruh jejak bentuk aslinya.",
      observation:
        "Perhatikan teras dan bukaan bangunan. Apa manfaat dan tantangan menggunakan kembali bangunan bersejarah?",
      source: {
        name: "Flipbook Jejak Sunda Kecil, halaman 15",
        url: FLIPBOOK_URL,
      },
      page: 15,
    },
  ];

  const timeline = [
    {
      era: "Era kolonial",
      title: "Pelabuhan yang menghubungkan pulau",
      description:
        "Pelabuhan Buleleng berkembang sebagai jalur keluar-masuk orang dan barang. Jalur pelayaran menghubungkan Singaraja dengan kota lain di kawasan Sunda Kecil, antara lain Ampenan dan Kupang.",
      source: SOURCE_PELABUHAN,
    },
    {
      era: "1928",
      title: "Gedong Kirtya dibuka untuk umum",
      description:
        "Upaya menghimpun lontar berkembang menjadi lembaga yang melestarikan naskah Bali dan Lombok. Koleksinya memberi cara lain untuk mempelajari sejarah selain membaca bangunan dan monumen.",
      source: SOURCE_GEDONG,
    },
    {
      era: "Pasca-kemerdekaan",
      title: "Singaraja menjadi ibu kota Sunda Kecil",
      description:
        "Singaraja pernah menjadi ibu kota Provinsi Sunda Kecil. Kedudukan administratifnya ikut menjelaskan mengapa jejak pelayaran, perdagangan, dan pemerintahan bertemu di kota ini.",
      source: SOURCE_PELABUHAN,
    },
    {
      era: "1958",
      title: "Wilayah Sunda Kecil ditata kembali",
      description:
        "Undang-Undang Nomor 64 Tahun 1958 membentuk daerah tingkat I Bali, Nusa Tenggara Barat, dan Nusa Tenggara Timur. Situs-situs di Singaraja membantu kita memahami peran kota ini sebelum perubahan tersebut.",
      source:
        "https://peraturan.bpk.go.id/Search?keywords=Undang-Undang%20Nomor%2064%20Tahun%201958",
    },
  ];

  const quizQuestions = [
    {
      question: "Tugu apa yang dikenal sebagai penanda titik nol Singaraja?",
      choices: [
        "Tugu Singa Ambara Raja",
        "Puri Gede Singaraja",
        "Rumah Residen Sunda Kecil",
        "Gedong Kirtya",
      ],
      answer: 0,
      explanation:
        "Tugu Singa Ambara Raja mudah dikenali dari patung singa bersayap di bagian puncaknya.",
    },
    {
      question: "Di mana mahasiswa dapat mempelajari pelestarian naskah lontar?",
      choices: [
        "Eks Pelabuhan Buleleng",
        "Kantor Bupati Buleleng",
        "Gedong Kirtya",
        "Gereja Santo Paulus",
      ],
      answer: 2,
      explanation:
        "Gedong Kirtya menghimpun dan merawat naskah lontar yang memuat sastra, pengetahuan, dan tradisi.",
    },
    {
      question: "Mengapa Pelabuhan Buleleng penting dalam sejarah Singaraja?",
      choices: [
        "Tempat penyimpanan naskah lontar",
        "Pusat perdagangan dan penghubung antarpulau",
        "Kediaman residen kolonial",
        "Penanda titik nol kota",
      ],
      answer: 1,
      explanation:
        "Pelabuhan menghubungkan Bali Utara dengan kota pelabuhan lain, termasuk Ampenan dan Kupang.",
    },
    {
      question: "Apa peran Singaraja dalam sejarah Provinsi Sunda Kecil?",
      choices: [
        "Lokasi yang berada di luar provinsi",
        "Nama lain untuk Pulau Lombok",
        "Pelabuhan yang tidak terkait pemerintahan",
        "Pernah menjadi ibu kota provinsi",
      ],
      answer: 3,
      explanation:
        "Singaraja pernah menjadi ibu kota Provinsi Sunda Kecil sebelum penataan wilayah pada 1958.",
    },
    {
      question:
        "Dua situs mana yang tepat untuk membandingkan jejak kerajaan dan pemerintahan kolonial?",
      choices: [
        "Puri Gede Singaraja dan Rumah Residen Sunda Kecil",
        "Gedong Kirtya dan Gereja Santo Paulus",
        "Tugu Singa Ambara Raja dan Eks Pelabuhan Buleleng",
        "Gereja Santo Paulus dan Tugu Singa Ambara Raja",
      ],
      answer: 0,
      explanation:
        "Puri Gede berkaitan dengan Kerajaan Buleleng, sedangkan Rumah Residen berkaitan dengan pemerintahan kolonial.",
    },
  ];

  return {
    FLIPBOOK_URL,
    GENIALLY_QUIZ_URL,
    categories,
    places,
    timeline,
    quizQuestions,
  };
})();
