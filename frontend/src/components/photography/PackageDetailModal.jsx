import { CheckCircle2, Cloud, Clock, Image, Users } from 'lucide-react';
import { Alert, Badge, Button, Modal } from '@/components/ui';
import { formatRupiah } from '@/data/photographyData';

/**
 * Modal rincian paket foto sebelum pengguna melanjutkan ke formulir booking.
 */
export default function PackageDetailModal({ pkg, isOpen, onClose, onBook }) {
  if (!pkg) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={pkg.name}
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Tutup
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onBook?.(pkg);
              onClose?.();
            }}
          >
            Lanjut Booking Paket Ini
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant={pkg.badgeVariant || 'primary'}>{pkg.badge || pkg.category}</Badge>
            <Badge variant="neutral">{pkg.category}</Badge>
          </div>
          <p className="text-xl font-extrabold text-[#023E8A] tabular-nums">
            {formatRupiah(pkg.price)}
            <span className="text-xs font-medium text-slate-500"> / sesi</span>
          </p>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{pkg.summary}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <Clock className="w-4 h-4 text-[#023E8A] mb-1" />
            <p className="text-[11px] text-slate-500">Durasi Sesi</p>
            <p className="text-sm font-bold text-slate-900 tabular-nums">{pkg.durationMinutes} menit</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <Users className="w-4 h-4 text-[#023E8A] mb-1" />
            <p className="text-[11px] text-slate-500">Kapasitas</p>
            <p className="text-sm font-bold text-slate-900 tabular-nums">Maks {pkg.maxPeople} orang</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <Image className="w-4 h-4 text-[#023E8A] mb-1" />
            <p className="text-[11px] text-slate-500">Foto Edited</p>
            <p className="text-sm font-bold text-slate-900 tabular-nums">{pkg.editedPhotos} foto</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <Cloud className="w-4 h-4 text-[#023E8A] mb-1" />
            <p className="text-[11px] text-slate-500">Pengiriman</p>
            <p className="text-sm font-bold text-slate-900">{pkg.delivery}</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 p-4 space-y-2">
          <p className="text-sm font-bold text-slate-900">Setiap paket mencakup:</p>
          <ul className="space-y-2">
            {pkg.inclusions.map((inc) => (
              <li key={inc} className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        </div>

        <Alert variant="info" title="Catatan Penjadwalan">
          Sesi foto berlangsung antara pukul 06.00 hingga 18.00 WITA. Jika peserta melebihi kuota dasar
          ({pkg.maxPeople} orang), tersedia biaya tambahan {formatRupiah(pkg.extraPersonPrice)} per orang di formulir
          booking.
        </Alert>
      </div>
    </Modal>
  );
}
