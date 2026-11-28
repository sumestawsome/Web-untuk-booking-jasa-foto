import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo, Button, Modal } from '@/components/ui';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import { BRAND_INFO } from '@/data/photographyData';

/**
 * Footer bersih informatif untuk SeProjecta sesuai design system referensi.
 */
export default function Footer() {
  const [policyModal, setPolicyModal] = useState(null); // 'privacy' | 'terms' | null

  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <Link to="/" className="shrink-0">
            <BrandLogo showSubtitleAlways />
          </Link>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span>Copyright © {BRAND_INFO.legalName} 2025</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/jadwal" className="hover:text-[#023E8A] transition-colors duration-150">
            Jadwal Kami
          </Link>
          <button
            type="button"
            onClick={() => setPolicyModal('privacy')}
            className="hover:text-[#023E8A] transition-colors duration-150 cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setPolicyModal('terms')}
            className="hover:text-[#023E8A] transition-colors duration-150 cursor-pointer"
          >
            Terms of Use
          </button>
          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram SeProjecta"
            className="inline-flex items-center gap-1 text-slate-600 hover:text-[#023E8A] transition-colors duration-150"
          >
            <InstagramIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Instagram</span>
          </a>
          <a
            href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent('Kak gimana cara bookingnya ya')}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp SeProjecta"
            className="inline-flex items-center gap-1 text-slate-600 hover:text-[#023E8A] transition-colors duration-150"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>

      <Modal
        isOpen={Boolean(policyModal)}
        onClose={() => setPolicyModal(null)}
        title={policyModal === 'privacy' ? 'Kebijakan Privasi (Privacy Policy)' : 'Ketentuan Layanan (Terms of Use)'}
        size="sm"
        footer={
          <Button variant="primary" size="sm" onClick={() => setPolicyModal(null)}>
            Mengerti
          </Button>
        }
      >
        {policyModal === 'privacy' ? (
          <p className="text-sm text-slate-700 leading-relaxed">
            Data nama lengkap, nomor WhatsApp, dan asal sekolah yang kamu isi pada formulir booking hanya digunakan
            untuk koordinasi jadwal pemotretan dan pengiriman tautan Google Drive hasil foto.
          </p>
        ) : (
          <p className="text-sm text-slate-700 leading-relaxed">
            Setiap jadwal sesi foto berdurasi sesuai paket yang dipilih. Mohon hadir 10 menit sebelum jam mulai yang
            terkonfirmasi dan hubungi admin melalui WhatsApp jika terdapat perubahan jadwal.
          </p>
        )}
      </Modal>
    </footer>
  );
}
