import { MapPin } from 'lucide-react';
import { Badge, Button, Modal } from '@/components/ui';

/**
 * Thumbnail foto portofolio dengan rasio aspek 4/3 dan transisi halus saat hover.
 */
export function GalleryThumbnail({ item, className = '' }) {
  const imgSrc = item.image || item.imageSrc;

  return (
    <div
      className={`relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 border border-slate-200/80 group ${className}`}
    >
      <img
        src={imgSrc}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-2.5 right-2.5 pointer-events-none">
        <Badge variant="primary" className="bg-[#023E8A] text-white tabular-nums shadow-sm">
          {item.editedCount} Foto Teredit
        </Badge>
      </div>
      <div className="absolute bottom-2 left-2.5 right-2.5 pointer-events-none">
        <span className="inline-block text-[11px] font-semibold text-white drop-shadow-sm truncate">
          {item.category}
        </span>
      </div>
    </div>
  );
}

/**
 * Modal pratinjau detail item galeri portofolio dengan gambar resolusi penuh.
 */
export function GalleryModal({ item, isOpen, onClose, onBookSimilar }) {
  if (!item) return null;
  const imgSrc = item.image || item.imageSrc;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={item.title}
      size="lg"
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
        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
          <img
            src={imgSrc}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3">
            <Badge variant="primary" className="bg-[#023E8A] text-white tabular-nums shadow-sm">
              {item.editedCount} Foto Teredit
            </Badge>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">{item.category}</Badge>
          <Badge variant="neutral">{item.sessionType}</Badge>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{item.caption}</p>
        <div className="flex items-center gap-2 text-xs text-slate-500 pt-1 border-t border-slate-100">
          <MapPin className="w-4 h-4 text-[#023E8A] shrink-0" />
          <span>Lokasi referensi: {item.location}</span>
        </div>
      </div>
    </Modal>
  );
}
