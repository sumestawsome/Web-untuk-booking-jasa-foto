import { useState } from 'react';
import { CheckCircle2, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { PageContainer, SectionHeader } from '@/components/layout';
import {
  Alert,
  Badge,
  Button,
  Card,
  FormField,
  Input,
  Textarea,
} from '@/components/ui';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import { BRAND_INFO, TEAM_MEMBERS } from '@/data/photographyData';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`Disalin: ${text}`);
    } catch {
      toast.error('Gagal menyalin ke clipboard.');
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Nama lengkap wajib diisi.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Alamat email tidak valid.';
    }
    if (!form.phone.trim()) nextErrors.phone = 'Nomor WhatsApp wajib diisi.';
    if (!form.message.trim()) nextErrors.message = 'Pesan wajib diisi.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error('Lengkapi seluruh kolom pesan terlebih dahulu.');
      return;
    }

    setSent(true);
    toast.success('Pesan berhasil dikirim. Terima kasih atas masukannya.');
  };

  return (
    <PageContainer className="space-y-10 py-6 sm:py-8">
      <SectionHeader
        eyebrow="Kontak Kami"
        title="Saran, Pertanyaan, dan Kerjasama"
        subtitle="Masih bingung seputar paket atau ingin kerjasama? Hubungi kami melalui formulir atau kanal resmi di bawah."
        actions={
          <Link to="/booking">
            <Button variant="primary" size="sm">
              Ke Formulir Booking
            </Button>
          </Link>
        }
        className="mb-2"
      />

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Form Kontak Kami dari index.html */}
        <Card className="lg:col-span-7 p-5 sm:p-6">
          {sent ? (
            <div className="py-6 space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Pesan Anda Telah Terkirim</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Terima kasih, {form.name}. Tim Projecta akan meninjau pesanmu dan merespon melalui email atau WhatsApp.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setForm(INITIAL_CONTACT);
                  setSent(false);
                }}
              >
                Kirim Pesan Lain
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Kirim Pesan atau Masukan</h3>
                <p className="text-xs text-slate-500">Saran dan masukan membangun sangat kami hargai.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Nama Lengkap" htmlFor="contact-name" required error={errors.name}>
                  <Input
                    id="contact-name"
                    value={form.name}
                    error={Boolean(errors.name)}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Nama Lengkap"
                  />
                </FormField>

                <FormField label="Alamat Email" htmlFor="contact-email" required error={errors.email}>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    error={Boolean(errors.email)}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="Alamat Email"
                  />
                </FormField>
              </div>

              <FormField label="No WhatsApp" htmlFor="contact-phone" required error={errors.phone}>
                <Input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  error={Boolean(errors.phone)}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="Contoh: 0857...."
                />
              </FormField>

              <FormField label="Pesan Anda" htmlFor="contact-message" required error={errors.message}>
                <Textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  error={Boolean(errors.message)}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tulis pertanyaan, saran, atau rencana kerjasama..."
                />
              </FormField>

              <Button type="submit" variant="primary" fullWidth leftIcon={<Send className="w-4 h-4" />}>
                Kirim Pesan
              </Button>
            </form>
          )}
        </Card>

        {/* Kanal Langsung WA / IG / Email */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Hubungi Langsung</h3>

            <div className="space-y-3">
              <div className="rounded-lg border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-[#EBF3FE] text-[#023E8A] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">WhatsApp Admin</p>
                    <p className="text-xs text-slate-600 tabular-nums">{BRAND_INFO.whatsappDisplay}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(BRAND_INFO.whatsappDisplay)}
                    aria-label="Salin nomor WhatsApp"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </Button>
                  <a
                    href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent('Kak gimana cara bookingnya ya')}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button variant="primary" size="sm">
                      Chat
                    </Button>
                  </a>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-[#EBF3FE] text-[#023E8A] flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Instagram Official</p>
                    <p className="text-xs text-slate-600">@septa_iwb</p>
                  </div>
                </div>
                <a href={BRAND_INFO.instagramUrl} target="_blank" rel="noreferrer">
                  <Button variant="soft" size="sm">
                    Buka IG
                  </Button>
                </a>
              </div>

              <div className="rounded-lg border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-lg bg-[#EBF3FE] text-[#023E8A] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900">Email</p>
                    <p className="text-xs text-slate-600 truncate">{BRAND_INFO.email}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(BRAND_INFO.email)}
                  aria-label="Salin alamat email"
                >
                  <Copy className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </Card>

          <Alert variant="info" title="Jam Respon Admin">
            Chat WhatsApp dan DM Instagram dibalas setiap hari pukul 07.00 hingga 21.00 WITA.
          </Alert>
        </div>
      </div>

      {/* Tim Di Balik Layar */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Di Balik Layar</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {TEAM_MEMBERS.map((member) => (
            <Card key={member.id} className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#EBF3FE] text-[#023E8A] border border-[#023E8A]/15 flex items-center justify-center font-sans font-extrabold text-lg select-none shrink-0">
                  {member.initials}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{member.name}</h4>
                  <Badge variant="primary" className="mt-1">
                    {member.role}
                  </Badge>
                </div>
              </div>
              <a href={member.instagram} target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm" leftIcon={<InstagramIcon className="w-4 h-4" />}>
                  Instagram
                </Button>
              </a>
            </Card>
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
