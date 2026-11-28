import { CalendarDays, Clock, MessageCircle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Alert, Badge, Button, Modal } from '@/components/ui';
import { useBooking } from '@/context/useBooking';
import { BRAND_INFO, formatDisplayDate, formatRupiah } from '@/data/photographyData';

/**
 * Modal untuk melihat dan mengelola daftar booking yang tersimpan di browser pengguna.
 */
export default function BookingHistoryModal({ isOpen, onClose }) {
  const { bookings, cancelBooking } = useBooking();

  const handleCancel = (id) => {
    cancelBooking(id);
    toast.success('Simulasi booking dihapus dan slot jadwal kembali tersedia.');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Riwayat Booking Sesi Foto"
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Tutup
          </Button>
          <Link to="/booking" onClick={onClose}>
            <Button variant="primary">Buat Booking Baru</Button>
          </Link>
        </>
      }
    >
      {bookings.length === 0 ? (
        <div className="py-8 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-800">Belum ada booking tersimpan</p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Isi formulir booking untuk mengunci tanggal dan jam sesi foto graduationmu. Setiap booking akan otomatis
            memperbarui slot tersisa pada menu Jadwal Kami.
          </p>
          <div className="pt-2">
            <Link to="/jadwal" onClick={onClose}>
              <Button variant="soft" size="sm">
                Cek Jadwal Kosong
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <Alert variant="info">
            Daftar di bawah tersimpan secara lokal di browser ini dan langsung mengurangi sisa slot harian pada kalender.
          </Alert>
          {bookings.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary" className="tabular-nums">
                    {item.id}
                  </Badge>
                  <Badge variant="success">Tersimpan</Badge>
                  <span className="text-xs font-semibold text-slate-700">{item.packageName}</span>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {item.fullName} ({item.school})
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-[#023E8A]" />
                    {formatDisplayDate(item.date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#023E8A]" />
                    {item.startTime} - {item.endTime} WITA
                  </span>
                  <span>{item.peopleCount} siswa</span>
                </div>
                <p className="text-xs font-bold text-[#023E8A] tabular-nums">
                  Estimasi Total: {formatRupiah(item.totalPrice)}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
                    `Halo kak, saya ingin konfirmasi booking (${item.id}) atas nama ${item.fullName} (${item.school}) untuk ${item.packageName} pada ${formatDisplayDate(item.date)} pukul ${item.startTime} - ${item.endTime} WITA.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button variant="soft" size="sm" leftIcon={<MessageCircle className="w-3.5 h-3.5" />}>
                    Konfirmasi WA
                  </Button>
                </a>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCancel(item.id)}
                  aria-label={`Batalkan booking ${item.id}`}
                  className="text-red-600 hover:bg-red-50 hover:border-red-200"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
