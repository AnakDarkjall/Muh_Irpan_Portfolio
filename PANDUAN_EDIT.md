# Panduan Custom & Edit Portfolio — Muhammad Irpan

Website portfolio ini dibuat dengan **HTML, CSS, dan JavaScript murni** (tanpa perlu install Node.js atau aplikasi berat), sehingga:
- Bisa langsung dibuka di browser **PC, HP, maupun Tablet** (Chrome, Edge, Safari, Firefox).
- Super ringan, responsif, dan smooth dengan animasi modern bertema **Orange + Hitam/Abu-abu Tua** ala **Kamen Rider Decade**.
- Sangat mudah ditambah, diubah, atau dihapus isinya kapan saja.

---

## Struktur Folder
```text
📁 Gemini Neon Project
├── index.html             -> File utama website (klik 2x untuk membuka)
├── PANDUAN_EDIT.md        -> Panduan ini
├── 📁 assets/
│   └── profile.jpg        -> Foto profil Anda
├── 📁 data/
│   └── portfolio-data.js  -> Pusat SEMUA data CV & isi website
├── 📁 css/
│   └── style.css          -> Desain, tema warna, & animasi Decade
└── 📁 js/
    ├── app.js             -> Logika tampilan & efek interaktif
    └── editor.js          -> Fitur Live Editor langsung di dalam website
```

---

## Mode Admin — Tombol "Edit Portfolio" Disembunyikan dari Pengunjung

Secara default, tombol **Edit Portfolio** dan pintasan **Ctrl + E** tidak muncul di website supaya tampilannya tetap profesional untuk rekruter. Untuk memunculkannya **khusus untuk Anda**:

1. Buka website dengan menambahkan `?admin=1` di akhir alamat:
   - Lokal: `index.html?admin=1`
   - Online: `https://<alamat-situs-anda>/?admin=1`
2. Mode admin akan aktif, tombol **Edit Portfolio** (dan `Ctrl + E`) muncul kembali.
3. Status ini tersimpan di browser Anda, jadi kunjungan berikutnya tetap terbuka otomatis.
4. Untuk mematikan lagi: buka dengan `?admin=0`.

> Catatan: ini hanya **menyembunyikan** tombol (bukan sistem keamanan sungguhan). Siapa pun yang tahu `?admin=1` bisa membuka editor, tetapi perubahan mereka hanya berlaku di browser mereka sendiri dan **tidak mengubah website asli**.

---

## Cara 1: Edit Langsung di Website (PALING MUDAH — Tanpa Coding!)

1. Buka file `index.html` di browser Anda (PC atau HP).
2. Klik tombol **Edit Portfolio** (warna orange di pojok kanan atas) atau tekan `Ctrl + E` di keyboard PC.
3. Pilih tab yang ingin Anda ubah:
   - **Profil & Tema**: Ganti warna tema, nyalakan/matikan animasi Decade, tampilkan/sembunyikan section, ganti foto profil langsung dari galeri/komputer, ubah ringkasan, kontak, preferensi kerja, dan statistik hero.
   - **Pengalaman & Edu**: Tambah (`+ Tambah Pengalaman` / `+ Tambah Pendidikan`), edit teks, atau klik `Hapus`.
   - **Keahlian & Role**: Tambah/hapus kategori skill, item keahlian, bahasa, hobi, dan target posisi karier.
   - **Proyek / Karya**: Tambah proyek baru lengkap dengan link Google Drive, GitHub, Canva, atau hapus yang tidak diperlukan.
   - **Simpan & Export**:
     - Perubahan langsung muncul dan tersimpan di browser perangkat Anda saat itu juga.
     - Untuk menyimpan **secara permanen** agar ikut terbawa saat dibuka di HP/PC lain atau saat di-upload online, klik **Download `portfolio-data.js`**, lalu pindahkan & timpa file lama yang ada di folder `data/portfolio-data.js`.

---

## Cara 2: Edit Manual Lewat Teks Editor (Notepad / VS Code)

1. Buka file `data/portfolio-data.js` menggunakan Notepad, Notepad++, atau VS Code.
2. Cari bagian yang ingin diubah (setiap bagian sudah diberi komentar Bahasa Indonesia).
3. Ubah teks di dalam tanda kutip `"..."`, tambah blok baru, atau hapus blok yang tidak dipakai.
4. Simpan (`Ctrl + S`), lalu refresh halaman browser.

### Mengganti Foto Profil Secara Manual
- Cukup simpan foto baru Anda ke dalam folder `assets/` dengan nama `profile.jpg` (timpa file lama), maka foto otomatis terganti!

---

## Cara Meng-online-kan Gratis (Agar Bisa Dibagikan ke HRD Lewat Link)

### Opsi A — Netlify Drop (Paling Cepat, 1 Menit)
1. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop) di browser.
2. Tarik (drag & drop) seluruh folder proyek ini ke kotak yang tersedia.
3. Dalam beberapa detik, Anda langsung mendapatkan link online gratis (contoh: `muhammad-irpan.netlify.app`) yang bisa dipasang di CV & LinkedIn!

### Opsi B — GitHub Pages (Gratis Permanen)
1. Buat akun di [GitHub](https://github.com) lalu buat repository baru (misal `portfolio`).
2. Upload semua file dan folder proyek ini (`index.html`, `assets/`, `css/`, `data/`, `js/`).
3. Masuk ke menu **Settings > Pages**, pilih Branch `main` lalu klik **Save**.
4. Link portfolio Anda akan aktif di `https://<username>.github.io/portfolio/`.
