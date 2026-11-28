import { BRAND_INFO } from '@/data/photographyData';

/**
 * Logo tipografi huruf "P" putih dalam kotak biru utama (#023E8A).
 */
export default function BrandLogo({ showSubtitleAlways = false }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#023E8A] text-white font-sans font-extrabold text-lg leading-none select-none shrink-0">
        P
      </span>
      <div className="leading-tight">
        <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
          {BRAND_INFO.name}
        </span>
        <span
          className={`${
            showSubtitleAlways ? 'block' : 'hidden sm:block'
          } text-[11px] font-medium text-slate-500`}
        >
          Jasa Foto Graduation
        </span>
      </div>
    </div>
  );
}
