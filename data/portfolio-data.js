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
    badgeText: "Kandidat Entry-Level • Terbuka untuk Remote & On-Site",
    headline: "Entry-Level Candidate | Data Entry | Administration | Customer Support",
    // Daftar role yang berganti animasi ala "Kamen Ride" di bagian Hero
    rotatingRoles: [
      "Data Entry Operator",
      "Admin Staff / Back Office",
      "Customer Support"
    ],
    photo: "assets/profile.jpg",
    summary:
      "Saya memiliki ketertarikan pada bidang administrasi, pengolahan data, dan layanan pelanggan. Melalui pengalaman organisasi dan kegiatan komunitas, saya mengembangkan kemampuan dalam pengelolaan informasi, dokumentasi, koordinasi, serta penyelesaian masalah. Saya belum memiliki pengalaman kerja formal, tetapi terbuka untuk mempelajari sistem kerja baru dan mengembangkan kemampuan profesional.",
    quickStats: [
      { value: "2020", label: "Lulusan SMA" },
      { value: "Excel / Sheets", label: "Pengolahan Data Dasar" },
      { value: "3 Posisi", label: "Data Entry • Admin • CS" }
    ]
  },

  // Informasi Kontak & Preferensi
  contact: {
    whatsappDisplay: "+62 856-5492-4703",
    whatsappNumber: "6285654924703", // Format internasional tanpa + atau spasi
    email: "muhirpan0990@gmail.com",
    linkedinDisplay: "linkedin.com/in/muhammad-irpan-882694257/",
    linkedinUrl: "https://www.linkedin.com/in/muhammad-irpan-882694257/",
    domicile: "",
    cityShort: "",
    workPreference:
      "Kerja Jarak Jauh (Remote) maupun Penempatan Kantor di Samarinda dan sekitarnya",
    availability:
      "Siap mulai bekerja segera (Full-Time maupun Part-Time)"
  },

  // Pengalaman Organisasi & Aktivitas Proyek (BUKAN pengalaman kerja profesional)
  // type: "Pengalaman Organisasi" atau "Aktivitas Proyek / Komunitas"
  experiences: [
    {
      id: "exp-3",
      code: "ORG-01",
      role: "Anggota OSIS",
      organization: "SMP N 2 Muara Muntai",
      period: "",
      type: "Pengalaman Organisasi",
      highlights: [
        "Berpartisipasi aktif dalam perencanaan, koordinasi, dan pelaksanaan program kerja serta kegiatan kesiswaan sekolah.",
        "Membantu tugas administratif, pengarsipan dokumen kegiatan, dan komunikasi antaranggota tim."
      ]
    },
    {
      id: "exp-2",
      code: "PROJ-01",
      role: "Admin (Relawan) — Turnamen Gim Daring",
      organization: "Kegiatan Komunitas Daring",
      period: "",
      type: "Aktivitas Proyek / Komunitas",
      highlights: [
        "Mengelola pendaftaran peserta, pencatatan jadwal pertandingan, serta rekapitulasi data skor dan hasil turnamen.",
        "Berkoordinasi dengan peserta agar pelaksanaan pertandingan berjalan lancar sesuai aturan kompetisi."
      ]
    },
    {
      id: "exp-1",
      code: "PROJ-02",
      role: "Relawan Dukungan Pengguna — Proyek Porting Gim",
      organization: "Kegiatan Komunitas Daring",
      period: "",
      type: "Aktivitas Proyek / Komunitas",
      highlights: [
        "Menangani pertanyaan, kendala teknis, serta masukan dari pengguna terkait proses dan hasil porting gim.",
        "Mendokumentasikan laporan kendala pengguna secara terstruktur untuk membantu evaluasi kualitas produk."
      ]
    }
  ],

  // Riwayat Pendidikan
  education: [
    {
      id: "edu-1",
      school: "SMA Marang Kayu",
      major: "",
      period: "Lulus 2020",
      description:
        "Pendidikan menengah atas."
    }
  ],

  // Kategori Keterampilan (Skills)
  // additional: true -> ditampilkan di bagian "Keterampilan Tambahan", bukan di keterampilan utama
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
      id: "comm-org",
      title: "Komunikasi & Organisasi",
      cardCode: "FORM-02",
      subtitle: "Layanan Pengguna, Koordinasi & Ketelitian",
      items: [
        "Komunikasi dengan Pengguna",
        "Pemecahan Masalah",
        "Kerja Sama Tim",
        "Manajemen Waktu",
        "Ketelitian (Attention to Detail)",
        "Koordinasi Kegiatan"
      ]
    },
    {
      id: "additional",
      title: "Keterampilan Tambahan",
      cardCode: "FORM-03",
      subtitle: "Kreatif & Teknis (Tingkat Dasar)",
      additional: true,
      items: [
        "AI Tools & AI Prompting",
        "Desain Grafis Dasar (Canva, Adobe Photoshop)",
        "Dasar Pemrograman (Coding)",
        "3D Modeling (dasar)"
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

  // Minat Pribadi (dibuat ringkas agar tidak mendominasi portfolio)
  hobbies: [
    "Menggambar & Desain",
    "Fotografi",
    "Membaca Buku",
    "Olahraga"
  ],

  // Target Posisi Karier — urut prioritas (bisa diklik untuk langsung menghubungi via WhatsApp)
  targetRoles: [
    {
      code: "POS-01",
      title: "Data Entry Operator",
      category: "Prioritas Utama",
      description: "Pengolahan data, pencatatan informasi, pemeriksaan data, dan pengelolaan spreadsheet."
    },
    {
      code: "POS-02",
      title: "Administrative Staff",
      category: "Prioritas Kedua",
      description: "Pengelolaan dokumen, pengarsipan digital, administrasi kegiatan, dan dokumentasi."
    },
    {
      code: "POS-03",
      title: "Customer Support",
      category: "Alternatif",
      description: "Komunikasi pengguna, pencatatan keluhan, dokumentasi masalah, dan koordinasi penyelesaian masalah."
    }
  ],

  // Proyek & Portfolio (urut prioritas). links: [{ label, url }] untuk berkas bukti.
  projects: [
    {
      id: "proj-2",
      code: "PROJECT-01",
      title: "Administrasi & Rekapitulasi Turnamen Daring",
      category: "Kegiatan Komunitas (Relawan) — Administrasi Data",
      description:
        "Pengelolaan informasi dan administrasi turnamen gim daring: pencatatan data pendaftaran peserta, penjadwalan pertandingan, serta rekapitulasi skor dan hasil pertandingan.",
      tags: ["Data Entry", "Record Keeping", "Penjadwalan", "Koordinasi"],
      link: ""
    },
    {
      id: "proj-1",
      code: "PROJECT-02",
      title: "Dokumentasi & Layanan Teknis Porting Gim",
      category: "Kegiatan Komunitas (Relawan) — Dukungan Pengguna",
      description:
        "Aktivitas dokumentasi dan dukungan teknis pada proyek porting gim: menangani pertanyaan pengguna, mencatat permasalahan dan laporan bug, serta menyampaikan masukan pengguna secara terstruktur.",
      tags: ["Dokumentasi Teknis", "Dukungan Pengguna", "Pencatatan Masalah", "Komunikasi"],
      link: ""
    },
    {
      id: "proj-3",
      code: "PROJECT-03",
      title: "Simulasi Data Entry & Pembersihan Data",
      category: "Personal Project / Simulasi",
      description:
        "Latihan mandiri menggunakan data FIKTIF (bukan pekerjaan klien): 42 baris data pelanggan mentah dibersihkan dari spasi berlebih, penulisan huruf tidak seragam, dan 6 baris duplikat, lalu direkap per kota. Berkas dapat diunduh dan diperiksa.",
      tags: ["Data Cleaning", "Hapus Duplikat", "Rekapitulasi", "CSV / Spreadsheet"],
      link: "",
      links: [
        { label: "Data Mentah (CSV)", url: "simulasi/data_pelanggan_mentah.csv" },
        { label: "Data Bersih (CSV)", url: "simulasi/data_pelanggan_bersih.csv" },
        { label: "Rekap per Kota (CSV)", url: "simulasi/rekap_per_kota.csv" }
      ]
    }
  ]
};
