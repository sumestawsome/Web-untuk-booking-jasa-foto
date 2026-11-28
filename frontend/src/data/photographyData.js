export const MAX_DAILY_SLOTS = 5;

export const BRAND_INFO = {
  name: 'Projecta.',
  legalName: 'SeProjecta',
  heroCharacterSrc: '/assets/img/Chibi Graduation Friends Photo Shoot.png',
  instagramUrl: 'https://www.instagram.com/septa_iwb?igsh=b2Fyam00Mzh0bmth',
  whatsappUrl: 'https://wa.me/6285737113905',
  whatsappDisplay: '+62 857-3711-3905',
  email: 'putuagussumerta123@gmail.com',
};

export const PHOTO_PACKAGES = [
  {
    id: 'graduation-eksklusif',
    name: 'Paket Graduation Eksklusif',
    category: 'Wisuda / Sekolah',
    categorySlug: 'wisuda',
    badge: 'Paket Utama',
    badgeVariant: 'primary',
    price: 200000,
    extraPersonPrice: 35000,
    durationMinutes: 30,
    maxPeople: 3,
    editedPhotos: 20,
    delivery: 'Google Drive',
    summary:
      'Sesi foto eksklusif 30 menit untuk momen kelulusan, lengkap dengan edit profesional dan pengiriman file via Google Drive.',
    inclusions: [
      'Sesi foto eksklusif 30 menit',
      'Edit profesional + file langsung ke Google Drive',
      'Bisa bareng teman maksimal 3 orang',
      '20 foto hasil edit siap unggah',
    ],
  },
  {
    id: 'solo-duo-express',
    name: 'Paket Solo & Duo Express',
    category: 'Solo & Duo',
    categorySlug: 'solo-duo',
    badge: 'Hemat',
    badgeVariant: 'success',
    price: 150000,
    extraPersonPrice: 35000,
    durationMinutes: 20,
    maxPeople: 2,
    editedPhotos: 15,
    delivery: 'Google Drive',
    summary: 'Cocok untuk potret kelulusan individu atau berdua dengan sahabat dekat di area sekolah.',
    inclusions: [
      'Sesi foto 20 menit',
      'Edit profesional + file langsung ke Google Drive',
      'Maksimal 2 orang',
      '15 foto hasil edit siap unggah',
    ],
  },
  {
    id: 'graduation-keluarga',
    name: 'Paket Graduation Keluarga',
    category: 'Keluarga',
    categorySlug: 'keluarga',
    badge: 'Favorit Keluarga',
    badgeVariant: 'warning',
    price: 320000,
    extraPersonPrice: 30000,
    durationMinutes: 45,
    maxPeople: 6,
    editedPhotos: 35,
    delivery: 'Google Drive',
    summary: 'Waktu pemotretan lebih leluasa untuk mengabadikan momen kelulusan bersama orang tua dan keluarga.',
    inclusions: [
      'Sesi foto 45 menit',
      'Edit profesional + file langsung ke Google Drive',
      'Maksimal 6 orang',
      '35 foto hasil edit siap unggah',
    ],
  },
  {
    id: 'rombongan-sahabat',
    name: 'Paket Rombongan Kelas',
    category: 'Grup',
    categorySlug: 'grup',
    badge: 'Grup Besar',
    badgeVariant: 'accent',
    price: 450000,
    extraPersonPrice: 25000,
    durationMinutes: 60,
    maxPeople: 10,
    editedPhotos: 50,
    delivery: 'Google Drive',
    summary: 'Dirancang untuk foto angkatan atau sahabat satu kelas dengan arahan pose grup yang rapi.',
    inclusions: [
      'Sesi foto 60 menit',
      'Edit profesional + file langsung ke Google Drive',
      'Maksimal 10 orang',
      '50 foto hasil edit siap unggah',
    ],
  },
];

export const PACKAGE_CATEGORIES = [
  { slug: 'all', label: 'Semua Paket' },
  { slug: 'wisuda', label: 'Wisuda / Sekolah' },
  { slug: 'solo-duo', label: 'Solo & Duo' },
  { slug: 'keluarga', label: 'Keluarga' },
  { slug: 'grup', label: 'Grup' },
];

export const BOOKING_ADDONS = [
  {
    id: 'extra-time',
    label: 'Tambah Durasi 15 Menit',
    price: 50000,
    description: 'Tambahan waktu sesi 15 menit untuk eksplorasi pose ekstra.',
  },
  {
    id: 'print-4r',
    label: 'Cetak 10 Foto 4R + Map',
    price: 45000,
    description: 'Cetakan fisik berkualitas lab beserta map penyimpanan rapi.',
  },
  {
    id: 'express-edit',
    label: 'Editing Kilat 24 Jam',
    price: 40000,
    description: 'Prioritas pengiriman link Google Drive maksimal 1x24 jam.',
  },
];

export const SCHOOL_OPTIONS = [
  { value: 'SMA Negeri 1 Singaraja', label: 'SMA Negeri 1 Singaraja' },
  { value: 'SMA Negeri 2 Singaraja', label: 'SMA Negeri 2 Singaraja' },
  { value: 'SMA Negeri 3 Singaraja', label: 'SMA Negeri 3 Singaraja' },
  { value: 'SMA Negeri 4 Singaraja', label: 'SMA Negeri 4 Singaraja' },
  { value: 'Lainnya', label: 'Sekolah / Kampus Lainnya' },
];

export const BOOKING_STEPS = [
  'Cek Jadwal Kosong untuk melihat tanggal yang tersedia.',
  'Masukkan nama lengkap, nomor WhatsApp, dan asal sekolahmu.',
  'Pilih tanggal dan jam sesi foto yang ingin kamu ikuti.',
  'Tentukan jumlah teman/sahabat yang akan ikut (maksimal 3 orang untuk paket utama).',
  'Tuliskan pesan tambahan jika diperlukan (misalnya ingin sama keluarga atau permintaan khusus).',
  'Periksa ulang semua data yang telah kamu isi.',
  'Klik tombol "Submit" untuk mengirimkan bookingmu.',
  'Setelah formulir dikirim, pastikan kamu menerima notifikasi konfirmasi dan hubungi kami jika ada perubahan jadwal.',
];

export const TEAM_MEMBERS = [
  {
    id: 'septa',
    name: 'Sept.',
    role: 'Lead Project',
    photo: '/assets/img/team/septa.png',
    instagram: 'https://www.instagram.com/septa_iwb?igsh=b2Fyam00Mzh0bmth',
  },
  {
    id: 'agus',
    name: 'Agus Sumesta',
    role: 'Lead Designer',
    photo: '/assets/img/team/agus.png',
    instagram: 'https://www.instagram.com/agus_sumesta?igsh=ajlmMzRkcW1rbG0x',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Momen Graduation Outdoor Sekolah',
    category: 'Outdoor Sekolah',
    location: 'SMA Negeri 1 Singaraja',
    sessionType: 'Paket Graduation Eksklusif',
    editedCount: 20,
    tone: 'blue',
    image: '/assets/img/Joyful Graduation Trio at School.png',
    imageSrc: '/assets/img/Joyful Graduation Trio at School.png',
    caption: 'Komposisi natural dengan pencahayaan lembut di halaman sekolah bersama sahabat.',
  },
  {
    id: 'gal-2',
    title: 'Kebersamaan Bersama Orang Tua',
    category: 'Keluarga & Sahabat',
    location: 'Taman Kota Singaraja',
    sessionType: 'Paket Graduation Keluarga',
    editedCount: 35,
    tone: 'amber',
    image: '/assets/img/Joyful Graduation Family in Bloom.png',
    imageSrc: '/assets/img/Joyful Graduation Family in Bloom.png',
    caption: 'Sesi santai bersama keluarga besar untuk mengabadikan kebanggaan hari kelulusan.',
  },
  {
    id: 'gal-3',
    title: 'Potret Eksklusif Toga & Selempang',
    category: 'Studio & Toga',
    location: 'Area Lapangan Sekolah',
    sessionType: 'Paket Solo & Duo Express',
    editedCount: 15,
    tone: 'slate',
    image: "/assets/img/Chibi Graduate's Joyful Celebration.png",
    imageSrc: "/assets/img/Chibi Graduate's Joyful Celebration.png",
    caption: 'Fokus detail ekspresi dan tone warna bersih khas tim SeProjecta.',
  },
  {
    id: 'gal-4',
    title: 'Foto Angkatan Sahabat Dekat',
    category: 'Keluarga & Sahabat',
    location: 'SMA Negeri 3 Singaraja',
    sessionType: 'Paket Rombongan Kelas',
    editedCount: 50,
    tone: 'emerald',
    image: '/assets/img/Joyful Graduation at the School Gate.png',
    imageSrc: '/assets/img/Joyful Graduation at the School Gate.png',
    caption: 'Arahan pose kompak untuk lingkaran sahabat agar semua tampil maksimal.',
  },
];

export const GALLERY_FILTERS = ['Semua', 'Outdoor Sekolah', 'Keluarga & Sahabat', 'Studio & Toga'];

export const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export const WEEKDAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export const TIME_SLOT_STARTS = [
  '06:00',
  '06:30',
  '07:00',
  '07:30',
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
];

// Data awal jadwal terpesan sebagai simulasi status kalender (sebagian terisi & kuota penuh)
export function getSeedBookings() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const nextM = String(((now.getMonth() + 1) % 12) + 1).padStart(2, '0');
  const nextY = now.getMonth() === 11 ? y + 1 : y;

  const partialDate = `${y}-${m}-14`;
  const fullDate = `${y}-${m}-20`;
  const nextMonthDate = `${nextY}-${nextM}-10`;

  return [
    {
      id: 'SEED-101',
      date: partialDate,
      startTime: '08:00',
      endTime: '08:30',
      school: 'SMA Negeri 1 Singaraja',
      fullName: 'Sesi Terjadwal #1',
      packageName: 'Paket Graduation Eksklusif',
      peopleCount: 2,
      totalPrice: 200000,
      isSeed: true,
    },
    {
      id: 'SEED-102',
      date: partialDate,
      startTime: '15:30',
      endTime: '16:00',
      school: 'SMA Negeri 2 Singaraja',
      fullName: 'Sesi Terjadwal #2',
      packageName: 'Paket Graduation Eksklusif',
      peopleCount: 3,
      totalPrice: 200000,
      isSeed: true,
    },
    {
      id: 'SEED-201',
      date: fullDate,
      startTime: '07:00',
      endTime: '07:30',
      school: 'SMA Negeri 1 Singaraja',
      fullName: 'Sesi Terjadwal #3',
      packageName: 'Paket Graduation Eksklusif',
      peopleCount: 3,
      totalPrice: 200000,
      isSeed: true,
    },
    {
      id: 'SEED-202',
      date: fullDate,
      startTime: '08:30',
      endTime: '09:00',
      school: 'SMA Negeri 1 Singaraja',
      fullName: 'Sesi Terjadwal #4',
      packageName: 'Paket Graduation Eksklusif',
      peopleCount: 2,
      totalPrice: 200000,
      isSeed: true,
    },
    {
      id: 'SEED-203',
      date: fullDate,
      startTime: '10:00',
      endTime: '10:30',
      school: 'SMA Negeri 3 Singaraja',
      fullName: 'Sesi Terjadwal #5',
      packageName: 'Paket Graduation Eksklusif',
      peopleCount: 3,
      totalPrice: 200000,
      isSeed: true,
    },
    {
      id: 'SEED-204',
      date: fullDate,
      startTime: '14:00',
      endTime: '14:30',
      school: 'SMA Negeri 2 Singaraja',
      fullName: 'Sesi Terjadwal #6',
      packageName: 'Paket Graduation Eksklusif',
      peopleCount: 2,
      totalPrice: 200000,
      isSeed: true,
    },
    {
      id: 'SEED-205',
      date: fullDate,
      startTime: '16:00',
      endTime: '16:30',
      school: 'SMA Negeri 4 Singaraja',
      fullName: 'Sesi Terjadwal #7',
      packageName: 'Paket Graduation Eksklusif',
      peopleCount: 3,
      totalPrice: 200000,
      isSeed: true,
    },
    {
      id: 'SEED-301',
      date: nextMonthDate,
      startTime: '09:00',
      endTime: '09:30',
      school: 'SMA Negeri 2 Singaraja',
      fullName: 'Sesi Terjadwal #8',
      packageName: 'Paket Graduation Eksklusif',
      peopleCount: 3,
      totalPrice: 200000,
      isSeed: true,
    },
  ];
}

export function formatRupiah(amount) {
  return `IDR ${Number(amount || 0).toLocaleString('id-ID')}`;
}

export function timeToMinutes(timeStr) {
  const [h, m] = String(timeStr || '00:00').split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(totalMinutes) {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${d} ${MONTH_NAMES_ID[(m || 1) - 1]} ${y}`;
}
