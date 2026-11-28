import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { PageContainer, SectionHeader } from '@/components/layout';
import { Alert, Badge, Button, Card, Input } from '@/components/ui';
import { useBooking } from '@/context/useBooking';
import {
  MAX_DAILY_SLOTS,
  MONTH_NAMES_ID,
  WEEKDAY_LABELS,
  formatDisplayDate,
} from '@/data/photographyData';

export default function SchedulePage() {
  const navigate = useNavigate();
  const { getDateStatus, getRemainingSlots, getSessionsForDate, getSlotsForDate } = useBooking();

  const now = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth()); // 0 - 11
  const [jumpInput, setJumpInput] = useState('');

  const [selectedDate, setSelectedDate] = useState(() => {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}-14`;
  });
  const [selectedSlot, setSelectedSlot] = useState('');

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const lastDay = new Date(viewYear, viewMonth + 1, 0);
    const prevLast = new Date(viewYear, viewMonth, 0);

    const startWeekday = firstDay.getDay();
    const totalDays = lastDay.getDate();
    const prevMonthDays = prevLast.getDate();

    const cells = [];
    for (let x = startWeekday; x > 0; x -= 1) {
      cells.push({ type: 'prev', day: prevMonthDays - x + 1, dateStr: null });
    }
    for (let d = 1; d <= totalDays; d += 1) {
      const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ type: 'current', day: d, dateStr });
    }
    const trailing = (7 - (cells.length % 7)) % 7;
    for (let j = 1; j <= trailing; j += 1) {
      cells.push({ type: 'next', day: j, dateStr: null });
    }
    return cells;
  }, [viewMonth, viewYear]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleToday = () => {
    const t = new Date();
    setViewYear(t.getFullYear());
    setViewMonth(t.getMonth());
    const todayStr = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(
      t.getDate()
    ).padStart(2, '0')}`;
    setSelectedDate(todayStr);
    setSelectedSlot('');
  };

  const handleJumpMonth = (e) => {
    e.preventDefault();
    const [mStr, yStr] = jumpInput.trim().split('/');
    const mNum = Number(mStr);
    const yNum = Number(yStr);
    if (mNum >= 1 && mNum <= 12 && yStr?.length === 4 && !Number.isNaN(yNum)) {
      setViewMonth(mNum - 1);
      setViewYear(yNum);
      setJumpInput('');
    } else {
      toast.error('Mohon masukkan bulan dan tahun yang valid! Contoh: 06/2025');
    }
  };

  const selectedSessions = useMemo(
    () => getSessionsForDate(selectedDate),
    [getSessionsForDate, selectedDate]
  );
  const selectedRemaining = useMemo(
    () => getRemainingSlots(selectedDate),
    [getRemainingSlots, selectedDate]
  );
  const selectedStatus = useMemo(
    () => getDateStatus(selectedDate),
    [getDateStatus, selectedDate]
  );
  const availableTimeSlots = useMemo(
    () => getSlotsForDate(selectedDate, 30),
    [getSlotsForDate, selectedDate]
  );

  const handleContinueBooking = () => {
    const params = new URLSearchParams();
    if (selectedDate) params.set('tanggal', selectedDate);
    if (selectedSlot) params.set('jam', selectedSlot);
    navigate(`/booking?${params.toString()}`);
  };

  return (
    <PageContainer className="space-y-6 py-6 sm:py-8">
      <SectionHeader
        eyebrow="Jadwal Kami"
        title="Cek Jadwal Kosong Sesi Foto"
        subtitle="Pilih tanggal di kalender untuk melihat sisa slot harian (maksimal 5 sesi per hari) dan jam yang tersedia."
        actions={
          <Link to="/booking">
            <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Isi Formulir Booking
            </Button>
          </Link>
        }
        className="mb-2"
      />

      {/* Legend Status Kalender sesuai js/script.js */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-white border border-slate-300 inline-block" />
            Kosong (5 slot tersisa)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-amber-300 border border-amber-400 inline-block" />
            Ada sesi booking (terisi sebagian)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-red-600 inline-block" />
            Slot penuh (0 tersisa)
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Kalender Interaktif */}
        <Card className="lg:col-span-7 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handlePrevMonth} aria-label="Bulan sebelumnya">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 min-w-[140px] text-center">
                {MONTH_NAMES_ID[viewMonth]} {viewYear}
              </h2>
              <Button variant="outline" size="sm" onClick={handleNextMonth} aria-label="Bulan berikutnya">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <form onSubmit={handleJumpMonth} className="flex items-center gap-1.5">
                <Input
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  placeholder="mm/yyyy"
                  className="w-28 h-8 text-xs"
                />
                <Button type="submit" variant="outline" size="sm" leftIcon={<Search className="w-3.5 h-3.5" />}>
                  Lihat
                </Button>
              </form>
              <Button variant="soft" size="sm" onClick={handleToday}>
                Now
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center pt-1">
            {WEEKDAY_LABELS.map((dayName, idx) => (
              <div
                key={dayName}
                className={`text-xs font-semibold py-1 ${
                  idx === 0 ? 'text-red-600' : 'text-slate-600'
                }`}
              >
                {dayName}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell, idx) => {
              if (cell.type !== 'current') {
                return (
                  <div
                    key={`pad-${idx}`}
                    className="h-11 rounded-lg bg-slate-50 text-slate-300 text-xs font-medium flex items-center justify-center tabular-nums"
                  >
                    {cell.day}
                  </div>
                );
              }

              const status = getDateStatus(cell.dateStr);
              const isSelected = selectedDate === cell.dateStr;

              let statusClass =
                'bg-white border-slate-200 text-[#023E8A] hover:border-[#023E8A] hover:bg-[#EBF3FE]/50';
              if (status === 'sFull') {
                statusClass = 'bg-red-600 border-red-600 text-white hover:bg-red-700';
              } else if (status === 'full') {
                statusClass = 'bg-amber-100 border-amber-300 text-amber-950 hover:border-amber-500';
              }

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => {
                    setSelectedDate(cell.dateStr);
                    setSelectedSlot('');
                  }}
                  className={`h-11 rounded-lg border text-sm font-semibold tabular-nums transition-colors cursor-pointer flex items-center justify-center ${statusClass} ${
                    isSelected ? 'ring-2 ring-[#023E8A] ring-offset-1' : ''
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Panel Daftar Booking & Slot Jam Tanggal Terpilih */}
        <Card className="lg:col-span-5 p-5 space-y-4">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#023E8A]">Booking Pada Tanggal</p>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mt-0.5">
                <CalendarDays className="w-4 h-4 text-[#023E8A]" />
                <span>{formatDisplayDate(selectedDate)}</span>
              </h3>
            </div>
            <Badge
              variant={
                selectedStatus === 'sFull'
                  ? 'danger'
                  : selectedStatus === 'full'
                    ? 'warning'
                    : 'success'
              }
              className="tabular-nums"
            >
              {selectedRemaining}/{MAX_DAILY_SLOTS} slot tersisa
            </Badge>
          </div>

          {/* Daftar Sesi yang Sudah Terjadwal */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Jadwal Terisi</p>
            {selectedSessions.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-600">
                Belum ada booking pada tanggal ini. Seluruh 5 slot masih kosong.
              </div>
            ) : (
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {selectedSessions.map((session) => (
                  <div
                    key={session.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{session.school}</p>
                      <p className="text-slate-500">{session.packageName}</p>
                    </div>
                    <Badge variant="neutral" className="tabular-nums shrink-0">
                      {session.startTime} - {session.endTime}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>

          {selectedStatus === 'sFull' ? (
            <Alert variant="danger" title="Slot Tanggal Penuh">
              Slot untuk tanggal ini sudah penuh (0 slot tersisa). Silakan pilih tanggal lain di kalender.
            </Alert>
          ) : (
            <div className="space-y-3 pt-1">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#023E8A]" />
                  <span>Pilih Jam Mulai (06.00 - 18.00 WITA)</span>
                </p>
              </div>

              <div className="grid grid-cols-4 gap-1.5 max-h-48 overflow-y-auto pr-1">
                {availableTimeSlots.map((slot) => {
                  const isActive = selectedSlot === slot.startTime;
                  return (
                    <button
                      key={slot.startTime}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot.startTime)}
                      className={`px-2 py-1.5 rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                        !slot.available
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed line-through'
                          : isActive
                            ? 'bg-[#023E8A] border-[#023E8A] text-white cursor-pointer'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-[#023E8A] hover:text-[#023E8A] cursor-pointer'
                      }`}
                    >
                      {slot.startTime}
                    </button>
                  );
                })}
              </div>

              <Button variant="primary" fullWidth onClick={handleContinueBooking}>
                {selectedSlot
                  ? `Booking Pukul ${selectedSlot} WITA`
                  : 'Booking Tanggal Ini'}
              </Button>
            </div>
          )}
        </Card>
      </div>
    </PageContainer>
  );
}
