import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Clock,
  MessageCircle,
  RotateCcw,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Link, useSearchParams } from 'react-router-dom';
import { PageContainer, SectionHeader } from '@/components/layout';
import {
  Alert,
  Badge,
  Button,
  Card,
  FormField,
  Input,
  Select,
  Textarea,
} from '@/components/ui';
import { useBooking } from '@/context/useBooking';
import {
  BOOKING_ADDONS,
  BOOKING_STEPS,
  BRAND_INFO,
  MAX_DAILY_SLOTS,
  PHOTO_PACKAGES,
  SCHOOL_OPTIONS,
  TIME_SLOT_STARTS,
  formatDisplayDate,
  formatRupiah,
  minutesToTime,
  timeToMinutes,
} from '@/data/photographyData';

const INITIAL_FORM = {
  fullName: '',
  whatsapp: '',
  school: '',
  customSchool: '',
  date: '',
  startTime: '09:00',
  peopleCount: 1,
  notes: '',
};

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  return <BookingFormContent key={searchParams.toString()} searchParams={searchParams} />;
}

function BookingFormContent({ searchParams }) {
  const {
    selectedPackageId,
    setSelectedPackageId,
    getDateStatus,
    getRemainingSlots,
    validateBookingTime,
    createBooking,
  } = useBooking();

  const defaultDate = useMemo(() => {
    const qTanggal = searchParams.get('tanggal');
    if (qTanggal) return qTanggal;
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
  }, [searchParams]);

  const [packageId, setPackageId] = useState(() => {
    const fromQuery = searchParams.get('paket');
    const exists = PHOTO_PACKAGES.some((p) => p.id === fromQuery);
    return exists ? fromQuery : selectedPackageId || PHOTO_PACKAGES[0].id;
  });

  const [selectedAddons, setSelectedAddons] = useState([]);
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    date: defaultDate,
    startTime: searchParams.get('jam') || '09:00',
  }));
  const [errors, setErrors] = useState({});
  const [submitResult, setSubmitResult] = useState(null);

  const activePackage = useMemo(() => {
    return PHOTO_PACKAGES.find((p) => p.id === packageId) || PHOTO_PACKAGES[0];
  }, [packageId]);

  const totalDurationMinutes = useMemo(() => {
    const extraTime = selectedAddons.includes('extra-time') ? 15 : 0;
    return activePackage.durationMinutes + extraTime;
  }, [activePackage.durationMinutes, selectedAddons]);

  const calculatedEndTime = useMemo(() => {
    if (!form.startTime) return '-';
    return minutesToTime(timeToMinutes(form.startTime) + totalDurationMinutes);
  }, [form.startTime, totalDurationMinutes]);

  const resolvedSchool = useMemo(() => {
    return form.school === 'Lainnya' ? form.customSchool.trim() : form.school;
  }, [form.customSchool, form.school]);

  const pricing = useMemo(() => {
    const peopleNum = Math.max(1, Number(form.peopleCount) || 1);
    const extraPeople = Math.max(0, peopleNum - activePackage.maxPeople);
    const extraPeopleCost = extraPeople * activePackage.extraPersonPrice;

    const addonsCost = selectedAddons.reduce((sum, addonId) => {
      const found = BOOKING_ADDONS.find((a) => a.id === addonId);
      return sum + (found ? found.price : 0);
    }, 0);

    return {
      basePrice: activePackage.price,
      extraPeople,
      extraPeopleCost,
      addonsCost,
      total: activePackage.price + extraPeopleCost + addonsCost,
    };
  }, [activePackage, form.peopleCount, selectedAddons]);

  const liveDateStatus = useMemo(() => {
    if (!form.date) return null;
    return getDateStatus(form.date);
  }, [form.date, getDateStatus]);

  const liveRemainingSlots = useMemo(() => {
    if (!form.date) return MAX_DAILY_SLOTS;
    return getRemainingSlots(form.date);
  }, [form.date, getRemainingSlots]);

  const liveAvailability = useMemo(() => {
    if (!form.date || !form.startTime) return null;
    return validateBookingTime(form.date, form.startTime, totalDurationMinutes, resolvedSchool);
  }, [form.date, form.startTime, resolvedSchool, totalDurationMinutes, validateBookingTime]);

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Nama lengkap minimal 3 karakter.';
    }

    const cleanedPhone = form.whatsapp.replace(/[\s-]/g, '');
    if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(cleanedPhone)) {
      nextErrors.whatsapp = 'Masukkan nomor WhatsApp aktif yang valid (contoh: 0857...).';
    }

    if (!form.school) {
      nextErrors.school = 'Pilih asal sekolah terlebih dahulu.';
    } else if (form.school === 'Lainnya' && !form.customSchool.trim()) {
      nextErrors.customSchool = 'Tuliskan nama sekolah atau kampus asalmu.';
    }

    if (!form.date) {
      nextErrors.date = 'Pilih tanggal booking.';
    }

    if (!form.startTime) {
      nextErrors.startTime = 'Pilih waktu mulai sesi foto.';
    }

    const peopleNum = Number(form.peopleCount);
    if (!Number.isInteger(peopleNum) || peopleNum < 1 || peopleNum > 15) {
      nextErrors.peopleCount = 'Jumlah siswa harus antara 1 sampai 15 orang.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Mohon lengkapi semua field sebelum melakukan booking!');
      return;
    }

    const result = createBooking({
      packageId: activePackage.id,
      packageName: activePackage.name,
      durationMinutes: totalDurationMinutes,
      fullName: form.fullName.trim(),
      whatsapp: form.whatsapp.trim(),
      school: resolvedSchool,
      date: form.date,
      startTime: form.startTime,
      endTime: calculatedEndTime,
      peopleCount: Number(form.peopleCount),
      addons: selectedAddons,
      notes: form.notes.trim(),
      totalPrice: pricing.total,
    });

    if (!result.ok) {
      setSubmitResult({
        status: 'conflict',
        message: result.message,
        recommendedStartTime: result.recommendedStartTime,
        recommendedEndTime: result.recommendedEndTime,
      });
      toast.error('Waktu yang Anda pilih bentrok atau slot tanggal sudah penuh.');
      return;
    }

    setSelectedPackageId(activePackage.id);
    setSubmitResult({
      status: 'success',
      booking: result.booking,
    });
    toast.success('Booking berhasil! Data booking Anda telah disimpan.');
  };

  const handleUseRecommended = () => {
    if (submitResult?.recommendedStartTime) {
      setForm((prev) => ({ ...prev, startTime: submitResult.recommendedStartTime }));
    }
    setSubmitResult(null);
  };

  return (
    <PageContainer className="space-y-6 py-6 sm:py-8">
      <SectionHeader
        eyebrow="Formulir Anda"
        title="Formulir Booking Sesi Foto"
        subtitle="Pilih paket, cek ketersediaan waktu, dan kirim formulir booking secara langsung."
        actions={
          <Link to="/jadwal">
            <Button variant="outline" size="sm" leftIcon={<CalendarDays className="w-4 h-4" />}>
              Cek Jadwal Kosong
            </Button>
          </Link>
        }
        className="mb-2"
      />

      {submitResult?.status === 'success' ? (
        <Card className="p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center justify-center">
            <Badge variant="success" className="px-4 py-1 text-sm">
              Booking Berhasil
            </Badge>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900 space-y-1.5">
            <p className="text-base font-bold">Data booking Anda telah disimpan.</p>
            <p className="text-sm">
              Simpan kode booking di bawah ini dan konfirmasi melalui WhatsApp jika ada perubahan jadwal.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Kode Booking</span>
              <span className="font-bold text-[#023E8A] tabular-nums">{submitResult.booking.id}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Nama Lengkap</span>
              <span className="font-semibold text-slate-900">{submitResult.booking.fullName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Asal Sekolah</span>
              <span className="font-semibold text-slate-900">{submitResult.booking.school}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Jadwal Sesi</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {formatDisplayDate(submitResult.booking.date)} ({submitResult.booking.startTime} -{' '}
                {submitResult.booking.endTime} WITA)
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="font-semibold text-slate-700">Total Estimasi</span>
              <span className="font-extrabold text-[#023E8A] tabular-nums">
                {formatRupiah(submitResult.booking.totalPrice)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a
              href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
                `Halo kak, saya sudah mengisi formulir booking (${submitResult.booking.id}) atas nama ${submitResult.booking.fullName} (${submitResult.booking.school}) untuk ${submitResult.booking.packageName} pada ${formatDisplayDate(submitResult.booking.date)} pukul ${submitResult.booking.startTime} - ${submitResult.booking.endTime} WITA.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1"
            >
              <Button variant="primary" fullWidth leftIcon={<MessageCircle className="w-4 h-4" />}>
                Konfirmasi via WhatsApp
              </Button>
            </a>
            <Button
              variant="outline"
              onClick={() => setSubmitResult(null)}
              leftIcon={<RotateCcw className="w-4 h-4" />}
              className="flex-1"
            >
              Isi Formulir Kembali
            </Button>
          </div>
        </Card>
      ) : submitResult?.status === 'conflict' ? (
        <Card className="p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center justify-center">
            <Badge variant="danger" className="px-4 py-1 text-sm">
              Jadwal Bentrok
            </Badge>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-900 space-y-2">
            <p className="text-base font-bold">Waktu yang Anda pilih bentrok dengan sesi lain.</p>
            <p className="text-sm leading-relaxed">{submitResult.message}</p>
            {submitResult.recommendedStartTime ? (
              <p className="text-sm font-bold text-[#023E8A] pt-1 tabular-nums">
                Rekomendasi waktu kosong: {submitResult.recommendedStartTime} - {submitResult.recommendedEndTime} WITA
              </p>
            ) : null}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            {submitResult.recommendedStartTime ? (
              <Button variant="primary" onClick={handleUseRecommended} className="flex-1">
                Gunakan Rekomendasi ({submitResult.recommendedStartTime})
              </Button>
            ) : null}
            <Link to="/jadwal" className="flex-1">
              <Button variant="outline" fullWidth leftIcon={<CalendarDays className="w-4 h-4" />}>
                Cek Jadwal Kami
              </Button>
            </Link>
            <Button
              variant="soft"
              onClick={() => setSubmitResult(null)}
              leftIcon={<RotateCcw className="w-4 h-4" />}
              className="flex-1"
            >
              Ubah Manual
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Form Booking */}
          <Card className="lg:col-span-8 p-5 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Data Pemesan &amp; Sesi Foto</h3>
                  <p className="text-xs text-slate-500">
                    Jam selesai otomatis dihitung sesuai durasi paket pilihanmu.
                  </p>
                </div>
                <Badge variant="primary">Operasional 06.00 - 18.00 WITA</Badge>
              </div>

              <FormField label="Paket Layanan Foto" htmlFor="package-select" required>
                <Select
                  id="package-select"
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  options={PHOTO_PACKAGES.map((pkg) => ({
                    value: pkg.id,
                    label: `${pkg.name} (${formatRupiah(pkg.price)} / ${pkg.durationMinutes} mnt)`,
                  }))}
                />
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Nama Lengkap" htmlFor="full-name" required error={errors.fullName}>
                  <Input
                    id="full-name"
                    value={form.fullName}
                    error={Boolean(errors.fullName)}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="Nama Lengkap"
                  />
                </FormField>

                <FormField label="No Whatsapp" htmlFor="whatsapp" required error={errors.whatsapp}>
                  <Input
                    id="whatsapp"
                    type="tel"
                    value={form.whatsapp}
                    error={Boolean(errors.whatsapp)}
                    onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                    placeholder="Contoh: 0857...."
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Asal Sekolah" htmlFor="school" required error={errors.school}>
                  <Select
                    id="school"
                    value={form.school}
                    error={Boolean(errors.school)}
                    placeholder="Pilih Sekolah"
                    onChange={(e) => handleFieldChange('school', e.target.value)}
                    options={SCHOOL_OPTIONS}
                  />
                </FormField>

                <FormField
                  label="Jumlah Siswa / Orang"
                  htmlFor="people-count"
                  required
                  error={errors.peopleCount}
                  hint={`Termasuk kuota dasar maks ${activePackage.maxPeople} orang.`}
                >
                  <Input
                    id="people-count"
                    type="number"
                    min={1}
                    max={15}
                    leftAddon={<Users className="w-4 h-4" />}
                    value={form.peopleCount}
                    error={Boolean(errors.peopleCount)}
                    onChange={(e) => handleFieldChange('peopleCount', e.target.value)}
                  />
                </FormField>
              </div>

              {form.school === 'Lainnya' ? (
                <FormField
                  label="Nama Sekolah / Kampus"
                  htmlFor="custom-school"
                  required
                  error={errors.customSchool}
                >
                  <Input
                    id="custom-school"
                    value={form.customSchool}
                    error={Boolean(errors.customSchool)}
                    onChange={(e) => handleFieldChange('customSchool', e.target.value)}
                    placeholder="Masukkan nama sekolah atau kampus asal"
                  />
                </FormField>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-3">
                <FormField label="Tanggal Booking" htmlFor="session-date" required error={errors.date}>
                  <Input
                    id="session-date"
                    type="date"
                    value={form.date}
                    error={Boolean(errors.date)}
                    onChange={(e) => handleFieldChange('date', e.target.value)}
                  />
                </FormField>

                <FormField label="Waktu Mulai" htmlFor="session-time" required error={errors.startTime}>
                  <Select
                    id="session-time"
                    value={form.startTime}
                    error={Boolean(errors.startTime)}
                    onChange={(e) => handleFieldChange('startTime', e.target.value)}
                    options={TIME_SLOT_STARTS.map((slot) => ({
                      value: slot,
                      label: `${slot} WITA`,
                    }))}
                  />
                </FormField>

                <FormField label="Waktu Selesai (Otomatis)" htmlFor="session-end-time">
                  <Input
                    id="session-end-time"
                    value={`${calculatedEndTime} WITA`}
                    readOnly
                    className="bg-slate-50 text-slate-600 tabular-nums"
                  />
                </FormField>
              </div>

              {liveAvailability ? (
                <Alert
                  variant={liveAvailability.available ? 'success' : 'danger'}
                  title={
                    liveAvailability.available
                      ? `Slot ${formatDisplayDate(form.date)} pukul ${form.startTime} - ${calculatedEndTime} WITA tersedia`
                      : `Jadwal ${formatDisplayDate(form.date)} bertabrakan atau penuh`
                  }
                >
                  {liveAvailability.available ? (
                    `Tersisa ${liveRemainingSlots} dari ${MAX_DAILY_SLOTS} slot pada tanggal ini.`
                  ) : (
                    <span>
                      {liveAvailability.conflictDetail}
                      {liveAvailability.recommendedStartTime
                        ? ` Rekomendasi jam kosong: ${liveAvailability.recommendedStartTime} - ${liveAvailability.recommendedEndTime} WITA.`
                        : ''}
                    </span>
                  )}
                </Alert>
              ) : null}

              {/* Add-ons */}
              <div className="space-y-2.5">
                <p className="text-sm font-medium text-slate-700">Layanan Tambahan (Opsional)</p>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {BOOKING_ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`rounded-lg border p-3 cursor-pointer transition-colors flex flex-col justify-between gap-2 ${
                          checked
                            ? 'border-[#023E8A] bg-[#EBF3FE]/50'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="mt-0.5 accent-[#023E8A] cursor-pointer"
                          />
                          <div>
                            <p className="text-xs font-bold text-slate-900">{addon.label}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">{addon.description}</p>
                          </div>
                        </div>
                        <p className="text-xs font-bold text-[#023E8A] tabular-nums">
                          + {formatRupiah(addon.price)}
                        </p>
                      </label>
                    );
                  })}
                </div>
              </div>

              <FormField
                label="Pesan Tambahan"
                htmlFor="notes"
                hint="Opsional, misal lokasi foto yang diinginkan atau catatan bersama keluarga."
              >
                <Textarea
                  id="notes"
                  rows={3}
                  maxLength={250}
                  value={form.notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                  placeholder="Contoh: Bisa sama keluarga di lapangan sekolah kak?"
                />
              </FormField>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Submit Booking
              </Button>
            </form>
          </Card>

          {/* Sidebar Ringkasan & Ketentuan */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900">Ringkasan Biaya</h3>
                <Badge variant={activePackage.badgeVariant || 'primary'}>
                  {activePackage.badge || activePackage.category}
                </Badge>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
                <p className="text-sm font-bold text-slate-900">{activePackage.name}</p>
                <ul className="space-y-1.5">
                  {activePackage.inclusions.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 text-sm border-t border-slate-200 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Harga Paket</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {formatRupiah(pricing.basePrice)}
                  </span>
                </div>
                {pricing.extraPeople > 0 ? (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Tambahan {pricing.extraPeople} orang</span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(pricing.extraPeopleCost)}
                    </span>
                  </div>
                ) : null}
                {pricing.addonsCost > 0 ? (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Layanan Tambahan</span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(pricing.addonsCost)}
                    </span>
                  </div>
                ) : null}
                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-900">Total Estimasi</span>
                  <span className="text-lg font-extrabold text-[#023E8A] tabular-nums">
                    {formatRupiah(pricing.total)}
                  </span>
                </div>
              </div>

              {liveDateStatus ? (
                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Sisa slot tanggal
                  </span>
                  <Badge
                    variant={
                      liveDateStatus === 'sFull'
                        ? 'danger'
                        : liveDateStatus === 'full'
                          ? 'warning'
                          : 'success'
                    }
                    className="tabular-nums"
                  >
                    {liveRemainingSlots}/{MAX_DAILY_SLOTS} tersisa
                  </Badge>
                </div>
              ) : null}
            </Card>

            <Card className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-800">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <h3 className="text-sm font-bold text-slate-900">Langkah-Langkah Mudah untuk Booking</h3>
              </div>
              <ol className="space-y-1.5 text-xs text-slate-600 list-decimal pl-4 leading-relaxed">
                {BOOKING_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </Card>
          </div>
        </div>
      )}
    </PageContainer>
  );
}
