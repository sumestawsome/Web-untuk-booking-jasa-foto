import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookingContext } from '@/context/useBooking';
import {
  MAX_DAILY_SLOTS,
  PHOTO_PACKAGES,
  TIME_SLOT_STARTS,
  getSeedBookings,
  minutesToTime,
  timeToMinutes,
} from '@/data/photographyData';

const STORAGE_KEY = 'seprojecta_form_bookings_v1';

function loadUserBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BookingProvider({ children }) {
  const [userBookings, setUserBookings] = useState(() => loadUserBookings());
  const [selectedPackageId, setSelectedPackageId] = useState(PHOTO_PACKAGES[0].id);

  const seedBookings = useMemo(() => getSeedBookings(), []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userBookings));
    } catch {
      // Abaikan jika penyimpanan browser penuh
    }
  }, [userBookings]);

  const allSessions = useMemo(() => {
    return [...userBookings, ...seedBookings];
  }, [seedBookings, userBookings]);

  const getSessionsForDate = useCallback(
    (dateStr) => {
      if (!dateStr) return [];
      return allSessions
        .filter((item) => item.date === dateStr)
        .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
    },
    [allSessions]
  );

  const getRemainingSlots = useCallback(
    (dateStr) => {
      const count = getSessionsForDate(dateStr).length;
      return Math.max(0, MAX_DAILY_SLOTS - count);
    },
    [getSessionsForDate]
  );

  // Mengikuti logika js/script.js: 'available' (5 slot), 'full' (sebagian terisi), 'sFull' (0 slot tersisa)
  const getDateStatus = useCallback(
    (dateStr) => {
      const sessions = getSessionsForDate(dateStr);
      if (sessions.length >= MAX_DAILY_SLOTS) return 'sFull';
      if (sessions.length > 0) return 'full';
      return 'available';
    },
    [getSessionsForDate]
  );

  // Mengikuti logika validateBookingTime di js/script.js beserta rekomendasi waktu berdasarkan asal sekolah
  const validateBookingTime = useCallback(
    (dateStr, startTime, durationMinutes = 30, schoolName = '') => {
      if (!dateStr || !startTime) {
        return {
          available: false,
          reason: 'invalid_input',
          conflictDetail: 'Tanggal dan waktu booking wajib diisi.',
          recommendedStartTime: null,
          recommendedEndTime: null,
        };
      }

      const remaining = getRemainingSlots(dateStr);
      if (remaining <= 0) {
        return {
          available: false,
          reason: 'full_date',
          conflictDetail: 'Slot untuk tanggal ini sudah penuh (0 slot tersisa).',
          recommendedStartTime: null,
          recommendedEndTime: null,
        };
      }

      const reqStart = timeToMinutes(startTime);
      const reqEnd = reqStart + Number(durationMinutes || 30);

      if (reqStart < 6 * 60 || reqEnd > 18 * 60) {
        return {
          available: false,
          reason: 'outside_hours',
          conflictDetail: 'Sesi foto tersedia antara pukul 06.00 hingga 18.00 WITA.',
          recommendedStartTime: '08:00',
          recommendedEndTime: minutesToTime(8 * 60 + Number(durationMinutes || 30)),
        };
      }

      const daySessions = getSessionsForDate(dateStr);
      const conflict = daySessions.find((session) => {
        const sStart = timeToMinutes(session.startTime);
        const sEnd = timeToMinutes(session.endTime);
        return (
          (reqStart >= sStart && reqStart < sEnd) ||
          (reqEnd > sStart && reqEnd <= sEnd) ||
          (reqStart <= sStart && reqEnd >= sEnd)
        );
      });

      if (conflict) {
        const conflictEndMin = timeToMinutes(conflict.endTime);
        // Jika sekolah sama, langsung setelah sesi selesai; jika berbeda, beri jeda 30 menit
        const recStartMin =
          schoolName && conflict.school === schoolName ? conflictEndMin : conflictEndMin + 30;
        const recEndMin = recStartMin + Number(durationMinutes || 30);

        const recStart = recEndMin <= 18 * 60 ? minutesToTime(recStartMin) : null;
        const recEnd = recEndMin <= 18 * 60 ? minutesToTime(recEndMin) : null;

        return {
          available: false,
          reason: 'time_conflict',
          conflictDetail: `Waktu bertabrakan dengan sesi ${conflict.startTime} - ${conflict.endTime} WITA (${conflict.school}).`,
          recommendedStartTime: recStart,
          recommendedEndTime: recEnd,
        };
      }

      return {
        available: true,
        reason: null,
        conflictDetail: '',
        recommendedStartTime: null,
        recommendedEndTime: null,
      };
    },
    [getRemainingSlots, getSessionsForDate]
  );

  const getSlotsForDate = useCallback(
    (dateStr, durationMinutes = 30) => {
      const remaining = getRemainingSlots(dateStr);
      return TIME_SLOT_STARTS.map((startTime) => {
        const endTime = minutesToTime(timeToMinutes(startTime) + durationMinutes);
        if (remaining <= 0) {
          return { startTime, endTime, available: false, reason: 'Kuota penuh' };
        }
        const check = validateBookingTime(dateStr, startTime, durationMinutes);
        return {
          startTime,
          endTime,
          available: check.available,
          reason: check.available ? 'Kosong' : 'Terisi',
        };
      });
    },
    [getRemainingSlots, validateBookingTime]
  );

  const createBooking = useCallback(
    (payload) => {
      const check = validateBookingTime(
        payload.date,
        payload.startTime,
        payload.durationMinutes,
        payload.school
      );

      if (!check.available) {
        return {
          ok: false,
          reason: check.reason,
          message: check.conflictDetail,
          recommendedStartTime: check.recommendedStartTime,
          recommendedEndTime: check.recommendedEndTime,
        };
      }

      const newBooking = {
        ...payload,
        id: `PRJ-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        isSeed: false,
      };

      setUserBookings((prev) => [newBooking, ...prev]);
      return { ok: true, booking: newBooking };
    },
    [validateBookingTime]
  );

  const cancelBooking = useCallback((id) => {
    setUserBookings((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      bookings: userBookings,
      allSessions,
      selectedPackageId,
      setSelectedPackageId,
      getDateStatus,
      getRemainingSlots,
      getSessionsForDate,
      getSlotsForDate,
      validateBookingTime,
      createBooking,
      cancelBooking,
    }),
    [
      userBookings,
      allSessions,
      selectedPackageId,
      getDateStatus,
      getRemainingSlots,
      getSessionsForDate,
      getSlotsForDate,
      validateBookingTime,
      createBooking,
      cancelBooking,
    ]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
