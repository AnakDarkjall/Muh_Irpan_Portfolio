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
    headline: "Data Entry & Data Analyst | Administration | Client Support | Content Writer",
    // Daftar role yang berganti animasi ala "Kamen Ride" di bagian Hero
    rotatingRoles: [
      "Data Entry & Data Analyst",
      "Administration & Archiving",
      "Client Support Specialist",
      "Content Writer & Copywriter",
      "AI Prompting & Digital Operations"
    ],
    photo: "assets/profile.jpg",
    summary:
      "Lulusan SMA Sederajat Marang Kayu dengan peminatan Ekonomi dan Ilmu Komputer yang memiliki ketelitian tinggi dalam administrasi, pengarsipan, pengolahan data, serta layanan dukungan klien. Berpengalaman sebagai Admin komunitas turnamen daring, Client Support pada proyek porting gim, serta aktif berorganisasi di OSIS. Terampil memanfaatkan teknologi kecerdasan buatan (AI Prompting & AI Tools) serta perangkat desain grafis untuk menunjang produktivitas kerja jarak jauh (remote) maupun operasional kantor.",
    quickStats: [
      { value: "10+", label: "Target Peran Karier" },
      { value: "AI+", label: "Workflow & Prompting" },
      { value: "Remote", label: "& Penempatan Kantor" },
      { value: "100%", label: "Siap Mulai Segera" }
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
      "Kerja Jarak Jauh (Remote) maupun Penempatan Kantor (Samarinda, Jakarta Pusat, Pontianak, dan sekitarnya)",
    availability:
      "Siap mulai bekerja segera (Full-Time, Part-Time, maupun Proyek Lepas / Freelance)"
  },

  // Pengalaman Organisasi & Aktivitas
  experiences: [
    {
      id: "exp-1",
      code: "RIDE-01",
      role: "Client Support — Porting Games",
      organization: "Layanan Dukungan Pengguna & Teknis",
      period: "Aktivitas & Proyek",
      type: "Technical Support",
      highlights: [
        "Menangani pertanyaan, kendala teknis, serta masukan dari pengguna terkait proses dan hasil porting gim secara responsif dan komunikatif.",
        "Mendokumentasikan laporan kendala pengguna secara terstruktur untuk membantu evaluasi kualitas produk."
      ]
    },
    {
      id: "exp-2",
      code: "RIDE-02",
      role: "Admin — Turnamen Games Online",
      organization: "Administrasi & Koordinasi Acara Daring",
      period: "Komunitas Daring",
      type: "Administration",
      highlights: [
        "Mengelola pendaftaran peserta, pencatatan jadwal pertandingan, serta rekapitulasi data skor dan hasil turnamen secara akurat.",
        "Berkoordinasi dengan peserta guna memastikan kelancaran pelaksanaan pertandingan dan kepatuhan terhadap aturan kompetisi."
      ]
    },
    {
      id: "exp-3",
      code: "RIDE-03",
      role: "Anggota — Organisasi Siswa Intra Sekolah (OSIS)",
      organization: "SMP N 2 Muara Muntai",
      period: "Organisasi Sekolah",
      type: "Organization",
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
      school: "SMA Sederajat Marang Kayu",
      major: "Jurusan / Peminatan: Ekonomi, Ilmu Komputer",
      period: "Lulusan SMA Sederajat",
      description:
        "Memiliki dasar kuat pada logika komputasi, pengolahan data, serta pemahaman prinsip ekonomi dan administrasi."
    }
  ],

  // Kategori Keterampilan (Skills)
  skillCategories: [
    {
      id: "teknis-ai",
      title: "Keterampilan Teknis & AI",
      cardCode: "FORM-01",
      subtitle: "Data, AI Tools, Administrasi, Konten & Kreatif",
      items: [
        "AI Prompting",
        "AI & Machine Learning Tools",
        "Data Entry & Data Cleaning",
        "Pengolahan Spreadsheet (Microsoft Excel / Google Sheets)",
        "Administration and Archiving",
        "Penulisan Konten & Copywriting",
        "Dasar Pemrograman (Coding)",
        "Pengembangan Gim (Game Development) & Porting",
        "3D Modeling",
        "Penyuntingan Foto & Desain Grafis (Adobe Photoshop, Canva)"
      ]
    },
    {
      id: "software",
      title: "Perangkat Lunak & Kolaborasi",
      cardCode: "FORM-02",
      subtitle: "Tools Produktivitas, Cloud & Komunikasi Remote",
      items: [
        "Microsoft Office (Word, Excel, PowerPoint)",
        "Google Workspace (Docs, Sheets, Drive, Forms)",
        "Perangkat Lunak 3D & Game Engine",
        "Discord",
        "Telegram",
        "Manajemen Dokumen Digital & Cloud Storage"
      ]
    },
    {
      id: "soft-skills",
      title: "Soft Skills",
      cardCode: "FORM-03",
      subtitle: "Ketelitian, Komunikasi & Kedisiplinan Kerja",
      items: [
        "Berpikir Kreatif (Creative Thinking)",
        "Berpikir Analitis & Pemecahan Masalah",
        "Ketelitian Tinggi (Attention to Detail)",
        "Manajemen Waktu & Kedisiplinan Kerja Remote",
        "Komunikasi Layanan Klien",
        "Adaptabilitas Teknologi",
        "Kerja Sama Tim"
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
    "Pengembangan Gim (Game Development)",
    "3D Modeling",
    "Pemrograman (Coding)",
    "Fotografi",
    "Membaca Buku",
    "Olahraga",
    "Memancing"
  ],

  // Target Posisi Karier (Bisa diklik recruiter untuk langsung menghubungi)
  targetRoles: [
    {
      code: "POS-01",
      title: "Data Entry & Data Entry Administrator",
      category: "Data & Administrasi"
    },
    {
      code: "POS-02",
      title: "Data Analyst",
      category: "Analisis Data"
    },
    {
      code: "POS-03",
      title: "Product Data Analyst",
      category: "Analisis Data"
    },
    {
      code: "POS-04",
      title: "Business & Market Researcher",
      category: "Riset & Strategi"
    },
    {
      code: "POS-05",
      title: "Admin Staff / Back Office Administrator",
      category: "Administrasi"
    },
    {
      code: "POS-06",
      title: "Document Controller & Records Management Officer",
      category: "Pengarsipan"
    },
    {
      code: "POS-07",
      title: "Sales Admin & Sales Support",
      category: "Operasional & Sales"
    },
    {
      code: "POS-08",
      title: "Customer Success & Community Partnership Officer",
      category: "Layanan Klien"
    },
    {
      code: "POS-09",
      title: "Personal Assistant (PA)",
      category: "Dukungan Eksekutif"
    },
    {
      code: "POS-10",
      title: "Content Writer & Copywriter",
      category: "Konten & Kreatif"
    }
  ],

  // Highlight Karya & Fokus Portofolio
  // (Anda bisa menambah proyek nyata, link Google Drive, GitHub, atau karya baru lewat Mode Edit!)
  projects: [
    {
      id: "proj-1",
      code: "ARCHIVE-01",
      title: "Dokumentasi & Layanan Teknis Porting Gim",
      category: "Client Support & QA Log",
      description:
        "Penanganan dukungan pengguna secara responsif serta penyusunan dokumentasi laporan bug dan masukan pemain secara terstruktur untuk evaluasi kualitas porting gim.",
      tags: ["Client Support", "Issue Tracking", "Game Porting", "Komunikasi"],
      link: ""
    },
    {
      id: "proj-2",
      code: "ARCHIVE-02",
      title: "Sistem Administrasi & Rekapitulasi Turnamen Daring",
      category: "Data Management & Operations",
      description:
        "Pengelolaan database pendaftaran peserta, penjadwalan bracket pertandingan, serta pencatatan dan validasi rekapitulasi skor turnamen komunitas secara akurat.",
      tags: ["Spreadsheet", "Data Entry", "Koordinasi", "Discord / Telegram"],
      link: ""
    },
    {
      id: "proj-3",
      code: "ARCHIVE-03",
      title: "Produktivitas AI Prompting, Konten & Desain Visual",
      category: "AI Workflow & Creative",
      description:
        "Pemanfaatan AI & Machine Learning tools untuk riset, penulisan konten/copywriting, serta penyuntingan aset grafis (Photoshop, Canva) dan eksplorasi 3D Modeling.",
      tags: ["AI Prompting", "Copywriting", "Photoshop & Canva", "3D Modeling"],
      link: ""
    }
  ]
};
