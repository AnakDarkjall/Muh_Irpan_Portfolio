/**
 * ============================================================================
 * DATA PORTFOLIO MUHAMMAD IRPAN
 * ============================================================================
 * File ini berisi SEMUA teks, pengalaman, keahlian, proyek, dan pengaturan
 * tampilan website portfolio Anda.
 *
 * CARA MENGEDIT:
 * 1. Cara Paling Mudah: Buka website di browser -> klik tombol "Edit Portfolio"
 *    di pojok kanan atas -> ubah sesuka hati -> klik "Download portfolio-data.js"
 *    lalu timpa file ini di dalam folder /data/.
 * 2. Cara Manual: Edit langsung teks di dalam tanda kutip ("...") di bawah ini,
 *    simpan file (Ctrl+S), lalu refresh browser.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // Pengaturan Tema & Tampilan
  settings: {
    accentColor: "#FF6B1A",        // Warna utama (Default: Orange Modern)
    accentSecondary: "#FF9F43",    // Warna gradasi sekunder
    enableDecadeFx: true,          // true = Animasi ala Kamen Rider Decade aktif
    enableIntroCurtain: true,      // true = Tirai dimensi muncul saat pertama buka web
    cardCode: "DCD-01 // IRPAN",   // Kode seri unik pada Rider Card profil
    showSections: {
      about: true,
      experience: true,
      skills: true,
      roles: true,
      projects: true,
      contact: true
    }
  },

  // Informasi Utama Profil
  profile: {
    name: "Muhammad Irpan",
    shortName: "M. IRPAN",
    badgeText: "Siap Bekerja Segera • Remote & On-Site",
    headline: "Data Entry | Administrasi & Pengarsipan | Dukungan Klien — Entry Level",
    // Daftar role yang berganti animasi ala "Kamen Ride" di bagian Hero
    rotatingRoles: [
      "Data Entry Operator",
      "Admin Staff / Back Office",
      "Dukungan Klien (Customer Support)"
    ],
    photo: "assets/profile.jpg",
    summary:
      "Lulusan SMA tahun 2020 dengan ketelitian tinggi pada entri data, pengarsipan, dan administrasi. Aktif dalam kegiatan komunitas: membantu dukungan pengguna pada proyek porting gim dan menjadi admin turnamen gim daring, serta pernah aktif di OSIS. Terbiasa menggunakan Microsoft Excel/Google Sheets untuk mengolah dan merapikan data, tools AI (AI prompting) untuk menunjang pekerjaan, serta Canva/Photoshop untuk desain sederhana. Terbuka untuk posisi entry-level di bidang data entry dan administrasi, baik remote maupun kantor.",
    quickStats: [
      { value: "2020", label: "Lulusan SMA" },
      { value: "Excel / Sheets", label: "Pengolahan Data Dasar" },
      { value: "Remote", label: "& Penempatan Kantor" }
    ]
  },

  // Informasi Kontak & Preferensi
  contact: {
    whatsappDisplay: "+62 856-5492-4703",
    whatsappNumber: "6285654924703", // Format internasional tanpa + atau spasi
    email: "muhirpan0990@gmail.com",
    linkedinDisplay: "linkedin.com/in/muhammad-irpan-882694257/",
    linkedinUrl: "https://www.linkedin.com/in/muhammad-irpan-882694257/",
    domicile:
      "Gg. Cinta Damai 17, Dadi Mulya, Kec. Samarinda Ulu, Kota Samarinda, Kalimantan Timur 75243",
    cityShort: "Samarinda, Kalimantan Timur",
    workPreference:
      "Kerja Jarak Jauh (Remote) maupun Penempatan Kantor di Samarinda dan sekitarnya",
    availability:
      "Siap mulai bekerja segera (Full-Time, Part-Time, maupun Proyek Lepas / Freelance)"
  },

  // Pengalaman Organisasi & Aktivitas (Kegiatan Komunitas & Kegiatan Sekolah)
  experiences: [
    {
      id: "exp-1",
      code: "RIDE-01",
      role: "Dukungan Klien (Relawan) — Proyek Porting Gim",
      organization: "«nama komunitas» — Kegiatan Komunitas Daring",
      period: "«tahun»",
      type: "Aktivitas Komunitas",
      highlights: [
        "Menangani pertanyaan, kendala teknis, serta masukan dari pengguna terkait proses dan hasil porting gim secara responsif dan komunikatif.",
        "Mendokumentasikan laporan kendala pengguna secara terstruktur untuk membantu evaluasi kualitas produk."
      ]
    },
    {
      id: "exp-2",
      code: "RIDE-02",
      role: "Admin (Relawan) — Turnamen Gim Daring",
      organization: "«nama komunitas» — Kegiatan Komunitas Daring",
      period: "«tahun»",
      type: "Aktivitas Komunitas",
      highlights: [
        "Mengelola pendaftaran peserta, pencatatan jadwal pertandingan, serta rekapitulasi data skor dan hasil turnamen secara akurat.",
        "Berkoordinasi dengan peserta guna memastikan kelancaran pelaksanaan pertandingan dan kepatuhan terhadap aturan kompetisi."
      ]
    },
    {
      id: "exp-3",
      code: "RIDE-03",
      role: "Anggota OSIS",
      organization: "SMP N 2 Muara Muntai",
      period: "«tahun»",
      type: "Organisasi Sekolah",
      highlights: [
        "Berpartisipasi aktif dalam perencanaan, koordinasi, dan pelaksanaan berbagai program kerja serta kegiatan kesiswaan sekolah.",
        "Membantu tugas administratif, pengarsipan dokumen kegiatan, dan komunikasi antaranggota tim."
      ]
    }
  ],

  // Riwayat Pendidikan
  education: [
    {
      id: "edu-1",
      school: "SMA «nama sekolah» Marang Kayu",
      major: "—",
      period: "Lulus 2020",
      description:
        "Menyelesaikan pendidikan menengah atas dengan dasar berpikir logis dan kemampuan belajar mandiri yang mendukung pekerjaan administrasi dan pengolahan data."
    }
  ],

  // Kategori Keterampilan (Skills)
  skillCategories: [
    {
      id: "data-admin",
      title: "Data & Administrasi",
      cardCode: "FORM-01",
      subtitle: "Entri Data, Spreadsheet & Pengarsipan",
      items: [
        "Data Entry & Data Cleaning",
        "Microsoft Excel / Google Sheets (dasar)",
        "Administrasi & Pengarsipan Dokumen",
        "Manajemen Dokumen Digital & Cloud Storage"
      ]
    },
    {
      id: "ai-desain",
      title: "AI & Desain (Dasar)",
      cardCode: "FORM-02",
      subtitle: "Tools Pendukung Produktivitas",
      items: [
        "AI Prompting (ChatGPT & sejenisnya)",
        "Desain Grafis Dasar (Canva, Adobe Photoshop)",
        "Dasar Pemrograman (Coding)",
        "3D Modeling (dasar)"
      ]
    },
    {
      id: "soft-skills",
      title: "Soft Skills",
      cardCode: "FORM-03",
      subtitle: "Ketelitian, Komunikasi & Kedisiplinan Kerja",
      items: [
        "Ketelitian Tinggi (Attention to Detail)",
        "Manajemen Waktu & Disiplin Kerja Remote",
        "Komunikasi Layanan Klien",
        "Adaptabilitas Teknologi",
        "Kerja Sama Tim",
        "Berpikir Analitis & Pemecahan Masalah"
      ]
    }
  ],

  // Bahasa
  languages: [
    {
      name: "Bahasa Indonesia",
      level: "Aktif — Lisan & Tulisan",
      percent: 100
    },
    {
      name: "Bahasa Inggris",
      level: "Pasif / Pemahaman Teknis, Dokumentasi & AI Prompting",
      percent: 70
    }
  ],

  // Hobi & Minat
  hobbies: [
    "Menggambar & Desain",
    "3D Modeling (hobi)",
    "Bermain Gim",
    "Fotografi",
    "Membaca Buku",
    "Olahraga",
    "Memancing"
  ],

  // Target Posisi Karier (Bisa diklik recruiter untuk langsung menghubungi)
  targetRoles: [
    {
      code: "POS-01",
      title: "Data Entry / Data Entry Clerk",
      category: "Data & Administrasi"
    },
    {
      code: "POS-02",
      title: "Admin Staff / Back Office",
      category: "Administrasi"
    }
  ],

  // Highlight Karya & Fokus Portofolio
  // (Anda bisa menambah proyek nyata, link Google Drive, GitHub, atau karya baru lewat Mode Edit!)
  projects: [
    {
      id: "proj-1",
      code: "ARCHIVE-01",
      title: "Dokumentasi & Layanan Teknis Porting Gim",
      category: "Kegiatan Komunitas — Dukungan Pengguna",
      description:
        "Kegiatan relawan menangani pertanyaan dan kendala pengguna serta menyusun dokumentasi laporan bug dan masukan pemain secara terstruktur untuk membantu evaluasi kualitas porting gim.",
      tags: ["Dukungan Pengguna", "Pencatatan Laporan", "Komunikasi"],
      link: ""
    },
    {
      id: "proj-2",
      code: "ARCHIVE-02",
      title: "Administrasi & Rekapitulasi Turnamen Daring",
      category: "Kegiatan Komunitas — Administrasi Data",
      description:
        "Kegiatan relawan mengelola data pendaftaran peserta, penjadwalan bracket pertandingan, serta pencatatan dan validasi rekapitulasi skor turnamen komunitas secara akurat.",
      tags: ["Spreadsheet", "Data Entry", "Koordinasi"],
      link: ""
    },
    {
      id: "proj-3",
      code: "ARCHIVE-03",
      title: "Produktivitas dengan AI & Desain Grafis",
      category: "AI & Creative",
      description:
        "Pemanfaatan tools AI (AI prompting) untuk membantu riset dan pekerjaan harian, serta penyuntingan aset grafis (Photoshop, Canva) dan eksplorasi dasar 3D Modeling.",
      tags: ["AI Prompting", "Photoshop & Canva", "3D Modeling"],
      link: ""
    }
  ]
};
