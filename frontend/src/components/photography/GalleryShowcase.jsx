import { Camera, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { Badge, Button, Modal } from '@/components/ui';

const TONE_CLASSES = {
  blue: 'bg-[#EBF3FE] text-[#023E8A] border-[#023E8A]/15',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  slate: 'bg-slate-100 text-slate-800 border-slate-200',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

/**
 * Ilustrasi visual bersih bergaya flat untuk kartu galeri portofolio.
 */
export function GalleryThumbnail({ item, className = 'h-44' }) {
  const toneClass = TONE_CLASSES[item.tone] || TONE_CLASSES.blue;

  return (
    <div
      className={`relative w-full rounded-lg border flex flex-col items-center justify-center p-4 overflow-hidden ${toneClass} ${className}`}
    >
      <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(#023E8A_1px,transparent_1px)] [background-size:14px_14px]" />
      <div className="relative z-10 flex flex-col items-center text-center gap-2">
        <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#023E8A]">
          {item.tone === 'amber' ? (
            <Sparkles className="w-6 h-6 text-amber-600" />
          ) : item.tone === 'emerald' ? (
            <GraduationCap className="w-6 h-6 text-emerald-700" />
          ) : (
            <Camera className="w-6 h-6 text-[#023E8A]" />
          )}
        </div>
        <span className="text-xs font-bold tracking-wide uppercase">{item.category}</span>
        <span className="text-[11px] font-medium opacity-80 tabular-nums">
          {item.editedCount} Foto Teredit
        </span>
      </div>
    </div>
  );
}

/**
 * Modal pratinjau detail item galeri portofolio.
 */
export function GalleryModal({ item, isOpen, onClose, onBookSimilar }) {
  if (!item) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={item.title}
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Tutup
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onBookSimilar?.(item);
              onClose?.();
            }}
          >
            Booking Sesi Serupa
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <GalleryThumbnail item={item} className="h-56" />
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">{item.category}</Badge>
          <Badge variant="neutral">{item.sessionType}</Badge>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{item.caption}</p>
        <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
          <MapPin className="w-4 h-4 text-[#023E8A]" />
          <span>Lokasi referensi: {item.location}</span>
        </div>
      </div>
    </Modal>
  );
}
