import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/components/layout';
import { BookingProvider } from '@/context/BookingContext';
import BookingPage from '@/pages/BookingPage';
import ContactPage from '@/pages/ContactPage';
import HomePage from '@/pages/HomePage';
import SchedulePage from '@/pages/SchedulePage';

export default function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/jadwal" element={<SchedulePage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/hubungi" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            fontFamily: 'Sora, sans-serif',
            fontSize: '13px',
            borderRadius: '10px',
            border: '1px solid #E2E8F0',
          },
        }}
      />
    </BookingProvider>
  );
}
