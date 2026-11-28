import { CheckCircle2, Clock, Image, Users } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import { formatRupiah } from '@/data/photographyData';

/**
 * Kartu paket layanan foto dengan gaya Clean Flat & Trust-Blue (#023E8A).
 */
export default function PackageCard({ pkg, onSelect, onOpenDetail, isSelected = false }) {
  return (
    <Card
      className={`flex flex-col justify-between p-5 transition-colors duration-150 ${
        isSelected ? 'border-[#023E8A] bg-[#EBF3FE]/25' : 'border-slate-200 bg-white'
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Badge variant={pkg.badgeVariant || 'primary'}>{pkg.badge || pkg.category}</Badge>
          <span className="text-xs font-medium text-slate-500">{pkg.category}</span>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900">{pkg.name}</h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">{pkg.summary}</p>
        </div>

        <div className="pt-1">
          <p className="text-xl font-extrabold text-[#023E8A] tabular-nums">
            {formatRupiah(pkg.price)}
            <span className="text-xs font-medium text-slate-500"> / sesi</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-50 border border-slate-200/80 p-2.5 text-xs text-slate-700">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#023E8A] shrink-0" />
            <span className="tabular-nums">{pkg.durationMinutes} mnt</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#023E8A] shrink-0" />
            <span className="tabular-nums">Maks {pkg.maxPeople}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Image className="w-3.5 h-3.5 text-[#023E8A] shrink-0" />
            <span className="tabular-nums">{pkg.editedPhotos} edit</span>
          </div>
        </div>

        <ul className="space-y-1.5 pt-1">
          {pkg.inclusions.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-slate-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => onOpenDetail?.(pkg)} className="flex-1">
          Detail
        </Button>
        <Button variant="primary" size="sm" onClick={() => onSelect?.(pkg)} className="flex-1">
          Booking Paket
        </Button>
      </div>
    </Card>
  );
}
