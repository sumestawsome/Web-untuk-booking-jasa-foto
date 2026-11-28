# Projecta. | Web Booking Jasa Foto Graduation

Platform pemesanan sesi foto kelulusan (graduation) berbasis web yang memudahkan calon klien mengecek ketersediaan jadwal secara real-time, memilih paket foto, menghitung estimasi biaya secara otomatis, dan mengirim konfirmasi pesanan langsung ke WhatsApp.

Proyek ini telah dimigrasikan dari arsitektur awal berbasis HTML, CSS, dan JavaScript murni menjadi aplikasi Single Page Application (SPA) modern berbasis **Vite + React + Tailwind CSS** dengan design system clean flat yang terstruktur, responsif, dan ramah pengguna.

---

## Daftar Isi

- [Gambaran Proyek](#gambaran-proyek)
- [Framework dan Teknologi](#framework-dan-teknologi)
- [Fitur Utama](#fitur-utama)
- [Struktur Direktori](#struktur-direktori)
- [Panduan Instalasi dan Menjalankan](#panduan-instalasi-dan-menjalankan)
- [Alur Kerja Booking](#alur-kerja-booking)
- [Lisensi dan Kredit](#lisensi-dan-kredit)

---

## Gambaran Proyek

Projecta. menghadirkan pengalaman booking jasa foto yang transparan dan praktis bagi siswa SMA/SMK maupun mahasiswa. Calon klien tidak perlu lagi bertanya ketersediaan tanggal secara manual berulang kali, karena sistem kalender langsung menampilkan kuota sesi harian, jam yang masih terbuka, serta mendeteksi bentrok jadwal sebelum pesanan dikirimkan.

---

## Framework dan Teknologi

| Kategori | Teknologi | Deskripsi |
| --- | --- | --- |
| Frontend Framework | React 19 (Vite) | Single Page Application berbasis komponen modular dan cepat |
| Styling dan UI | Tailwind CSS v4 | Utilitas CSS modern dengan palet warna brand `#023E8A` |
| Tipografi | Google Fonts (Sora) | Hierarki heading dan body text yang tegas dan mudah dibaca |
| Ikonografi | Lucide React | Koleksi ikon SVG yang konsisten di seluruh antarmuka |
| Manajemen State | React Context API | Penyedia state global `BookingContext` untuk sinkronisasi data jadwal |
| Penyimpanan Lokal | Browser localStorage | Menyimpan riwayat reservasi klien di sisi peramban pengguna |
| Integrasi Eksternal | WhatsApp API (wa.me) | Pemformatan pesan reservasi otomatis dengan rincian jadwal lengkap |
| Arsitektur Awal (Legacy) | HTML5, CSS3, JavaScript | Kode referensi awal yang tetap dipertahankan di root repository |

---

## Fitur Utama

### 1. Katalog Paket dan Detail Layanan
- Pilihan paket fleksibel mulai dari Paket Graduation Eksklusif, Solo dan Duo Express, Paket Keluarga, hingga Rombongan Kelas.
- Filter kategori paket (Semua, Wisuda/Sekolah, Solo dan Duo, Keluarga, Grup).
- Modal rincian paket interaktif yang menampilkan durasi sesi, batas kapasitas orang, jumlah foto hasil edit, dan metode pengiriman Google Drive.

### 2. Galeri Inspirasi Sesi Graduation
- Portofolio pemotretan bertema Outdoor Sekolah, Keluarga dan Sahabat, serta Studio dan Toga.
- Kartu galeri dengan rasio visual presisi `aspect-[4/3]`, efek hover halus, dan badge jumlah foto teredit.
- Modal pratinjau resolusi tinggi beserta informasi lokasi referensi dan tombol langsung untuk memesan sesi serupa.

### 3. Kalender Jadwal Interaktif
- Pantauan kuota harian maksimal 5 slot per hari dengan indikator warna status yang jelas:
  - Putih: Kosong (5 slot tersisa)
  - Kuning/Amber: Terisi sebagian (1 sampai 4 slot tersisa)
  - Merah: Kuota penuh (0 slot tersisa)
- Navigasi bulan fleksibel dengan kontrol bulan sebelumnya/berikutnya, tombol `Now` untuk kembali ke hari ini, dan pencarian tanggal instan `mm/yyyy`.
- Pemilihan jam mulai sesi operasional pukul 06.00 hingga 18.00 WITA.

### 4. Formulir Booking dan Deteksi Bentrok Jadwal
- Perhitungan waktu selesai otomatis berdasarkan durasi paket dan add-on yang dipilih.
- Kalkulasi total biaya transparan mencakup harga dasar, biaya tambahan peserta di luar kapasitas, dan opsi layanan tambahan (durasi ekstra 15 menit, cetak foto 4R, atau edit kilat 24 jam).
- Validasi cerdas deteksi bentrok jadwal yang memberikan rekomendasi jam kosong berikutnya jika waktu yang dipilih beririsan dengan sesi klien lain.
- Riwayat booking lokal yang tersimpan rapi dan dapat ditinjau atau dibatalkan kapan saja lewat modal Booking Saya.
- Tombol konfirmasi otomatis yang langsung membuka chat WhatsApp admin dengan pesan yang telah tersusun rapi.

### 5. Kontak dan Profil Tim
- Formulir pengiriman pesan, saran, dan kerjasama.
- Akses cepat media sosial resmi (Instagram @septa_iwb) dan nomor WhatsApp tim Projecta.
- Kartu profil tim kreatif di balik layar dengan identitas inisial huruf yang bersih dan konsisten.

---

## Struktur Direktori

```text
web-booking-jasa-foto/
├── frontend/                          # Aplikasi modern Vite + React + Tailwind CSS
│   ├── public/
│   │   └── assets/
│   │       ├── favicon.ico
│   │       └── img/                   # Aset ilustrasi visual terstandarisasi
│   │           ├── hero-graduation-shoot.png
│   │           ├── portfolio-outdoor-school.png
│   │           ├── portfolio-family-park.png
│   │           ├── portfolio-solo-toga.png
│   │           └── portfolio-friends-gate.png
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/                # Navbar, Footer, MainLayout, PageContainer
│   │   │   ├── photography/           # PackageCard, GalleryShowcase, BookingHistoryModal
│   │   │   └── ui/                    # Button, Card, Modal, Input, Badge, BrandLogo
│   │   ├── context/                   # BookingContext dan useBooking hooks
│   │   ├── data/                      # Konfigurasi paket, galeri, tim, dan jadwal
│   │   ├── lib/                       # Utilitas classnames Tailwind (cn.js)
│   │   ├── pages/                     # HomePage, SchedulePage, BookingPage, ContactPage
│   │   ├── styles/                    # Konfigurasi Tailwind CSS index.css
│   │   ├── App.jsx                    # Routing aplikasi menggunakan React Router
│   │   └── main.jsx                   # Entry point aplikasi React
│   ├── index.html                     # Dokumen HTML dengan SVG favicon tipografi P
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── assets/                            # Aset asli versi legacy
├── css/                               # Stylesheet asli versi legacy
├── js/                                # Script JavaScript asli versi legacy
├── index.html                         # Halaman HTML asli versi legacy
└── README.md                          # Dokumentasi utama proyek
```

---

## Panduan Instalasi dan Menjalankan

Ikuti langkah di bawah ini untuk menjalankan aplikasi di komputer lokal:

### 1. Kloning Repository
```bash
git clone https://github.com/sumestawsome/Web-untuk-booking-jasa-foto.git
cd Web-untuk-booking-jasa-foto
```

### 2. Masuk ke Direktori Frontend
```bash
cd frontend
```

### 3. Instal Dependensi
Pastikan Node.js (versi 18 ke atas) telah terpasang di sistem Anda, lalu jalankan:
```bash
npm install
```

### 4. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka peramban dan akses alamat lokal yang ditampilkan di terminal (biasanya `http://localhost:5173`).

### 5. Bangun Versi Produksi
Untuk memeriksa kompilasi kode dan menghasilkan file distribusi produksi:
```bash
npm run build
```
Hasil build akan tersimpan di dalam folder `frontend/dist/`.

---

## Alur Kerja Booking

1. **Cek Jadwal Kosong:** Klien membuka menu Jadwal Kami dan melihat kalender tanggal yang masih berstatus putih atau kuning.
2. **Pilih Paket:** Klien memilih jenis paket pemotretan graduation yang sesuai dengan kebutuhan.
3. **Isi Formulir:** Klien mengisi identitas, asal sekolah, tanggal booking, jam mulai, dan jumlah peserta.
4. **Verifikasi Sistem:** Sistem memeriksa ketersediaan slot dan jam secara real-time. Jika bentrok, sistem merekomendasikan jam alternatif.
5. **Konfirmasi WhatsApp:** Klien menekan tombol konfirmasi dan diteruskan ke WhatsApp admin dengan kode booking serta detail pesanan lengkap.

---

## Lisensi dan Kredit

- **Kreator dan Pengembang:** Sept. (Lead Project) dan Agus Sumerta (Lead Designer)
- **Hak Cipta:** Copyright (c) 2025 SeProjecta. Seluruh hak cipta dilindungi undang-undang.
