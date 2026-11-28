import { useState } from 'react';
import { CalendarDays, ClipboardList, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { useBooking } from '@/context/useBooking';
import { BRAND_INFO } from '@/data/photographyData';
import { cn } from '@/lib/cn';

const NAV_ITEMS = [
  { label: 'Beranda', to: '/' },
  { label: 'Jadwal Kami', to: '/jadwal' },
  { label: 'Formulir Booking', to: '/booking' },
  { label: 'Kontak & Tim', to: '/hubungi' },
];

/**
 * Header navigasi utama Projecta bergaya Clean Flat & Trust-Blue (#023E8A).
 */
export default function Navbar({ onOpenHistory }) {
  const { bookings } = useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#023E8A] p-1.5 overflow-hidden">
            <img
              src={BRAND_INFO.logoSrc}
              alt="Logo Projecta"
              className="w-full h-full object-contain"
            />
          </span>
          <div className="leading-tight">
            <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
              {BRAND_INFO.name}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500">
              Jasa Foto Graduation
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
                  isActive
                    ? 'bg-[#EBF3FE] text-[#023E8A] font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Button
            variant="soft"
            size="sm"
            onClick={onOpenHistory}
            leftIcon={<ClipboardList className="w-3.5 h-3.5" />}
          >
            <span>Booking Saya</span>
            {bookings.length > 0 ? (
              <Badge variant="primary" className="ml-1 bg-[#023E8A] text-white tabular-nums">
                {bookings.length}
              </Badge>
            ) : null}
          </Button>
          <Link to="/booking">
            <Button variant="primary" size="sm" leftIcon={<CalendarDays className="w-3.5 h-3.5" />}>
              Booking Sesi
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigasi"
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors duration-150 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  'block px-3 py-2.5 rounded-lg text-sm font-medium',
                  isActive ? 'bg-[#EBF3FE] text-[#023E8A] font-semibold' : 'text-slate-700 hover:bg-slate-50'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              fullWidth
              onClick={() => {
                setMobileOpen(false);
                onOpenHistory?.();
              }}
            >
              Booking Saya ({bookings.length})
            </Button>
            <Link to="/booking" className="flex-1" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" size="sm" fullWidth>
                Booking Sesi
              </Button>
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
