import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import BookingHistoryModal from '@/components/photography/BookingHistoryModal';
import Footer from './Footer';
import Navbar from './Navbar';

/**
 * Layout utama aplikasi booking jasa foto SEP. Project.
 */
export default function MainLayout() {
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] overflow-x-clip">
      <Navbar onOpenHistory={() => setHistoryOpen(true)} />
      <main className="min-h-[calc(100vh-140px)] flex-1">
        <Outlet />
      </main>
      <Footer />
      <BookingHistoryModal isOpen={historyOpen} onClose={() => setHistoryOpen(false)} />
    </div>
  );
}
