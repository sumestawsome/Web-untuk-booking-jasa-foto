import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Camera,
  Image,
  MessageCircle,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PageContainer, SectionHeader } from '@/components/layout';
import { GalleryModal, GalleryThumbnail } from '@/components/photography/GalleryShowcase';
import PackageCard from '@/components/photography/PackageCard';
import PackageDetailModal from '@/components/photography/PackageDetailModal';
import { Badge, Button, Card } from '@/components/ui';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import { useBooking } from '@/context/useBooking';
import {
  BRAND_INFO,
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  PACKAGE_CATEGORIES,
  PHOTO_PACKAGES,
  TEAM_MEMBERS,
} from '@/data/photographyData';

const SERVICE_HIGHLIGHTS = [
  {
    icon: Camera,
    title: 'Sesi Foto Eksklusif 30 Menit',
    description: 'Pengarahan pose yang nyaman agar setiap momen kelulusanmu terekam maksimal.',
  },
  {
    icon: Image,
    title: 'Edit Profesional + Google Drive',
    description: 'Hasil foto diedit rapi dan tautan langsung dikirim ke Google Drive.',
  },
  {
    icon: Users,
    title: 'Bisa Bareng Teman Maksimal 3 Orang',
    description: 'Abadikan momen perpisahan sekolah bersama sahabat terbaik dalam satu sesi.',
  },
];

const THREE_STEPS = [
  {
    step: '01',
    title: 'Cek Jadwal Kosong',
    description: 'Pantau kalender harian dan pastikan tanggal pilihanmu masih memiliki sisa slot.',
  },
  {
    step: '02',
    title: 'Pilih Tanggalmu',
    description: 'Tentukan hari dan rentang waktu sesi foto yang sesuai dengan agenda kelulusanmu.',
  },
  {
    step: '03',
    title: 'Isi Formulir 2 Menit!',
    description: 'Lengkapi formulir booking singkat untuk mengunci jadwal tanpa bentrok.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { selectedPackageId, setSelectedPackageId } = useBooking();

  const [packageFilter, setPackageFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('Semua');
  const [detailPkg, setDetailPkg] = useState(null);
  const [activeGallery, setActiveGallery] = useState(null);

  const filteredPackages = useMemo(() => {
    if (packageFilter === 'all') return PHOTO_PACKAGES;
    return PHOTO_PACKAGES.filter((pkg) => pkg.categorySlug === packageFilter);
  }, [packageFilter]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'Semua') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  const handleSelectPackage = (pkg) => {
    setSelectedPackageId(pkg.id);
    navigate(`/booking?paket=${pkg.id}`);
  };

  return (
    <PageContainer className="space-y-12 py-6 sm:py-8">
      {/* Hero Section */}
      <section className="relative rounded-2xl border border-slate-200 bg-[#023E8A] text-white shadow-none overflow-hidden lg:overflow-visible lg:mt-10 lg:min-h-[320px] xl:min-h-[360px] flex flex-col lg:flex-row lg:items-center">
        {/* Konten Teks & CTA */}
        <div className="relative z-20 p-6 sm:p-10 lg:py-10 lg:pl-10 lg:pr-4 xl:py-12 xl:pl-12 xl:pr-6 lg:w-[52%] xl:w-[53%] space-y-4">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-100">
            what&apos;s up everyone • {BRAND_INFO.name}
          </p>
          <h1 className="text-3xl font-extrabold leading-tight md:text-4xl tracking-tight">
            Sedikit Bicara, Banyak Bekerja.
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl leading-relaxed">
            Yuk, abadikan momen graduasimu dengan keren! Cek jadwal kosong secara real-time, pilih paket foto,
            dan isi formulir booking kurang dari 2 menit.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/booking">
              <Button className="bg-white text-[#023E8A] hover:bg-blue-50">
                Isi Formulir Booking
              </Button>
            </Link>
            <Link to="/jadwal">
              <Button className="border border-white/40 bg-transparent text-white hover:bg-white/10">
                Cek Jadwal Kami
              </Button>
            </Link>
          </div>
        </div>

        {/* Ilustrasi Karakter Mobile & Tablet (< lg): Utuh di bagian bawah, rata tengah */}
        <div className="lg:hidden px-4 pt-2 flex justify-center items-end">
          <img
            src={BRAND_INFO.heroCharacterSrc}
            alt="Ilustrasi fotografer dan wisudawan Projecta"
            className="w-full max-w-[360px] sm:max-w-[440px] h-auto object-contain translate-y-[3%] select-none pointer-events-none"
          />
        </div>

        {/* Ilustrasi Karakter Desktop (lg+): Pop-out di atas & kanan, terpotong rapi di garis bawah kartu */}
        <div className="hidden lg:flex lg:pointer-events-none lg:absolute lg:bottom-0 lg:-top-20 lg:left-[47%] lg:-right-6 xl:left-[48%] xl:-right-7 lg:items-end lg:justify-end lg:overflow-hidden">
          <img
            src={BRAND_INFO.heroCharacterSrc}
            alt="Ilustrasi fotografer dan wisudawan Projecta"
            className="w-[490px] xl:w-[565px] max-w-none h-auto object-contain translate-y-[3%] select-none"
          />
        </div>
      </section>

      {/* Tentang Layanan (#about) */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="Tentang Kami"
          title="Yuk, Abadikan Momen Graduasimu dengan Keren!"
          subtitle="Jangan sampai kehabisan slot! Mulai IDR 200.000 kamu langsung mendapatkan seluruh fasilitas di bawah ini."
          className="mb-2"
        />

        <div className="grid gap-4 md:grid-cols-3">
          {SERVICE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-6 space-y-3">
                <div className="w-11 h-11 rounded-lg bg-[#EBF3FE] text-[#023E8A] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Alur 3 Langkah Booking */}
        <Card className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Booking Sekarang dalam 3 Langkah</h3>
              <p className="text-sm text-slate-600">
                Masih bingung? Chat kami langsung melalui WhatsApp atau Instagram sebelum memilih jadwal.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a href={BRAND_INFO.instagramUrl} target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm" leftIcon={<InstagramIcon className="w-4 h-4" />}>
                  Instagram
                </Button>
              </a>
              <a
                href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent('Kak gimana cara bookingnya ya')}`}
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="soft" size="sm" leftIcon={<MessageCircle className="w-4 h-4" />}>
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {THREE_STEPS.map((item) => (
              <div key={item.step} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                <span className="text-xs font-extrabold text-[#023E8A] tabular-nums">LANGKAH {item.step}</span>
                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Paket Layanan + Filter */}
      <section id="paket" className="space-y-5">
        <SectionHeader
          eyebrow="Layanan & Paket"
          title="Pilih Paket Foto Graduation"
          subtitle="Saring paket sesuai kebutuhan sesi individu, sahabat, atau keluarga."
          actions={
            <Link to="/jadwal">
              <Button variant="outline" size="sm" leftIcon={<CalendarDays className="w-4 h-4" />}>
                Lihat Kalender
              </Button>
            </Link>
          }
          className="mb-2"
        />

        <div className="flex flex-wrap gap-2">
          {PACKAGE_CATEGORIES.map((cat) => {
            const isActive = packageFilter === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setPackageFilter(cat.slug)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer border ${
                  isActive
                    ? 'bg-[#023E8A] text-white border-[#023E8A]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              isSelected={selectedPackageId === pkg.id}
              onOpenDetail={(selected) => setDetailPkg(selected)}
              onSelect={handleSelectPackage}
            />
          ))}
        </div>
      </section>

      {/* Galeri Portofolio */}
      <section id="gallery" className="space-y-5">
        <SectionHeader
          eyebrow="Portofolio"
          title="Inspirasi Sesi Graduation"
          subtitle="Referensi gaya foto yang siap disesuaikan dengan karakter dan lokasi sekolahmu."
          actions={
            <Link to="/booking">
              <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Booking Sesi
              </Button>
            </Link>
          }
          className="mb-2"
        />

        <div className="flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((cat) => {
            const isActive = galleryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer border ${
                  isActive
                    ? 'bg-[#EBF3FE] text-[#023E8A] border-[#023E8A]/30'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGallery.map((item) => (
            <Card key={item.id} className="p-4 flex flex-col justify-between">
              <div className="space-y-3">
                <GalleryThumbnail item={item} />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500">{item.location}</p>
                </div>
              </div>
              <div className="mt-4">
                <Button variant="outline" size="sm" fullWidth onClick={() => setActiveGallery(item)}>
                  Lihat Pratinjau
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Tim Di Balik Layar (#team) */}
      <section id="team" className="space-y-5">
        <SectionHeader
          eyebrow="Di Balik Layar"
          title="Tim Projecta"
          subtitle="Ingin kerjasama dengan kami? Hubungi tim kreatif kami melalui Instagram."
          className="mb-2"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {TEAM_MEMBERS.map((member) => (
            <Card key={member.id} className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#EBF3FE] text-[#023E8A] border border-[#023E8A]/15 flex items-center justify-center font-sans font-extrabold text-lg select-none shrink-0">
                  {member.initials}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                  <Badge variant="primary" className="mt-1">
                    {member.role}
                  </Badge>
                </div>
              </div>
              <a href={member.instagram} target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm" leftIcon={<InstagramIcon className="w-4 h-4" />}>
                  Instagram
                </Button>
              </a>
            </Card>
          ))}
        </div>
      </section>

      <PackageDetailModal
        pkg={detailPkg}
        isOpen={Boolean(detailPkg)}
        onClose={() => setDetailPkg(null)}
        onBook={handleSelectPackage}
      />

      <GalleryModal
        item={activeGallery}
        isOpen={Boolean(activeGallery)}
        onClose={() => setActiveGallery(null)}
        onBookSimilar={() => navigate('/booking')}
      />
    </PageContainer>
  );
}
