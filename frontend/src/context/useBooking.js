import { createContext, useContext } from 'react';

export const BookingContext = createContext(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking harus digunakan di dalam BookingProvider.');
  }
  return ctx;
}
